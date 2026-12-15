const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const ctx=c=>c.getContext('2d',{willReadFrequently:true});
const load=async path=>{const img=new Image();img.src=path;await img.decode();return img};
async function render(w){
 const s=w/1280, {xs,ys,order}=config;
 const [original,rail,mask,...images]=await Promise.all(['main'+w+'.png','frame-'+w+'.png','windows-'+w+'.png',...sources.map(a=>a.file)].map(load));
 const base=surface(w,720*s),b=ctx(base);
 b.drawImage(original,0,0);
 // Keep Spin on top of the original lower rail.
 b.drawImage(rail,0,0,834*s,429*s,224*s,114*s,834*s,429*s);
 const plane=surface(rail.width,rail.height),g=ctx(plane);
 g.drawImage(mask,0,0);
 const owner=g.getImageData(0,0,rail.width,rail.height).data;
 const slots=order.map((id,i)=>{
  const [x,x1]=xs[i%5],[y,y1]=ys[Math.floor(i/5)];
  return {x:(x-224)*s,y:(y-114)*s,width:(x1-x)*s,height:(y1-y)*s,id}
 });
 const textures=images.map((img,i)=>{
  const [x,y,a,h]=sources[i].crop;
  const c=surface(900,564),t=ctx(c);
  t.fillStyle='#0c0a09';t.fillRect(0,0,900,564);
  const k=Math.min(892/a,558/h),left=(900-k*a)/2;
  t.imageSmoothingQuality='high';
  t.drawImage(img,x,y,a,h,left,(564-k*h)/2,k*a,k*h);
  // Fade the few pixels of side padding into the dark cell interior.
  for(const sign of [1,-1]){
   t.save();if(sign<0){t.translate(900,0);t.scale(-1,1)}
   const grad=t.createLinearGradient(left,0,left+30,0);
   grad.addColorStop(0,'#0c0a09');grad.addColorStop(1,'#0c0a0900');
   t.fillStyle=grad;t.fillRect(0,0,left+30,564);t.restore()
  }
  for(const [x,y] of [[left,3],[900-left,3],[left,561],[900-left,561]]){const f=t.createRadialGradient(x,y,0,x,y,115);f.addColorStop(0,"#0c0a09");f.addColorStop(.69,"#0c0a09");f.addColorStop(1,"#0c0a0900");t.fillStyle=f;t.fillRect(0,0,900,564)}
  return c
 });
 const current=surface(w,720*s),out=ctx(current);
 function draw(shift=0){
  out.drawImage(base,0,0);g.clearRect(0,0,plane.width,plane.height);
  g.imageSmoothingQuality='high';
  for(const {x,y,width,height,id} of slots){
   if(id>=8)continue;
   const sprite=textures[(id+shift)%8],k=Math.max((width+2)/900,(height+2)/564),a=k*900,h=k*564;
   g.drawImage(sprite,x+(width-a)/2,y+(height-h)/2,a,h);
  }
  g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);
  g.globalCompositeOperation='source-over';out.drawImage(plane,224*s,114*s);
  return current
 }
 function check(){
  const raw=b.getImageData(224*s,114*s,plane.width,plane.height).data;
  let changed=0,holes=0,inside=0;
  for(let n=0;n<8;n++){
   draw(n);
   const v=out.getImageData(224*s,114*s,plane.width,plane.height).data;
   const tile=g.getImageData(0,0,plane.width,plane.height).data;
   for(let j=0;j<v.length;j+=4){
    const x=(j/4%plane.width)/s,y=Math.floor(j/4/plane.width)/s;
    const i=Math.floor((y-13)/104)*5+Math.floor((x-20)/159);
    if(owner[j+3]&&order[i]<8){if(tile[j+3]!==255)holes++;inside++}
    else if(v[j]!=raw[j]||v[j+1]!=raw[j+1]||v[j+2]!=raw[j+2])changed++
   }
  }
  draw();return {w,inside,changed,holes}
 }
 draw();return {textures,base,current,draw,check}
}
