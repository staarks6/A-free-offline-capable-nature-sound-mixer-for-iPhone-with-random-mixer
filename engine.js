// Shared synthesis and scheduling for the live mixer and finite media tracks.
export const generated = [
 ['tone','Pure sine tone'],['drone','Om-inspired harmonic drone'],['binaural','Binaural pair'],
 ['pulse','Amplitude-modulated tone'],['white','White noise'],['pink','Pink noise'],['brown','Brown noise']
].map(([id,name])=>({id,name,category:'Generated',type:'generated',creator:'Resonance synthesis',license:'CC0',url:'./LICENSES.md'}));
const decoded=new Map();
async function buffer(ctx,file){
 if(!decoded.has(file)) decoded.set(file,fetch(file).then(r=>{if(!r.ok)throw Error('Recording unavailable');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(e=>{decoded.delete(file);throw e}));
 return decoded.get(file);
}
function noise(ctx,type){
 const b=ctx.createBuffer(2,ctx.sampleRate*8,ctx.sampleRate);
 for(let c=0;c<2;c++){
  const a=b.getChannelData(c);let brown=0;const bands=new Float32Array(12);
  for(let i=0;i<a.length;i++){
   const white=Math.random()*2-1;
   if(type==='brown'){brown=(brown+.03*white)/1.02;a[i]=brown*1.8}
   else if(type==='pink'){const j=Math.min(11,31-Math.clz32((i+1)&-(i+1)));bands[j]=white;a[i]=(bands.reduce((x,y)=>x+y,0)+Math.random()*2-1)/15}
   else a[i]=white*.45;
  }
 }
 return b;
}
function gain(ctx,output,v){const g=ctx.createGain();g.gain.value=v;g.connect(output);return g}
const random=(min,max)=>min+(max-min)*Math.random();
export class Mix {
 constructor(ctx,assets,master,sleep,limit=Infinity){
  this.ctx=ctx;this.assets=assets;this.limit=limit;this.lanes=new Map();this.noises={};this.closed=false;
  const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-7;limiter.knee.value=3;limiter.ratio.value=18;limiter.attack.value=.003;limiter.release.value=.25;limiter.connect(ctx.destination);
  // Fixed headroom also bounds the six-channel sum before the compressor.
  this.master=gain(ctx,limiter,master*.17);this.end=sleep?ctx.currentTime+sleep*60:Infinity;
  this.bus=gain(ctx,this.master,1);
  const end=Math.min(this.end,limit);if(Number.isFinite(end)){this.bus.gain.setValueAtTime(1,Math.max(ctx.currentTime,end-4));this.bus.gain.linearRampToValueAtTime(0,end)}
 }
 async set(i,c){
  this.remove(i);if(this.closed||!c.on)return;
  const ctx=this.ctx, asset=this.assets.find(a=>a.id===c.id);if(!asset)return;
  const level=gain(ctx,this.bus,c.volume);const lane={level,nodes:[],timeouts:[],dead:false};this.lanes.set(i,lane);
  const ids=c.mode==='random' && ['wolf','loon'].includes(c.id)?[c.id,c.id+'2']:[c.id];
  const variants=this.assets.filter(a=>ids.includes(a.id)&&a.file);
  const buffers=await Promise.all(variants.map(a=>buffer(ctx,a.file)));
  if(lane.dead||this.closed)return;
  if(['white','pink','brown'].includes(c.id))buffers.push(this.noises[c.id]??=noise(ctx,c.id));
  const start=ctx.currentTime+.025;
  const end=Math.min(this.end,this.limit,c.minutes?start+c.minutes*60:Infinity);if(end<=start)return;
  const env=gain(ctx,level,1);lane.env=env;
  if(Number.isFinite(end)){env.gain.setValueAtTime(1,Math.max(start,end-(c.fade?4:.03)));env.gain.linearRampToValueAtTime(0,end)}
  let lastBuffer=-1;
  const play=(at,until,loop)=>{
   const e=gain(ctx,env,0);e.gain.setValueAtTime(0,at);e.gain.linearRampToValueAtTime(1,Math.min(until,at+.08));
   const track=(n)=>{lane.nodes.push(n);n.onended=()=>{n.disconnect();lane.nodes=lane.nodes.filter(v=>v!==n)};n.start(at);if(Number.isFinite(until))n.stop(until)};
   if(buffers.length){
    const n=ctx.createBufferSource();const choice=buffers.length>1 && lastBuffer>=0?(lastBuffer+1+Math.floor(Math.random()*(buffers.length-1)))%buffers.length:Math.floor(Math.random()*buffers.length);lastBuffer=choice;n.buffer=buffers[choice];n.loop=loop;n.connect(e);if(!loop)until=Math.min(until,at+n.buffer.duration);track(n);
   }else{
    const osc=(hz,target,amp)=>{const n=ctx.createOscillator();n.frequency.value=hz;n.connect(gain(ctx,target,amp));track(n)};
    if(c.id==='binaural'){
     const merge=ctx.createChannelMerger(2);merge.connect(e);
     [c.hz,c.hz+c.beat].forEach((hz,ear)=>{const g=ctx.createGain();g.connect(merge,0,ear);osc(hz,g,.48)});
    }else if(c.id==='pulse'){
     const amp=gain(ctx,e,.53);osc(c.hz,amp,.52);osc(c.beat,amp.gain,.42);
    }else if(c.id==='drone'){[1,2,3,4].forEach((h,j)=>osc(c.hz*h,e,[.32,.13,.06,.025][j]))}
    else osc(c.hz,e,.5);
   }
   if(Number.isFinite(until)){e.gain.setValueAtTime(1,Math.max(at+.08,until-.09));e.gain.linearRampToValueAtTime(0,Math.max(at+.09,until))}
   return until;
  };
  if(c.mode==='continuous'){play(start,end,true);return}
  const gaps={wolf:[100,320],coyote:[75,260],loon:[40,160],loon2:[40,160],owl:[50,170],geese:[90,240],bowl:[8,35],thunder:[35,130]};
  const gap=gaps[c.id]||[15,80];
  const schedule=(at)=>{if(lane.dead||at>=end)return Infinity;return play(at,Math.min(end,at+(buffers.length?Math.max(...buffers.map(b=>b.duration)):random(3,9))),false)+random(...gap)};
  let next=start+random(3,Math.max(8,gap[0]));
  if(Number.isFinite(this.limit)){while(next<end)next=schedule(next)}
  else{const tick=()=>{if(lane.dead||ctx.currentTime>=end)return;if(next<ctx.currentTime+1)next=schedule(Math.max(next,ctx.currentTime+.03));lane.timeouts=[setTimeout(tick,500)]};tick()}
 }
 volume(i,v){this.lanes.get(i)?.level.gain.setTargetAtTime(v,this.ctx.currentTime,.025)}
 remove(i){const l=this.lanes.get(i);if(!l)return;l.dead=true;l.timeouts.forEach(clearTimeout);const now=this.ctx.currentTime;l.level.gain.setTargetAtTime(0,now,.01);l.nodes.forEach(n=>{try{n.stop(now+.06)}catch{}});setTimeout(()=>l.level.disconnect(),100);this.lanes.delete(i)}
 close(){this.closed=true;for(const i of this.lanes.keys())this.remove(i)}
}
export async function renderTrack(state,assets,seconds){
 const rate=24000,ctx=new OfflineAudioContext(2,rate*seconds,rate);
 const mix=new Mix(ctx,assets,state.master,state.sleep,seconds);
 await Promise.all(state.channels.map((c,i)=>mix.set(i,c)));const b=await ctx.startRendering();
 const out=new ArrayBuffer(44+b.length*4),v=new DataView(out);
 function word(at,s){for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i))}
 word(0,'RIFF');v.setUint32(4,out.byteLength-8,true);word(8,'WAVE');word(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,rate,true);v.setUint32(28,rate*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);word(36,'data');v.setUint32(40,out.byteLength-44,true);
 const left=b.getChannelData(0),right=b.getChannelData(1);
 for(let i=0;i<b.length;i++){v.setInt16(44+i*4,Math.max(-1,Math.min(1,left[i]))*32767,true);v.setInt16(46+i*4,Math.max(-1,Math.min(1,right[i]))*32767,true)}
 return new Blob([out],{type:'audio/wav'});
}
