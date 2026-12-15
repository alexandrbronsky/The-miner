const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const ctx=c=>c.getContext('2d',{willReadFrequently:true});
async function load(url){const i=new Image;i.src=url;await i.decode();return i}
async function build(scene,w){
 const mine=scene==='mine',s=w/1280,h=w*9/16;
 const [src,patch]=await Promise.all([load('cache/'+scene+w+'.png'),load('src/'+(mine?'mine-beams.png':'game-rock.png'))]);
 const full=make(w,h),base=make(w,h),logo=make(w,h),layer=make(w,h);
 ctx(full).drawImage(src,0,0);ctx(base).drawImage(src,0,0);
 const b=ctx(base),g=ctx(layer);g.scale(s,s);g.imageSmoothingQuality='high';
 if(mine)g.drawImage(patch,340,0,640,220);
 else g.drawImage(patch,0,126,2172,470,396,0,510,115);
 const X=mine?384:420,W=mine?544:462,H=mine?164:114;
 const a=b.getImageData(X*s,0,W*s,H*s),p=g.getImageData(X*s,0,W*s,H*s),l=ctx(logo).createImageData(W*s,H*s);
 const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 for(let y=0;y<H*s;y++)for(let x=0;x<W*s;x++){
   const j=(y*W*s+x)*4,u=x/s+X,v=y/s;
   const mix=mine?smooth((u-388)/39)*smooth((928-u)/30)*smooth((164-v)/22)*smooth((u-434+v)/40)*smooth((900-u+v*1.6)/55)
                    :smooth((u-420)/34)*smooth((882-u)/37)*smooth((114-v)/7);
   let alpha=0,delta=0;
   for(let c=0;c<3;c++){
     const fg=a.data[j+c],bg=Math.round(fg*(1-mix)+mix*p.data[j+c]);
     p.data[j+c]=bg;delta=Math.max(delta,Math.abs(bg-fg));
     if(fg!==bg)alpha=Math.max(alpha,fg>bg?(fg-bg)/(255-bg):(bg-fg)/bg);
   }
   if(!alpha)continue;
   const opacity=Math.min(255,Math.ceil(255*Math.max(alpha,Math.sqrt(alpha),smooth(delta/34))));
   l.data[j+3]=opacity;
   for(let c=0;c<3;c++)l.data[j+c]=p.data[j+c]+(a.data[j+c]-p.data[j+c])*255/opacity;
 }
 b.putImageData(p,X*s,0);ctx(logo).putImageData(l,X*s,0);
 const result=make(w,h);ctx(result).drawImage(base,0,0);ctx(result).drawImage(logo,0,0);
 const arr=[full,base,result].map(c=>ctx(c).getImageData(0,0,w,h).data);
 let max=0,outside=0,total=0;
 for(let j=0;j<arr[0].length;j+=4){
 const x=j/4%w,y=Math.floor(j/4/w);
 for(let c=0;c<3;c++){
 const err=Math.abs(arr[0][j+c]-arr[2][j+c]);max=Math.max(max,err);total+=err;
 if((x<X*s||x>=(X+W)*s||y>=H*s)&&arr[0][j+c]!==arr[1][j+c])outside++;
 }}
 const cut=make(W*s,H*s);ctx(cut).drawImage(logo,-X*s,0);
 window.files={base,logo:cut,full};
 return {scene,w,h,placement:[X*s,0,W*s,H*s],outside,max,mean:total/(3*w*h)}
}
