// кадр → видео (WebCodecs) и лист кадров
export async function encode(film,{fps=30,br=14e6,from=0,to=null,name='falsesky'}={}){
  const {Muxer,ArrayBufferTarget}=await import('https://esm.sh/mp4-muxer@5.1.5');const W=film.W,H=film.H,N=Math.round((to??film.dur)*fps),i0=Math.round(from*fps);
  const mx=new Muxer({target:new ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:fps},fastStart:'in-memory'});let err=null;
  const en=new VideoEncoder({output:(c,m)=>mx.addVideoChunk(c,m),error:e=>err=e});en.configure({codec:'avc1.640033',width:W,height:H,bitrate:br,framerate:fps,latencyMode:'quality'});
  const st=window.PROG={i:0,n:N-i0,t0:performance.now(),done:0};
  for(let i=i0;i<N;i++){if(err)throw err;const c=film.frame(i/fps);const f=new VideoFrame(c,{timestamp:Math.round((i-i0)*1e6/fps),duration:Math.round(1e6/fps)});en.encode(f,{keyFrame:(i-i0)%60==0});f.close();st.i++;while(en.encodeQueueSize>4)await new Promise(r=>setTimeout(r,2));if(i%5==0)await new Promise(r=>setTimeout(r,0))}
  await en.flush();mx.finalize();st.done=1;st.blob=new Blob([mx.target.buffer],{type:'video/mp4'});st.sec=(performance.now()-st.t0)/1000;return st}
export function sheet(film,ts,cols,w){const h=Math.round(w*film.H/film.W),c=document.createElement('canvas');c.width=cols*w;c.height=Math.ceil(ts.length/cols)*h;const g=c.getContext('2d');ts.forEach((t,i)=>{g.drawImage(film.frame(t),(i%cols)*w,(i/cols|0)*h,w,h);g.fillStyle='#ff0';g.font='13px sans-serif';g.fillText(t.toFixed(1),(i%cols)*w+4,(i/cols|0)*h+14)});return c}
