const xs=[[250,400],[411,559],[570,716],[728,875],[886,1033]], ys=[[133,225],[236,328],[340,433],[444,538]];
const geometry={origin:[224,114],size:[834,450],xs,ys,corner:8,order:[0,1,2,3,4,5,6,7,0,1,8,4,5,6,9,2,7,3,10,2],sources:[0,1,2,3,4,12,6,7,10,14,18]};
function surface(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h})}
function context(c){return c.getContext('2d',{willReadFrequently:true})}
function read(c){return context(c).getImageData(0,0,c.width,c.height)}
function path(i){
 const [x,r]=xs[i%5],[y,b]=ys[Math.floor(i/5)],k=geometry.corner;
 return new Path2D('M'+(x+k)+' '+y+' H'+(r-k)+' L'+r+' '+(y+k)+' V'+(b-k)+' L'+(r-k)+' '+b+' H'+(x+k)+' L'+x+' '+(b-k)+' V'+(y+k)+'Z')
}
function extract(img){
 const scale=img.width/1280;
 const ref=surface(img.width,img.height);context(ref).drawImage(img,0,0);
 const frame=surface(834*scale,450*scale),g=context(frame);
 g.scale(scale,scale);g.translate(-224,-114);
 const edge=new Path2D('M245 116 L1036 116 1055 138 1055 537 1036 561 245 561 225 537 225 138 Z');
 g.save();g.clip(edge);g.drawImage(img,0,0,1280,720);
 // Replace occluded metal only. Adjacent spans have the same finish.
 for(const [x,y,w,h,dx,dy] of [[288,331,102,10,159,0],[751,432,114,13,-159,0],[582,544,115,17,-119,0]]){
   g.drawImage(img,(x+dx)*scale,(y+dy)*scale,w*scale,h*scale,x,y,w,h)
 }
 g.restore();
 const windows=surface(frame.width,frame.height),m=context(windows);m.scale(scale,scale);m.translate(-224,-114);
 for(let i=0;i<20;i++)m.fill(path(i));
 // Single binary ownership of each pixel prevents partial-alpha seams.
 const mask=read(windows),rgba=read(frame),raw=read(ref),slots=[];
 for(let i=0;i<20;i++)slots.push([]);
 for(let j=0;j<mask.data.length;j+=4){
   const u=(j/4)%frame.width,v=Math.floor(j/4/frame.width),x=224+(u+.5)/scale,y=114+(v+.5)/scale;
   if(mask.data[j+3]>=128){
     const n=Math.floor((y-127)/104)*5+Math.floor((x-244)/159);
     slots[n].push(j);rgba.data.fill(0,j,j+4);
   }
   mask.data[j+3]=mask.data[j+3]>=128?255:0;
   mask.data[j]=mask.data[j+1]=mask.data[j+2]=mask.data[j+3];
 }
 m.putImageData(mask,0,0);g.putImageData(rgba,0,0);
 const empty=surface(img.width,img.height),e=context(empty);e.drawImage(img,0,0);
 const ox=224*scale,oy=114*scale;
 e.drawImage(windows,ox,oy);e.drawImage(frame,ox,oy);
 // Spin is part of the panel. Keep its actual overlap above the lower rail.
 e.save();e.scale(scale,scale);e.beginPath();e.arc(640,621,77,0,Math.PI*2);e.clip();e.drawImage(img,0,0,1280,720);e.restore();
 // Restore unchanged original edges above the trim patches and under Spin.
 const bg=read(empty);
 for(let y=0;y<frame.height;y++)for(let x=0;x<frame.width;x++){
   const j=4*(y*frame.width+x),k=4*((y+oy)*img.width+x+ox);
   if(mask.data[j+3]){bg.data.set([16,13,12,255],k);continue}
   const xx=x/scale+224,yy=y/scale+114;
   if(!((xx>=288&&xx<390&&yy>=331&&yy<341)||(xx>=751&&xx<865&&yy>=432&&yy<445)))bg.data.set(raw.data.subarray(k,k+4),k)
 }
 e.putImageData(bg,0,0);
 // Place only original symbol interiors in the fixed windows.
 function view(shift){
  const c=surface(img.width,img.height),out=context(c);
  out.drawImage(empty,0,0);
  if(shift<0)return c;
  const pixels=out.getImageData(ox,oy,frame.width,frame.height);
  slots.forEach((list,i)=>{
   const source=geometry.sources[geometry.order[(i+shift)%20]];
   const [x,r]=xs[i%5],[y,b]=ys[Math.floor(i/5)], [sx,sr]=xs[source%5],[sy,sb]=ys[Math.floor(source/5)];
   const temp=surface(frame.width,frame.height),t=context(temp);
   t.drawImage(img,sx*scale,sy*scale,(sr-sx)*scale,(sb-sy)*scale,(x-224)*scale,(y-114)*scale,(r-x)*scale,(b-y)*scale);
   const tex=read(temp).data;
   for(const j of list) pixels.data.set(tex.subarray(j,j+4),j);
  });
  out.putImageData(pixels,ox,oy);return c
 }
 return {ref,frame,empty,windows,view}
}
