import{ICE,KeyPlay,KeyRec,KeyTrack,Mash,Match,cleanKeys,cleanTrack,connect,net,slow}from"./c-CIMAAOF3.js";import{__export}from"./c-6VRRJXMZ.js";var MIN=[0,2,3,5,7,8,10],HAR=[0,2,3,5,7,8,11],MAJ=[0,2,4,5,7,9,11],P=s=>s.trim().split(/\s+/).map(x=>x==="."?null:+x),deg=(sc2,root,d)=>root+sc2[(d%7+7)%7]+12*Math.floor(d/7),SONGS=[{id:"neon",heat:.8,title:"Neon Corridor",sub:"霓虹長廊",genre:"TRANCE",bpm:140,hue:"#ff4a2e",root:57,sc:MIN,prog:[0,5,2,6],leadI:"lead",arpI:"pluck",kick:"kick",swing:1,A:["7 . . 9 . . 11 . 9 . 7 . 6 . 7 .","9 . . 7 . . 5 . 7 . 9 . 11 . 9 .","13 . . 11 . . 9 . 11 . 9 . 8 . 9 .","10 . . 8 . . 6 . 8 . 10 . 13 . 10 ."],B:["11 . 11 9 . 11 . 13 . 11 9 . 7 . 9 .","9 . 9 7 . 9 . 12 . 11 9 . 7 . 5 .","9 . 9 11 . 13 . 11 . 9 11 . 13 . 14 .","13 . 13 10 . 13 . 15 . 13 10 . 8 . 10 ."],arp:"0 1 2 3 1 2 3 4 2 3 4 5 3 2 1 2",form:[[4,"k h b"],[8,"k h b c a p"],[8,"k h b c A p"],[4,"P p a"],[4,"P a A r"],[8,"k h b c B a p s"],[8,"k h b c B a p s o"],[4,"k h b a"]]},{id:"token",heat:.92,title:"Last Token",sub:"最後一枚代幣",genre:"CHIP BREAK",bpm:165,hue:"#ffc21a",root:60,sc:MAJ,prog:[3,4,2,5],leadI:"chip",arpI:"arp",kick:"kick",brk:1,A:["7 . 9 10 . 9 7 . 5 . 7 . 9 . 10 .","11 . 10 8 . 6 8 . 11 . 13 . 11 . 8 .","9 . 11 13 . 11 9 . 6 . 9 . 11 . 9 .","12 . 11 9 . 7 9 . 12 . 14 . 12 . 9 ."],B:["14 . . 12 . . 10 . 12 . 14 . 12 10 7 .","13 . . 11 . . 8 . 11 . 13 . 15 13 11 .","13 . . 11 . . 9 . 11 . 13 . 11 9 6 .","12 . . 14 . . 16 . 14 . 12 . 9 . 12 ."],arp:"0 2 1 3 2 4 3 5 4 3 5 4 3 2 1 2",form:[[4,"a k"],[8,"k h b c A"],[8,"k h b c A a x"],[4,"p b a x"],[4,"p a B r"],[8,"k h b c B a s"],[8,"k h b c B a s x"],[8,"k h b c A a s o"],[4,"k b a"]]},{id:"glass",heat:1.02,title:"Glass Staircase",sub:"玻璃階梯",genre:"PIANO CORE",bpm:178,hue:"#6fc6ff",root:62,sc:HAR,prog:[0,5,3,4,0,2,3,4],leadI:"piano",arpI:"piano",kick:"kick",rel:1,brk:1,A:["7 . . 9 . . 11 . 9 . 11 . 14 . 11 .","11 . . 9 . . 7 . 9 . 7 . 4 . 7 .","7 . 9 . 11 . 14 . . 11 . 9 11 . 9 .","14 . 11 . 9 . 11 . 7 . 9 . 11 . . ."],B:["14 . 14 11 . 14 . 16 . 14 11 . 9 . 11 .","14 . 11 9 . 11 . 14 . 11 9 . 7 . 9 .","11 . 11 9 . 11 . 14 . 16 14 . 11 . 14 .","18 . 16 14 . 16 . 14 . 11 14 . 11 . 9 ."],arp:"0 1 2 3 4 5 6 7 8 7 6 5 4 3 2 1",form:[[4,"P"],[8,"k h b A"],[8,"k h b c A a"],[4,"p a"],[4,"P p A r"],[8,"k h b c B a p"],[8,"k h b c B a p s"],[8,"k h b c A a p o"],[8,"k h b c B a p s o"],[2,"P"]]},{id:"delirium",heat:1.22,title:"Delirium Protocol",sub:"譫妄協定",genre:"HARDCORE",bpm:200,hue:"#e8f0f4",root:54,sc:MIN,prog:[0,0,5,6],leadI:"lead",arpI:"acid",kick:"hkick",hard:1,A:["7 7 . 7 10 . 9 7 . 7 . 5 7 . 4 .","7 7 . 7 11 . 10 7 . 11 . 10 9 . 7 .","9 9 . 9 12 . 11 9 . 7 . 9 12 . 14 .","13 13 . 10 13 . 15 13 . 10 . 8 10 . 13 ."],B:["14 . 11 14 . 11 14 . 16 14 . 11 9 . 11 .","14 . 11 14 . 11 14 . 18 16 . 14 16 . 14 .","12 . 9 12 . 9 12 . 14 12 . 16 14 . 12 .","13 . 10 13 . 15 17 . 15 13 . 10 13 . 15 ."],arp:"0 3 1 4 2 5 0 3 1 4 2 5 3 1 4 2",form:[[4,"k h a"],[8,"k h b c a s"],[8,"k h b c A a"],[4,"p A x"],[4,"p a A r x"],[8,"k h b c B a s"],[8,"k h b c B a s o x"],[4,"P x"],[4,"a r x p"],[8,"k h b c A a s o"],[8,"k h b c B a s o x"],[2,"k"]]}];function compose(S2){let sp2=60/S2.bpm,ev=[],f=x=>+x.toFixed(3),add3=(b,inst,m,d,v,tr2)=>ev.push({b,k:`${inst}|${m}|${f(d*sp2)}`,v,tr:tr2,m:typeof m=="number"?m:60,d}),arpP=P(S2.arp),bar=0,marks=[];for(let[n2,spec]of S2.form){let T2=new Set(spec.split(" "));marks.push([bar,spec]);for(let i19=0;i19<n2;i19++,bar++){let b0=bar*4,ch2=S2.prog[bar%S2.prog.length],cr2=ch2>3?ch2-7:ch2,last2=i19===n2-1,D3=(x,o=0)=>deg(S2.sc,S2.root+o,x),tone=j=>cr2+[0,2,4][(j%3+3)%3]+7*Math.floor(j/3);if(i19===0&&bar&&add3(b0,"crash",60,2,.9,"crash"),T2.has("k")){let pat=S2.hard?[0,1,2,3,...i19%2?[3.5]:[],...i19%4===3?[2.5,3.75]:[]]:S2.brk?[0,.75,2.5,...i19%2?[3.25]:[1.5]]:[0,1,2,3];for(let p of pat)last2&&p>=3||add3(b0+p,S2.kick,36,.3,1,"kick")}if(T2.has("c"))for(let p of[1,3])last2&&p===3||add3(b0+p,S2.brk||S2.hard?"snare":"clap",60,.2,.85,"snare");if(T2.has("h"))for(let p=0;p<16;p++)p%4===2?add3(b0+p/4,"ohat",60,.1,.6,"hat"):(S2.hard||S2.brk||p%2||T2.has("s"))&&add3(b0+p/4,"hat",60,.05,p%2?.4:.55,"hat");if(last2&&(T2.has("k")||T2.has("r"))){let step3=S2.hard?8:4;for(let p=0;p<step3;p++)add3(b0+3+p/step3,p%2&&!S2.hard?"tom":"snare",52-p,.1,.55+.4*p/step3,"fill")}if(T2.has("r")){i19===0&&add3(b0,"rise",60,n2*4,.8,"fx");let st3=i19<n2/2?8:16;for(let p=0;p<st3-(last2?st3/4:0);p++)add3(b0+p*4/st3,"snare",60,.1,.3+.5*(i19+p/st3)/n2,"fill")}if(T2.has("b"))for(let p=0;p<8;p++)(S2.brk?[0,3,4,6].includes(p)||i19%2&&p===7:p%2===1||S2.hard)&&add3(b0+p/2,"bass",D3(cr2-14)<30?D3(cr2-7):D3(cr2-14),.42,.8,"bass");if(T2.has("p")&&add3(b0,"pad",[tone(0),tone(1),tone(2),tone(4)].map(x=>D3(x)).join(),3.95,.75,"pad"),T2.has("P")){for(let x of[tone(0)-7,tone(2)-7,tone(3)])add3(b0,"piano",D3(x),3,.7,"chord");for(let p=0;p<8;p++)add3(b0+p/2,"piano",D3(tone([0,2,3,4,5,4,3,2][p])),.6,.75,"lead")}if(T2.has("a"))for(let p=0;p<16;p++)add3(b0+p/4,S2.arpI,D3(tone(arpP[p]+(S2.id==="glass"&&i19%2?1:0)),S2.id==="token"?12:0),.24,p%4?.5:.65,"arp");for(let L2 of["A","B"])if(T2.has(L2)){let m=P(S2[L2][bar%4]);m.forEach((x,p)=>{if(x==null)return;let len2=1;for(;p+len2<16&&m[p+len2]==null;)len2++;let y=S2.rel?cr2+x:x;add3(b0+p/4,S2.leadI,D3(y,S2.hard?12:(S2.rel,0)),len2/4*.92,.9,"lead"),T2.has("o")&&p%4===0&&add3(b0+p/4,S2.leadI,D3(y-7),len2/4*.92,.5,"chord")})}if(T2.has("s"))for(let p of S2.hard?[.5,1.5,2.5,3.5]:[0,.75,1.5,2.5])last2&&p>=3||add3(b0+p,"stab",[tone(0),tone(1),tone(2)].map(x=>D3(x+7)).join(),.22,.5,"stab");if(T2.has("x"))for(let[q2,p]of(S2.hard?[0,.5,1,1.5,2,2.5,3]:i19%2?[2,2.5,3]:[2,3]).entries())add3(b0+p,"scr",60+q2%2,.2,.7,"scr")}}let beats=bar*4;for(let e of ev)e.k.startsWith("pad")&&(e.k+=`|${f(sp2)}`);return add3(beats,S2.kick,36,.3,1,"kick"),add3(beats,"crash",60,2,1,"crash"),ev.sort((a2,b)=>a2.b-b.b),{ev,beats,marks}}var DIFFS=[{id:"N",name:"NORMAL",c:"#5db8ff"},{id:"H",name:"HYPER",c:"#ffc21a"},{id:"A",name:"ANOTHER",c:"#ff4a2e"},{id:"X",name:"發狂",c:"#e8f0f4"}];function rng(s){return s=s>>>0||1,()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var PRI={crash:9,scr:9,lead:10,fill:8,snare:8,chord:6.5,stab:7,arp:6,kick:5,bass:4,hat:3},RULE={N:{use:["crash","lead","snare","fill"],chord:1,gap:.5,cap:4.4,jack:420,ln:1},H:{use:["crash","scr","lead","snare","fill","stab","arp","kick"],chord:2,gap:.25,cap:8.5,jack:260,ln:1},A:{use:["crash","scr","lead","snare","fill","stab","arp","kick","chord"],chord:3,gap:.125,cap:15,jack:165,ln:0},X:{use:Object.keys(PRI),chord:5,gap:.125,cap:29,jack:118,ln:0}},cache=new Map;function builtin(id2,d){let key=id2+d;if(cache.has(key))return cache.get(key);let S2=SONGS.find(s=>s.id===id2),R=RULE[d];if(!S2||!R)return null;let{ev,beats}=compose(S2),ms2=6e4/S2.bpm,lead=2e3,R0=rng(id2.length*97+d.charCodeAt(0)*31+S2.bpm),ticks2=new Map;for(let e of ev){let k=Math.round(e.b*48);(ticks2.get(k)||ticks2.set(k,[]).get(k)).push(e)}let notes=[],bgm=[],lastT=Array(8).fill(-1e9),busy2=Array(8).fill(-1e9),recent2=[],lastTick=-1e9,lastLane=4,mean=66,lnGate=-1e9;for(let k of[...ticks2.keys()].sort((a2,b)=>a2-b)){let es2=ticks2.get(k),b=k/48,t=lead+b*ms2,seen=new Set,cand=[];for(let e of es2)R.use.includes(e.tr)&&!seen.has(e.k)?(seen.add(e.k),cand.push(e)):bgm.push({t,s:e.k,v:e.v});for(cand.sort((x,y)=>PRI[y.tr]-PRI[x.tr]);recent2.length&&recent2[0]<t-1e3;)recent2.shift();let strong=k%48===0,mid=k%24===0,room=Math.floor(R.cap*(S2.heat||1)-recent2.length),lim=R.chord;d==="N"&&(lim=strong&&k%192===0?2:1),d==="H"&&!mid&&(lim=1),d==="A"&&!mid&&(lim=2),d==="X"&&!mid&&(lim=strong?5:3),b-lastTick<R.gap-.01&&(lim=0),d==="H"&&!mid&&cand[0]&&cand[0].tr!=="lead"&&cand[0].tr!=="fill"&&(lim=0),lim=Math.min(lim,Math.max(0,room));let used=new Set,n2=0;for(let e of cand){let lane=-1;if(n2<lim)if(e.tr==="crash"||e.tr==="scr")t-lastT[0]>(d==="X"?140:d==="A"?180:500)&&busy2[0]<t&&(lane=0);else{let pitched=["lead","arp","piano","chord"].includes(e.tr);pitched&&(mean+=(e.m-mean)*.16);let want2=pitched?Math.max(1,Math.min(7,4+(e.m-mean)*.3)):1+R0()*7,best2=1e9;for(let l=1;l<=7;l++){if(used.has(l)||busy2[l]>t-60)continue;let c2=Math.abs(l-want2)*(d==="X"?.55:.9)+R0()*2.6,g=t-lastT[l];g<R.jack&&(c2+=6+(R.jack-g)*.12),d==="N"&&used.size&&Math.abs(l-lastLane)<2&&(c2+=3),used.has(0)&&d!=="X"&&l<3&&(c2+=6),c2<best2&&(best2=c2,lane=l)}best2>14&&(lane=-1)}if(lane<0){bgm.push({t,s:e.k,v:e.v});continue}used.add(lane),n2++,recent2.push(t);let len2=0;R.ln&&e.tr==="lead"&&e.d>=.65&&strong&&t-lnGate>ms2*7&&(len2=Math.round(e.d*ms2),busy2[lane]=t+len2+120,lnGate=t),lastT[lane]=t+len2,lane&&(lastLane=lane),notes.push({t,y:b,lane,len:len2,y2:b+len2/ms2,s:e.k,v:e.v})}n2&&(lastTick=b)}let bars=[];for(let b=0;b<=beats;b+=4)bars.push(b);let c=finish({id:id2,d,title:S2.title,sub:S2.sub,artist:"原創曲",genre:S2.genre,hue:S2.hue,notes,bgm,bars,timing:[{t:lead,y:0,bpm:S2.bpm}],rank:3,bpm:S2.bpm});return cache.set(key,c),c}function finish(c){c.notes.sort((a2,b)=>a2.t-b.t||a2.lane-b.lane),c.notes.forEach((n2,i19)=>n2.i=i19),c.bgm.sort((a2,b)=>a2.t-b.t);let N=c.notes.length;c.total=c.total||160+(N+Math.max(0,Math.min(200,N-400)))*.16,c.end=Math.max(0,...c.notes.map(n2=>n2.t+n2.len),...c.bgm.slice(-1).map(n2=>n2.t)),c.dur=c.end+1800;let j=0,w=[];for(let i19=0;i19<N;i19++){for(;c.notes[i19].t-c.notes[j].t>1e3;)j++;w.push(i19-j+1)}return w.sort((a2,b)=>a2-b),c.peak=w[Math.floor(w.length*.97)]||0,c.nps=N/Math.max(1,(c.end-(c.notes[0]?.t||0))/1e3),c.level=c.level||autoLevel(c),c}function autoLevel(c){let p=(c.peak+c.nps*1.25)/2;return c.d==="X"?"★"+Math.max(1,Math.round((p-10)*.95)):"☆"+Math.max(1,Math.min(12,Math.round(p*.72+1)))}function yAt(c,t){let T2=c.timing,lo2=0,hi2=T2.length-1;for(;lo2<hi2;){let m=lo2+hi2+1>>1;T2[m].t<=t?lo2=m:hi2=m-1}let s=T2[lo2],v=s.y+(t-s.t)*s.bpm/6e4,nx=T2[lo2+1];return nx?Math.min(v,nx.y):v}var RANDS=["OFF","MIRROR","RANDOM","R-RANDOM","S-RANDOM"];function shuffle(c,mode,sd2){if(!mode||mode==="OFF")return c;let r=rng(sd2),map=[0,1,2,3,4,5,6,7];if(mode==="MIRROR"&&(map=[0,7,6,5,4,3,2,1]),mode==="R-RANDOM"){let k=1+Math.floor(r()*6),f=r()<.5;map=map.map(l=>l?((f?7-l:l-1)+k)%7+1:0)}if(mode==="RANDOM")for(let i19=7;i19>1;i19--){let j=1+Math.floor(r()*i19);[map[i19],map[j]]=[map[j],map[i19]]}let notes=c.notes.map(n2=>({...n2,lane:map[n2.lane]}));if(mode==="S-RANDOM"){let last2=Array(8).fill(-1e9);for(let n2 of notes){if(!n2.lane)continue;let o=[1,2,3,4,5,6,7].filter(l2=>last2[l2]<n2.t-1),far=o.filter(l2=>last2[l2]<n2.t-110),p=far.length?far:o,l=p.length?p[Math.floor(r()*p.length)]:n2.lane;n2.lane=l,last2[l]=Math.max(last2[l],n2.t+n2.len)}}return{...c,notes}}function kit(SR2){let TAU=Math.PI*2,hz=m=>440*2**((m-69)/12),seed=7,rnd=()=>(seed=seed*16807%2147483647)/10737418235e-1-1,buf=d=>new Float32Array(Math.max(64,Math.ceil(d*SR2))),tanh=Math.tanh;function saw(ph,dt){let v=2*ph-1;if(ph<dt){let x=ph/dt;v-=x+x-x*x-1}else if(ph>1-dt){let x=(ph-1)/dt;v-=x*x+x+x+1}return v}function svf(){let lo2=0,bd2=0;return(x,fc2,q2,mode=0)=>{let f=2*Math.sin(Math.PI*Math.min(fc2,9e3)/(SR2*2)),hi2;for(let i19=0;i19<2;i19++)lo2+=f*bd2,hi2=x-lo2-q2*bd2,bd2+=f*hi2;return mode===0?lo2:mode===1?hi2:bd2}}let fade=(a2,n2=200)=>{for(let i19=0;i19<n2&&i19<a2.length;i19++)a2[a2.length-1-i19]*=i19/n2;return a2},peak=(a2,p)=>{let m=1e-6;for(let v of a2)m=Math.max(m,Math.abs(v));let k=p/m;for(let i19=0;i19<a2.length;i19++)a2[i19]*=k;return a2},I={kick(){let a2=buf(.32),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p+=(47+190*Math.exp(-t*38))/SR2,a2[i19]=tanh(1.7*Math.sin(TAU*p)*Math.exp(-t*9))+(t<.004?rnd()*.4:0)}return peak(fade(a2),.95)},hkick(){let a2=buf(.3),p=0,f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p+=(52+330*Math.exp(-t*30))/SR2;let x=tanh(5.5*Math.sin(TAU*p)*Math.exp(-t*6));a2[i19]=f(x,2600,1.1)*Math.exp(-t*5)}return peak(fade(a2,900),.95)},snare(){let a2=buf(.24),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=f(rnd(),1500,1,1)*Math.exp(-t*19)*.8+Math.sin(TAU*(188*t+1.6*(1-Math.exp(-t*60))))*Math.exp(-t*24)*.75}return peak(fade(a2),.72)},clap(){let a2=buf(.26),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,e=Math.exp(-Math.max(0,t-.026)*20);t<.026&&(e=Math.exp(-(t%.0088)*260)),a2[i19]=f(rnd(),1500,.55,2)*e}return peak(fade(a2),.62)},hat(){let a2=buf(.07),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=f(rnd(),8200,1,1)*Math.exp(-t*75)}return peak(fade(a2),.3)},ohat(){let a2=buf(.22),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=f(rnd(),7200,1,1)*Math.exp(-t*15)}return peak(fade(a2),.3)},crash(){let a2=buf(1.7),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,m=0;for(let h2 of[317,421,563,797])m+=Math.sign(Math.sin(TAU*h2*7.3*t));a2[i19]=f(rnd()+m*.16,4200,1,1)*(Math.exp(-t*3)+.5*Math.exp(-t*14))}return peak(fade(a2,4e3),.42)},tom(m){let a2=buf(.28),f0=hz(m),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p+=f0*(1+1.2*Math.exp(-t*32))/SR2,a2[i19]=Math.sin(TAU*p)*Math.exp(-t*11)+rnd()*.1*Math.exp(-t*60)}return peak(fade(a2),.7)},scr(m){let a2=buf(.17),f=svf(),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2/.17,up2=m%2?t:1-t,fr3=260+1500*up2*Math.sin(Math.PI*t);p=(p+fr3/SR2)%1,a2[i19]=f(saw(p,.01)*.6+rnd()*.7,500+3600*up2,.4,2)*Math.sin(Math.PI*t)}return peak(fade(a2),.55)},rise(m,d){let a2=buf(d),f=svf();for(let i19=0;i19<a2.length;i19++){let t=i19/a2.length;a2[i19]=f(rnd(),400+7500*t*t,.35,2)*t*t}return peak(fade(a2),.32)},bass(m,d){let a2=buf(d+.05),f=svf(),f0=hz(m),dt=f0/SR2,p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p=(p+dt)%1;let g=t<d?1:Math.exp(-(t-d)*90);a2[i19]=tanh(1.4*f(saw(p,dt),140+1500*Math.exp(-t*13),.55)+.7*Math.sin(TAU*p))*g*Math.min(1,t*400)}return peak(fade(a2),.62)},acid(m,d){let a2=buf(d+.04),f=svf(),dt=hz(m)/SR2,p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;p=(p+dt)%1,a2[i19]=tanh(2.4*f(saw(p,dt),260+4200*Math.exp(-t*17),.16))*(t<d?1:Math.exp(-(t-d)*120))*Math.exp(-t*3)}return peak(fade(a2),.46)},lead(m,d){let a2=buf(d+.22),hp2=svf(),lp2=svf(),f0=hz(m),D3=[-.011,-.005,0,.0055,.0115],P3=[.1,.37,.62,.81,.23];for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,s=0;for(let k=0;k<5;k++){let dt=f0*(1+D3[k])/SR2;P3[k]=(P3[k]+dt)%1,s+=saw(P3[k],dt)}s=lp2(hp2(s,f0*.8,1,1),2600+5200*Math.exp(-t*7),.7),a2[i19]=s*Math.min(1,t*260)*(.62+.38*Math.exp(-t*9))*(t<d?1:Math.exp(-(t-d)*20))}return peak(fade(a2),.5)},pluck(m,d){let a2=buf(Math.max(.3,d)),f=svf(),f0=hz(m),p=0,q2=.4;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,dt=f0/SR2;p=(p+dt)%1,q2=(q2+dt*1.006)%1,a2[i19]=f(saw(p,dt)+saw(q2,dt),350+6200*Math.exp(-t*21),.5)*Math.exp(-t*8.5)*Math.min(1,t*900)}return peak(fade(a2),.42)},chip(m,d){let a2=buf(d+.05),f0=hz(m),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,dt=f0*(1+.004*Math.sin(TAU*6*t)*Math.min(1,t*6))/SR2;p=(p+dt)%1;let s=saw(p,dt)-saw((p+.25)%1,dt);a2[i19]=s*(.55+.45*Math.exp(-t*14))*(t<d?1:Math.exp(-(t-d)*90))*Math.min(1,t*700)}return peak(fade(a2),.36)},arp(m,d){let a2=buf(.2),f0=hz(m),p=0;for(let i19=0;i19<a2.length;i19++){let t=i19/SR2,dt=f0/SR2;p=(p+dt)%1,a2[i19]=(saw(p,dt)-saw((p+.5)%1,dt))*Math.exp(-t*19)*Math.min(1,t*900)}return peak(fade(a2),.27)},piano(m,d){let a2=buf(Math.min(2.2,d+.5)),f0=hz(m),n2=Math.min(9,Math.floor(9e3/f0)),part=[];for(let k=1;k<=n2;k++)for(let u of[1,1.0009])part.push({w:TAU*k*f0*u*Math.sqrt(1+35e-5*k*k)/SR2,g:1/k**1.35*(k%7?1:.3),d:(1.5+.55*k)*(f0/262)**.45});for(let{w,g,d:dc2}of part){let co2=2*Math.cos(w),y1=Math.sin(-w),y2=Math.sin(-2*w),e=g,de=Math.exp(-dc2/SR2);for(let i19=0;i19<a2.length;i19++){let y=co2*y1-y2;y2=y1,y1=y,a2[i19]+=y*e,e*=de}}for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=(a2[i19]+rnd()*.25*Math.exp(-t*160))*Math.min(1,t*1500)*(t<d?1:Math.exp(-(t-d)*9))}return peak(fade(a2,800),.6)},bell(m,d){let a2=buf(1.1),f0=hz(m);for(let i19=0;i19<a2.length;i19++){let t=i19/SR2;a2[i19]=Math.sin(TAU*f0*t+2.6*Math.exp(-t*7)*Math.sin(TAU*f0*3.01*t))*Math.exp(-t*4.4)}return peak(fade(a2,800),.4)}};function pad2(ms2,d,beat2){let L2=buf(d+.3),R=buf(d+.3),fl2=svf(),fr3=svf(),v=[];for(let m of ms2)for(let[c,pan]of[[-.006,.15],[.006,.85],[0,.5]])v.push({p:Math.abs(rnd()),dt:hz(m)*(1+c)/SR2,pan});for(let i19=0;i19<L2.length;i19++){let t=i19/SR2,l=0,r=0;for(let o of v){o.p=(o.p+o.dt)%1;let s=saw(o.p,o.dt);l+=s*(1-o.pan),r+=s*o.pan}let e=Math.min(1,t*9)*(t<d?1:Math.exp(-(t-d)*16))*(beat2?.22+.78*Math.min(1,t%beat2/beat2*1.7):1);L2[i19]=fl2(l,2100,.9)*e,R[i19]=fr3(r,2100,.9)*e}let k=.3/Math.max(...[L2,R].map(a2=>a2.reduce((m,x)=>Math.max(m,Math.abs(x)),1e-6)));for(let i19=0;i19<L2.length;i19++)L2[i19]*=k,R[i19]*=k;return[fade(L2),fade(R)]}function render2(key){let[n2,m,d,b]=key.split("|");if(seed=7+[...key].reduce((a2,c)=>a2+c.charCodeAt(0),0),n2==="pad")return pad2(m.split(",").map(Number),+d,+b);if(n2==="stab"){let ps2=m.split(",").map(x=>I.lead(+x,+d)),o=new Float32Array(ps2[0].length);for(let p of ps2)for(let i19=0;i19<o.length;i19++)o[i19]+=p[i19]||0;return[peak(o,.5)]}return[I[n2](+m||60,+d||.1)]}return render2}var render=kit(44100);var WIN=[[8,24,40,200],[15,30,60,200],[18,40,100,200],[21,60,120,200]],JN=["PGREAT","GREAT","GOOD","BAD","POOR","POOR"],JC=["#dff6ff","#ffd23a","#7fe08a","#c58cff","#ff5a4a","#ff5a4a"],GAUGES={EASY:{s:20,clear:80,d:g=>[1.2*g,1.2*g,.6*g,-3.2,-4.8,-1.6]},GROOVE:{s:20,clear:80,d:g=>[g,g,g/2,-4,-6,-2]},HARD:{s:100,clear:0,hard:1,d:()=>[.1,.1,.05,-6,-10,-2]},EXHARD:{s:100,clear:0,hard:1,d:()=>[.1,.1,0,-12,-20,-4]}},Session=class{constructor(chart2,o={}){this.c=chart2,this.o=o,this.n=chart2.notes.length,this.win=WIN[Math.max(0,Math.min(3,chart2.rank))],this.j=new Int8Array(this.n).fill(-1),this.cnt=[0,0,0,0,0,0],this.ex=0,this.combo=0,this.max=0,this.fast=0,this.slow=0,this.gn=o.gauge||"GROOVE",this.G=GAUGES[this.gn],this.gd=this.G.d(chart2.total/Math.max(1,this.n)),this.g=this.G.s,this.hist=[],this.lane=Array.from({length:8},()=>[]),chart2.notes.forEach(n2=>this.lane[n2.lane].push(n2)),this.ptr=Array(8).fill(0),this.hold=Array(8).fill(null),this.down=Array(8).fill(!1),this.kt=Array(8).fill(-1e9),this.ht=Array(8).fill(-1e9),this.hj=Array(8).fill(0),this.last=null,this.done=0,this.failed=!1,this.draw0=0,this.log=[],this.missPtr=0}add(n2,j,dt,t){if(n2){if(this.j[n2.i]>=0)return;this.j[n2.i]=j,this.done++}this.cnt[j]++,j<2&&(this.ex+=2-j),j<3?(this.combo++,this.max=Math.max(this.max,this.combo)):j<5&&(this.combo=0),j&&j<4&&(dt<0?this.fast++:this.slow++);let d=this.gd[j];this.G.hard&&d<0&&this.g<32&&this.gn==="HARD"&&(d*=.6),this.g=Math.max(this.G.hard?0:2,Math.min(100,this.g+d)),this.G.hard&&this.g<=0&&(this.failed=!0),n2&&j<4&&(this.ht[n2.lane]=t,this.hj[n2.lane]=j),this.last={j,dt,t},n2&&(this.log.push([n2.i,j,t,dt]),this.log.length>160&&this.log.splice(0,60))}press(l,t){this.down[l]=!0,this.kt[l]=t;let L2=this.lane[l],B2=this.win[3],p=this.ptr[l];for(;p<L2.length&&(this.j[L2[p].i]>=0||L2[p].t<t-B2);)p++;this.ptr[l]=p;let a2=L2[p];if(!a2)return L2[L2.length-1]||null;for(let q2=p+1;q2<L2.length&&a2.t<t-this.win[2];q2++)if(!(this.j[L2[q2].i]>=0))if(Math.abs(L2[q2].t-t)<=this.win[2])a2=L2[q2];else break;let dt=t-a2.t,ad2=Math.abs(dt);if(ad2>B2)return a2.t-t<1e3&&!this.hold[l]&&this.add(null,5,0,t),a2;let j=ad2<=this.win[0]?0:ad2<=this.win[1]?1:ad2<=this.win[2]?2:3;return a2.len&&j<3?(this.hold[l]={n:a2,j,dt},this.ht[l]=t,this.hj[l]=j):this.add(a2,j,dt,t),a2}release(l,t){this.down[l]=!1;let h2=this.hold[l];if(!h2)return;this.hold[l]=null;let e=h2.n.t+h2.n.len;this.add(h2.n,t<e-150?3:h2.j,h2.dt,t)}update(t){for(let l=0;l<8;l++){let h2=this.hold[l];h2&&(t>=h2.n.t+h2.n.len?(this.hold[l]=null,this.add(h2.n,h2.j,h2.dt,t)):this.ht[l]=t)}let N=this.c.notes,p=this.missPtr;for(let i19=p;i19<N.length&&N[i19].t<t-this.win[3];i19++){let n2=N[i19];this.j[i19]<0&&this.hold[n2.lane]?.n!==n2&&this.add(n2,4,0,t),i19===this.missPtr&&this.j[i19]>=0&&this.missPtr++}this.sample(t)}sample(t){(!this.ls||t-this.ls>500)&&(this.ls=t,this.hist.push(this.g))}get rate(){return this.done?this.ex/(2*this.done):0}get final(){return this.n?this.ex/(2*this.n):0}get clear(){return!this.failed&&this.done>=this.n&&this.g>=this.G.clear}get fc(){return this.cnt[3]+this.cnt[4]===0}},DJ=r=>r>=8/9?"AAA":r>=7/9?"AA":r>=6/9?"A":r>=5/9?"B":r>=4/9?"C":r>=3/9?"D":r>=2/9?"E":"F";function simulate(c,skill,seed){let r=rng(seed),ga2=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.283*r()),w=WIN[Math.min(3,c.rank)],ev=[],j=0;for(let n2 of c.notes){for(;c.notes[j].t<n2.t-1e3;)j++;let den=n2.i-j+1,strain=Math.max(0,den/skill-.55);if(r()<strain*strain*.16){ev.push([n2,4,0,n2.t+w[3]]);continue}let dt=ga2()*(9+20*strain+(skill>90?-9:0)),a2=Math.abs(dt),q2=a2<=w[0]?0:a2<=w[1]?1:a2<=w[2]?2:3;ev.push([n2,q2,dt,n2.t+dt])}return ev.sort((a2,b)=>a2[3]-b[3])}var A={ctx:null,k:0};function audioInit(){if(A.ctx)return A.ctx.resume?.()?.catch?.(()=>{}),!0;let C=window.AudioContext||window.webkitAudioContext,x;try{x=new C({latencyHint:"interactive"}),A.master=x.createGain(),A.rev=x.createGain()}catch(e){return A.err=e,A.ctx=null,!1}A.ctx=x,A.master.gain.value=.5,A.rev.gain.value=.1;try{let lim=x.createDynamicsCompressor();lim.threshold.value=-9,lim.ratio.value=8,lim.attack.value=.002,lim.release.value=.12,A.master.connect(lim).connect(x.destination)}catch(e){A.err=e,A.master.connect(x.destination)}try{let R=x.sampleRate,ir2=x.createBuffer(2,Math.round(R*1.3),R);for(let c=0;c<2;c++){let d=ir2.getChannelData(c);for(let i19=0;i19<d.length;i19++)d[i19]=(Math.random()*2-1)*(1-i19/d.length)**3.2}let cv2=x.createConvolver();cv2.buffer=ir2,A.rev.connect(cv2).connect(A.master)}catch(e){A.err=e}try{let s=x.createBufferSource();s.buffer=x.createBuffer(1,1,44100),s.connect(x.destination),s.start(),x.resume()?.catch?.(()=>{})}catch(e){A.err=e}return A.k=x.currentTime-performance.now()/1e3,clock(),!0}function clock(){if(!A.ctx)return;let k=A.ctx.currentTime-performance.now()/1e3;Math.abs(k-A.k)>.12?A.k=k:A.k=k>A.k?k:A.k+(k-A.k)*.01}var now=()=>performance.now()/1e3+A.k,latency=()=>A.ctx?.outputLatency||A.ctx?.baseLatency||0,wk=null,asked=new Map,fail=()=>{wk=!1;for(let L2 of asked.values())for(let f of L2)f(null);asked.clear()};function make(k){if(wk===null)try{let u=URL.createObjectURL(new Blob([`const r=(${kit})(${44100});onmessage=e=>{let c=null;try{c=r(e.data)}catch{}postMessage({k:e.data,c},c?c.map(x=>x.buffer):[])}`],{type:"text/javascript"}));wk=new Worker(u),wk.onmessage=e=>{let L2=asked.get(e.data.k)||[];asked.delete(e.data.k),wk.ok=1;for(let f of L2)f(e.data.c)},wk.onerror=e=>{e.preventDefault?.(),fail()},setTimeout(()=>{wk&&!wk.ok&&asked.size&&(wk.terminate(),fail())},9e3)}catch{wk=!1}return wk?new Promise(r=>{let L2=asked.get(k);if(L2)return L2.push(r);asked.set(k,[r]),wk.postMessage(k)}):Promise.resolve(null)}var Bank=class{constructor(){this.m=new Map,this.size=0,this.max=matchMedia("(pointer:coarse)").matches?6e7:2e8}add(k,c){let b=A.ctx.createBuffer(c.length,c[0].length,44100);return c.forEach((d,i19)=>b.copyToChannel(d,i19)),this.m.set(k,b),this.size+=c.length*c[0].length*4,b}get(k){return this.m.get(k)||this.add(k,render(k))}async load(keys2,prog=()=>{}){if(!A.ctx)return prog(1);keys2=[...new Set(keys2)];for(let k of keys2){let b=this.m.get(k);b&&(this.m.delete(k),this.m.set(k,b))}let need=keys2.filter(k=>!this.m.has(k)),n2=need.length,i19=0,done2=0;if(n2)for(let[k,b]of this.m){if(this.size<this.max)break;this.m.delete(k),this.size-=b.length*b.numberOfChannels*4}await Promise.all([0,1,2].map(async()=>{for(;i19<n2;){let k=need[i19++],c=await make(k);this.m.has(k)||(c?this.add(k,c):(this.get(k),await new Promise(r=>document.hidden?setTimeout(r):requestAnimationFrame(()=>setTimeout(r))))),prog(++done2/n2)}})),prog(1)}},Player=class{constructor(sess,bank2,out,startAt){this.s=sess,this.bank=bank2,this.out=out,this.t0=startAt,this.bp=0,this.kp=0,this.live=new Set,this.on=!0}time(perf){return((perf===void 0?now():perf/1e3+A.k)-this.t0)*1e3}shot(k,v,when){if(!A.ctx)return;let b=this.bank.get(k);if(!b)return;let x=A.ctx,s=x.createBufferSource(),g=x.createGain();s.buffer=b,g.gain.value=v*.55,s.connect(g).connect(this.out);let w=Math.max(x.currentTime,when);s.start(w),this.live.add(s),s.onended=()=>{this.live.delete(s),s.disconnect(),g.disconnect()}}seek(t){let B2=this.s.c.bgm,p=0;for(;p<B2.length&&B2[p].t<t-30;)p++;this.bp=p}pump(ahead=.16){let t=this.time()+ahead*1e3,B2=this.s.c.bgm;for(;this.bp<B2.length&&B2[this.bp].t<=t;){let e=B2[this.bp++];this.on&&this.shot(e.s,e.v,this.t0+e.t/1e3)}}stop(){for(let s of this.live)try{s.stop()}catch{}this.live.clear()}},Replay=class{constructor(sess,ev){this.s=sess,this.ev=ev||[],this.p=0,this.q=0,this.snap=[]}push(e){let i19=this.ev.length;for(;i19>0&&this.ev[i19-1][3]>e[3];)i19--;this.ev.splice(i19,0,e),i19<this.p&&(this.p=i19),i19<this.q&&(this.q=i19)}sound(t,pl2){for(;this.q<this.ev.length&&this.ev[this.q][3]<=t+160;){let e=this.ev[this.q++];pl2&&pl2.on&&e[1]<4&&e[3]>t-60&&e[0].s&&!e[0].snd&&pl2.shot(e[0].s,e[0].v,pl2.t0+e[3]/1e3)}}update(t){let s=this.s;for(let l=0;l<8;l++)s.down[l]=s.hold[l]?t<s.hold[l].e:t-s.kt[l]<75;for(let l=0;l<8;l++)s.hold[l]&&(t>=s.hold[l].e?s.hold[l]=null:s.ht[l]=t);for(;this.p<this.ev.length&&this.ev[this.p][3]<=t;){let e=this.ev[this.p++],n2=e[0];s.j[n2.i]>=0||(s.add(n2,e[1],e[2],e[3]),e[1]<4&&(s.kt[n2.lane]=e[3],s.down[n2.lane]=!0,n2.len&&(s.hold[n2.lane]={n:n2,e:n2.t+n2.len})))}for(;this.snap.length&&this.snap[0].p<=t;){let q2=this.snap.shift();s.ex=q2.x,s.combo=q2.c,s.g=q2.g,s.max=Math.max(s.max,q2.m||q2.c)}s.sample(t)}},NC=["#ff4a2e","#eef4f7","#2f8fff","#eef4f7","#2f8fff","#eef4f7","#2f8fff","#eef4f7"],ND=["#a01c0c","#9fb2bd","#0f4a9c","#9fb2bd","#0f4a9c","#9fb2bd","#0f4a9c","#9fb2bd"],LW=[1.75,1.08,.9,1.08,.9,1.08,.9,1.08],LS=LW.reduce((a2,b)=>a2+b),acc=0,LX=LW.map(w=>{let x=acc/LS;return acc+=w,x}),LX2=LX.map((x,l)=>l?x-LX[1]:1-LX[1]),laneX=(l,side)=>(side===2?LX2:LX)[l],laneW=l=>LW[l]/LS,laneAt=(u,side)=>{for(let l=0;l<8;l++){let a2=laneX(l,side);if(u>=a2&&u<a2+laneW(l))return l}return side===2?0:7},F='"Chakra Petch","Noto Sans TC",sans-serif';function drawField(g,x,y,w,h2,s,t,o={}){let c=s.c,u=w/300,jy=y+h2*(o.jy||.87),vis=o.vis||520,hm3=6e4/c.bpm,ppb=(jy-y)*hm3/vis,Y=yAt(c,t),lx=l=>x+laneX(l,o.side)*w,lw=l=>LW[l]/LS*w;g.save(),g.beginPath(),g.rect(x,y,w,h2),g.clip(),g.fillStyle="#07090b",g.fillRect(x,y,w,h2);for(let l=0;l<8;l++)g.fillStyle=l?l%2?"#0e1216":"#0a0d10":"#17100f",g.fillRect(lx(l),y,lw(l),h2);for(let l=0;l<8;l++){let k=s.down[l]?1:Math.max(0,1-(t-s.kt[l])/130);if(k>0){let gr2=g.createLinearGradient(0,jy,0,jy-h2*.5),a2=Math.round(k*120).toString(16).padStart(2,"0");gr2.addColorStop(0,NC[l]+a2),gr2.addColorStop(1,NC[l]+"00"),g.fillStyle=gr2,g.fillRect(lx(l),jy-h2*.5,lw(l),h2*.5)}}g.fillStyle="#ffffff14";for(let l=0;l<8;l++)lx(l)>x+1&&g.fillRect(lx(l),y,1,h2);g.fillStyle="#ffffff30";for(let b of c.bars){let py=jy-(b-Y)*ppb;if(py<y)break;py<=jy&&g.fillRect(x,py,w,1)}g.fillStyle="#ff4a2e",g.fillRect(x,jy-2*u,w,3*u);let N=c.notes,nh2=Math.max(4,8.5*u),i19=s.draw0;for(;i19<N.length&&(s.j[i19]>=0||N[i19].t+N[i19].len<t-400);)i19++;for(s.draw0=i19;i19<N.length;i19++){let n2=N[i19],py=jy-(n2.y-Y)*ppb;if(py<y-4&&n2.t>t){if(o.unsorted)continue;break}let hd2=s.hold[n2.lane]?.n===n2;if(s.j[n2.i]>=0&&!hd2)continue;py>jy&&(py=jy);let X=lx(n2.lane)+1,W=lw(n2.lane)-2;if(n2.len){let e=Math.max(y,jy-(n2.y2-Y)*ppb);e<jy&&(g.fillStyle=hd2?"#ffe9a8":NC[n2.lane]+"a0",g.fillRect(X+W*.1,e,W*.8,py-e),g.fillStyle=NC[n2.lane],g.fillRect(X,e-nh2*.5,W,nh2*.5))}n2.t<t-210&&!hd2||(g.fillStyle=ND[n2.lane],g.fillRect(X,py-nh2,W,nh2),g.fillStyle=NC[n2.lane],g.fillRect(X,py-nh2,W,nh2*.68),g.fillStyle="#ffffff90",g.fillRect(X,py-nh2,W,Math.max(1,nh2*.14)))}if(o.sud){let sh2=(jy-y)*o.sud;g.fillStyle="#15191d",g.fillRect(x,y,w,sh2),g.fillStyle="#ff4a2e",g.fillRect(x,y+sh2-2,w,2),o.big&&(g.fillStyle="#7fe08a",g.font=`600 ${14*u}px ${F}`,g.textAlign="center",g.fillText("綠數字 "+Math.round(vis*(1-o.sud)*.6),x+w/2,y+sh2-12*u))}g.globalCompositeOperation="lighter";for(let l=0;l<8;l++){let k=(t-s.ht[l])/190;if(k>=0&&k<1){let cx=lx(l)+lw(l)/2,r=lw(l)*(.55+k*.75),a2=1-k,col=s.hj[l]?"#ffb02a":"#9fe4ff",gr2=g.createRadialGradient(cx,jy,0,cx,jy,r);gr2.addColorStop(0,"#ffffff"+Math.round(a2*230).toString(16).padStart(2,"0")),gr2.addColorStop(.35,col+Math.round(a2*150).toString(16).padStart(2,"0")),gr2.addColorStop(1,col+"00"),g.fillStyle=gr2,g.fillRect(cx-r,jy-r,2*r,2*r),g.strokeStyle=col+Math.round(a2*160).toString(16).padStart(2,"0"),g.lineWidth=2*u*a2,g.beginPath(),g.arc(cx,jy,r*.8,0,7),g.stroke()}}g.globalCompositeOperation="source-over";let kh2=y+h2-jy;g.fillStyle="#101417",g.fillRect(x,jy+u,w,kh2);for(let l=0;l<8;l++){let X=lx(l)+2,W=lw(l)-4,d=s.down[l];if(l){g.fillStyle=d?l%2?"#fff":"#58aaff":l%2?"#aab7bf":"#1d3350";let H=kh2*(l%2,.5),Yk=jy+kh2*(l%2?.4:.1);g.fillRect(X,Yk+(d?2:0),W,H)}else{let r=Math.min(W/2,kh2*.42),cx=X+W/2,cy=jy+kh2*.5;g.fillStyle=d?"#ff4a2e":"#262b30",g.beginPath(),g.arc(cx,cy,r,0,7),g.fill(),g.strokeStyle="#59626a",g.lineWidth=u,g.stroke(),g.fillStyle="#0c0f11",g.beginPath(),g.arc(cx,cy,r*.3,0,7),g.fill()}}if(s.last&&t-s.last.t<700&&t>=s.last.t-50){let L2=s.last,age=(t-L2.t)/700,fy=jy-h2*.24,sc2=1+Math.max(0,.16-age)*1.2;g.save(),g.translate(x+w/2,fy),g.scale(sc2,sc2),g.globalAlpha=Math.min(1,(1-age)*3),g.textAlign="center",g.font=`700 ${31*u}px ${F}`;let tx2=JN[L2.j]+(L2.j<3&&s.combo?" "+s.combo:"");g.lineWidth=5*u,g.strokeStyle="#000b",g.strokeText(tx2,0,0),g.fillStyle=L2.j===0&&Math.floor(t/45)%2?"#8fe0ff":JC[L2.j],g.fillText(tx2,0,0),o.fs&&L2.j&&L2.j<4&&(g.font=`600 ${14*u}px ${F}`,g.fillStyle=L2.dt<0?"#5db8ff":"#ff8a5a",g.fillText(`${L2.dt<0?"FAST":"SLOW"} ${Math.abs(Math.round(L2.dt))}`,0,-34*u)),g.restore()}g.restore()}function drawGauge(g,x,y,w,h2,s){let v=Math.round(s.g/2),cl3=s.G.hard?0:s.G.clear/2,gap=w/50;for(let i19=0;i19<50;i19++){let on2=i19<v,hi2=i19>=cl3;g.fillStyle=on2?s.G.hard?s.gn==="EXHARD"?"#ffc21a":"#ff4a2e":hi2?"#ff4a2e":"#3fb6ff":hi2&&!s.G.hard?"#3a1712":"#16222b",g.fillRect(x+i19*gap,y+(hi2&&!s.G.hard?0:h2*.22),Math.max(1,gap-1.4),h2*(hi2&&!s.G.hard?1:.78))}}function fit(g,tx2,x,y,max){let s=String(tx2);if(g.measureText(s).width>max){for(;s.length>1&&g.measureText(s+"…").width>max;)s=s.slice(0,-1);s+="…"}g.fillText(s,x,y)}function drawCab(g,W,H,v,t){g.fillStyle="#05070a",g.fillRect(0,0,W,H);let s=v.s,c=s.c,fw=W*.37,R2=v.side===2;drawField(g,R2?W-fw:0,0,fw,H,s,t,{vis:560,jy:.9,unsorted:c.id==="live",side:v.side});let x=R2?W*.03:fw+W*.035,w=W-fw-W*.065;g.textAlign="left";let Y=yAt(c,Math.max(0,t)),pulse=1-(Y%1+1)%1;g.save(),g.beginPath(),g.rect(R2?0:fw,0,W-fw,H),g.clip(),g.translate((R2?0:fw)+(W-fw)*(R2?.38:.62),H*.5),g.strokeStyle=c.hue;for(let i19=0;i19<9;i19++){g.globalAlpha=(.12+.5*pulse*pulse)*(1-i19/10),g.lineWidth=2+5*pulse,g.beginPath();let r=16+i19*23+pulse*12,a2=Y*.12*(i19%2?1:-1)+i19*.5;g.arc(0,0,r,a2,a2+2.1+1.5*Math.sin(Y*.2+i19)),g.stroke()}g.restore(),g.fillStyle=c.hue,g.font=`700 ${W*.044}px ${F}`,fit(g,c.title,x,H*.11,w),g.fillStyle="#c9d4da",g.font=`500 ${W*.024}px ${F}`,fit(g,`${c.dn||""} ${c.level||""}　BPM ${Math.round(c.bpm)}`,x,H*.175,w),g.fillStyle="#fff",g.font=`700 ${W*.06}px ${F}`,g.fillText(String(s.ex).padStart(4,"0"),x,H*.73),g.fillStyle="#9db0ba",g.font=`500 ${W*.024}px ${F}`,g.fillText("EX SCORE",x,H*.61),g.textAlign="right",g.fillText("MAX COMBO",x+w,H*.61),g.fillStyle="#fff",g.font=`700 ${W*.06}px ${F}`,g.fillText(s.max,x+w,H*.73),g.textAlign="left",drawGauge(g,x,H*.8,w*.82,H*.07,s),g.fillStyle="#fff",g.font=`600 ${W*.03}px ${F}`,g.textAlign="right",g.fillText(Math.floor(s.g)+"%",x+w,H*.866),g.textAlign="left",g.fillStyle="#ffffff22",g.fillRect(x,H*.93,w,3),g.fillStyle=c.hue,g.fillRect(x,H*.93,w*Math.max(0,Math.min(1,t/c.dur)),3),g.fillStyle="#e6edf0",g.font=`600 ${W*.028}px ${F}`,fit(g,v.name,x,H*.985,w)}var canCapture=()=>!!navigator.mediaDevices?.getDisplayMedia&&!!window.RTCPeerConnection&&!/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),canLive=()=>net.kind!=="room"&&!window.claude?.use&&canCapture(),live={stream:null,on:!1,q:"mid",out:new Map,inn:new Map,video:null,thumbs:new Map,hide:new Set,onend:null,onwatch:null,max:3},QUALITY={low:{w:960,h:540,f:30,b:12e5,t:"省電 540p／30fps"},mid:{w:960,h:540,f:60,b:2e6,t:"標準 540p／60fps"},high:{w:1280,h:720,f:60,b:4e6,t:"高畫質 720p／60fps"}},mk=s=>{let v=document.createElement("video");return v.playsInline=!0,v.muted=!0,v.autoplay=!0,v.srcObject=s,v.play().catch(()=>{}),v};async function capture(full,noAudio){let Q=QUALITY[live.q],s=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:full?"monitor":"window",frameRate:{ideal:Q.f,max:Q.f},width:{max:Q.w},height:{max:Q.h}},audio:noAudio?!1:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},monitorTypeSurfaces:full?"include":"exclude",surfaceSwitching:"include",selfBrowserSurface:"exclude",systemAudio:"include",windowAudio:"window"});live.stream?.getTracks().forEach(t=>t.stop()),live.stream=s;let v=s.getVideoTracks()[0];return v.contentHint="motion",v.onended=()=>{let was3=live.on;stopLive(),live.onend?.(was3)},live.video=mk(s),s}function publish(){live.on=!0,net.set({live:1}),rate(),clearInterval(live.tm),live.tm=setInterval(thumb,3500),setTimeout(thumb,400)}function stopLive(){clearInterval(live.tm),live.on=!1,live.stream?.getTracks().forEach(t=>{t.onended=null,t.stop()}),live.stream=null,live.video=null,live.out.forEach(o=>o.pc.close()),live.out.clear(),net.set({live:null})}var rate=()=>{let t=live.stream?.getVideoTracks()[0];if(!t)return;let Q=QUALITY[live.q],f=live.out.size?Q.f:live.need?.()?30:1;live.fps!==f&&(live.fps=f,t.applyConstraints({frameRate:{ideal:f,max:f},width:{max:Q.w},height:{max:Q.h}}).catch(()=>{}))},tc=document.createElement("canvas");function snap(){let v=live.video;return!live.on||!v?.videoWidth?"":(tc.width=224,tc.height=Math.round(224*v.videoHeight/v.videoWidth),tc.getContext("2d").drawImage(v,0,0,tc.width,tc.height),tc.toDataURL("image/jpeg",.45))}var retune=()=>rate();function thumb(){if(rate(),net.peers.size){let d=snap();d&&net.cast({k:"th",d})}}function gotThumb(id2,d){if(live.hide.has(id2)||typeof d!="string"||d.length>6e4||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d))return;let im2=new Image;im2.onload=()=>{im2.naturalWidth<=480&&im2.naturalHeight<=640&&live.thumbs.set(id2,im2)},im2.src=d}function want(id2){if(!(live.inn.has(id2)||!window.RTCPeerConnection||live.hide.has(id2))){if(id2.startsWith("s:")){live.inn.set(id2,{slow:1,err:"雙方網路不能直接連線，畫面改成每 8 秒更新一張",at:performance.now()});return}live.inn.set(id2,{pc:null,video:null,at:performance.now()}),net.signal(id2,{k:"want"})}}function drop(id2){let c=live.inn.get(id2);c&&(live.inn.delete(id2),c.pc?.close(),c.node?.disconnect(),c.video&&(c.video.remove(),c.video.srcObject=null),net.signal(id2,{k:"bye"}))}var forgetPeer=id2=>{live.out.get(id2)?.pc.close(),live.out.delete(id2),drop(id2),live.thumbs.delete(id2),rate()},warm=(sdp,k)=>{for(let[,p]of sdp.matchAll(/a=rtpmap:(\d+) (?:VP8|VP9|H264|AV1)\/90000/g)){let f=new RegExp("(a=fmtp:"+p+" [^\\r\\n]*)");sdp=f.test(sdp)?sdp.replace(f,"$1;x-google-start-bitrate="+k):sdp.replace(new RegExp("(a=rtpmap:"+p+" [^\\r\\n]*\\r\\n)"),"$1a=fmtp:"+p+" x-google-start-bitrate="+k+`\r
`)}return sdp},h264=pc2=>{let a2=RTCRtpSender.getCapabilities?.("video")?.codecs||[],h2=a2.filter(c=>/h264/i.test(c.mimeType));if(h2.length){for(let t of pc2.getTransceivers())if(t.sender.track?.kind==="video")try{t.setCodecPreferences([...h2,...a2.filter(c=>!h2.includes(c))])}catch{}}},same=(id2,pc2)=>live.out.get(id2)?.pc===pc2;net.sig=async(from2,d)=>{if(!(!d||typeof d!="object"))try{if(d.k==="want"){if(!live.on||live.hide.has(from2))return net.signal(from2,{k:"no"});if(live.out.size>=live.max&&!live.out.has(from2))return net.signal(from2,{k:"full",n:live.max});if(Date.now()-(live.out.get(from2)?.at||0)<800)return;live.out.get(from2)?.pc.close();let pc2=new RTCPeerConnection(ICE),Q=QUALITY[live.q];live.out.set(from2,{pc:pc2,at:Date.now()}),rate(),live.stream.getTracks().forEach(t=>pc2.addTrack(t,live.stream)),pc2.onicecandidate=e=>e.candidate&&net.signal(from2,{k:"ice",c:e.candidate.toJSON(),r:0}),pc2.onconnectionstatechange=()=>{/failed|closed/.test(pc2.connectionState)&&same(from2,pc2)&&(live.out.delete(from2),pc2.close(),rate())};for(let s of pc2.getSenders()){let p=s.getParameters();p.encodings?.length||(p.encodings=[{}]),s.track.kind==="video"?(p.encodings[0].maxBitrate=live.out.size>2?Q.b*.75:Q.b,p.encodings[0].maxFramerate=Q.f,p.degradationPreference="maintain-framerate"):p.encodings[0].maxBitrate=128e3,s.setParameters(p).catch(()=>{})}h264(pc2);let o=await pc2.createOffer();o.sdp=o.sdp.replace(/useinbandfec=1/g,"useinbandfec=1;stereo=1;sprop-stereo=1"),await pc2.setLocalDescription(o),net.signal(from2,{k:"offer",s:{type:"offer",sdp:pc2.localDescription.sdp}}),live.onwatch?.(from2)}else if(d.k==="offer"){let c=live.inn.get(from2);if(!c)return;c.pc?.close();let pc2=c.pc=new RTCPeerConnection(ICE);pc2.ontrack=e=>{c.video||(c.stream=e.streams[0],c.video=mk(e.streams[0]))},pc2.onicecandidate=e=>e.candidate&&net.signal(from2,{k:"ice",c:e.candidate.toJSON(),r:1}),pc2.onconnectionstatechange=()=>{pc2.connectionState==="failed"&&(c.err="連不上對方。換個網路再試，例如手機改用 Wi-Fi")},await pc2.setRemoteDescription(d.s);let a2=await pc2.createAnswer();a2.sdp=a2.sdp.replace(/useinbandfec=1/g,"useinbandfec=1;stereo=1"),await pc2.setLocalDescription(a2),net.signal(from2,{k:"answer",s:{type:"answer",sdp:pc2.localDescription.sdp}});for(let i19 of c.ice||[])pc2.addIceCandidate(i19).catch(()=>{});c.ice=null}else if(d.k==="answer"){let o=live.out.get(from2);if(o){await o.pc.setRemoteDescription({type:"answer",sdp:warm(String(d.s?.sdp||""),Math.round(QUALITY[live.q].b*.8/1e3))});for(let i19 of o.ice||[])o.pc.addIceCandidate(i19).catch(()=>{});o.ice=null}}else if(d.k==="ice"){let o=d.r?live.out.get(from2):live.inn.get(from2);if(!o)return;o.pc?.remoteDescription?await o.pc.addIceCandidate(d.c):(o.ice||=[]).push(d.c)}else if(d.k==="bye"){let o=live.out.get(from2);o&&(o.pc.close(),live.out.delete(from2),rate())}else if(d.k==="full"){let c=live.inn.get(from2);c&&(c.err=`觀眾已滿（${Math.min(9,d.n|0)||3} 人），先看縮圖`)}else if(d.k==="no"){let c=live.inn.get(from2);c&&(c.err="目前沒有在直播")}}catch(e){console.warn("live",e)}};async function frames(track2,on2){if(window.MediaStreamTrackProcessor){let r=new MediaStreamTrackProcessor({track:track2,maxBufferSize:2}).readable.getReader();try{for(;;){let{value:f,done:done2}=await r.read();if(done2)return;let go3=!0;try{go3=on2(f,f.displayWidth,f.displayHeight,f.timestamp/1e3)}finally{f.close()}if(go3===!1){r.cancel().catch(()=>{});return}}}catch(e){console.warn("frames",e)}return}let v=mk(new MediaStream([track2])),last2=-1,h2=setInterval(()=>{if(track2.readyState==="ended")return clearInterval(h2);!v.videoWidth||v.currentTime===last2||(last2=v.currentTime,on2(v,v.videoWidth,v.videoHeight,last2*1e3)===!1&&(clearInterval(h2),v.srcObject=null))},30)}function workerMain(self2=globalThis){let u8d=new TextDecoder("utf-8",{fatal:!0}),sj=new TextDecoder("shift_jis"),text=b=>{try{return u8d.decode(b)}catch{return sj.decode(b)}},sleep=t=>new Promise(r=>setTimeout(r,t));class DB{constructor(buf){if(this.u=new Uint8Array(buf),this.v=new DataView(buf),buf.byteLength<512||String.fromCharCode(...this.u.subarray(0,15))!=="SQLite format 3")throw new Error("不是資料庫檔");let p=this.v.getUint16(16);this.ps=p===1?65536:p,this.us=this.ps-this.u[20],this.n=Math.floor(buf.byteLength/this.ps),this.enc=this.v.getUint32(56)||1,this.o=0,this.t={};for(let r of this.rows(1,[0,1,3,4]))r[0]==="table"&&(this.t[r[1]]={root:r[3],cols:cols(r[4])})}vi(o){let x=0;for(let i19=0;i19<8;i19++){let b=this.u[o+i19];if(x=x*128+(b&127),b<128)return this.o=o+i19+1,x}return this.o=o+9,x*256+this.u[o+8]}str(b){return this.enc===1?text(b):new TextDecoder(this.enc===2?"utf-16le":"utf-16be").decode(b)}*rows(root,want2,minRow=-1/0){let st3=[root],max=Math.max(...want2),hop=this.n+5,guard=0;for(;st3.length;){let pg2=st3.pop();if(pg2<1||pg2>this.n||guard++>hop)throw new Error("資料庫內容不完整");let base2=(pg2-1)*this.ps,h2=base2+(pg2===1?100:0),ty=this.u[h2],n2=this.v.getUint16(h2+3);if(ty===5){st3.push(this.v.getUint32(h2+8));for(let i19=n2-1;i19>=0;i19--)st3.push(this.v.getUint32(base2+this.v.getUint16(h2+12+i19*2)));continue}if(ty!==13)throw new Error("資料庫內容不完整");for(let i19=0;i19<n2;i19++){let c=base2+this.v.getUint16(h2+8+i19*2),P3=this.vi(c),id2=this.vi(this.o);if(id2<=minRow)continue;let d=this.payload(this.o,P3),u=d.u,q2=d.o,sv=this.u;this.u=u;let hl2=this.vi(q2),hp2=this.o,bp2=q2+hl2,he2=q2+hl2,out=[];out.id=id2;for(let k=0;hp2<he2&&k<=max;k++){let s=this.vi(hp2);hp2=this.o;let len2=s<5?s:s===5?6:s<8?8:s<12?0:s-12>>1;if(want2.includes(k)){let val=null;if(s>=13&&s%2)val=this.str2(u.subarray(bp2,bp2+len2));else if(s>=12)val=u.slice(bp2,bp2+len2);else if(s===8)val=0;else if(s===9)val=1;else if(s===7)val=new DataView(u.buffer,u.byteOffset+bp2,8).getFloat64(0);else if(s>0){val=u[bp2]>127?u[bp2]-256:u[bp2];for(let j=1;j<len2;j++)val=val*256+u[bp2+j]}out[k]=val}bp2+=len2}this.u=sv,yield out}}}str2(b){return this.str(b)}payload(o,P3){let U=this.us,X=U-35;if(P3<=X)return{u:this.u,o};let M=Math.floor((U-12)*32/255)-23,K=M+(P3-M)%(U-4),L3=K<=X?K:M,r=new Uint8Array(P3);r.set(this.u.subarray(o,o+L3));let nx=this.v.getUint32(o+L3),at=L3,g=0;for(;nx&&at<P3;){if(nx>this.n||g++>this.n)throw new Error("資料庫內容不完整");let b=(nx-1)*this.ps,k=Math.min(U-4,P3-at);r.set(this.u.subarray(b+4,b+4+k),at),at+=k,nx=this.v.getUint32(b)}if(at<P3)throw new Error("資料庫內容不完整");return{u:r,o:0}}*q(table,names,minRow){let t=this.t[table];if(!t)return;let ix=names.map(n2=>t.cols.indexOf(n2)),want2=ix.filter(i19=>i19>=0);for(let r of this.rows(t.root,want2,minRow)){let o={rowid:r.id};names.forEach((n2,i19)=>o[n2]=ix[i19]<0?null:r[ix[i19]]??null),yield o}}}function cols(sql){let a2=sql.indexOf("("),out=[],d=0,cur2="",q2="";for(let i19=a2+1;i19<sql.length;i19++){let c=sql[i19];if(q2){cur2+=c,c===q2&&(q2="");continue}if(c==="["?q2="]":(c==="'"||c==='"'||c==="`")&&(q2=c),c==="("&&d++,c===")"){if(!d){out.push(cur2);break}d--}c===","&&!d?(out.push(cur2),cur2=""):cur2+=c}return out.map(s=>s.trim()).filter(s=>s&&!/^(primary\s+key|unique|check|foreign|constraint)\b/i.test(s)).map(s=>(/^(?:\[([^\]]+)\]|"([^"]+)"|`([^`]+)`|'([^']+)'|([^\s(]+))/.exec(s)||[]).slice(1).find(Boolean)||s)}let sub2=async(d,...p)=>{try{for(let x of p)d=await d.getDirectoryHandle(x);return d}catch{return null}},file=async(d,n2)=>{try{return await d.getFileHandle(n2)}catch{return null}},split=p=>String(p||"").replace(/\\/g,"/").split("/").filter(x=>x&&x!==".");async function rel2(root,path2){let p=split(path2),n2=p.pop();if(!n2||p.includes("..")||/^[a-z]:$/i.test(p[0]||""))return null;let d=p.length?await sub2(root,...p):root;return d?file(d,n2):null}async function stable(dir,h2,tries=25){for(let i19=0;i19<tries;i19++){try{if(!(dir&&await file(dir,h2.name+"-journal"))){let a2=await h2.getFile(),c0=await cc2(a2),b=await a2.arrayBuffer(),e=await h2.getFile(),c1=await cc2(e);if(c0===c1&&e.size===b.byteLength&&!(dir&&await file(dir,h2.name+"-journal")))return{buf:b,cc:c0}}}catch(e){if(e.name==="NotAllowedError")throw e}await sleep(60+i19*20)}return null}let cc2=async f=>{let b=new DataView(await f.slice(24,28).arrayBuffer());return(b.byteLength===4?b.getUint32(0):0)+":"+f.size};async function gunzip(bytes){return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}let b642=s=>{let t=atob(s.replace(/-/g,"+").replace(/_/g,"/").replace(/[^A-Za-z0-9+/]/g,"")),u=new Uint8Array(t.length);for(let i19=0;i19<t.length;i19++)u[i19]=t.charCodeAt(i19);return u},BINS=60,SC2=["sha256","mode","clear","epg","lpg","egr","lgr","egd","lgd","ebd","lbd","epr","lpr","ems","lms","notes","combo","minbp","playcount","ghost","option","date"];async function attempt(r,light){let n2=k=>+r[k]||0,pg2=n2("epg")+n2("lpg"),gr2=n2("egr")+n2("lgr"),gd2=n2("egd")+n2("lgd"),bd2=n2("ebd")+n2("lbd"),pr2=n2("epr")+n2("lpr"),past=pg2+gr2+gd2+bd2+pr2,notes=n2("notes"),g=null;if(r.ghost&&(!light||!notes))try{g=await gunzip(b642(r.ghost))}catch{}notes||(notes=g?.length||past);let mb=n2("minbp"),ms2=n2("ems")+n2("lms"),f=notes-(mb-bd2-pr2-ms2);past=mb<1e6&&f>=0&&f<=notes&&r.minbp!=null?f:Math.min(past,notes);let a2={sha:r.sha256,mode:n2("mode"),clear:n2("clear"),ex:pg2*2+gr2,notes,past,combo:n2("combo"),bp:Math.min(n2("minbp"),1e6),pc:n2("playcount"),opt:n2("option")%10,date:n2("date"),pg:pg2,gr:gr2,gd:gd2,bd:bd2,pr:pr2,bar:""};return g&&g.length&&(a2.bar=bars(g,notes,past)),a2}function bars(g,notes,past){let s="";for(let i19=0;i19<BINS;i19++){let a2=Math.floor(i19*notes/BINS),b=Math.max(a2+1,Math.floor((i19+1)*notes/BINS));if(a2>=past){s+="9";continue}let m=0,c=0;for(let k=a2;k<Math.min(b,past,g.length);k++)c++,g[k]>=3&&m++;s+=c?Math.min(8,Math.round(m/c*20)):"0"}return s}let S2=null,stop=!1,post=(t,o={})=>self2.postMessage({t,...o});async function locate(root){let kids=[];for await(let[n2,h2]of root.entries())h2.kind==="directory"&&kids.length<60&&kids.push(h2);for(let d of[root,...kids]){if(await file(d,"songdata.db")||await sub2(d,"player")&&await file(d,"config_sys.json"))return{kind:"oraja",root:d};let l=await sub2(d,"LR2files","Database")||(d.name.toLowerCase()==="database"&&await sub2(d,"Score")?d:null)||(d.name.toLowerCase()==="lr2files"?await sub2(d,"Database"):null);if(l&&await sub2(l,"Score"))return{kind:"lr2",root:d,db:l}}return null}async function open(root){stop=!1;let f=await locate(root);if(!f)return post("err",{m:"這個資料夾裡找不到 songdata.db 或 LR2files。請選播放器的主資料夾，就是放執行檔的那一層。"});S2={...f,songs:new Map,tbl:new Map,cn:new Map,miss:new Set,lamps:{},last:"",row:-1,date:0},post("step",{m:"找到 "+(f.kind==="oraja"?"beatoraja 系列":"LR2")+"，讀取曲目清單"}),f.kind==="oraja"?await openOraja():await openLR2()}async function library(tries){let h2=S2.songH;if(!h2||await cc2(await h2.getFile())===S2.sc)return!1;let b=await stable(S2.root,h2,tries);if(!b)return!1;S2.sc=b.cc;for(let r of new DB(b.buf).q("song",["sha256","md5","title","subtitle","artist","level","difficulty","mode","notes","length","maxbpm"]))r.sha256&&S2.songs.set(r.sha256,[r.title||"",r.subtitle||"",r.artist||"",r.level|0,r.difficulty|0,r.md5||"",r.mode|0,r.notes|0,r.length|0]);return!0}async function patch(){let fix={},n2=0;for(let sha of S2.miss){let i19=info(sha);i19.title&&(fix[sha]=i19,n2++,S2.miss.delete(sha))}n2&&post("fix",{fix,songs:S2.songs.size})}let HX=/^[0-9a-f]+$/i;async function courses(first){if(!S2.sf)return[];let b=await stable(S2.me,S2.sf,first?25:8);if(!b)return[];S2.sfc=b.cc;let out=[],base2=!S2.crs;S2.crs||=new Map;for(let r of new DB(b.buf).q("score",["sha256","mode","clear","playcount","clearcount","notes","date"])){let h2=r.sha256;if(!h2)continue;if(h2.length===64){if(first){let k2=h2+"|"+(r.mode|0);S2.lamps[k2]=Math.max(S2.lamps[k2]||0,r.clear|0)}continue}if(h2.length<128||h2.length%64||h2.length>640||!HX.test(h2))continue;let k=h2+"|"+(r.mode|0),o=S2.crs.get(k),n2=[r.playcount|0,r.clearcount|0,r.clear|0];if(S2.crs.set(k,n2),base2||o&&n2[0]<=o[0])continue;let pass=n2[1]>(o?o[1]:0),ids=h2.match(/.{64}/g),md3=ids.map(x=>(S2.songs.get(x)?.[5]||"").toLowerCase()).join();out.push({course:1,sha:"c"+h2,mode:r.mode|0,clear:pass?n2[2]>(o?o[2]:0)?n2[2]:5:1,ex:-1,notes:r.notes|0,past:-1,combo:-1,bp:-1,pc:n2[0],cn:n2[1],oc:o?o[2]:0,opt:0,date:r.date|0,bar:"",title:S2.cn.get(ids.join().toLowerCase())||S2.cn.get(md3)||`段位（${ids.length} 首）`,artist:"",lv:["段位"],lv0:0})}return out}let crs=list=>{for(let c of[].concat(list||[])){let L3=c?.hash||c?.charts;if(!(!c?.name||!Array.isArray(L3)||L3.length<2))for(let f of["sha256","md5"]){let k=L3.map(s=>String(s?.[f]||"").toLowerCase());k.every(Boolean)&&S2.cn.size<4e3&&S2.cn.set(k.join(),String(c.name).slice(0,60))}}};async function openOraja(){let R=S2.root,cfg2={},c=await file(R,"config_sys.json")||await file(R,"config.json");if(c)try{cfg2=JSON.parse(await(await c.getFile()).text())}catch{}let songs=await rel2(R,cfg2.songpath||"songdata.db")||await file(R,"songdata.db");S2.songH=songs,await library(),S2.cfgH=c,S2.cfgT=c?(await c.getFile()).lastModified:0,post("step",{m:`${S2.songs.size} 張譜面，讀取難易度表`}),await tables(await sub2(R,...split(cfg2.tablepath||"table"))),await defaults(await sub2(R,"course"));let pd2=await sub2(R,...split(cfg2.playerpath||"player")),me=null,name2=cfg2.playername;if(pd2&&(me=name2?await sub2(pd2,name2):null,!me||!await file(me,"score.db"))){let best2=-1;for await(let[,h2]of pd2.entries())if(h2.kind==="directory"){let x=await file(h2,"scoredatalog.db")||await file(h2,"score.db");if(x){let m=(await x.getFile()).lastModified;m>best2&&(best2=m,me=h2)}}}if(!me)return post("err",{m:"找到播放器了，但沒有玩家成績資料夾（player）。先用播放器打過一首再試一次。"});if(S2.me=me,S2.pname=name2,S2.log=await file(me,"scoredatalog.db"),!S2.log)return post("err",{m:"這個版本沒有每一把的紀錄（scoredatalog.db）。請更新 beatoraja 到 0.8.6 以上，或用 LR2oraja Endless Dream。"});S2.slog=await file(me,"scorelog.db"),S2.ups=new Map,S2.lrow=-1/0,S2.sf=await file(me,"score.db"),await courses(!0);let my=S2,all;for(;!(all=await fresh2(!0));)if(post("step",{m:"播放器正在寫入成績，等它寫完"}),await sleep(1e3),stop||S2!==my)return;post("ready",{kind:"oraja",player:me.name,songs:S2.songs.size,tables:S2.tn||0,hist:all,lamps:S2.lamps}),S2.xml=await file(R,"beatoraja_log.xml"),S2.xml&&(S2.off=(await S2.xml.getFile()).size),loop2()}async function tables(dir){if(!dir)return;S2.tn=0;let T2=[];for await(let[n2,h2]of dir.entries())h2.kind==="file"&&/\.(bmt|json)$/i.test(n2)&&T2.length<80&&T2.push(h2);for(let h2 of T2)try{let f=await h2.getFile();if(f.size>3e7)continue;let u=new Uint8Array(await f.arrayBuffer());u[0]===31&&u[1]===139&&(u=await gunzip(u));let j=JSON.parse(text(u));if(crs(j.course),!j.folder)continue;S2.tn++;for(let fo2 of j.folder)for(let s of fo2.songs||[])for(let k of[s.md5,s.sha256])if(k){let K=String(k).toLowerCase(),L3=S2.tbl.get(K)||[];L3.length<4&&!L3.includes(fo2.name)&&(L3.push(String(fo2.name).slice(0,12)),S2.tbl.set(K,L3))}}catch{}}async function defaults(dir){if(dir){for await(let[n2,h2]of dir.entries())if(h2.kind==="file"&&/\.json$/i.test(n2))try{crs(JSON.parse(await(await h2.getFile()).text()))}catch{}}}let rank=s=>{let i19=["★","st","sl","▼","▽","δ","☆"].findIndex(x=>s.startsWith(x));return i19<0?9:i19};function info(sha){let s=S2.songs.get(sha),lv2=[...new Set([...S2.tbl.get(sha)||[],...s&&s[5]?S2.tbl.get(s[5].toLowerCase())||[]:[]])].sort((a2,b)=>rank(a2)-rank(b));return{title:s?(s[0]+(s[1]?" "+s[1]:"")).trim():"",artist:s?s[2]:"",lv:lv2.slice(0,2),lv0:s?s[3]:0,md5:s?s[5]:"",len:s?s[8]:0,keys:s?s[6]:0}}async function updates(){if(!S2.slog)return;let b=await stable(S2.me,S2.slog);if(!b)return!1;if(b.cc===S2.lcc)return;S2.lcc=b.cc;let d=new DB(b.buf),take=min=>{let c=0,top=0;for(let r of d.q("scorelog",["sha256","mode","clear","oldclear","score","oldscore","minbp","oldminbp","date"],min))c++,r.rowid>top&&(top=r.rowid),r.sha256?.length===64&&S2.ups.set(`${r.sha256}|${r.mode|0}|${r.date}`,[r.oldclear|0,r.clear|0,r.oldscore|0,r.score|0,r.oldminbp,r.minbp]);return c&&(S2.lrow=top),c};!take(S2.lrow)&&S2.lrow>-1/0&&take(-1/0)}async function fresh2(first){let b=await stable(S2.me,S2.log);if(!b)return null;if(b.cc===S2.last)return[];let d=new DB(b.buf),all=[...d.q("scoredatalog",SC2,first?-1/0:S2.row)],top=0;for(let r of all)r.rowid>top&&(top=r.rowid);let use=all;if(!first&&!all.length){let mx=0,re=[];for(let r of d.q("scoredatalog",SC2))r.rowid>mx&&(mx=r.rowid),(r.date|0)>S2.date&&re.push(r);mx<S2.row&&(use=re,top=mx,S2.row=0)}S2.last=b.cc,S2.row=Math.max(first?0:S2.row,top),use=use.filter(r=>r.sha256?.length===64).sort((x,y)=>(x.date||0)-(y.date||0));for(let r of use)(r.date|0)>S2.date&&(S2.date=r.date|0);let known=!use.length||await updates()!==!1,res=[];use.length>5e4&&(use=use.slice(-5e4));for(let i19=0;i19<use.length;i19++){let r=use[i19],a2=await attempt(r,use.length-i19>4e3);Object.assign(a2,info(a2.sha)),S2.slog&&known&&(a2.u=S2.ups.get(`${a2.sha}|${a2.mode}|${a2.date}`)||0),res.push(a2)}if(!first&&res.some(a2=>!a2.title)&&await library(8))for(let a2 of res)Object.assign(a2,info(a2.sha));for(let a2 of res)a2.title||S2.miss.add(a2.sha);return res}async function loop2(){let i19=0;stop=!1;let my=S2;for(;!stop&&S2===my;){await sleep(250),i19++;try{if(S2.xml&&await tail(),i19%4===0){let f=await S2.log.getFile();if(await cc2(f)!==S2.last){let n2=await fresh2(!1)||[];for(let a2 of n2)a2.clear||(S2.crsT=Date.now()+9e5),post("play",{a:a2})}}if(i19%4===2&&S2.sf&&Date.now()<(S2.crsT||0)&&await cc2(await S2.sf.getFile())!==S2.sfc)for(let a2 of await courses(!1))post("play",{a:a2});if(i19%20===0&&(S2.miss.size||!S2.sc)&&await library(3)&&await patch(),i19%20===10&&S2.cfgH){let f=await S2.cfgH.getFile();if(f.lastModified!==S2.cfgT){S2.cfgT=f.lastModified;let n2=null;try{n2=JSON.parse(await f.text()).playername}catch{}if(n2&&n2!==S2.pname){let R=S2.root;stop=!0,setTimeout(()=>open(R).catch(e=>post("err",{m:"讀取失敗："+e.message})));return}}}}catch(e){if(e.name==="NotAllowedError"){post("lost");return}e.name==="NotFoundError"&&i19%20===0&&(S2.log=await file(S2.me,"scoredatalog.db")||S2.log)}}}async function tail(){let f=await S2.xml.getFile();if(f.size<S2.off&&(S2.off=0),f.size===S2.off)return;let from2=Math.max(S2.off,f.size-65536),u=new Uint8Array(await f.slice(from2).arrayBuffer());S2.off=f.size;let s=S2.rest||"";for(let i19=0;i19<u.length;i19++)s+=String.fromCharCode(u[i19]);let re=/STATE_(READY|PLAY|FAILED|FINISHED|ABORTED)/g,m,e=0;for(;m=re.exec(s);)post("state",{s:m[1],at:Date.now()}),e=re.lastIndex;S2.rest=s.slice(Math.max(e,s.length-24))}async function library2(tries){let h2=S2.songH;if(!h2||await cc2(await h2.getFile())===S2.sc)return!1;let b=await stable(S2.db,h2,tries);if(!b)return!1;S2.sc=b.cc;for(let r of new DB(b.buf).q("song",["hash","title","subtitle","artist","level","difficulty","mode","karinotes","exlevel"]))r.hash&&(S2.songs.set(r.hash,[r.title||"",r.subtitle||"",r.artist||"",r.level|0,r.difficulty|0,r.hash,r.mode|0,r.karinotes|0,0]),r.exlevel>0&&S2.tbl.set(r.hash,["★"+r.exlevel]));return!0}async function openLR2(){S2.songH=await file(S2.db,"song.db"),await library2(),S2.me=await sub2(S2.db,"Score");let best2=-1;for await(let[n2,h2]of S2.me.entries())if(h2.kind==="file"&&/\.db$/i.test(n2)){let m=(await h2.getFile()).lastModified;m>best2&&(best2=m,S2.log=h2)}if(!S2.log)return post("err",{m:"找到 LR2 了，但沒有玩家成績檔。"});S2.snap=new Map,await lr2(!0),post("ready",{kind:"lr2",player:S2.log.name.replace(/\.db$/i,""),songs:S2.songs.size,tables:0,hist:[],lamps:S2.lamps}),stop=!1;let my=S2;for(;!stop&&S2===my;){await sleep(1e3);try{if(await cc2(await S2.log.getFile())!==S2.last){let n2=await lr2(!1);if(n2.some(a2=>!a2.title)&&await library2(8))for(let a2 of n2)Object.assign(a2,info(a2.sha));for(let a2 of n2)post("play",{a:a2})}}catch(e){if(e.name==="NotAllowedError"){post("lost");return}}}}let L2=[0,1,4,5,6,8];async function lr2(first){let b=await stable(S2.me,S2.log);if(!b||b.cc===S2.last)return[];S2.last=b.cc;let d=new DB(b.buf),out=[];for(let r of d.q("score",["hash","clear","perfect","great","good","bad","poor","totalnotes","maxcombo","minbp","playcount","clearcount","failcount"])){if(!r.hash||r.hash.length>64)continue;let o=S2.snap.get(r.hash),n2=[r.clear|0,r.playcount|0,r.clearcount|0,(r.perfect|0)*2+(r.great|0),r.minbp|0];if(S2.snap.set(r.hash,n2),first&&(S2.lamps[r.hash+"|0"]=L2[n2[0]]||0),first||o&&n2[1]<=o[1])continue;let pass=n2[2]>(o?o[2]:0),lamp=pass&&n2[0]>(o?o[0]:0);out.push({lr2:1,sha:r.hash,mode:0,clear:pass?lamp?L2[n2[0]]||4:5:1,plain:pass&&!lamp?1:0,ex:!o||n2[3]>o[3]?n2[3]:-1,notes:r.totalnotes|0,past:-1,combo:-1,bp:!o||n2[4]!==o[4]?n2[4]:-1,pc:n2[1],opt:0,date:Math.floor(Date.now()/1e3),bar:"",oc:o&&L2[o[0]]||0,u:o?[L2[o[0]]||0,L2[n2[0]]||0,o[3],n2[3],o[4],n2[4]]:void 0,...info(r.hash)})}return out}self2.onmessage=async e=>{let m=e.data;try{if(m.t==="open")await open(m.dir);else if(m.t==="stop")stop=!0;else if(m.t==="test"){let d=new DB(m.buf);self2.postMessage({t:"test",rows:[...d.q(m.table,m.cols)]})}}catch(x){post("err",{m:x.name==="NotAllowedError"?"沒有取得讀取權限，請再按一次並選「允許」。":"讀取失敗："+(x.message||x.name)})}},typeof globalThis.__KH_TEST=="object"&&Object.assign(globalThis.__KH_TEST,{DB,attempt,bars,gunzip,b64:b642,cols,SC:SC2})}var LAMP=["段位單曲","FAILED","ASSIST","L-ASSIST","EASY","NORMAL","HARD","EX-HARD","FULL COMBO","PERFECT","MAX"],LCOL=["#7d8a92","#8b3a2e","#a45bd6","#c58cff","#4fc46a","#3fa9ff","#ff4a2e","#ffc21a","#8fe0ff","#ffe9a8","#ffffff"],track={on:!1,kind:"",player:"",info:null,plays:[],state:"off",since:0,starts:0,quick:0,from:0,onplay:null,onstate:null,onstatus:null,msg:"",saved:null},canTrack=()=>typeof window.showDirectoryPicker=="function"||"getAsFileSystemHandle"in(window.DataTransferItem?.prototype||{}),wk2=null,lamps={},best=new Map,pend=0,wait=null,ck=a2=>`${a2.sha}|${a2.mode||0}`,lampOf=a2=>a2.plain?a2.oc||0:a2.clear,dbp=null,idb=()=>dbp||=new Promise((ok,no2)=>{let r=indexedDB.open("keyhall",1);r.onupgradeneeded=()=>{r.result.createObjectStore("kv"),r.result.createObjectStore("plays")},r.onsuccess=()=>ok(r.result),r.onerror=()=>no2(r.error)}),tx=async(st3,mode,f)=>{try{let d=await idb();return await new Promise((ok,no2)=>{let t=d.transaction(st3,mode),q2=f(t.objectStore(st3));t.oncomplete=()=>ok(q2?.result),t.onerror=()=>no2(t.error)})}catch{return}},kvGet=k=>tx("kv","readonly",s=>s.get(k)),kvSet=(k,v)=>tx("kv","readwrite",s=>s.put(v,k)),pkey=a2=>`${track.who}|${a2.date}|${a2.sha}|${a2.mode}|${a2.pc}`,slim=a2=>{let{sha,mode,clear,ex,notes,past,combo,bp:bp2,pc:pc2,opt,date,bar,title,artist,lv:lv2,lv0,lr2,plain,course,cn:cn2,oc:oc2,len:len2,pg:pg2,gr:gr2,gd:gd2,bd:bd2,pr:pr2}=a2;return{who:track.who,sha,mode,clear,ex,notes,past,combo,bp:bp2,pc:pc2,opt,date,bar,title,artist,lv:lv2,lv0,lr2,plain,course,cn:cn2,oc:oc2,len:len2,pg:pg2,gr:gr2,gd:gd2,bd:bd2,pr:pr2,w:a2.w,u:a2.u}},dayStart=(t=Date.now())=>{let d=new Date(t);return d.getHours()<5&&d.setDate(d.getDate()-1),d.setHours(5,0,0,0),d.getTime()},tonight=()=>{let s=dayStart()/1e3;return track.plays.filter(a2=>a2.date>=s)},session=()=>{let T2=tonight();if(T2.length||!track.plays.length)return{T:T2,t:"今晚",d:dayStart()};let d=dayStart(track.plays[track.plays.length-1].date*1e3),x=new Date(d);return{T:track.plays.filter(a2=>a2.date>=d/1e3),t:`上次（${x.getMonth()+1}/${x.getDate()}）`,d}},ofChart=k=>best.get(k)||[];function put(a2){let k=pkey(a2),c=ck(a2),L2=best.get(c)||best.set(c,[]).get(c);if(L2.some(x=>pkey(x)===k))return!1;let i19=L2.length;for(;i19&&L2[i19-1].date>a2.date;)i19--;for(L2.splice(i19,0,a2),i19=track.plays.length;i19&&track.plays[i19-1].date>a2.date;)i19--;return track.plays.splice(i19,0,a2),!0}function judge(a2){let L2=ofChart(ck(a2)).filter(x=>x!==a2&&(x.date<a2.date||x.date===a2.date&&x.pc<a2.pc)),last2=L2[L2.length-1],prev2=last2&&last2.pc===a2.pc-1?last2:null,whole=a2.pc>0&&L2.length===a2.pc-1,pct=x=>x.notes&&x.past>=0?Math.floor(x.past/x.notes*100):null,full=x=>x.clear>1||x.past>=0&&x.past>=x.notes,me=pct(a2),cut=a2.clear===1&&a2.past>=0&&!full(a2),N=a2.pc>0?a2.pc:L2.length+1,done2=L2.filter(full),u=Array.isArray(a2.u)?a2.u:null,r={n:N,died:cut,pct:me,lamp:0,up:!1,dEx:null,dBp:null,diff:null,far:!1,text:"",sub:"",tone:0};r.lamp=u?u[0]:a2.u===0?Math.max(a2.clear,lampOf(a2)):whole?L2.reduce((m,x)=>Math.max(m,x.clear),0):a2.lr2||a2.course?a2.oc||0:99,r.up=a2.clear>1&&!a2.plain&&a2.clear>r.lamp,u&&u[2]>0&&u[3]>u[2]&&(r.dEx=u[3]-u[2]),u&&u[0]>1&&u[4]>0&&u[4]<1e6&&u[5]<u[4]&&(r.dBp=u[5]-u[4]);let gain=()=>[r.dBp<0?`BP ${u[4]} → ${u[5]}`:a2.bp>=0&&a2.bp<1e6&&!a2.lr2?`BP ${a2.bp}`:"",r.dEx>0?`分數 +${r.dEx}`:""].filter(Boolean);if(a2.course){let ok=a2.clear>1,first2=ok&&(a2.oc||0)<=1;return r.up=first2,r.text=ok?"合格":"不合格",r.tone=ok?first2?3:2:0,r.sub=first2?N>1?`第 ${N} 次終於合格`:"第一次就合格":`第 ${N} 次挑戰`,r}if(a2.clear===0)return r.text="不計燈",r.sub="段位途中或變速",r;if(a2.clear>1){let first2=r.up&&r.lamp<=1;return r.text=a2.plain?"過關":r.up&&!first2?`${LAMP[r.lamp]} → ${LAMP[a2.clear]}`:r.up?`${LAMP[a2.clear]} 點燈`:LAMP[a2.clear],r.tone=r.up?3:2,r.sub=[first2?N>1?`第 ${N} 把終於過了`:"第一把就過":"",...gain()].filter(Boolean).join("，")||`第 ${N} 把`,r}if(a2.lr2)return r.text="沒過",r.sub=[`第 ${N} 把`,...gain()].join("，"),r;if(cut){let far=L2.reduce((m,x)=>Math.max(m,full(x)?100:pct(x)??100),-1);return r.far=whole&&L2.length>0&&far<100&&me>far,prev2&&pct(prev2)!==null&&(r.diff=me-(full(prev2)?100:pct(prev2))),r.text=`停在 ${me}%`,r.tone=r.far?1:0,r.sub=r.far?`撐最遠的一次，比之前多 ${me-far}%`:r.diff===null?N>1?`第 ${N} 把`:"第一次打":full(prev2)?"上一把有撐到最後":r.diff>0?`比上一把多撐 ${r.diff}%`:r.diff===0?"跟上一把停在同一段":`比上一把早 ${-r.diff}%`,r}let first=whole&&L2.length>0&&!done2.length;return r.text="撐完沒過",r.sub=first?"第一次撐完整首":gain().join("，")||`第 ${N} 把`,r.tone=first?1:0,r}function weak(L2){let m=Array(60).fill(0),c=Array(60).fill(0),nb=0;for(let a2 of L2)if(a2.bar){nb++;for(let i19=0;i19<60;i19++){let v=+a2.bar[i19];v<9&&(m[i19]+=v,c[i19]++)}}if(!nb)return null;let bi2=-1,bv=0;for(let i19=0;i19<57;i19++){let s=0,k=0;for(let j=i19;j<i19+4;j++)s+=m[j],k+=c[j];if(k<Math.max(2,nb))continue;let v=s/k;v>bv+1e-9&&(bv=v,bi2=i19)}return bi2<0||bv<.4?null:{a:Math.round(bi2/60*100),b:Math.round((bi2+4)/60*100),v:bv,avg:m.map((x,i19)=>c[i19]?x/c[i19]:9),die:L2.filter(a2=>a2.clear===1&&a2.past>=0&&a2.past<a2.notes).map(a2=>a2.past/a2.notes)}}function almost(){let out=[];for(let[k,L2]of best){if(!L2.length||L2[0].course||(lamps[k]||0)>1||L2.some(a2=>a2.clear>1)||!L2[0].title)continue;let b=L2.reduce((x,y)=>(y.past/y.notes||0)>=(x.past/x.notes||0)?y:x),p=b.past/b.notes;if(b.notes<100||!(p>.8))continue;let rate2=b.ex/(2*Math.max(1,b.past));out.push({sha:L2[0].sha,a:b,n:L2.length,s:p*60+rate2*40-(b.bp>=0?Math.min(30,b.bp/b.notes*160):10)})}return out.sort((x,y)=>y.s-x.s).slice(0,30)}var save=a2=>tx("plays","readwrite",s=>s.put(slim(a2),pkey(a2))),say=m=>{track.msg=m,track.onstatus?.()};function local(){let port={},w={postMessage:m=>port.onmessage({data:m}),terminate:()=>port.onmessage({data:{t:"stop"}})};return port.postMessage=m=>setTimeout(()=>w.onmessage?.({data:m})),workerMain(port),w}function boot(main){wk2?.terminate();let heard2=!1;if(!main)try{wk2=new Worker(URL.createObjectURL(new Blob([`(${workerMain.toString()})()`],{type:"text/javascript"})))}catch{main=!0}main&&(wk2=local());let retry=()=>{!main&&!heard2&&track.dir&&(boot(!0),wk2.postMessage({t:"open",dir:track.dir}))};wk2.onerror=e=>{heard2?say("讀取程式出錯："+(e.message||"")):retry()},wk2.onmessageerror=retry,track.where=main?"page":"worker",wk2.onmessage=async e=>{let m=e.data;if(heard2=!0,m.t==="step")return say(m.m+"…");if(m.t==="err")return track.on=!1,track.state="off",say(m.m),done(!1);if(m.t==="lost")return track.on=!1,track.state="lost",say("瀏覽器收回了讀取權限，按一下重新接上。");if(m.t==="ready"){track.who=m.kind+":"+m.player;let old=(await tx("plays","readonly",s=>s.getAll())||[]).filter(a2=>a2.who===track.who),mem2=new Map(old.map(a2=>[pkey(a2),a2])),add3=[];best=new Map,track.plays=[];for(let a2 of m.hist){let k=pkey(a2),o=mem2.get(k);o?(a2.w=o.w,!a2.title&&o.title&&Object.assign(a2,{title:o.title,artist:o.artist,lv:o.lv,lv0:o.lv0,len:o.len}),a2.u===void 0&&(a2.u=o.u),a2.title&&!o.title&&add3.push(a2)):add3.push(a2),mem2.set(k,a2)}track.plays=[...mem2.values()].sort((a2,b)=>a2.date-b.date||a2.pc-b.pc);for(let a2 of track.plays){let c=ck(a2);(best.get(c)||best.set(c,[]).get(c)).push(a2)}lamps=m.lamps||{},Object.assign(track,{on:!0,kind:m.kind,player:m.player,info:m,state:m.kind==="lr2"?"LR2":"READY",since:Date.now(),run:0}),m.hist=[],say(""),track.onready?.(m),done(!0),add3.length&&tx("plays","readwrite",s=>{for(let a2 of add3)s.put(slim(a2),pkey(a2))});return}if(m.t==="fix"){track.info.songs=m.songs;let ch2=[];for(let a2 of track.plays)!a2.title&&m.fix[a2.sha]&&(Object.assign(a2,m.fix[a2.sha]),ch2.push(a2));ch2.length&&(tx("plays","readwrite",s=>{for(let a2 of ch2)s.put(slim(a2),pkey(a2))}),track.onfix?.());return}if(m.t==="state"){m.s==="PLAY"?(track.starts++,track.run=1):m.s==="READY"&&track.run&&(track.run=0,pend&&(clearTimeout(pend),track.quick++),pend=setTimeout(()=>{pend=0,track.quick++,track.onfix?.()},2500));let was3=track.state;track.state=m.s==="PLAY"?"PLAY":m.s!=="READY"&&Date.now()-(track.doneAt||0)<5e3?"DONE":"READY",track.since=m.at,track.onstate?.(track.state,was3);return}if(m.t==="play"){if(!put(m.a))return;pend?(clearTimeout(pend),pend=0):track.run=0;let c=ck(m.a);lampOf(m.a)>(lamps[c]||0)&&(lamps[c]=lampOf(m.a)),tx("plays","readwrite",s=>s.put(slim(m.a),pkey(m.a))),track.doneAt=Date.now();let was3=track.state;track.kind!=="lr2"&&(was3!=="PLAY"||track.doneAt-track.since>3e3)&&(track.state="DONE",track.since=track.doneAt),track.onplay?.(m.a,judge(m.a)),was3!==track.state&&track.onstate?.(track.state,was3)}}}var done=ok=>{let f=wait;wait=null,f?.(ok)};async function openDir(dir){done(!1),track.dir=dir,track.on=!1,boot(),say("正在打開資料夾…");let p=new Promise(ok2=>wait=ok2);try{wk2.postMessage({t:"open",dir})}catch{boot(!0),wk2.postMessage({t:"open",dir})}let ok=await p;return ok&&(track.saved=dir,kvSet("dir",dir)),ok}var NO="沒有接上。可能是按了取消，或瀏覽器詢問時選了「不允許」：再按一次，選好資料夾後選「允許」。如果瀏覽器說資料夾含有系統檔案，把播放器搬到一般資料夾（例如 D 槽底下）再選。";async function pick(){try{return await openDir(await window.showDirectoryPicker({id:"bmsplayer",mode:"read"}))}catch(e){return say(e.name==="AbortError"||e.name==="NotAllowedError"?NO:"瀏覽器打不開這個資料夾："+e.message),!1}}var remembered=async()=>track.saved||=await kvGet("dir")||null;async function resume(){let d=await remembered();if(!d)return!1;try{let p=await d.queryPermission({mode:"read"});return p!=="granted"&&(p=await d.requestPermission({mode:"read"})),p!=="granted"?(say("瀏覽器沒有允許讀取。再按一次，詢問時選「允許」。"),!1):await openDir(d)}catch{return say("上次的資料夾打不開了，請重新選一次。"),track.saved=null,await kvSet("dir",null),!1}}async function fromDrop(ev){for(let it of ev.dataTransfer?.items||[]){let h2=await it.getAsFileSystemHandle?.();if(h2?.kind==="directory")return await openDir(h2)}return say("請拖進整個播放器資料夾，不是單一檔案。"),!1}async function forget(){done(!1),wk2?.terminate(),wk2=null,track.on=!1,track.state="off",track.plays=[],best=new Map,track.saved=null,await kvSet("dir",null),await tx("plays","readwrite",s=>s.clear()),say("")}var rec_exports={};__export(rec_exports,{barCSS:()=>barCSS,card:()=>card,chart:()=>chart,clean:()=>clean,drawBar:()=>drawBar,drawBoard:()=>drawBoard,esc:()=>esc,home:()=>home,row:()=>row,share:()=>share,songLv:()=>lv,songName:()=>name,summary:()=>summary});var esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),RAMP=["#2f8fff","#5aaef2","#a9cfe0","#ffd23a","#ffb02a","#ff8a3a","#ff6a3a","#ff5c9e","#ff2a1a","#262c31"],barCSS=b=>{if(!b)return"#262c31";let n2=b.length,s=[],i19=0;for(;i19<n2;){let j=i19;for(;j<n2&&b[j]===b[i19];)j++;let c=RAMP[+b[i19]]||RAMP[9];s.push(`${c} ${(i19/n2*100).toFixed(2)}% ${(j/n2*100).toFixed(2)}%`),i19=j}return`linear-gradient(90deg,${s.join(",")})`};function drawBar(g,x,y,w,h2,b,past){let k=w/60;for(let i19=0;i19<60;i19++)g.fillStyle=RAMP[b?+b[i19]:9]||RAMP[9],g.fillRect(x+i19*k,y,k+.6,h2);past!==void 0&&past>=0&&past<1&&(g.fillStyle="#fff",g.fillRect(x+past*w-1.5,y-h2*.35,3,h2*1.7))}var name=a2=>a2.title||"（曲庫裡找不到的譜面）",lv=a2=>a2.lv&&a2.lv[0]||(a2.lv0?"☆"+a2.lv0:""),hm=t=>{let d=new Date(t*1e3);return`${d.getHours()}:${String(d.getMinutes()).padStart(2,"0")}`},md=t=>{let d=new Date(t*1e3);return`${d.getMonth()+1}/${d.getDate()}`};function row(a2,i19,withDate){let v=judge(a2),p=a2.past>=0&&a2.notes?a2.past/a2.notes:-1;return`<button class="rec t${v.tone}" ${a2.course?"":`data-sha="${esc(ck(a2))}"`}><i style="background:${LCOL[a2.clear]||LCOL[0]}"></i><span class="rt"><em>${esc(lv(a2))}</em> ${esc(name(a2))}</span><span class="rv">${esc(v.text)}</span><span class="rb" style="background:${barCSS(a2.bar)}">${v.died?`<u style="left:${(p*100).toFixed(1)}%"></u>`:""}</span><span class="rs">${esc(v.sub)}${a2.w?.length?`　在場：${esc(a2.w.join("、"))}`:""}</span><span class="rd">${withDate?md(a2.date)+" ":""}${hm(a2.date)}</span></button>`}function summary(){let{T:T2,t,d}=session(),up2=0,far=0,pass=0,notes=0,songs=new Set;for(let a2 of T2){let v=judge(a2);v.up&&up2++,(v.far||v.diff>0&&v.died)&&far++,a2.clear>1&&pass++,notes+=Math.max(0,a2.past),songs.add(a2.sha)}return{T:T2,t,d,n:T2.length,up:up2,far,pass,notes,songs:songs.size}}function home(filter="now"){let s=summary(),tab=(k,t)=>`<button data-tab="${k}" class="${filter===k?"sel":""}">${t}</button>`,body="";if(filter==="now")body=s.n?s.T.slice().reverse().slice(0,120).map(a2=>row(a2)).join(""):'<p class="none">今晚還沒有紀錄。照常用你的播放器打，打完回到結算畫面，這裡就會自己多一行。</p>';else if(filter==="near"){let L2=almost();body=L2.length?'<p class="hint">從你的紀錄挑出「沒過，但最接近過」的譜面。</p>'+L2.map(x=>row(x.a,0,1)).join(""):'<p class="none">目前沒有找到差一點就過的譜面。</p>'}else body=track.plays.length?track.plays.slice(-150).reverse().map(a2=>row(a2,0,1)).join(""):'<p class="none">還沒有紀錄。</p>';return`<h2>我的成績</h2><p>${esc(track.kind==="lr2"?"LR2":"beatoraja 系列")}　玩家 ${esc(track.player)}　共 ${track.info?.songs||0} 張譜面${track.info?.tables?`、${track.info.tables} 張難易度表`:""}</p><div class="nums"><div><b>${s.n}</b>${s.t}打完</div><div><b>${s.pass}</b>過關</div><div><b>${s.up}</b>點燈更新</div><div><b>${s.far}</b>撐更遠</div>${track.quick?`<div><b>${track.quick}</b>沒留成績</div>`:""}</div><div class="tabs">${tab("now",s.t)}${tab("near","差一點就過")}${tab("all","全部")}</div><div class="recs">${body}</div><div class="row foot"><button class="go" id="rcard" ${s.n?"":"disabled"}>產生${s.t}結算圖</button><button id="rclose">關閉</button><button id="rforget">中斷連接並清除紀錄</button></div>`}function chart(k){let L2=ofChart(k),a2=L2[L2.length-1];if(!a2)return"";let w=weak(L2),pass=L2.filter(x=>x.clear>1).length,top=L2.reduce((m,x)=>Math.max(m,lampOf(x),Array.isArray(x.u)?x.u[0]:0),0);return`<h2>${esc(name(a2))}</h2><p>${esc((a2.lv||[]).join("　"))}${a2.artist?"　"+esc(a2.artist):""}　${a2.notes} 顆　最高 ${LAMP[top]}</p>${w?`<p class="weak">最常崩在音符 <b>${w.a}%～${w.b}%</b> 這一段${w.die.length>1?`，中途停下 ${w.die.length} 次`:""}。</p><div class="heat"><span style="background:${barCSS(w.avg.map(v=>v>=9?9:Math.min(8,Math.round(v))).join(""))}"></span><u style="left:${w.a}%;width:${Math.max(3,w.b-w.a)}%"></u></div>`:a2.lr2?'<p class="weak">LR2 只保存最佳成績，沒有逐顆判定，所以看不到崩點。用 beatoraja 或 LR2oraja 就有。</p>':'<p class="weak">失誤很分散，沒有特別集中的一段。</p>'}
  <p class="hint">由左到右是整首歌，藍色是打得準，越紅失誤越多，深灰是沒打到。白線是停下的位置，自己離開和血量歸零都算。${track.kind==="oraja"&&L2.length<2?"同一張多打幾把，這裡會一把一把疊起來。":""}</p>
  <div class="stack">${L2.slice(-40).reverse().map((x,i19)=>`<div><span>${md(x.date)} ${hm(x.date)}</span><span class="rb" style="background:${barCSS(x.bar)}">${x.clear===1&&x.past>=0&&x.past<x.notes?`<u style="left:${(x.past/x.notes*100).toFixed(1)}%"></u>`:""}</span><em style="color:${x.clear<2?"#ff8d7a":LCOL[x.clear]}">${x.clear===1&&x.past>=0&&x.past<x.notes?Math.floor(x.past/x.notes*100)+"%":x.plain?"過關":LAMP[x.clear]}</em></div>`).join("")}</div><p class="hint">共 ${L2.length} 把，過 ${pass} 次。</p><div class="row foot"><button class="go" id="rback">返回</button><button id="rcopy">複製曲名</button></div>`}function card(nick){let s=summary(),pick4=s.T.map(a2=>({a:a2,v:judge(a2)})),seen=new Map;for(let x of pick4){let o=seen.get(x.a.sha),sc2=x.v.up?1e6+x.a.clear*1e4:x.a.clear>1?5e5+x.a.clear*1e4:x.v.far?3e5+(x.v.pct||0)*100:(x.v.pct||0)*100;!o||sc2>o.sc?seen.set(x.a.sha,{...x,sc:sc2,c:(o?.c||0)+1}):o.c++}let L2=[...seen.values()].sort((x,y)=>y.sc-x.sc).slice(0,9),W=1200,H=336+L2.length*82+64,c=document.createElement("canvas");c.width=W,c.height=H;let g=c.getContext("2d"),d=new Date(s.d);return g.fillStyle="#0b0d0f",g.fillRect(0,0,W,H),g.fillStyle="#ff5c9e",g.fillRect(0,0,W,118),g.fillStyle="#160402",g.textBaseline="alphabetic",g.font=`700 54px ${F}`,g.fillText(`${d.getMonth()+1}/${d.getDate()} 結算`,48,78),g.textAlign="right",g.font=`700 40px ${F}`,fit(g,nick||"",W-48,76,420),g.textAlign="left",[[s.n,"打完"],[s.pass,"過關"],[s.up,"點燈更新"],[s.far,"撐更遠"],[s.notes.toLocaleString(),"總打擊數"]].forEach(([n2,t],i19)=>{let x=48+[0,190,380,590,790][i19];g.fillStyle="#fff",g.font=`700 72px ${F}`,g.fillText(n2,x,222),g.fillStyle="#a3b0b7",g.font=`500 24px ${F}`,g.fillText(t,x,260)}),L2.forEach(({a:a2,v,c:k},i19)=>{let y=306+i19*82;g.fillStyle=i19%2?"#14181b":"#191e22",g.fillRect(48,y,W-96,74),g.fillStyle=LCOL[a2.clear],g.fillRect(48,y,10,74),g.fillStyle="#ffc21a",g.font=`700 25px ${F}`;let l=lv(a2);g.fillText(l,76,y+33);let lw=l?g.measureText(l).width+14:0;g.fillStyle="#fff",g.font=`600 25px ${F}`,fit(g,name(a2)+(k>1?`　×${k}`:""),76+lw,y+33,660-lw),drawBar(g,76,y+48,660,12,a2.bar,v.died?a2.past/a2.notes:void 0),g.textAlign="right",g.fillStyle=v.tone>1?"#ffd23a":v.tone?"#8fe0ff":"#e6edf0",g.font=`700 27px ${F}`,fit(g,v.text,W-70,y+34,360),g.fillStyle="#a3b0b7",g.font=`500 20px ${F}`,fit(g,v.sub,W-70,y+62,360),g.textAlign="left"}),g.fillStyle="#7d8a92",g.font=`500 22px ${F}`,g.fillText("再一道就好　停在哪、進步多少，都算數",48,H-24),c}function share(a2,v){return{i:`${a2.date}${a2.pc}`,t:String(name(a2)).slice(0,48),l:lv(a2).slice(0,10),c:a2.clear,x:a2.ex,n:a2.notes,p:v.pct,d:v.died?1:0,v:v.text.slice(0,30),s:v.sub.slice(0,40),k:v.tone,b:a2.bar||"",at:a2.date}}var num=(v,d=0)=>Number.isFinite(v)?v:d;function clean(r){if(!r||typeof r!="object")return null;let S2=(v,n2)=>typeof v=="string"?v.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,n2):"";return{i:S2(r.i,40),t:S2(r.t,48),l:S2(r.l,10),c:Math.max(0,Math.min(10,num(r.c)|0)),x:num(r.x),n:num(r.n),p:num(r.p,null),d:r.d?1:0,v:S2(r.v,30),s:S2(r.s,40),k:Math.max(0,Math.min(3,num(r.k)|0)),b:/^[0-9]{60}$/.test(r.b)?r.b:"",at:num(r.at),n2:S2(r.n2,12),w:Array.isArray(r.w)?r.w.slice(0,4).map(x=>S2(x,12)):[]}}var ST={PLAY:["打歌中","#ff5c9e"],DONE:["剛打完","#3fa9ff"],READY:["選曲中","#59666e"],LR2:["用 LR2 打","#59666e"]};function drawBoard(g,W,H,o){g.fillStyle="#0b0d0f",g.fillRect(0,0,W,H);let s=ST[o.st]||ST.READY;g.fillStyle=s[1],g.fillRect(0,0,W,H*.17),g.fillStyle="#fff",g.textAlign="left",g.font=`700 ${H*.085}px ${F}`,fit(g,o.name,W*.035,H*.115,W*.5),g.textAlign="right",g.font=`600 ${H*.07}px ${F}`,g.fillText(s[0]+(o.st==="PLAY"&&o.sec>=0?` ${Math.floor(o.sec/60)}:${String(Math.floor(o.sec%60)).padStart(2,"0")}`:""),W*.965,H*.112),g.textAlign="left";let L2=o.rs||[];if(!L2.length){g.fillStyle="#a3b0b7",g.textAlign="center",g.font=`600 ${H*.08}px ${F}`,g.fillText("已接上播放器",W/2,H*.5),g.font=`500 ${H*.055}px ${F}`,g.fillText("打完第一把就會出現在這裡",W/2,H*.62),g.textAlign="left";return}let a2=L2[0],x=W*.035,w=W*.93,l=(o.st==="PLAY"?"上一把 ":"")+a2.l;g.fillStyle="#ffc21a",g.font=`700 ${H*.075}px ${F}`,g.fillText(l,x,H*.275);let lw=l?g.measureText(l).width+W*.02:0;g.fillStyle="#fff",g.font=`600 ${H*.075}px ${F}`,fit(g,a2.t,x+lw,H*.275,w-lw),g.fillStyle=a2.k>1?"#ffd23a":a2.k?"#8fe0ff":"#fff",g.font=`700 ${H*.15}px ${F}`,fit(g,a2.v,x,H*.45,w),g.fillStyle="#c9d4da",g.font=`500 ${H*.06}px ${F}`,fit(g,a2.s,x,H*.535,w),drawBar(g,x,H*.58,w,H*.045,a2.b,a2.d?a2.p/100:void 0),L2.slice(1,4).forEach((r,i19)=>{let y=H*(.735+i19*.095);g.fillStyle=LCOL[r.c],g.fillRect(x,y-H*.055,W*.008,H*.07),g.fillStyle="#a3b0b7",g.font=`500 ${H*.052}px ${F}`,fit(g,`${r.l} ${r.t}`,x+W*.02,y,w*.62),g.textAlign="right",g.fillStyle="#e6edf0",fit(g,r.v,x+w,y,w*.33),g.textAlign="left"})}var touch=matchMedia("(pointer:coarse)").matches,ytId=s=>{if(s=String(s||"").trim(),/^[\w-]{11}$/.test(s))return s;let m=/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|live\/|embed\/|shorts\/|v\/)|studio\.youtube\.com\/video\/)([\w-]{11})(?![\w-])/i.exec(s);return m?m[1]:""},ytURL=id2=>"https://www.youtube.com/watch?v="+id2,canEmbed=()=>/^https?:$/.test(location.protocol)&&!window.claude?.use,YO=window.KH_YT||"https://www.youtube.com",yp={f:null,id:"",born:0,on:!1,st:-1,base:0,at:0,rate:1,dur:0,live:!1,err:0,msgs:0,rd:0,edge:0},tell=(event,more={})=>{try{yp.f?.contentWindow?.postMessage(JSON.stringify({event,id:"kh",channel:"widget",...more}),YO)}catch{}},ytCmd=(func,...args)=>tell("command",{func,args});addEventListener("message",e=>{if(e.origin!==YO||!yp.f||e.source!==yp.f.contentWindow)return;let d=e.data;try{typeof d=="string"&&(d=JSON.parse(d))}catch{return}if(!d||typeof d!="object")return;yp.msgs++,d.event==="onError"&&(yp.err=+d.info||1);let i19=d.info;if(!i19||typeof i19!="object")return;yp.on=!0;let now3=performance.now(),n2=v=>typeof v=="number"&&Number.isFinite(v);if(n2(i19.playbackRate)&&(yp.rate=i19.playbackRate),n2(i19.volume)&&yp.v0===void 0&&(yp.vol=i19.volume),n2(i19.playerState)&&i19.playerState!==yp.st){let t=ytTime();yp.st=i19.playerState,yp.base=t,yp.at=now3,yp.st===0&&!yp.read&&!yp.live&&(ytCmd("seekTo",0,!0),ytCmd("playVideo"))}if(n2(i19.duration)&&i19.duration>0&&(yp.dur=i19.duration),i19.videoData&&typeof i19.videoData=="object"&&(yp.live=!!i19.videoData.isLive,typeof i19.videoData.isLive=="boolean"&&yp.st===1)){ytThumb(yp.id);let m=T.get(yp.id);m&&(m.set=m.live=yp.live?1:0)}if(n2(i19.currentTime)){if(n2(i19.mediaReferenceTime)&&(yp.rd=i19.mediaReferenceTime-i19.currentTime),yp.dur>0){let e2=yp.dur-i19.currentTime;yp.edge=!yp.edge||Math.abs(e2-yp.edge)>6?e2:yp.edge+(e2-yp.edge)*.1}let u=i19.currentTimeLastUpdated_,late=n2(u)?Date.now()/1e3-u:0,t=i19.currentTime+(yp.st===1&&late>0&&late<2?late*yp.rate:0),k=t-ytTime();!yp.at||Math.abs(k)>.3||yp.st!==1?(yp.base=t,yp.at=now3):(yp.base=ytTime()+(k>0?k*.5:k*.06),yp.at=now3)}});var ytTime=(now3=performance.now())=>yp.base+(yp.st===1?(now3-yp.at)/1e3*yp.rate:0),ytPlaying=()=>!!yp.f&&(yp.on?yp.st===1:performance.now()-yp.born>3500),ytSeen=()=>!!yp.f&&!yp.err&&(yp.on?yp.st===1||yp.st===2||yp.st===3&&ytTime()>.3:performance.now()-yp.born>3500),cur="",box=null,w2=0,was=new Map,mark=()=>{yp.id&&yp.on&&!yp.live&&yp.dur>0&&ytTime()>3&&was.set(yp.id,{t:ytTime(),at:performance.now(),go:yp.st===1,dur:yp.dur})},from=id2=>{let m=was.get(id2);if(!m||ytLive(id2)===1)return 0;let t=m.t+(m.go?(performance.now()-m.at)/1e3:0);return Math.floor(t%m.dur)};function ytVol(k){if(!yp.on)return;let n2=performance.now();if(yp.v0===void 0){if(k>=1||yp.vol===void 0)return;yp.v0=yp.vol}let v=Math.round(yp.v0*k);v===yp.vk||n2-(yp.vt||0)<200||(yp.vk=v,yp.vt=n2,ytCmd("setVolume",v),k>=1&&(yp.v0=void 0))}function ytShow(id2,own,read){box||=document.getElementById("yt");let k=id2?id2+(own?"*":"")+(read?"#":""):"";if(k===cur||(mark(),cur=k,box.replaceChildren(),box.hidden=!id2,Object.assign(yp,{f:null,id:"",on:!1,st:-1,base:0,at:0,rate:1,dur:0,live:!1,err:0,msgs:0,rd:0,edge:0,vol:void 0,v0:void 0,vk:void 0}),!id2))return;if(own){box.append(own);return}if(canEmbed()){let f=document.createElement("iframe");f.title="YouTube 直播",f.allow="autoplay; encrypted-media; fullscreen; picture-in-picture",f.allowFullscreen=!0,f.referrerPolicy="strict-origin-when-cross-origin",f.src=`${YO}/embed/${id2}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${touch||read?"&mute=1":""}${read?read.from>1?"&start="+Math.floor(read.from):"":(ytLive(id2)===0?"&loop=1&playlist="+id2:"")+(from(id2)>3?"&start="+from(id2):"")}`,yp.f=f,yp.id=id2,yp.read=!!read,yp.born=performance.now();let n2=0,hi2=()=>{yp.f===f&&!yp.on&&n2++<60&&(tell("listening"),setTimeout(hi2,400))};f.onload=hi2,box.append(f);return}let a2=document.createElement("a"),im2=document.createElement("img"),b=document.createElement("b");a2.href=ytURL(id2),a2.target="_blank",a2.rel="noopener",im2.alt="",im2.src=`https://i.ytimg.com/vi/${id2}/hqdefault.jpg`,im2.onerror=()=>im2.remove(),b.textContent="在 YouTube 觀看";let sp2=document.createElement("span");sp2.textContent="這個頁面不能直接播 YouTube，要放上網址才行",a2.append(im2,b,sp2),box.append(a2)}function ytPlace(q2,keep2){box||=document.getElementById("yt");let w3=!!q2||!!keep2;if(box.classList.contains("w3d")!==w3&&(w3&&(w2=box.clientWidth||w2),box.classList.toggle("w3d",w3),w3||(box.style.transform=box.style.width=box.style.height="")),!w3){w2=0;return}let W=Math.max(356,Math.min(720,w2||Math.min(480,innerWidth))),H=Math.round(W*9/16);if(box.style.width!==W+"px"&&(box.style.width=W+"px",box.style.height=H+"px"),!q2){box.style.transform=`translate(${Math.max(0,(innerWidth-W*.3)/2)}px,${innerHeight*.4}px) scale(.3)`;return}let[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q2,a1=x1-x2,a2=x3-x2,a3=x0-x1+x2-x3,b1=y1-y2,b2=y3-y2,b3=y0-y1+y2-y3,D3=a1*b2-a2*b1;if(Math.abs(D3)<1e-6)return;let g=(a3*b2-a2*b3)/D3,h2=(a1*b3-a3*b1)/D3,m=[(x1-x0+g*x1)/W,(y1-y0+g*y1)/W,0,g/W,(x3-x0+h2*x3)/H,(y3-y0+h2*y3)/H,0,h2/H,0,0,1,0,x0,y0,0,1];box.style.transform=`matrix3d(${m.map(v=>+v.toFixed(8)).join()})`}var T=new Map;function ytThumb(id2){let t=T.get(id2);t||(T.size>40&&T.clear(),T.set(id2,t={im:null,at:-1e9,bad:0,live:void 0}));let n2=performance.now();if(n2-t.at<(t.bad>1?6e5:6e4))return t.im;t.at=n2;let load2=names=>{if(!names.length){t.bad++;return}let im2=new Image;im2.crossOrigin="anonymous",im2.referrerPolicy="no-referrer",im2.onload=()=>{im2.naturalWidth>130?(t.im=im2,t.set===void 0&&(t.live=names.length>1?1:0)):load2(names.slice(1))},im2.onerror=()=>load2(names.slice(1)),im2.src=`https://i.ytimg.com/vi/${id2}/${names[0]}?t=${Math.floor(Date.now()/6e4)}`};return load2(["hqdefault_live.jpg","hqdefault.jpg"]),t.im}var ytForce=(id2,live2)=>{ytThumb(id2);let m=T.get(id2);m&&(m.set=m.live=live2)},ytLive=id2=>T.get(id2)?.live,ytWord=id2=>ytLive(id2)===0?"YouTube 影片":"YouTube 直播";var enc=new TextEncoder,dec=new TextDecoder,hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join(""),ABC="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",b64=u=>{let s="";for(let i19=0;i19<u.length;i19+=8192)s+=String.fromCharCode(...u.subarray(i19,i19+8192));return btoa(s)},unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),newCode=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(x=>ABC[x%32]).join(""),cleanCode=s=>{let m=String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"");return m.length===10&&[...m].every(c=>ABC.includes(c))?m:""},showCode=c=>c.slice(0,5)+"-"+c.slice(5),pair={code:"",role:"",heard:0,on:null,sent:0,got:0,fast:null,near:0,alive(){return performance.now()-this.heard<13e4&&this.heard>0},send(){}},run=0,socks=[],link=null;function stopPair(){run++;for(let s of socks)try{s.close()}catch{}socks=[],pair.code=pair.role="",pair.heard=0,pair.send=()=>{},pair.fast=null,pair.near=0;try{link?.leave()}catch{}link=null}async function startPair(code,role){stopPair();let my=++run,me=hex(crypto.getRandomValues(new Uint8Array(6))),seen=new Set;pair.code=code,pair.role=role;let lib=await import("./c-5L7XKHUS.js"),signer=lib.createSigner(),topic=hex(await crypto.subtle.digest("SHA-256",enc.encode("kh-pair|"+code))),base2=await crypto.subtle.importKey("raw",enc.encode("kh-pair:"+code),"PBKDF2",!1,["deriveKey"]),key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:enc.encode("kh-pair"),iterations:15e4,hash:"SHA-256"},base2,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);if(my!==run)return;let all=[...new Set((window.KH_RELAYS||lib.defaultRelayUrls).map(u=>u.replace(/\/$/,"")))].sort(),at=parseInt(topic.slice(0,6),16),urls=all.length>6?Array.from({length:6},(_,i19)=>all[(at+i19*Math.max(1,Math.floor(all.length/6)))%all.length]):all;pair.send=async o=>{let iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,enc.encode(JSON.stringify({i:me,r:role,at:Date.now(),...o})))),u=new Uint8Array(12+c.length);u.set(iv),u.set(c,12);let e=await lib.createEvent(topic,b64(u),signer);if(my===run){for(let s of socks)s.readyState===1&&s.send(e);pair.sent++}};let take=async ev=>{if(!ev||typeof ev.content!="string"||ev.content.length>4e4||ev.pubkey===signer.pubkey||seen.has(ev.id))return;seen.add(ev.id),seen.size>600&&seen.clear();let d;try{let u=unb(ev.content);d=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:u.subarray(0,12)},key,u.subarray(12))))}catch{return}if(my!==run||!d||d.i===me||d.r===role||Math.abs(Date.now()-d.at)>9e5)return;let first=!pair.alive();pair.heard=performance.now(),pair.got++,pair.on?.(d,first)},open=(url,wait2)=>{let s;try{s=new WebSocket(url)}catch{return}socks.push(s),s.onopen=()=>{wait2=1e3,s.send(JSON.stringify(["REQ","khp"+me,{kinds:[lib.topicToKind(topic)],"#x":[topic],since:Math.floor(Date.now()/1e3)-10}])),pair.send({k:"hi"})},s.onmessage=e=>{try{let m=JSON.parse(e.data);m[0]==="EVENT"&&take(m[2])}catch{}},s.onclose=()=>{socks=socks.filter(x=>x!==s),my===run&&setTimeout(()=>my===run&&open(url,Math.min(wait2*2,6e4)),wait2)}};for(let u of urls)open(u,1e3);try{let L2=link=lib.joinRoom({appId:"keysound-pair-1",password:"khp:"+code,identity:"none",maxUsers:6,rtcConfig:ICE,relayConfig:{redundancy:5,warnOnRelayFailure:!1,...window.KH_RELAYS?{urls:window.KH_RELAYS}:{}}},"pair-"+topic.slice(0,32)),act2=L2.makeAction("k"),who=new Set;L2.onPeerJoin(({peerId})=>{who.add(peerId),pair.near=who.size,pair.fast=o=>{act2.send({r:role,at:Date.now(),...o}).catch(()=>{})}}),L2.onPeerLeave(({peerId})=>{who.delete(peerId),pair.near=who.size,who.size||(pair.fast=null)}),act2.onMessage(d=>{if(my!==run||!d||typeof d!="object"||d.r===role)return;let first=!pair.alive();pair.heard=performance.now(),pair.got++,pair.on?.(d,first,!0)}),L2.onError?.(()=>{})}catch(e){console.warn("pair link",e)}let h2=setInterval(()=>my===run?pair.send({k:"hb"}):clearInterval(h2),25e3)}document.addEventListener("visibilitychange",()=>{!document.hidden&&pair.code&&pair.send({k:"hi"})});var Kl=0,Po=1,Ql=2,Ts=1,jl=2,Gi=3,Cn=0,De=1,ln=2,$e=0,oi=1,ki=2,Lo=3,Do=4,No=5,li=100,tc2=101,ec=102,nc=103,ic=104,Uo=200,Fo=201,sc=202,rc=203,ea=204,na=205,ac=206,oc=207,lc=208,cc=209,hc=210,uc=211,dc=212,fc=213,pc=214,xr=0,vr=1,yr=2,Di=3,Mr=4,Sr=5,br=6,Tr=7,Oo=0,mc=1,gc=2,Ke=0,As=1,Es=2,ws=3,Cs=4,Hi=5,Rs=6,Is=7,Bo=300,Yn=301,ci=302,ia=303,sa=304,Ps=306,as=1e3,sn=1001,Ar=1002,ve=1003,_c=1004,Ls=1005,_e=1006,ra=1007,Rn=1008,We=1009,zo=1010,Vo=1011,Wi=1012,aa=1013,cn=1014,Xe=1015,Ae=1016,oa=1017,la=1018,Xi=1020,Go=35902,ko=35899,Ho=1021,Wo=1022,qe=1023,pn=1026,Zn=1027,ca=1028,ha=1029,Jn=1030,ua=1031,da=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,fa=35840,pa=35841,ma=35842,ga=35843,_a=36196,xa=37492,va=37496,ya=37488,Ma=37489,Os=37490,Sa=37491,ba=37808,Ta=37809,Aa=37810,Ea=37811,wa=37812,Ca=37813,Ra=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Na=37819,Ua=37820,Fa=37821,Oa=36492,Ba=36494,za=36495,Va=36283,Ga=36284,Bs=36285,ka=36286,os=2300,Er=2301,gr=2302,Ao=2303,Eo=2400,wo=2401,Co=2402,xc=3200,Xo=0,vc=1,gn="",ze="srgb",ls="srgb-linear",cs="linear",qt="srgb",_r=7680,yc=519,Mc=512,Sc=513,bc=514,Ha=515,Tc=516,Ac=517,Wa=518,Ec=519,qo=35044,wc=35048,Yo="300 es",rn=2e3,hs=2001;function vh(i19){for(let t=i19.length-1;t>=0;--t)if(i19[t]>=65535)return!0;return!1}function yh(i19){return ArrayBuffer.isView(i19)&&!(i19 instanceof DataView)}function us(i19){return document.createElementNS("http://www.w3.org/1999/xhtml",i19)}function Cc(){let i19=us("canvas");return i19.style.display="block",i19}var Cl={},Ni=null;function ds(...i19){let t="THREE."+i19.shift();Ni?Ni("log",t,...i19):console.log(t,...i19)}function Rc(i19){let t=i19[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i19[1];e&&e.isStackTrace?i19[0]+=" "+e.getLocation():i19[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i19}function It(...i19){i19=Rc(i19);let t="THREE."+i19.shift();if(Ni)Ni("warn",t,...i19);else{let e=i19[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i19)}}function Rt(...i19){i19=Rc(i19);let t="THREE."+i19.shift();if(Ni)Ni("error",t,...i19);else{let e=i19[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i19)}}function ni(...i19){let t=i19.join(" ");t in Cl||(Cl[t]=!0,It(...i19))}function Ic(i19,t,e){return new Promise(function(n2,s){function r(){switch(i19.clientWaitSync(t,i19.SYNC_FLUSH_COMMANDS_BIT,0)){case i19.WAIT_FAILED:s();break;case i19.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n2()}}setTimeout(r,e)})}var Pc={[xr]:vr,[yr]:br,[Mr]:Tr,[Di]:Sr,[vr]:xr,[br]:yr,[Tr]:Mr,[Sr]:Di},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n2=this._listeners;n2[t]===void 0&&(n2[t]=[]),n2[t].indexOf(e)===-1&&n2[t].push(e)}hasEventListener(t,e){let n2=this._listeners;return n2===void 0?!1:n2[t]!==void 0&&n2[t].indexOf(e)!==-1}removeEventListener(t,e){let n2=this._listeners;if(n2===void 0)return;let s=n2[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n2=e[t.type];if(n2!==void 0){t.target=this;let s=n2.slice(0);for(let r=0,a2=s.length;r<a2;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eo=Math.PI/180,wr=180/Math.PI;function Vn(){let i19=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n2=Math.random()*4294967295|0;return(Pe[i19&255]+Pe[i19>>8&255]+Pe[i19>>16&255]+Pe[i19>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n2&255]+Pe[n2>>8&255]+Pe[n2>>16&255]+Pe[n2>>24&255]).toLowerCase()}function kt(i19,t,e){return Math.max(t,Math.min(e,i19))}function Mh(i19,t){return(i19%t+t)%t}function no(i19,t,e){return(1-e)*i19+e*t}function fn(i19,t){switch(t.constructor){case Float32Array:return i19;case Uint32Array:return i19/4294967295;case Uint16Array:return i19/65535;case Uint8Array:case Uint8ClampedArray:return i19/255;case Int32Array:return Math.max(i19/2147483647,-1);case Int16Array:return Math.max(i19/32767,-1);case Int8Array:return Math.max(i19/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qt(i19,t){switch(t.constructor){case Float32Array:return i19;case Uint32Array:return Math.round(i19*4294967295);case Uint16Array:return Math.round(i19*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i19*255);case Int32Array:return Math.round(i19*2147483647);case Int16Array:return Math.round(i19*32767);case Int8Array:return Math.round(i19*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var wt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n2=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n2+s[6],this.y=s[1]*e+s[4]*n2+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){let n2=this.length();return this.divideScalar(n2||1).multiplyScalar(kt(n2,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n2=this.dot(t)/e;return Math.acos(kt(n2,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n2=this.y-t.y;return e*e+n2*n2}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n2){return this.x=t.x+(e.x-t.x)*n2,this.y=t.y+(e.y-t.y)*n2,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n2=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a2=this.y-t.y;return this.x=r*n2-a2*s+t.x,this.y=r*s+a2*n2+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n2=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n2,this._w=s}static slerpFlat(t,e,n2,s,r,a2,o){let l=n2[s+0],c=n2[s+1],h2=n2[s+2],f=n2[s+3],u=r[a2+0],p=r[a2+1],_=r[a2+2],M=r[a2+3];if(f!==M||l!==u||c!==p||h2!==_){let g=l*u+c*p+h2*_+f*M;g<0&&(u=-u,p=-p,_=-_,M=-M,g=-g);let d=1-o;if(g<.9995){let E=Math.acos(g),D3=Math.sin(E);d=Math.sin(d*E)/D3,o=Math.sin(o*E)/D3,l=l*d+u*o,c=c*d+p*o,h2=h2*d+_*o,f=f*d+M*o}else{l=l*d+u*o,c=c*d+p*o,h2=h2*d+_*o,f=f*d+M*o;let E=1/Math.sqrt(l*l+c*c+h2*h2+f*f);l*=E,c*=E,h2*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h2,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n2,s,r,a2){let o=n2[s],l=n2[s+1],c=n2[s+2],h2=n2[s+3],f=r[a2],u=r[a2+1],p=r[a2+2],_=r[a2+3];return t[e]=o*_+h2*f+l*p-c*u,t[e+1]=l*_+h2*u+c*f-o*p,t[e+2]=c*_+h2*p+o*u-l*f,t[e+3]=h2*_-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n2,s){return this._x=t,this._y=e,this._z=n2,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n2=t._x,s=t._y,r=t._z,a2=t._order,o=Math.cos,l=Math.sin,c=o(n2/2),h2=o(s/2),f=o(r/2),u=l(n2/2),p=l(s/2),_=l(r/2);switch(a2){case"XYZ":this._x=u*h2*f+c*p*_,this._y=c*p*f-u*h2*_,this._z=c*h2*_+u*p*f,this._w=c*h2*f-u*p*_;break;case"YXZ":this._x=u*h2*f+c*p*_,this._y=c*p*f-u*h2*_,this._z=c*h2*_-u*p*f,this._w=c*h2*f+u*p*_;break;case"ZXY":this._x=u*h2*f-c*p*_,this._y=c*p*f+u*h2*_,this._z=c*h2*_+u*p*f,this._w=c*h2*f-u*p*_;break;case"ZYX":this._x=u*h2*f-c*p*_,this._y=c*p*f+u*h2*_,this._z=c*h2*_-u*p*f,this._w=c*h2*f+u*p*_;break;case"YZX":this._x=u*h2*f+c*p*_,this._y=c*p*f+u*h2*_,this._z=c*h2*_-u*p*f,this._w=c*h2*f-u*p*_;break;case"XZY":this._x=u*h2*f-c*p*_,this._y=c*p*f-u*h2*_,this._z=c*h2*_+u*p*f,this._w=c*h2*f+u*p*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a2)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n2=e/2,s=Math.sin(n2);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n2),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n2=e[0],s=e[4],r=e[8],a2=e[1],o=e[5],l=e[9],c=e[2],h2=e[6],f=e[10],u=n2+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h2-l)*p,this._y=(r-c)*p,this._z=(a2-s)*p}else if(n2>o&&n2>f){let p=2*Math.sqrt(1+n2-o-f);this._w=(h2-l)/p,this._x=.25*p,this._y=(s+a2)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n2-f);this._w=(r-c)/p,this._x=(s+a2)/p,this._y=.25*p,this._z=(l+h2)/p}else{let p=2*Math.sqrt(1+f-n2-o);this._w=(a2-s)/p,this._x=(r+c)/p,this._y=(l+h2)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n2=t.dot(e)+1;return n2<1e-8?(n2=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n2):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n2)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n2),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n2=this.angleTo(t);if(n2===0)return this;let s=Math.min(1,e/n2);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n2=t._x,s=t._y,r=t._z,a2=t._w,o=e._x,l=e._y,c=e._z,h2=e._w;return this._x=n2*h2+a2*o+s*c-r*l,this._y=s*h2+a2*l+r*o-n2*c,this._z=r*h2+a2*c+n2*l-s*o,this._w=a2*h2-n2*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n2=t._x,s=t._y,r=t._z,a2=t._w,o=this.dot(t);o<0&&(n2=-n2,s=-s,r=-r,a2=-a2,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h2=Math.sin(c);l=Math.sin(l*c)/h2,e=Math.sin(e*c)/h2,this._x=this._x*l+n2*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a2*e,this._onChangeCallback()}else this._x=this._x*l+n2*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a2*e,this.normalize();return this}slerpQuaternions(t,e,n2){return this.copy(t).slerp(e,n2)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n2=Math.random(),s=Math.sqrt(1-n2),r=Math.sqrt(n2);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F2=class i2{static{i2.prototype.isVector3=!0}constructor(t=0,e=0,n2=0){this.x=t,this.y=e,this.z=n2}set(t,e,n2){return n2===void 0&&(n2=this.z),this.x=t,this.y=e,this.z=n2,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n2=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n2+r[6]*s,this.y=r[1]*e+r[4]*n2+r[7]*s,this.z=r[2]*e+r[5]*n2+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n2=this.y,s=this.z,r=t.elements,a2=1/(r[3]*e+r[7]*n2+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n2+r[8]*s+r[12])*a2,this.y=(r[1]*e+r[5]*n2+r[9]*s+r[13])*a2,this.z=(r[2]*e+r[6]*n2+r[10]*s+r[14])*a2,this}applyQuaternion(t){let e=this.x,n2=this.y,s=this.z,r=t.x,a2=t.y,o=t.z,l=t.w,c=2*(a2*s-o*n2),h2=2*(o*e-r*s),f=2*(r*n2-a2*e);return this.x=e+l*c+a2*f-o*h2,this.y=n2+l*h2+o*c-r*f,this.z=s+l*f+r*h2-a2*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n2=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n2+r[8]*s,this.y=r[1]*e+r[5]*n2+r[9]*s,this.z=r[2]*e+r[6]*n2+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){let n2=this.length();return this.divideScalar(n2||1).multiplyScalar(kt(n2,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n2){return this.x=t.x+(e.x-t.x)*n2,this.y=t.y+(e.y-t.y)*n2,this.z=t.z+(e.z-t.z)*n2,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n2=t.x,s=t.y,r=t.z,a2=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a2-n2*l,this.z=n2*o-s*a2,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n2=t.dot(this)/e;return this.copy(t).multiplyScalar(n2)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n2=this.dot(t)/e;return Math.acos(kt(n2,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n2=this.y-t.y,s=this.z-t.z;return e*e+n2*n2+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n2){let s=Math.sin(e)*t;return this.x=s*Math.sin(n2),this.y=Math.cos(e)*t,this.z=s*Math.cos(n2),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n2){return this.x=t*Math.sin(e),this.y=n2,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n2=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n2,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n2=Math.sqrt(1-e*e);return this.x=n2*Math.cos(t),this.y=e,this.z=n2*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new F2,Rl=new an,Pt=class i3{static{i3.prototype.isMatrix3=!0}constructor(t,e,n2,s,r,a2,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n2,s,r,a2,o,l,c)}set(t,e,n2,s,r,a2,o,l,c){let h2=this.elements;return h2[0]=t,h2[1]=s,h2[2]=o,h2[3]=e,h2[4]=r,h2[5]=l,h2[6]=n2,h2[7]=a2,h2[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n2=t.elements;return e[0]=n2[0],e[1]=n2[1],e[2]=n2[2],e[3]=n2[3],e[4]=n2[4],e[5]=n2[5],e[6]=n2[6],e[7]=n2[7],e[8]=n2[8],this}extractBasis(t,e,n2){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n2.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n2=t.elements,s=e.elements,r=this.elements,a2=n2[0],o=n2[3],l=n2[6],c=n2[1],h2=n2[4],f=n2[7],u=n2[2],p=n2[5],_=n2[8],M=s[0],g=s[3],d=s[6],E=s[1],D3=s[4],y=s[7],b=s[2],T2=s[5],w=s[8];return r[0]=a2*M+o*E+l*b,r[3]=a2*g+o*D3+l*T2,r[6]=a2*d+o*y+l*w,r[1]=c*M+h2*E+f*b,r[4]=c*g+h2*D3+f*T2,r[7]=c*d+h2*y+f*w,r[2]=u*M+p*E+_*b,r[5]=u*g+p*D3+_*T2,r[8]=u*d+p*y+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n2=t[1],s=t[2],r=t[3],a2=t[4],o=t[5],l=t[6],c=t[7],h2=t[8];return e*a2*h2-e*o*c-n2*r*h2+n2*o*l+s*r*c-s*a2*l}invert(){let t=this.elements,e=t[0],n2=t[1],s=t[2],r=t[3],a2=t[4],o=t[5],l=t[6],c=t[7],h2=t[8],f=h2*a2-o*c,u=o*l-h2*r,p=c*r-a2*l,_=e*f+n2*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*c-h2*n2)*M,t[2]=(o*n2-s*a2)*M,t[3]=u*M,t[4]=(h2*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n2*l-c*e)*M,t[8]=(a2*e-n2*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n2,s,r,a2,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n2*l,n2*c,-n2*(l*a2+c*o)+a2+t,-s*c,s*l,-s*(-c*a2+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(so.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(so.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n2=Math.sin(t);return this.set(e,-n2,0,n2,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n2=t.elements;for(let s=0;s<9;s++)if(e[s]!==n2[s])return!1;return!0}fromArray(t,e=0){for(let n2=0;n2<9;n2++)this.elements[n2]=t[n2+e];return this}toArray(t=[],e=0){let n2=this.elements;return t[e]=n2[0],t[e+1]=n2[1],t[e+2]=n2[2],t[e+3]=n2[3],t[e+4]=n2[4],t[e+5]=n2[5],t[e+6]=n2[6],t[e+7]=n2[7],t[e+8]=n2[8],t}clone(){return new this.constructor().fromArray(this.elements)}},so=new Pt,Il=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){let i19={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a2){return this.enabled===!1||r===a2||!r||!a2||(this.spaces[r].transfer===qt&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[a2].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a2].fromXYZ)),this.spaces[a2].transfer===qt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gn?cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a2){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a2].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ni("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i19.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ni("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i19.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n2=[.3127,.329];return i19.define({[ls]:{primaries:t,whitePoint:n2,transfer:cs,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n2,transfer:qt,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i19}var Bt=Sh();function An(i19){return i19<.04045?i19*.0773993808:Math.pow(i19*.9478672986+.0521327014,2.4)}function Li(i19){return i19<.0031308?i19*12.92:1.055*Math.pow(i19,.41666)-.055}var pi,Cr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n2;if(t instanceof HTMLCanvasElement)n2=t;else{pi===void 0&&(pi=us("canvas")),pi.width=t.width,pi.height=t.height;let s=pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n2=pi}return n2.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=us("canvas");e.width=t.width,e.height=t.height;let n2=e.getContext("2d");n2.drawImage(t,0,0,t.width,t.height);let s=n2.getImageData(0,0,t.width,t.height),r=s.data;for(let a2=0;a2<r.length;a2++)r[a2]=An(r[a2]/255)*255;return n2.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n2=0;n2<e.length;n2++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n2]=Math.floor(An(e[n2]/255)*255):e[n2]=An(e[n2]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bh=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n2={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a2=0,o=s.length;a2<o;a2++)s[a2].isDataTexture?r.push(ro(s[a2].image)):r.push(ro(s[a2]))}else r=ro(s);n2.url=r}return e||(t.images[this.uuid]=n2),n2}};function ro(i19){return typeof HTMLImageElement<"u"&&i19 instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i19 instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i19 instanceof ImageBitmap?Cr.getDataURL(i19):i19.data?{data:Array.from(i19.data),width:i19.width,height:i19.height,type:i19.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Th=0,ao=new F2,we=class i4 extends mn{constructor(t=i4.DEFAULT_IMAGE,e=i4.DEFAULT_MAPPING,n2=sn,s=sn,r=_e,a2=Rn,o=qe,l=We,c=i4.DEFAULT_ANISOTROPY,h2=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Vn(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n2,this.wrapT=s,this.magFilter=r,this.minFilter=a2,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h2,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n2=t[e];if(n2===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n2&&s.isVector2&&n2.isVector2||s&&n2&&s.isVector3&&n2.isVector3||s&&n2&&s.isMatrix3&&n2.isMatrix3?s.copy(n2):this[e]=n2}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n2={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n2.userData=this.userData),e||(t.textures[this.uuid]=n2),n2}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Bo;we.DEFAULT_ANISOTROPY=1;var le=class i5{static{i5.prototype.isVector4=!0}constructor(t=0,e=0,n2=0,s=1){this.x=t,this.y=e,this.z=n2,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n2,s){return this.x=t,this.y=e,this.z=n2,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n2=this.y,s=this.z,r=this.w,a2=t.elements;return this.x=a2[0]*e+a2[4]*n2+a2[8]*s+a2[12]*r,this.y=a2[1]*e+a2[5]*n2+a2[9]*s+a2[13]*r,this.z=a2[2]*e+a2[6]*n2+a2[10]*s+a2[14]*r,this.w=a2[3]*e+a2[7]*n2+a2[11]*s+a2[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n2,s,r,l=t.elements,c=l[0],h2=l[4],f=l[8],u=l[1],p=l[5],_=l[9],M=l[2],g=l[6],d=l[10];if(Math.abs(h2-u)<.01&&Math.abs(f-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h2+u)<.1&&Math.abs(f+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D3=(c+1)/2,y=(p+1)/2,b=(d+1)/2,T2=(h2+u)/4,w=(f+M)/4,x=(_+g)/4;return D3>y&&D3>b?D3<.01?(n2=0,s=.707106781,r=.707106781):(n2=Math.sqrt(D3),s=T2/n2,r=w/n2):y>b?y<.01?(n2=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n2=T2/s,r=x/s):b<.01?(n2=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n2=w/r,s=x/r),this.set(n2,s,r,e),this}let E=Math.sqrt((g-_)*(g-_)+(f-M)*(f-M)+(u-h2)*(u-h2));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(f-M)/E,this.z=(u-h2)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){let n2=this.length();return this.divideScalar(n2||1).multiplyScalar(kt(n2,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n2){return this.x=t.x+(e.x-t.x)*n2,this.y=t.y+(e.y-t.y)*n2,this.z=t.z+(e.z-t.z)*n2,this.w=t.w+(e.w-t.w)*n2,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rr=class extends mn{constructor(t=1,e=1,n2={}){super(),n2=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n2),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n2.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n2.depth},r=new we(s),a2=n2.count;for(let o=0;o<a2;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n2),this.depthBuffer=n2.depthBuffer,this.stencilBuffer=n2.stencilBuffer,this.resolveColorBuffer=n2.resolveColorBuffer,this.resolveDepthBuffer=n2.resolveDepthBuffer,this.resolveStencilBuffer=n2.resolveStencilBuffer,this.storeMultisampledColorBuffer=n2.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n2.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n2.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n2.depthTexture,this.samples=n2.samples,this.multiview=n2.multiview,this.useArrayDepthTexture=n2.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n2=0;n2<this.textures.length;n2++)this.textures[n2].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n2=1){if(this.width!==t||this.height!==e||this.depth!==n2){this.width=t,this.height=e,this.depth=n2;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n2,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n2=t.textures.length;e<n2;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fe=class extends Rr{constructor(t=1,e=1,n2={}){super(t,e,n2),this.isWebGLRenderTarget=!0}},fs=class extends we{constructor(t=null,e=1,n2=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n2,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ir=class extends we{constructor(t=null,e=1,n2=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n2,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},se=class i6{static{i6.prototype.isMatrix4=!0}constructor(t,e,n2,s,r,a2,o,l,c,h2,f,u,p,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n2,s,r,a2,o,l,c,h2,f,u,p,_,M,g)}set(t,e,n2,s,r,a2,o,l,c,h2,f,u,p,_,M,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n2,d[12]=s,d[1]=r,d[5]=a2,d[9]=o,d[13]=l,d[2]=c,d[6]=h2,d[10]=f,d[14]=u,d[3]=p,d[7]=_,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i6().fromArray(this.elements)}copy(t){let e=this.elements,n2=t.elements;return e[0]=n2[0],e[1]=n2[1],e[2]=n2[2],e[3]=n2[3],e[4]=n2[4],e[5]=n2[5],e[6]=n2[6],e[7]=n2[7],e[8]=n2[8],e[9]=n2[9],e[10]=n2[10],e[11]=n2[11],e[12]=n2[12],e[13]=n2[13],e[14]=n2[14],e[15]=n2[15],this}copyPosition(t){let e=this.elements,n2=t.elements;return e[12]=n2[12],e[13]=n2[13],e[14]=n2[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n2){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n2.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n2.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n2){return this.set(t.x,e.x,n2.x,0,t.y,e.y,n2.y,0,t.z,e.z,n2.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n2=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a2=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n2[0]*s,e[1]=n2[1]*s,e[2]=n2[2]*s,e[3]=0,e[4]=n2[4]*r,e[5]=n2[5]*r,e[6]=n2[6]*r,e[7]=0,e[8]=n2[8]*a2,e[9]=n2[9]*a2,e[10]=n2[10]*a2,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n2=t.x,s=t.y,r=t.z,a2=Math.cos(n2),o=Math.sin(n2),l=Math.cos(s),c=Math.sin(s),h2=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a2*h2,p=a2*f,_=o*h2,M=o*f;e[0]=l*h2,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+p*c,e[10]=a2*l}else if(t.order==="YXZ"){let u=l*h2,p=l*f,_=c*h2,M=c*f;e[0]=u+M*o,e[4]=_*o-p,e[8]=a2*c,e[1]=a2*f,e[5]=a2*h2,e[9]=-o,e[2]=p*o-_,e[6]=M+u*o,e[10]=a2*l}else if(t.order==="ZXY"){let u=l*h2,p=l*f,_=c*h2,M=c*f;e[0]=u-M*o,e[4]=-a2*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a2*h2,e[9]=M-u*o,e[2]=-a2*c,e[6]=o,e[10]=a2*l}else if(t.order==="ZYX"){let u=a2*h2,p=a2*f,_=o*h2,M=o*f;e[0]=l*h2,e[4]=_*c-p,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a2*l}else if(t.order==="YZX"){let u=a2*l,p=a2*c,_=o*l,M=o*c;e[0]=l*h2,e[4]=M-u*f,e[8]=_*f+p,e[1]=f,e[5]=a2*h2,e[9]=-o*h2,e[2]=-c*h2,e[6]=p*f+_,e[10]=u-M*f}else if(t.order==="XZY"){let u=a2*l,p=a2*c,_=o*l,M=o*c;e[0]=l*h2,e[4]=-f,e[8]=c*h2,e[1]=u*f+M,e[5]=a2*h2,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h2,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Eh)}lookAt(t,e,n2){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Nn.crossVectors(n2,Ve),Nn.lengthSq()===0&&(Math.abs(n2.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Nn.crossVectors(n2,Ve)),Nn.normalize(),Ys.crossVectors(Ve,Nn),s[0]=Nn.x,s[4]=Ys.x,s[8]=Ve.x,s[1]=Nn.y,s[5]=Ys.y,s[9]=Ve.y,s[2]=Nn.z,s[6]=Ys.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n2=t.elements,s=e.elements,r=this.elements,a2=n2[0],o=n2[4],l=n2[8],c=n2[12],h2=n2[1],f=n2[5],u=n2[9],p=n2[13],_=n2[2],M=n2[6],g=n2[10],d=n2[14],E=n2[3],D3=n2[7],y=n2[11],b=n2[15],T2=s[0],w=s[4],x=s[8],A2=s[12],R=s[1],N=s[5],O=s[9],G2=s[13],P3=s[2],k=s[6],Z=s[10],J=s[14],nt=s[3],X=s[7],j=s[11],et=s[15];return r[0]=a2*T2+o*R+l*P3+c*nt,r[4]=a2*w+o*N+l*k+c*X,r[8]=a2*x+o*O+l*Z+c*j,r[12]=a2*A2+o*G2+l*J+c*et,r[1]=h2*T2+f*R+u*P3+p*nt,r[5]=h2*w+f*N+u*k+p*X,r[9]=h2*x+f*O+u*Z+p*j,r[13]=h2*A2+f*G2+u*J+p*et,r[2]=_*T2+M*R+g*P3+d*nt,r[6]=_*w+M*N+g*k+d*X,r[10]=_*x+M*O+g*Z+d*j,r[14]=_*A2+M*G2+g*J+d*et,r[3]=E*T2+D3*R+y*P3+b*nt,r[7]=E*w+D3*N+y*k+b*X,r[11]=E*x+D3*O+y*Z+b*j,r[15]=E*A2+D3*G2+y*J+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n2=t[4],s=t[8],r=t[12],a2=t[1],o=t[5],l=t[9],c=t[13],h2=t[2],f=t[6],u=t[10],p=t[14],_=t[3],M=t[7],g=t[11],d=t[15],E=l*p-c*u,D3=o*p-c*f,y=o*u-l*f,b=a2*p-c*h2,T2=a2*u-l*h2,w=a2*f-o*h2;return e*(M*E-g*D3+d*y)-n2*(_*E-g*b+d*T2)+s*(_*D3-M*b+d*w)-r*(_*y-M*T2+g*w)}determinantAffine(){let t=this.elements,e=t[0],n2=t[4],s=t[8],r=t[1],a2=t[5],o=t[9],l=t[2],c=t[6],h2=t[10];return e*(a2*h2-o*c)-n2*(r*h2-o*l)+s*(r*c-a2*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n2){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n2),this}invert(){let t=this.elements,e=t[0],n2=t[1],s=t[2],r=t[3],a2=t[4],o=t[5],l=t[6],c=t[7],h2=t[8],f=t[9],u=t[10],p=t[11],_=t[12],M=t[13],g=t[14],d=t[15],E=e*o-n2*a2,D3=e*l-s*a2,y=e*c-r*a2,b=n2*l-s*o,T2=n2*c-r*o,w=s*c-r*l,x=h2*M-f*_,A2=h2*g-u*_,R=h2*d-p*_,N=f*g-u*M,O=f*d-p*M,G2=u*d-p*g,P3=E*G2-D3*O+y*N+b*R-T2*A2+w*x;if(P3===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P3;return t[0]=(o*G2-l*O+c*N)*k,t[1]=(s*O-n2*G2-r*N)*k,t[2]=(M*w-g*T2+d*b)*k,t[3]=(u*T2-f*w-p*b)*k,t[4]=(l*R-a2*G2-c*A2)*k,t[5]=(e*G2-s*R+r*A2)*k,t[6]=(g*y-_*w-d*D3)*k,t[7]=(h2*w-u*y+p*D3)*k,t[8]=(a2*O-o*R+c*x)*k,t[9]=(n2*R-e*O-r*x)*k,t[10]=(_*T2-M*y+d*E)*k,t[11]=(f*y-h2*T2-p*E)*k,t[12]=(o*A2-a2*N-l*x)*k,t[13]=(e*N-n2*A2+s*x)*k,t[14]=(M*D3-_*b-g*E)*k,t[15]=(h2*b-f*D3+u*E)*k,this}scale(t){let e=this.elements,n2=t.x,s=t.y,r=t.z;return e[0]*=n2,e[4]*=s,e[8]*=r,e[1]*=n2,e[5]*=s,e[9]*=r,e[2]*=n2,e[6]*=s,e[10]*=r,e[3]*=n2,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n2=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n2,s))}makeTranslation(t,e,n2){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n2,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n2=Math.sin(t);return this.set(1,0,0,0,0,e,-n2,0,0,n2,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n2=Math.sin(t);return this.set(e,0,n2,0,0,1,0,0,-n2,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n2=Math.sin(t);return this.set(e,-n2,0,0,n2,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n2=Math.cos(e),s=Math.sin(e),r=1-n2,a2=t.x,o=t.y,l=t.z,c=r*a2,h2=r*o;return this.set(c*a2+n2,c*o-s*l,c*l+s*o,0,c*o+s*l,h2*o+n2,h2*l-s*a2,0,c*l-s*o,h2*l+s*a2,r*l*l+n2,0,0,0,0,1),this}makeScale(t,e,n2){return this.set(t,0,0,0,0,e,0,0,0,0,n2,0,0,0,0,1),this}makeShear(t,e,n2,s,r,a2){return this.set(1,n2,r,0,t,1,a2,0,e,s,1,0,0,0,0,1),this}compose(t,e,n2){let s=this.elements,r=e._x,a2=e._y,o=e._z,l=e._w,c=r+r,h2=a2+a2,f=o+o,u=r*c,p=r*h2,_=r*f,M=a2*h2,g=a2*f,d=o*f,E=l*c,D3=l*h2,y=l*f,b=n2.x,T2=n2.y,w=n2.z;return s[0]=(1-(M+d))*b,s[1]=(p+y)*b,s[2]=(_-D3)*b,s[3]=0,s[4]=(p-y)*T2,s[5]=(1-(u+d))*T2,s[6]=(g+E)*T2,s[7]=0,s[8]=(_+D3)*w,s[9]=(g-E)*w,s[10]=(1-(u+M))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n2){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n2.set(1,1,1),e.identity(),this;let a2=mi.set(s[0],s[1],s[2]).length(),o=mi.set(s[4],s[5],s[6]).length(),l=mi.set(s[8],s[9],s[10]).length();r<0&&(a2=-a2),je.copy(this);let c=1/a2,h2=1/o,f=1/l;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h2,je.elements[5]*=h2,je.elements[6]*=h2,je.elements[8]*=f,je.elements[9]*=f,je.elements[10]*=f,e.setFromRotationMatrix(je),n2.x=a2,n2.y=o,n2.z=l,this}makePerspective(t,e,n2,s,r,a2,o=rn,l=!1){let c=this.elements,h2=2*r/(e-t),f=2*r/(n2-s),u=(e+t)/(e-t),p=(n2+s)/(n2-s),_,M;if(l)_=r/(a2-r),M=a2*r/(a2-r);else if(o===rn)_=-(a2+r)/(a2-r),M=-2*a2*r/(a2-r);else if(o===hs)_=-a2/(a2-r),M=-a2*r/(a2-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h2,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n2,s,r,a2,o=rn,l=!1){let c=this.elements,h2=2/(e-t),f=2/(n2-s),u=-(e+t)/(e-t),p=-(n2+s)/(n2-s),_,M;if(l)_=1/(a2-r),M=a2/(a2-r);else if(o===rn)_=-2/(a2-r),M=-(a2+r)/(a2-r);else if(o===hs)_=-1/(a2-r),M=-r/(a2-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h2,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n2=t.elements;for(let s=0;s<16;s++)if(e[s]!==n2[s])return!1;return!0}fromArray(t,e=0){for(let n2=0;n2<16;n2++)this.elements[n2]=t[n2+e];return this}toArray(t=[],e=0){let n2=this.elements;return t[e]=n2[0],t[e+1]=n2[1],t[e+2]=n2[2],t[e+3]=n2[3],t[e+4]=n2[4],t[e+5]=n2[5],t[e+6]=n2[6],t[e+7]=n2[7],t[e+8]=n2[8],t[e+9]=n2[9],t[e+10]=n2[10],t[e+11]=n2[11],t[e+12]=n2[12],t[e+13]=n2[13],t[e+14]=n2[14],t[e+15]=n2[15],t}},mi=new F2,je=new se,Ah=new F2(0,0,0),Eh=new F2(1,1,1),Nn=new F2,Ys=new F2,Ve=new F2,Ll=new se,Dl=new an,En=class i7{constructor(t=0,e=0,n2=0,s=i7.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n2,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n2,s=this._order){return this._x=t,this._y=e,this._z=n2,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n2=!0){let s=t.elements,r=s[0],a2=s[4],o=s[8],l=s[1],c=s[5],h2=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h2,p),this._z=Math.atan2(-a2,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h2,-1,1)),Math.abs(h2)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a2,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a2,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h2,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-kt(a2,-1,1)),Math.abs(a2)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h2,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n2===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n2){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n2)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wh=0,Nl=new F2,gi=new an,vn=new se,Zs=new F2,Ki=new F2,Ch=new F2,Rh=new an,Ul=new F2(1,0,0),Fl=new F2(0,1,0),Ol=new F2(0,0,1),Bl={type:"added"},Ih={type:"removed"},_i={type:"childadded",child:null},oo={type:"childremoved",child:null},ke=class i8 extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i8.DEFAULT_UP.clone();let t=new F2,e=new En,n2=new an,s=new F2(1,1,1);function r(){n2.setFromEuler(e,!1)}function a2(){e.setFromQuaternion(n2,void 0,!1)}e._onChange(r),n2._onChange(a2),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n2},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Pt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Ul,t)}rotateY(t){return this.rotateOnAxis(Fl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ul,t)}translateY(t){return this.translateOnAxis(Fl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,n2){t.isVector3?Zs.copy(t):Zs.set(t,e,n2);let s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Ki,Zs,this.up):vn.lookAt(Zs,Ki,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(vn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),_i.child=t,this.dispatchEvent(_i),_i.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n2=0;n2<arguments.length;n2++)this.remove(arguments[n2]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n2=0,s=this.children.length;n2<s;n2++){let a2=this.children[n2].getObjectByProperty(t,e);if(a2!==void 0)return a2}}getObjectsByProperty(t,e,n2=[]){this[t]===e&&n2.push(this);let s=this.children;for(let r=0,a2=s.length;r<a2;r++)s[r].getObjectsByProperty(t,e,n2);return n2}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,Ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,Rh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n2=0,s=e.length;n2<s;n2++)e[n2].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n2=0,s=e.length;n2<s;n2++)e[n2].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n2=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n2-r[8]*s,r[13]+=n2-r[1]*e-r[5]*n2-r[9]*s,r[14]+=s-r[2]*e-r[6]*n2-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n2=0,s=e.length;n2<s;n2++)e[n2].updateMatrixWorld(t)}updateWorldMatrix(t,e,n2=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n2)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n2=!0),e===!0){let r=this.children;for(let a2=0,o=r.length;a2<o;a2++)r[a2].updateWorldMatrix(!1,!0,n2)}}toJSON(t){let e=t===void 0||typeof t=="string",n2={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n2.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h2=l.length;c<h2;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a2(t.geometries),l=a2(t.materials),c=a2(t.textures),h2=a2(t.images),f=a2(t.shapes),u=a2(t.skeletons),p=a2(t.animations),_=a2(t.nodes);o.length>0&&(n2.geometries=o),l.length>0&&(n2.materials=l),c.length>0&&(n2.textures=c),h2.length>0&&(n2.images=h2),f.length>0&&(n2.shapes=f),u.length>0&&(n2.skeletons=u),p.length>0&&(n2.animations=p),_.length>0&&(n2.nodes=_)}return n2.object=s,n2;function a2(o){let l=[];for(let c in o){let h2=o[c];delete h2.metadata,l.push(h2)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n2=0;n2<t.children.length;n2++){let s=t.children[n2];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new F2(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ph={type:"move"},Fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F2,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F2),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F2,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F2,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n2 of t.hand.values())this._getHandJoint(e,n2)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n2){let s=null,r=null,a2=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a2=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n2),d=this._getHandJoint(c,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h2=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h2.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n2),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n2),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ph)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a2!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n2=new zn;n2.matrixAutoUpdate=!1,n2.visible=!1,t.joints[e.jointName]=n2,t.add(n2)}return t.joints[e.jointName]}},Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Js={h:0,s:0,l:0};function lo(i19,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i19+(t-i19)*6*e:e<1/2?t:e<2/3?i19+(t-i19)*6*(2/3-e):i19}var Nt=class{constructor(t,e,n2){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n2)}set(t,e,n2){if(e===void 0&&n2===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n2);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Bt.colorSpaceToWorking(this,e),this}setRGB(t,e,n2,s=Bt.workingColorSpace){return this.r=t,this.g=e,this.b=n2,Bt.colorSpaceToWorking(this,s),this}setHSL(t,e,n2,s=Bt.workingColorSpace){if(t=Mh(t,1),e=kt(e,0,1),n2=kt(n2,0,1),e===0)this.r=this.g=this.b=n2;else{let r=n2<=.5?n2*(1+e):n2+e-n2*e,a2=2*n2-r;this.r=lo(a2,r,t+1/3),this.g=lo(a2,r,t),this.b=lo(a2,r,t-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n2(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a2=s[1],o=s[2];switch(a2){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n2(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n2(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n2(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a2=r.length;if(a2===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a2===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n2=Lc[t.toLowerCase()];return n2!==void 0?this.setHex(n2,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Bt.workingToColorSpace(Le.copy(this),t),Math.round(kt(Le.r*255,0,255))*65536+Math.round(kt(Le.g*255,0,255))*256+Math.round(kt(Le.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Bt.workingColorSpace){Bt.workingToColorSpace(Le.copy(this),e);let n2=Le.r,s=Le.g,r=Le.b,a2=Math.max(n2,s,r),o=Math.min(n2,s,r),l,c,h2=(o+a2)/2;if(o===a2)l=0,c=0;else{let f=a2-o;switch(c=h2<=.5?f/(a2+o):f/(2-a2-o),a2){case n2:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n2)/f+2;break;case r:l=(n2-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h2,t}getRGB(t,e=Bt.workingColorSpace){return Bt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=ze){Bt.workingToColorSpace(Le.copy(this),t);let e=Le.r,n2=Le.g,s=Le.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n2.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n2*255)},${Math.round(s*255)})`}offsetHSL(t,e,n2){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n2)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n2){return this.r=t.r+(e.r-t.r)*n2,this.g=t.g+(e.g-t.g)*n2,this.b=t.b+(e.b-t.b)*n2,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Js);let n2=no(Un.h,Js.h,e),s=no(Un.s,Js.s,e),r=no(Un.l,Js.l,e);return this.setHSL(n2,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n2=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n2+r[6]*s,this.g=r[1]*e+r[4]*n2+r[7]*s,this.b=r[2]*e+r[5]*n2+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Nt;Nt.NAMES=Lc;var Pr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},tn=new F2,yn=new F2,co=new F2,Mn=new F2,xi=new F2,vi=new F2,zl=new F2,ho=new F2,uo=new F2,fo=new F2,po=new le,mo=new le,go=new le,Tn=class i9{constructor(t=new F2,e=new F2,n2=new F2){this.a=t,this.b=e,this.c=n2}static getNormal(t,e,n2,s){s.subVectors(n2,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n2,s,r){tn.subVectors(s,e),yn.subVectors(n2,e),co.subVectors(t,e);let a2=tn.dot(tn),o=tn.dot(yn),l=tn.dot(co),c=yn.dot(yn),h2=yn.dot(co),f=a2*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h2)*u,_=(a2*h2-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n2,s){return this.getBarycoord(t,e,n2,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n2,s,r,a2,o,l){return this.getBarycoord(t,e,n2,s,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mn.x),l.addScaledVector(a2,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,n2,s,r,a2){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n2),go.fromBufferAttribute(t,s),a2.setScalar(0),a2.addScaledVector(po,r.x),a2.addScaledVector(mo,r.y),a2.addScaledVector(go,r.z),a2}static isFrontFacing(t,e,n2,s){return tn.subVectors(n2,e),yn.subVectors(t,e),tn.cross(yn).dot(s)<0}set(t,e,n2){return this.a.copy(t),this.b.copy(e),this.c.copy(n2),this}setFromPointsAndIndices(t,e,n2,s){return this.a.copy(t[e]),this.b.copy(t[n2]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n2,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n2),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i9.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i9.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n2,s,r){return i9.getInterpolation(t,this.a,this.b,this.c,e,n2,s,r)}containsPoint(t){return i9.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i9.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n2=this.a,s=this.b,r=this.c,a2,o;xi.subVectors(s,n2),vi.subVectors(r,n2),ho.subVectors(t,n2);let l=xi.dot(ho),c=vi.dot(ho);if(l<=0&&c<=0)return e.copy(n2);uo.subVectors(t,s);let h2=xi.dot(uo),f=vi.dot(uo);if(h2>=0&&f<=h2)return e.copy(s);let u=l*f-h2*c;if(u<=0&&l>=0&&h2<=0)return a2=l/(l-h2),e.copy(n2).addScaledVector(xi,a2);fo.subVectors(t,r);let p=xi.dot(fo),_=vi.dot(fo);if(_>=0&&p<=_)return e.copy(r);let M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n2).addScaledVector(vi,o);let g=h2*_-p*f;if(g<=0&&f-h2>=0&&p-_>=0)return zl.subVectors(r,s),o=(f-h2)/(f-h2+(p-_)),e.copy(s).addScaledVector(zl,o);let d=1/(g+M+u);return a2=M*d,o=u*d,e.copy(n2).addScaledVector(xi,a2).addScaledVector(vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new F2(1/0,1/0,1/0),e=new F2(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n2=t.length;e<n2;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n2=t.count;e<n2;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n2=t.length;e<n2;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n2=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n2),this.max.copy(t).add(n2),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n2=t.geometry;if(n2!==void 0){let r=n2.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a2=0,o=r.count;a2<o;a2++)t.isMesh===!0?t.getVertexPosition(a2,en):en.fromBufferAttribute(r,a2),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n2.boundingBox===null&&n2.computeBoundingBox(),$s.copy(n2.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let s=t.children;for(let r=0,a2=s.length;r<a2;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n2;return t.normal.x>0?(e=t.normal.x*this.min.x,n2=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n2=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n2+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n2+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n2+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n2+=t.normal.z*this.min.z),e<=-t.constant&&n2>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Ks.subVectors(this.max,Qi),yi.subVectors(t.a,Qi),Mi.subVectors(t.b,Qi),Si.subVectors(t.c,Qi),Fn.subVectors(Mi,yi),On.subVectors(Si,Mi),Qn.subVectors(yi,Si);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-Qn.z,Qn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,Qn.z,0,-Qn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-Qn.y,Qn.x,0];return!_o(e,yi,Mi,Si,Ks)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,yi,Mi,Si,Ks))?!1:(Qs.crossVectors(Fn,On),e=[Qs.x,Qs.y,Qs.z],_o(e,yi,Mi,Si,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new F2,new F2,new F2,new F2,new F2,new F2,new F2,new F2],en=new F2,$s=new on,yi=new F2,Mi=new F2,Si=new F2,Fn=new F2,On=new F2,Qn=new F2,Qi=new F2,Ks=new F2,Qs=new F2,jn=new F2;function _o(i19,t,e,n2,s){for(let r=0,a2=i19.length-3;r<=a2;r+=3){jn.fromArray(i19,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h2=n2.dot(jn);if(Math.max(-Math.max(l,c,h2),Math.min(l,c,h2))>o)return!1}return!0}var ge=new F2,js=new wt,Lh=0,Ee=class extends mn{constructor(t,e,n2=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n2,this.usage=qo,this.updateRanges=[],this.gpuType=Xe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n2){t*=this.itemSize,n2*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n2+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n2=this.count;e<n2;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n2=this.count;e<n2;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n2=this.count;e<n2;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n2=this.count;e<n2;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n2=this.count;e<n2;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n2=this.array[t*this.itemSize+e];return this.normalized&&(n2=fn(n2,this.array)),n2}setComponent(t,e,n2){return this.normalized&&(n2=Qt(n2,this.array)),this.array[t*this.itemSize+e]=n2,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n2){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n2=Qt(n2,this.array)),this.array[t+0]=e,this.array[t+1]=n2,this}setXYZ(t,e,n2,s){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n2=Qt(n2,this.array),s=Qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n2,this.array[t+2]=s,this}setXYZW(t,e,n2,s,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n2=Qt(n2,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n2,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class extends Ee{constructor(t,e,n2){super(new Uint16Array(t),e,n2)}},gs=class extends Ee{constructor(t,e,n2){super(new Uint32Array(t),e,n2)}},he=class extends Ee{constructor(t,e,n2){super(new Float32Array(t),e,n2)}},Dh=new on,ji=new F2,xo=new F2,wn=class{constructor(t=new F2,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n2=this.center;e!==void 0?n2.copy(e):Dh.setFromPoints(t).getCenter(n2);let s=0;for(let r=0,a2=t.length;r<a2;r++)s=Math.max(s,n2.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n2=this.center.distanceToSquared(t);return e.copy(t),n2>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);let e=ji.lengthSq();if(e>this.radius*this.radius){let n2=Math.sqrt(e),s=(n2-this.radius)*.5;this.center.addScaledVector(ji,s/n2),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(xo)),this.expandByPoint(ji.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nh=0,Je=new se,vo=new ke,bi=new F2,Ge=new on,ts=new on,Te=new F2,ye=class i10 extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?gs:ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n2=0){this.groups.push({start:t,count:e,materialIndex:n2})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n2=this.attributes.normal;if(n2!==void 0){let r=new Pt().getNormalMatrix(t);n2.applyNormalMatrix(r),n2.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n2){return Je.makeTranslation(t,e,n2),this.applyMatrix4(Je),this}scale(t,e,n2){return Je.makeScale(t,e,n2),this.applyMatrix4(Je),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n2=[];for(let s=0,r=t.length;s<r;s++){let a2=t[s];n2.push(a2.x,a2.y,a2.z||0)}this.setAttribute("position",new he(n2,3))}else{let n2=Math.min(t.length,e.count);for(let s=0;s<n2;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F2(-1/0,-1/0,-1/0),new F2(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n2=0,s=e.length;n2<s;n2++){let r=e[n2];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F2,1/0);return}if(t){let n2=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a2=e.length;r<a2;r++){let o=e[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Ge.min,ts.min),Ge.expandByPoint(Te),Te.addVectors(Ge.max,ts.max),Ge.expandByPoint(Te)):(Ge.expandByPoint(ts.min),Ge.expandByPoint(ts.max))}Ge.getCenter(n2);let s=0;for(let r=0,a2=t.count;r<a2;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n2.distanceToSquared(Te));if(e)for(let r=0,a2=e.length;r<a2;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h2=o.count;c<h2;c++)Te.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(t,c),Te.add(bi)),s=Math.max(s,n2.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n2=e.position,s=e.normal,r=e.uv,a2=this.getAttribute("tangent");(a2===void 0||a2.count!==n2.count)&&(a2=new Ee(new Float32Array(4*n2.count),4),this.setAttribute("tangent",a2));let o=[],l=[];for(let x=0;x<n2.count;x++)o[x]=new F2,l[x]=new F2;let c=new F2,h2=new F2,f=new F2,u=new wt,p=new wt,_=new wt,M=new F2,g=new F2;function d(x,A2,R){c.fromBufferAttribute(n2,x),h2.fromBufferAttribute(n2,A2),f.fromBufferAttribute(n2,R),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,A2),_.fromBufferAttribute(r,R),h2.sub(c),f.sub(c),p.sub(u),_.sub(u);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(M.copy(h2).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(h2,-_.x).multiplyScalar(N),o[x].add(M),o[A2].add(M),o[R].add(M),l[x].add(g),l[A2].add(g),l[R].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let x=0,A2=E.length;x<A2;++x){let R=E[x],N=R.start,O=R.count;for(let G2=N,P3=N+O;G2<P3;G2+=3)d(t.getX(G2+0),t.getX(G2+1),t.getX(G2+2))}let D3=new F2,y=new F2,b=new F2,T2=new F2;function w(x){b.fromBufferAttribute(s,x),T2.copy(b);let A2=o[x];D3.copy(A2),D3.sub(b.multiplyScalar(b.dot(A2))).normalize(),y.crossVectors(T2,A2);let N=y.dot(l[x])<0?-1:1;a2.setXYZW(x,D3.x,D3.y,D3.z,N)}for(let x=0,A2=E.length;x<A2;++x){let R=E[x],N=R.start,O=R.count;for(let G2=N,P3=N+O;G2<P3;G2+=3)w(t.getX(G2+0)),w(t.getX(G2+1)),w(t.getX(G2+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n2=this.getAttribute("normal");if(n2===void 0||n2.count!==e.count)n2=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n2);else for(let u=0,p=n2.count;u<p;u++)n2.setXYZ(u,0,0,0);let s=new F2,r=new F2,a2=new F2,o=new F2,l=new F2,c=new F2,h2=new F2,f=new F2;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a2.fromBufferAttribute(e,g),h2.subVectors(a2,r),f.subVectors(s,r),h2.cross(f),o.fromBufferAttribute(n2,_),l.fromBufferAttribute(n2,M),c.fromBufferAttribute(n2,g),o.add(h2),l.add(h2),c.add(h2),n2.setXYZ(_,o.x,o.y,o.z),n2.setXYZ(M,l.x,l.y,l.z),n2.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a2.fromBufferAttribute(e,u+2),h2.subVectors(a2,r),f.subVectors(s,r),h2.cross(f),n2.setXYZ(u+0,h2.x,h2.y,h2.z),n2.setXYZ(u+1,h2.x,h2.y,h2.z),n2.setXYZ(u+2,h2.x,h2.y,h2.z);this.normalizeNormals(),n2.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n2=t.count;e<n2;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){let c=o.array,h2=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h2),p=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h2;for(let d=0;d<h2;d++)u[_++]=c[p++]}return new Ee(u,h2,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i10,n2=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n2);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h2=0,f=c.length;h2<f;h2++){let u=c[h2],p=t(u,n2);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a2=this.groups;for(let o=0,l=a2.length;o<l;o++){let c=a2[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n2=this.attributes;for(let l in n2){let c=n2[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h2=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h2.push(p.toJSON(t.data))}h2.length>0&&(s[l]=h2,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a2=this.groups;a2.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a2)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n2=t.index;n2!==null&&this.setIndex(n2.clone());let s=t.attributes;for(let c in s){let h2=s[c];this.setAttribute(c,h2.clone(e))}let r=t.morphAttributes;for(let c in r){let h2=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h2.push(f[u].clone(e));this.morphAttributes[c]=h2}this.morphTargetsRelative=t.morphTargetsRelative;let a2=t.groups;for(let c=0,h2=a2.length;c<h2;c++){let f=a2[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n2){t*=this.stride,n2*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n2+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n2=new this.constructor(e,this.stride);return n2.setUsage(this.usage),n2}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Fe=new F2,ii=class i11{constructor(t,e,n2,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n2,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n2=this.data.count;e<n2;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n2=this.count;e<n2;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n2=this.count;e<n2;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n2=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n2=fn(n2,this.array)),n2}setComponent(t,e,n2){return this.normalized&&(n2=Qt(n2,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n2,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n2){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n2=Qt(n2,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n2,this}setXYZ(t,e,n2,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n2=Qt(n2,this.array),s=Qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n2,this.data.array[t+2]=s,this}setXYZW(t,e,n2,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n2=Qt(n2,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n2,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ds("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n2=0;n2<this.count;n2++){let s=n2*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i11(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ds("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n2=0;n2<this.count;n2++){let s=n2*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yo=new F2,Uh=new F2,Fh=new Pt,nn=class{constructor(t=new F2(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n2,s){return this.normal.set(t,e,n2),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n2){let s=yo.subVectors(n2,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n2=!0){let s=t.delta(yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a2=-(t.start.dot(this.normal)+this.constant)/r;return n2===!0&&(a2<0||a2>1)?null:e.copy(t.start).addScaledVector(s,a2)}intersectsLine(t){let e=this.distanceToPoint(t.start),n2=this.distanceToPoint(t.end);return e<0&&n2>0||n2<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n2=e||Fh.getNormalMatrix(t),s=this.coplanarPoint(yo).applyMatrix4(t),r=this.normal.applyMatrix3(n2).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Oh=0,Gn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=oi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n2=t[e];if(n2===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n2):s&&s.isVector2&&n2&&n2.isVector2||s&&s.isEuler&&n2&&n2.isEuler||s&&s.isVector3&&n2&&n2.isVector3?s.copy(n2):this[e]=n2}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n2={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n2.uuid=this.uuid,n2.type=this.type,n2.blending=this.blending,n2.side=this.side,n2.shadowSide=this.shadowSide,n2.vertexColors=this.vertexColors,n2.opacity=this.opacity,n2.transparent=this.transparent,n2.blendSrc=this.blendSrc,n2.blendDst=this.blendDst,n2.blendEquation=this.blendEquation,n2.blendSrcAlpha=this.blendSrcAlpha,n2.blendDstAlpha=this.blendDstAlpha,n2.blendEquationAlpha=this.blendEquationAlpha,n2.blendColor=this.blendColor.getHex(),n2.blendAlpha=this.blendAlpha,n2.depthFunc=this.depthFunc,n2.depthTest=this.depthTest,n2.depthWrite=this.depthWrite,n2.colorWrite=this.colorWrite,n2.clipIntersection=this.clipIntersection,n2.clipShadows=this.clipShadows,n2.stencilWriteMask=this.stencilWriteMask,n2.stencilFunc=this.stencilFunc,n2.stencilRef=this.stencilRef,n2.stencilFuncMask=this.stencilFuncMask,n2.stencilFail=this.stencilFail,n2.stencilZFail=this.stencilZFail,n2.stencilZPass=this.stencilZPass,n2.stencilWrite=this.stencilWrite,n2.polygonOffset=this.polygonOffset,n2.polygonOffsetFactor=this.polygonOffsetFactor,n2.polygonOffsetUnits=this.polygonOffsetUnits,n2.dithering=this.dithering,n2.alphaTest=this.alphaTest,n2.alphaHash=this.alphaHash,n2.alphaToCoverage=this.alphaToCoverage,n2.premultipliedAlpha=this.premultipliedAlpha,n2.forceSinglePass=this.forceSinglePass,n2.allowOverride=this.allowOverride,n2.visible=this.visible,n2.toneMapped=this.toneMapped,n2.name=this.name,this.color&&this.color.isColor&&(n2.color=this.color.getHex()),this.roughness!==void 0&&(n2.roughness=this.roughness),this.metalness!==void 0&&(n2.metalness=this.metalness),this.sheen!==void 0&&(n2.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n2.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n2.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n2.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n2.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n2.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n2.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n2.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n2.shininess=this.shininess),this.clearcoat!==void 0&&(n2.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n2.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n2.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n2.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n2.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n2.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n2.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n2.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n2.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n2.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n2.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n2.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n2.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n2.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n2.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n2.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n2.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n2.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n2.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n2.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n2.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n2.lightMap=this.lightMap.toJSON(t).uuid,n2.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n2.aoMap=this.aoMap.toJSON(t).uuid,n2.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n2.bumpMap=this.bumpMap.toJSON(t).uuid,n2.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n2.normalMap=this.normalMap.toJSON(t).uuid,n2.normalMapType=this.normalMapType,n2.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n2.displacementMap=this.displacementMap.toJSON(t).uuid,n2.displacementScale=this.displacementScale,n2.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n2.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n2.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n2.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n2.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n2.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n2.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n2.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n2.combine=this.combine)),this.envMapRotation!==void 0&&(n2.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n2.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n2.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n2.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n2.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n2.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n2.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n2.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n2.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n2.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n2.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n2.size=this.size),this.sizeAttenuation!==void 0&&(n2.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n2.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n2.rotation=this.rotation),this.depthPacking!==void 0&&(n2.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n2.linewidth=this.linewidth),this.linecap!==void 0&&(n2.linecap=this.linecap),this.linejoin!==void 0&&(n2.linejoin=this.linejoin),this.dashSize!==void 0&&(n2.dashSize=this.dashSize),this.gapSize!==void 0&&(n2.gapSize=this.gapSize),this.scale!==void 0&&(n2.scale=this.scale),this.wireframe!==void 0&&(n2.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n2.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n2.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n2.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n2.flatShading=this.flatShading),this.fog!==void 0&&(n2.fog=this.fog),Object.keys(this.userData).length>0&&(n2.userData=this.userData);function s(r){let a2=[];for(let o in r){let l=r[o];delete l.metadata,a2.push(l)}return a2}if(e){let r=s(t.textures),a2=s(t.images);r.length>0&&(n2.textures=r),a2.length>0&&(n2.images=a2)}return n2}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n2=>new nn().fromJSON(n2))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n2=t.normalScale;Array.isArray(n2)===!1&&(n2=[n2,n2]),this.normalScale=new wt().fromArray(n2)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n2=null;if(e!==null){let s=e.length;n2=new Array(s);for(let r=0;r!==s;++r)n2[r]=e[r].clone()}return this.clippingPlanes=n2,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_s=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ti,es=new F2,Ai=new F2,Ei=new F2,wi=new wt,ns=new wt,Dc=new se,tr=new F2,is=new F2,er=new F2,Vl=new wt,Mo=new wt,Gl=new wt,Lr=class extends ke{constructor(t=new _s){if(super(),this.isSprite=!0,this.type="Sprite",Ti===void 0){Ti=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n2=new Oi(e,5);Ti.setIndex([0,1,2,0,2,3]),Ti.setAttribute("position",new ii(n2,3,0,!1)),Ti.setAttribute("uv",new ii(n2,2,3,!1))}this.geometry=Ti,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ai.setFromMatrixScale(this.matrixWorld),Dc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ei.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ai.multiplyScalar(-Ei.z);let n2=this.material.rotation,s,r;n2!==0&&(r=Math.cos(n2),s=Math.sin(n2));let a2=this.center;nr(tr.set(-.5,-.5,0),Ei,a2,Ai,s,r),nr(is.set(.5,-.5,0),Ei,a2,Ai,s,r),nr(er.set(.5,.5,0),Ei,a2,Ai,s,r),Vl.set(0,0),Mo.set(1,0),Gl.set(1,1);let o=t.ray.intersectTriangle(tr,is,er,!1,es);if(o===null&&(nr(is.set(-.5,.5,0),Ei,a2,Ai,s,r),Mo.set(0,1),o=t.ray.intersectTriangle(tr,er,is,!1,es),o===null))return;let l=t.ray.origin.distanceTo(es);l<t.near||l>t.far||e.push({distance:l,point:es.clone(),uv:Tn.getInterpolation(es,tr,is,er,Vl,Mo,Gl,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function nr(i19,t,e,n2,s,r){wi.subVectors(i19,e).addScalar(.5).multiply(n2),s!==void 0?(ns.x=r*wi.x-s*wi.y,ns.y=s*wi.x+r*wi.y):ns.copy(wi),i19.copy(t),i19.x+=ns.x,i19.y+=ns.y,i19.applyMatrix4(Dc)}var bn=new F2,So=new F2,ir=new F2,sr=new F2,Dr=class{constructor(t=new F2,e=new F2(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n2=e.dot(this.direction);return n2<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n2)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n2,s){So.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),sr.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a2=-this.direction.dot(ir),o=sr.dot(this.direction),l=-sr.dot(ir),c=sr.lengthSq(),h2=Math.abs(1-a2*a2),f,u,p,_;if(h2>0)if(f=a2*l-o,u=a2*o-l,_=r*h2,f>=0)if(u>=-_)if(u<=_){let M=1/h2;f*=M,u*=M,p=f*(f+a2*u+2*o)+u*(a2*f+u+2*l)+c}else u=r,f=Math.max(0,-(a2*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a2*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a2*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a2*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a2>0?-r:r,f=Math.max(0,-(a2*u+o)),p=-f*f+u*(u+2*l)+c;return n2&&n2.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(So).addScaledVector(ir,u),p}intersectSphere(t,e){if(t.radius<0)return null;bn.subVectors(t.center,this.origin);let n2=bn.dot(this.direction),s=bn.dot(bn)-n2*n2,r=t.radius*t.radius;if(s>r)return null;let a2=Math.sqrt(r-s),o=n2-a2,l=n2+a2;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n2=-(this.origin.dot(t.normal)+t.constant)/e;return n2>=0?n2:null}intersectPlane(t,e){let n2=this.distanceToPlane(t);return n2===null?null:this.at(n2,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n2,s,r,a2,o,l,c=1/this.direction.x,h2=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n2=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n2=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h2>=0?(r=(t.min.y-u.y)*h2,a2=(t.max.y-u.y)*h2):(r=(t.max.y-u.y)*h2,a2=(t.min.y-u.y)*h2),n2>a2||r>s||((r>n2||isNaN(n2))&&(n2=r),(a2<s||isNaN(s))&&(s=a2),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n2>l||o>s)||((o>n2||n2!==n2)&&(n2=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n2>=0?n2:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n2,s,r){let a2=this.origin,o=this.direction,l=o.x,c=o.y,h2=o.z,f=t.x-a2.x,u=t.y-a2.y,p=t.z-a2.z,_=e.x-a2.x,M=e.y-a2.y,g=e.z-a2.z,d=n2.x-a2.x,E=n2.y-a2.y,D3=n2.z-a2.z,y=Math.abs(l),b=Math.abs(c),T2=Math.abs(h2),w,x,A2,R,N,O,G2,P3,k,Z,J,nt;if(y>=b&&y>=T2?(A2=l,O=f,k=_,nt=d,l>=0?(w=c,x=h2,R=u,N=p,G2=M,P3=g,Z=E,J=D3):(w=h2,x=c,R=p,N=u,G2=g,P3=M,Z=D3,J=E)):b>=T2?(A2=c,O=u,k=M,nt=E,c>=0?(w=h2,x=l,R=p,N=f,G2=g,P3=_,Z=D3,J=d):(w=l,x=h2,R=f,N=p,G2=_,P3=g,Z=d,J=D3)):(A2=h2,O=p,k=g,nt=D3,h2>=0?(w=l,x=c,R=f,N=u,G2=_,P3=M,Z=d,J=E):(w=c,x=l,R=u,N=f,G2=M,P3=_,Z=E,J=d)),A2===0)return null;let X=w/A2,j=x/A2,et=1/A2,Et=R-X*O,Tt=N-j*O,te=G2-X*k,Ht=P3-j*k,Yt=Z-X*nt,q2=J-j*nt,Q=Yt*Ht-q2*te,_t=Et*q2-Tt*Yt,Lt=te*Tt-Ht*Et;if(s){if(Q<0||_t<0||Lt<0)return null}else if((Q<0||_t<0||Lt<0)&&(Q>0||_t>0||Lt>0))return null;let mt=Q+_t+Lt;if(mt===0)return null;let Ot=et*(Q*O+_t*k+Lt*nt);return(mt>0?Ot<0:Ot>0)?null:this.at(Ot/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kl=new se,ti=new Dr,rr=new wn,Hl=new F2,ar=new F2,or=new F2,lr=new F2,bo=new F2,cr=new F2,Wl=new F2,hr=new F2,Ce=class extends ke{constructor(t=new ye,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n2=Object.keys(e);if(n2.length>0){let s=e[n2[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a2=s.length;r<a2;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n2=this.geometry,s=n2.attributes.position,r=n2.morphAttributes.position,a2=n2.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h2=o[l],f=r[l];h2!==0&&(bo.fromBufferAttribute(f,t),a2?cr.addScaledVector(bo,h2):cr.addScaledVector(bo.sub(e),h2))}e.add(cr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n2=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n2.boundingSphere===null&&n2.computeBoundingSphere(),rr.copy(n2.boundingSphere),rr.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(rr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(rr,Hl)===null||ti.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(kl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(kl),!(n2.boundingBox!==null&&ti.intersectsBox(n2.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n2){let s,r=this.geometry,a2=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h2=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a2))for(let _=0,M=u.length;_<M;_++){let g=u[_],d=a2[g.materialIndex],E=Math.max(g.start,p.start),D3=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=E,b=D3;y<b;y+=3){let T2=o.getX(y),w=o.getX(y+1),x=o.getX(y+2);s=ur(this,d,t,n2,c,h2,f,T2,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let g=_,d=M;g<d;g+=3){let E=o.getX(g),D3=o.getX(g+1),y=o.getX(g+2);s=ur(this,a2,t,n2,c,h2,f,E,D3,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a2))for(let _=0,M=u.length;_<M;_++){let g=u[_],d=a2[g.materialIndex],E=Math.max(g.start,p.start),D3=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=E,b=D3;y<b;y+=3){let T2=y,w=y+1,x=y+2;s=ur(this,d,t,n2,c,h2,f,T2,w,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,d=M;g<d;g+=3){let E=g,D3=g+1,y=g+2;s=ur(this,a2,t,n2,c,h2,f,E,D3,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Bh(i19,t,e,n2,s,r,a2,o){let l;if(t.side===De?l=n2.intersectTriangle(a2,r,s,!0,o):l=n2.intersectTriangle(s,r,a2,t.side===Cn,o),l===null)return null;hr.copy(o),hr.applyMatrix4(i19.matrixWorld);let c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i19}}function ur(i19,t,e,n2,s,r,a2,o,l,c){i19.getVertexPosition(o,ar),i19.getVertexPosition(l,or),i19.getVertexPosition(c,lr);let h2=Bh(i19,t,e,n2,ar,or,lr,Wl);if(h2){let f=new F2;Tn.getBarycoord(Wl,ar,or,lr,f),s&&(h2.uv=Tn.getInterpolatedAttribute(s,o,l,c,f,new wt)),r&&(h2.uv1=Tn.getInterpolatedAttribute(r,o,l,c,f,new wt)),a2&&(h2.normal=Tn.getInterpolatedAttribute(a2,o,l,c,f,new F2),h2.normal.dot(n2.direction)>0&&h2.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F2,materialIndex:0};Tn.getNormal(ar,or,lr,u.normal),h2.face=u,h2.barycoord=f}return h2}var Bi=class extends we{constructor(t=null,e=1,n2=1,s,r,a2,o,l,c=ve,h2=ve,f,u){super(null,a2,o,l,c,h2,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n2},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},si=class extends Ee{constructor(t,e,n2,s=1){super(t,e,n2),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ci=new se,Xl=new se,dr=[],ql=new on,zh=new se,ss=new Ce,rs=new wn,Nr=class extends Ce{constructor(t,e,n2){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n2*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n2,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n2;s++)this.setMatrixAt(s,zh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n2=0;n2<e;n2++)this.getMatrixAt(n2,Ci),ql.copy(t.boundingBox).applyMatrix4(Ci),this.boundingBox.union(ql)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n2=0;n2<e;n2++)this.getMatrixAt(n2,Ci),rs.copy(t.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n2=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n2.length+1,a2=t*r+1;for(let o=0;o<n2.length;o++)n2[o]=s[a2+o]}raycast(t,e){let n2=this.matrixWorld,s=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n2),t.ray.intersectsSphere(rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ci),Xl.multiplyMatrices(n2,Ci),ss.matrixWorld=Xl,ss.raycast(t,dr);for(let a2=0,o=dr.length;a2<o;a2++){let l=dr[a2];l.instanceId=r,l.object=this,e.push(l)}dr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n2=e.morphTargetInfluences,s=n2.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,ca,Xe));let r=this.morphTexture.source.data.data,a2=0;for(let c=0;c<n2.length;c++)a2+=n2[c];let o=this.geometry.morphTargetsRelative?1:1-a2,l=s*t;return r[l]=o,r.set(n2,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ei=new wn,Vh=new wt(.5,.5),fr=new F2,xs=class{constructor(t=new nn,e=new nn,n2=new nn,s=new nn,r=new nn,a2=new nn){this.planes=[t,e,n2,s,r,a2]}set(t,e,n2,s,r,a2){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n2),o[3].copy(s),o[4].copy(r),o[5].copy(a2),this}copy(t){let e=this.planes;for(let n2=0;n2<6;n2++)e[n2].copy(t.planes[n2]);return this}setFromProjectionMatrix(t,e=rn,n2=!1){let s=this.planes,r=t.elements,a2=r[0],o=r[1],l=r[2],c=r[3],h2=r[4],f=r[5],u=r[6],p=r[7],_=r[8],M=r[9],g=r[10],d=r[11],E=r[12],D3=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a2,p-h2,d-_,b-E).normalize(),s[1].setComponents(c+a2,p+h2,d+_,b+E).normalize(),s[2].setComponents(c+o,p+f,d+M,b+D3).normalize(),s[3].setComponents(c-o,p-f,d-M,b-D3).normalize(),n2)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,p-u,d-g,b-y).normalize();else if(s[4].setComponents(c-l,p-u,d-g,b-y).normalize(),e===rn)s[5].setComponents(c+l,p+u,d+g,b+y).normalize();else if(e===hs)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=Vh.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n2=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n2)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n2=0;n2<6;n2++){let s=e[n2];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n2=0;n2<6;n2++)if(e[n2].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ur=class extends we{constructor(t,e,n2,s,r=_e,a2=_e,o,l,c){super(t,e,n2,s,r,a2,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h2=this;function f(){h2.needsUpdate=!0,h2._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;!("requestVideoFrameCallback"in t)&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},vs=class extends we{constructor(t=[],e=Yn,n2,s,r,a2,o,l,c,h2){super(t,e,n2,s,r,a2,o,l,c,h2),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fr=class extends we{constructor(t,e,n2,s,r,a2,o,l,c){super(t,e,n2,s,r,a2,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class extends we{constructor(t,e,n2=cn,s,r,a2,o=ve,l=ve,c,h2=pn,f=1){if(h2!==pn&&h2!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a2,o,l,h2,n2,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends Hn{constructor(t,e=cn,n2=Yn,s,r,a2=ve,o=ve,l,c=pn){let h2={width:t,height:t,depth:1},f=[h2,h2,h2,h2,h2,h2];super(t,t,e,n2,s,r,a2,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ys=class extends we{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class i12 extends ye{constructor(t=1,e=1,n2=1,s=1,r=1,a2=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n2,widthSegments:s,heightSegments:r,depthSegments:a2};let o=this;s=Math.floor(s),r=Math.floor(r),a2=Math.floor(a2);let l=[],c=[],h2=[],f=[],u=0,p=0;_("z","y","x",-1,-1,n2,e,t,a2,r,0),_("z","y","x",1,-1,n2,e,-t,a2,r,1),_("x","z","y",1,1,t,n2,e,s,a2,2),_("x","z","y",1,-1,t,n2,-e,s,a2,3),_("x","y","z",1,-1,t,e,n2,s,r,4),_("x","y","z",-1,-1,t,e,-n2,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h2,3)),this.setAttribute("uv",new he(f,2));function _(M,g,d,E,D3,y,b,T2,w,x,A2){let R=y/w,N=b/x,O=y/2,G2=b/2,P3=T2/2,k=w+1,Z=x+1,J=0,nt=0,X=new F2;for(let j=0;j<Z;j++){let et=j*N-G2;for(let Et=0;Et<k;Et++){let Tt=Et*R-O;X[M]=Tt*E,X[g]=et*D3,X[d]=P3,c.push(X.x,X.y,X.z),X[M]=0,X[g]=0,X[d]=T2>0?1:-1,h2.push(X.x,X.y,X.z),f.push(Et/w),f.push(1-j/x),J+=1}}for(let j=0;j<x;j++)for(let et=0;et<w;et++){let Et=u+et+k*j,Tt=u+et+k*(j+1),te=u+(et+1)+k*(j+1),Ht=u+(et+1)+k*j;l.push(Et,Tt,Ht),l.push(Tt,te,Ht),nt+=6}o.addGroup(p,nt,A2),p+=nt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i12(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Br=class i13 extends ye{constructor(t=1,e=1,n2=1,s=32,r=1,a2=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n2,radialSegments:s,heightSegments:r,openEnded:a2,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h2=[],f=[],u=[],p=[],_=0,M=[],g=n2/2,d=0;E(),a2===!1&&(t>0&&D3(!0),e>0&&D3(!1)),this.setIndex(h2),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(p,2));function E(){let y=new F2,b=new F2,T2=0,w=(e-t)/n2;for(let x=0;x<=r;x++){let A2=[],R=x/r,N=R*(e-t)+t;for(let O=0;O<=s;O++){let G2=O/s,P3=G2*l+o,k=Math.sin(P3),Z=Math.cos(P3);b.x=N*k,b.y=-R*n2+g,b.z=N*Z,f.push(b.x,b.y,b.z),y.set(k,w,Z).normalize(),u.push(y.x,y.y,y.z),p.push(G2,1-R),A2.push(_++)}M.push(A2)}for(let x=0;x<s;x++)for(let A2=0;A2<r;A2++){let R=M[A2][x],N=M[A2+1][x],O=M[A2+1][x+1],G2=M[A2][x+1];(t>0||A2!==0)&&(h2.push(R,N,G2),T2+=3),(e>0||A2!==r-1)&&(h2.push(N,O,G2),T2+=3)}c.addGroup(d,T2,0),d+=T2}function D3(y){let b=_,T2=new wt,w=new F2,x=0,A2=y===!0?t:e,R=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*R,0),u.push(0,R,0),p.push(.5,.5),_++;let N=_;for(let O=0;O<=s;O++){let P3=O/s*l+o,k=Math.cos(P3),Z=Math.sin(P3);w.x=A2*Z,w.y=g*R,w.z=A2*k,f.push(w.x,w.y,w.z),u.push(0,R,0),T2.x=k*.5+.5,T2.y=Z*.5*R+.5,p.push(T2.x,T2.y),_++}for(let O=0;O<s;O++){let G2=b+O,P3=N+O;y===!0?h2.push(P3,P3+1,G2):h2.push(P3+1,P3,G2),x+=3}c.addGroup(d,x,y===!0?1:2),d+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i13(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class i14 extends ye{constructor(t=1,e=1,n2=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n2,heightSegments:s};let r=t/2,a2=e/2,o=Math.floor(n2),l=Math.floor(s),c=o+1,h2=l+1,f=t/o,u=e/l,p=[],_=[],M=[],g=[];for(let d=0;d<h2;d++){let E=d*u-a2;for(let D3=0;D3<c;D3++){let y=D3*f-r;_.push(y,-E,0),M.push(0,0,1),g.push(D3/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let D3=E+c*d,y=E+c*(d+1),b=E+1+c*(d+1),T2=E+1+c*d;p.push(D3,y,T2),p.push(y,b,T2)}this.setIndex(p),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i14(t.width,t.height,t.widthSegments,t.heightSegments)}},zr=class i15 extends ye{constructor(t=1,e=.4,n2=12,s=48,r=Math.PI*2,a2=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n2,tubularSegments:s,arc:r,thetaStart:a2,thetaLength:o},n2=Math.floor(n2),s=Math.floor(s);let l=[],c=[],h2=[],f=[],u=new F2,p=new F2,_=new F2;for(let M=0;M<=n2;M++){let g=a2+M/n2*o;for(let d=0;d<=s;d++){let E=d/s*r;p.x=(t+e*Math.cos(g))*Math.cos(E),p.y=(t+e*Math.cos(g))*Math.sin(E),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),_.subVectors(p,u).normalize(),h2.push(_.x,_.y,_.z),f.push(d/s),f.push(M/n2)}}for(let M=1;M<=n2;M++)for(let g=1;g<=s;g++){let d=(s+1)*M+g-1,E=(s+1)*(M-1)+g-1,D3=(s+1)*(M-1)+g,y=(s+1)*M+g;l.push(d,E,y),l.push(E,D3,y)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h2,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i15(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hi(i19){let t={};for(let e in i19){t[e]={};for(let n2 in i19[e]){let s=i19[e][n2];if(Yl(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n2]=null):t[e][n2]=s.clone();else if(Array.isArray(s))if(Yl(s[0])){let r=[];for(let a2=0,o=s.length;a2<o;a2++)r[a2]=s[a2].clone();t[e][n2]=r}else t[e][n2]=s.slice();else t[e][n2]=s}}return t}function Ne(i19){let t={};for(let e=0;e<i19.length;e++){let n2=hi(i19[e]);for(let s in n2)t[s]=n2[s]}return t}function Yl(i19){return i19&&(i19.isColor||i19.isMatrix3||i19.isMatrix4||i19.isVector2||i19.isVector3||i19.isVector4||i19.isTexture||i19.isQuaternion)}function Gh(i19){let t=[];for(let e=0;e<i19.length;e++)t.push(i19[e].clone());return t}function Zo(i19){let t=i19.getRenderTarget();return t===null?i19.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}var In={clone:hi,merge:Ne},kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hi(t.uniforms),this.uniformsGroups=Gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a2=this.uniforms[s].value;a2&&a2.isTexture?e.uniforms[s]={type:"t",value:a2.toJSON(t).uuid}:a2&&a2.isColor?e.uniforms[s]={type:"c",value:a2.getHex()}:a2&&a2.isVector2?e.uniforms[s]={type:"v2",value:a2.toArray()}:a2&&a2.isVector3?e.uniforms[s]={type:"v3",value:a2.toArray()}:a2&&a2.isVector4?e.uniforms[s]={type:"v4",value:a2.toArray()}:a2&&a2.isMatrix3?e.uniforms[s]={type:"m3",value:a2.toArray()}:a2&&a2.isMatrix4?e.uniforms[s]={type:"m4",value:a2.toArray()}:e.uniforms[s]={value:a2}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n2={};for(let s in this.extensions)this.extensions[s]===!0&&(n2[s]=!0);return Object.keys(n2).length>0&&(e.extensions=n2),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n2 in t.uniforms){let s=t.uniforms[n2];switch(this.uniforms[n2]={},s.type){case"t":this.uniforms[n2].value=e[s.value]||null;break;case"c":this.uniforms[n2].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n2].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n2].value=new F2().fromArray(s.value);break;case"v4":this.uniforms[n2].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n2].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[n2].value=new se().fromArray(s.value);break;default:this.uniforms[n2].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n2 in t.extensions)this.extensions[n2]=t.extensions[n2];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vi=class extends ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vr=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gr=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ri(i19,t){return!i19||i19.constructor===t?i19:typeof t.BYTES_PER_ELEMENT=="number"?new t(i19):Array.prototype.slice.call(i19)}function To(i19){return i19!==void 0&&i19.inTangents!==void 0&&i19.outTangents!==void 0}var Wn=class{constructor(t,e,n2,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n2),this.sampleValues=e,this.valueSize=n2,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n2=this._cachedIndex,s=e[n2],r=e[n2-1];n:{t:{let a2;e:{i:if(!(t<s)){for(let o=n2+2;;){if(s===void 0){if(t<r)break i;return n2=e.length,this._cachedIndex=n2,this.copySampleValue_(n2-1)}if(n2===o)break;if(r=s,s=e[++n2],t<s)break t}a2=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n2=2,r=o);for(let l=n2-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n2===l)break;if(s=r,r=e[--n2-1],t>=r)break t}a2=n2,n2=0;break e}break n}for(;n2<a2;){let o=n2+a2>>>1;t<e[o]?a2=o:n2=o+1}if(s=e[n2],r=e[n2-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n2=e.length,this._cachedIndex=n2,this.copySampleValue_(n2-1)}this._cachedIndex=n2,this.intervalChanged_(n2,r,s)}return this.interpolate_(n2,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n2=this.sampleValues,s=this.valueSize,r=t*s;for(let a2=0;a2!==s;++a2)e[a2]=n2[r+a2];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kr=class extends Wn{constructor(t,e,n2,s){super(t,e,n2,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eo,endingEnd:Eo}}intervalChanged_(t,e,n2){let s=this.parameterPositions,r=t-2,a2=t+1,o=s[r],l=s[a2];if(o===void 0)switch(this.getSettings_().endingStart){case wo:r=t,o=2*e-n2;break;case Co:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n2}if(l===void 0)switch(this.getSettings_().endingEnd){case wo:a2=t,l=2*n2-e;break;case Co:a2=1,l=n2+s[1]-s[0];break;default:a2=t-1,l=e}let c=(n2-e)*.5,h2=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n2),this._offsetPrev=r*h2,this._offsetNext=a2*h2}interpolate_(t,e,n2,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h2=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n2-e)/(s-e),M=_*_,g=M*_,d=-u*g+2*u*M-u*_,E=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*_+1,D3=(-1-p)*g+(1.5+p)*M+.5*_,y=p*g-p*M;for(let b=0;b!==o;++b)r[b]=d*a2[h2+b]+E*a2[c+b]+D3*a2[l+b]+y*a2[f+b];return r}},Hr=class extends Wn{constructor(t,e,n2,s){super(t,e,n2,s)}interpolate_(t,e,n2,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h2=(n2-e)/(s-e),f=1-h2;for(let u=0;u!==o;++u)r[u]=a2[c+u]*f+a2[l+u]*h2;return r}},Wr=class extends Wn{constructor(t,e,n2,s){super(t,e,n2,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xr=class extends Wn{interpolate_(t,e,n2,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h2=this.inTangents,f=this.outTangents;if(!h2||!f){let _=(n2-e)/(s-e),M=1-_;for(let g=0;g!==o;++g)r[g]=a2[c+g]*M+a2[l+g]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let M=a2[c+_],g=a2[l+_],d=p*u+_*2,E=f[d],D3=f[d+1],y=t*u+_*2,b=h2[y],T2=h2[y+1],w=Xh(n2,e,E,b,s);r[_]=Nc(w,M,D3,T2,g)}return r}};function Nc(i19,t,e,n2,s){let r=1-i19;return r*r*r*t+3*r*r*i19*e+3*r*i19*i19*n2+i19*i19*i19*s}function Wh(i19,t,e,n2,s){let r=1-i19;return 3*r*r*(e-t)+6*r*i19*(n2-e)+3*i19*i19*(s-n2)}function Xh(i19,t,e,n2,s){let r=(i19-t)/(s-t);for(let a2=0;a2<8;a2++){let o=Nc(r,t,e,n2,s)-i19;if(Math.abs(o)<1e-10)break;let l=Wh(r,t,e,n2,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var He=class{constructor(t,e,n2,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ri(e,this.TimeBufferType),this.values=Ri(n2,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n2;if(e.toJSON!==this.toJSON)n2=e.toJSON(t);else{n2={name:t.name,times:Ri(t.times,Array),values:Ri(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n2.interpolation=s),To(t.settings)&&(n2.settings={inTangents:Ri(t.settings.inTangents,Array),outTangents:Ri(t.settings.outTangents,Array)})}return n2.type=t.ValueTypeName,n2}InterpolantFactoryMethodDiscrete(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case os:e=this.InterpolantFactoryMethodDiscrete;break;case Er:e=this.InterpolantFactoryMethodLinear;break;case gr:e=this.InterpolantFactoryMethodSmooth;break;case Ao:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n2="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n2);return It("KeyframeTrack:",n2),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return gr;case this.InterpolantFactoryMethodBezier:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n2=0,s=e.length;n2!==s;++n2)e[n2]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n2=0,s=e.length;n2!==s;++n2)e[n2]*=t;To(this.settings)&&(Zl(this.settings.inTangents,t),Zl(this.settings.outTangents,t))}return this}trim(t,e){let n2=this.times,s=n2.length,r=0,a2=s-1;for(;r!==s&&n2[r]<t;)++r;for(;a2!==-1&&n2[a2]>e;)--a2;if(++a2,r!==0||a2!==s){r>=a2&&(a2=Math.max(a2,1),r=a2-1);let o=this.getValueSize();this.times=n2.slice(r,a2),this.values=this.values.slice(r*o,a2*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n2=this.times,s=this.values,r=n2.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let a2=null;for(let o=0;o!==r;o++){let l=n2[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a2!==null&&a2>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,a2),t=!1;break}a2=l}if(s!==void 0&&yh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n2=this.getValueSize(),s=this.getInterpolation()===gr,r=t.length-1,a2=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h2=t[o+1];if(c!==h2&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n2,u=f-n2,p=f+n2;for(let _=0;_!==n2;++_){let M=e[f+_];if(M!==e[u+_]||M!==e[p+_]){l=!0;break}}}if(l){if(o!==a2){t[a2]=t[o];let f=o*n2,u=a2*n2;for(let p=0;p!==n2;++p)e[u+p]=e[f+p]}++a2}}if(r>0){t[a2]=t[r];for(let o=r*n2,l=a2*n2,c=0;c!==n2;++c)e[l+c]=e[o+c];++a2}return a2!==t.length?(this.times=t.slice(0,a2),this.values=e.slice(0,a2*n2)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n2=this.constructor,s=new n2(this.name,t,e);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zl(i19,t){for(let e=0,n2=i19.length;e!==n2;e+=2)i19[e]*=t}He.prototype.ValueTypeName="";He.prototype.TimeBufferType=Float32Array;He.prototype.ValueBufferType=Float32Array;He.prototype.DefaultInterpolation=Er;var Xn=class extends He{constructor(t,e,n2){super(t,e,n2)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=os;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends He{constructor(t,e,n2,s){super(t,e,n2,s)}};qr.prototype.ValueTypeName="color";var Yr=class extends He{constructor(t,e,n2,s){super(t,e,n2,s)}};Yr.prototype.ValueTypeName="number";var Zr=class extends Wn{constructor(t,e,n2,s){super(t,e,n2,s)}interpolate_(t,e,n2,s){let r=this.resultBuffer,a2=this.sampleValues,o=this.valueSize,l=(n2-e)/(s-e),c=t*o;for(let h2=c+o;c!==h2;c+=4)an.slerpFlat(r,0,a2,c-o,a2,c,l);return r}},Ms=class extends He{constructor(t,e,n2,s){super(t,e,n2,s)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends He{constructor(t,e,n2){super(t,e,n2)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=os;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends He{constructor(t,e,n2,s){super(t,e,n2,s)}};Jr.prototype.ValueTypeName="vector";var $r=class{constructor(t,e,n2){let s=this,r=!1,a2=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n2,this._abortController=null,this.itemStart=function(h2){o++,r===!1&&s.onStart!==void 0&&s.onStart(h2,a2,o),r=!0},this.itemEnd=function(h2){a2++,s.onProgress!==void 0&&s.onProgress(h2,a2,o),a2===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h2){s.onError!==void 0&&s.onError(h2)},this.resolveURL=function(h2){return h2=h2.normalize("NFC"),l?l(h2):h2},this.setURLModifier=function(h2){return l=h2,this},this.addHandler=function(h2,f){return c.push(h2,f),this},this.removeHandler=function(h2){let f=c.indexOf(h2);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h2){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h2))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uc=new $r,Kr=class{constructor(t){this.manager=t!==void 0?t:Uc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n2=this;return new Promise(function(s,r){n2.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new F2,mr=new an,dn=new F2,Ss=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pr,mr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n2=!1){super.updateWorldMatrix(t,e,n2),this.matrixWorld.decompose(pr,mr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bn=new F2,Jl=new wt,$l=new wt,Oe=class extends Ss{constructor(t=50,e=1,n2=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n2,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n2){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n2.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,$l),e.subVectors($l,Jl)}setViewOffset(t,e,n2,s,r,a2){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n2,this.view.offsetY=s,this.view.width=r,this.view.height=a2,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,n2=2*e,s=this.aspect*n2,r=-.5*s,a2=this.view;if(this.view!==null&&this.view.enabled){let l=a2.fullWidth,c=a2.fullHeight;r+=a2.offsetX*s/l,e-=a2.offsetY*n2/c,s*=a2.width/l,n2*=a2.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n2,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ai=class extends Ss{constructor(t=-1,e=1,n2=1,s=-1,r=.1,a2=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n2,this.bottom=s,this.near=r,this.far=a2,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n2,s,r,a2){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n2,this.view.offsetY=s,this.view.width=r,this.view.height=a2,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n2=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n2-t,a2=n2+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h2=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a2=r+c*this.view.width,o-=h2*this.view.offsetY,l=o-h2*this.view.height}this.projectionMatrix.makeOrthographic(r,a2,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qr=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ii=-90,Pi=1,jr=class extends ke{constructor(t,e,n2){super(),this.type="CubeCamera",this.renderTarget=n2,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Ii,Pi,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Ii,Pi,t,e);r.layers=this.layers,this.add(r);let a2=new Oe(Ii,Pi,t,e);a2.layers=this.layers,this.add(a2);let o=new Oe(Ii,Pi,t,e);o.layers=this.layers,this.add(o);let l=new Oe(Ii,Pi,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Ii,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n2,s,r,a2,o,l]=e;for(let c of e)this.remove(c);if(t===rn)n2.up.set(0,1,0),n2.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a2.up.set(0,0,1),a2.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hs)n2.up.set(0,-1,0),n2.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a2.up.set(0,0,-1),a2.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n2,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a2,o,l,c,h2]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n2.texture.generateMipmaps;n2.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n2,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n2,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a2),t.setRenderTarget(n2,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n2,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n2,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n2.texture.generateMipmaps=M,t.setRenderTarget(n2,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h2),t.setRenderTarget(f,u,p),t.xr.enabled=_,n2.texture.needsPMREMUpdate=!0}},ta=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},bs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=qh.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qh(){this._document.hidden===!1&&this.reset()}var Jo="\\[\\]\\.:\\/",Yh=new RegExp("["+Jo+"]","g"),$o="[^"+Jo+"]",Zh="[^"+Jo.replace("\\.","")+"]",Jh=/((?:WC+[\/:])*)/.source.replace("WC",$o),$h=/(WCOD+)?/.source.replace("WCOD",Zh),Kh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$o),Qh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$o),jh=new RegExp("^"+Jh+$h+Kh+Qh+"$"),tu=["material","materials","bones","map"],Ro=class{constructor(t,e,n2){let s=n2||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n2=this._targetGroup.nCachedObjects_,s=this._bindings[n2];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n2=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n2.length;s!==r;++s)n2[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n2=t.length;e!==n2;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n2=t.length;e!==n2;++e)t[e].unbind()}},ae=class i16{constructor(t,e,n2){this.path=e,this.parsedPath=n2||i16.parseTrackName(e),this.node=i16.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n2){return t&&t.isAnimationObjectGroup?new i16.Composite(t,e,n2):new i16(t,e,n2)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yh,"")}static parseTrackName(t){let e=jh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n2={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n2.nodeName&&n2.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n2.nodeName.substring(s+1);tu.indexOf(r)!==-1&&(n2.nodeName=n2.nodeName.substring(0,s),n2.objectName=r)}if(n2.propertyName===null||n2.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n2}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n2=t.skeleton.getBoneByName(e);if(n2!==void 0)return n2}if(t.children){let n2=function(r){for(let a2=0;a2<r.length;a2++){let o=r[a2];if(o.name===e||o.uuid===e)return o;let l=n2(o.children);if(l)return l}return null},s=n2(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n2=this.resolvedProperty;for(let s=0,r=n2.length;s!==r;++s)t[e++]=n2[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n2=this.resolvedProperty;for(let s=0,r=n2.length;s!==r;++s)n2[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n2=this.resolvedProperty;for(let s=0,r=n2.length;s!==r;++s)n2[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n2=this.resolvedProperty;for(let s=0,r=n2.length;s!==r;++s)n2[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n2=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i16.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n2){let c=e.objectIndex;switch(n2){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h2=0;h2<t.length;h2++)if(t[h2].name===c){c=h2;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n2]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n2]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a2=t[s];if(a2===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a2,this.propertyIndex=r}else a2.fromArray!==void 0&&a2.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a2):Array.isArray(a2)?(l=this.BindingType.EntireArray,this.resolvedProperty=a2):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Ro;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jm=new Float32Array(1),Io=class i17{static{i17.prototype.isMatrix2=!0}constructor(t,e,n2,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n2,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n2=0;n2<4;n2++)this.elements[n2]=t[n2+e];return this}set(t,e,n2,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n2,r[3]=s,this}};function Ko(i19,t,e,n2){let s=eu(n2);switch(e){case Ho:return i19*t;case ca:return i19*t/s.components*s.byteLength;case ha:return i19*t/s.components*s.byteLength;case Jn:return i19*t*2/s.components*s.byteLength;case ua:return i19*t*2/s.components*s.byteLength;case Wo:return i19*t*3/s.components*s.byteLength;case qe:return i19*t*4/s.components*s.byteLength;case da:return i19*t*4/s.components*s.byteLength;case Ds:case Ns:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*8;case Us:case Fs:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i19,16)*Math.max(t,8)/4;case fa:case ma:return Math.max(i19,8)*Math.max(t,8)/2;case _a:case xa:case ya:case Ma:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*8;case va:case Os:case Sa:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i19+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i19+4)/5)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i19+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i19+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i19+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i19+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i19+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i19+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i19+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i19+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i19+9)/10)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i19+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i19+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i19+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Ba:case za:return Math.ceil(i19/4)*Math.ceil(t/4)*16;case Va:case Ga:return Math.ceil(i19/4)*Math.ceil(t/4)*8;case Bs:case ka:return Math.ceil(i19/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eu(i19){switch(i19){case We:case zo:return{byteLength:1,components:1};case Wi:case Vo:case Ae:return{byteLength:2,components:1};case oa:case la:return{byteLength:2,components:4};case cn:case aa:case Xe:return{byteLength:4,components:1};case Go:case ko:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i19}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ih(){let i19=null,t=!1,e=null,n2=null;function s(r,a2){n2=i19.requestAnimationFrame(s),e(r,a2)}return{start:function(){t!==!0&&e!==null&&i19!==null&&(n2=i19.requestAnimationFrame(s),t=!0)},stop:function(){i19!==null&&i19.cancelAnimationFrame(n2),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i19=r}}}function au(i19){let t=new WeakMap;function e(o,l){let c=o.array,h2=o.usage,f=c.byteLength,u=i19.createBuffer();i19.bindBuffer(l,u),i19.bufferData(l,c,h2),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i19.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i19.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i19.HALF_FLOAT:p=i19.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i19.SHORT;else if(c instanceof Uint32Array)p=i19.UNSIGNED_INT;else if(c instanceof Int32Array)p=i19.INT;else if(c instanceof Int8Array)p=i19.BYTE;else if(c instanceof Uint8Array)p=i19.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i19.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n2(o,l,c){let h2=l.array,f=l.updateRanges;if(i19.bindBuffer(c,o),f.length===0)i19.bufferSubData(c,0,h2);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,f[u]=M)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let M=f[p];i19.bufferSubData(c,M.start*h2.BYTES_PER_ELEMENT,h2,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i19.deleteBuffer(l.buffer),t.delete(o))}function a2(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h2=t.get(o);(!h2||h2.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n2(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a2}}var ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ou="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$u=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ju=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ed=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ad=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,od=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cd=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,md2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_d=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Od=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$d=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_f=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Af=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ef=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,If=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Df=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ff=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Of=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ut={alphahash_fragment:ou,alphahash_pars_fragment:lu,alphamap_fragment:cu,alphamap_pars_fragment:hu,alphatest_fragment:uu,alphatest_pars_fragment:du,aomap_fragment:fu,aomap_pars_fragment:pu,batching_pars_vertex:mu,batching_vertex:gu,begin_vertex:_u,beginnormal_vertex:xu,bsdfs:vu,iridescence_fragment:yu,bumpmap_pars_fragment:Mu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:Tu,clipping_planes_vertex:Au,color_fragment:Eu,color_pars_fragment:wu,color_pars_vertex:Cu,color_vertex:Ru,common:Iu,cube_uv_reflection_fragment:Pu,defaultnormal_vertex:Lu,displacementmap_pars_vertex:Du,displacementmap_vertex:Nu,emissivemap_fragment:Uu,emissivemap_pars_fragment:Fu,colorspace_fragment:Ou,colorspace_pars_fragment:Bu,envmap_fragment:zu,envmap_common_pars_fragment:Vu,envmap_pars_fragment:Gu,envmap_pars_vertex:ku,envmap_physical_pars_fragment:ju,envmap_vertex:Hu,fog_vertex:Wu,fog_pars_vertex:Xu,fog_fragment:qu,fog_pars_fragment:Yu,gradientmap_pars_fragment:Zu,lightmap_pars_fragment:Ju,lights_lambert_fragment:$u,lights_lambert_pars_fragment:Ku,lights_pars_begin:Qu,lights_toon_fragment:td,lights_toon_pars_fragment:ed,lights_phong_fragment:nd,lights_phong_pars_fragment:id,lights_physical_fragment:sd,lights_physical_pars_fragment:rd,lights_fragment_begin:ad,lights_fragment_maps:od,lights_fragment_end:ld,lightprobes_pars_fragment:cd,logdepthbuf_fragment:hd,logdepthbuf_pars_fragment:ud,logdepthbuf_pars_vertex:dd,logdepthbuf_vertex:fd,map_fragment:pd,map_pars_fragment:md2,map_particle_fragment:gd,map_particle_pars_fragment:_d,metalnessmap_fragment:xd,metalnessmap_pars_fragment:vd,morphinstance_vertex:yd,morphcolor_vertex:Md,morphnormal_vertex:Sd,morphtarget_pars_vertex:bd,morphtarget_vertex:Td,normal_fragment_begin:Ad,normal_fragment_maps:Ed,normal_pars_fragment:wd,normal_pars_vertex:Cd,normal_vertex:Rd,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Pd,clearcoat_normal_fragment_maps:Ld,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Nd,opaque_fragment:Ud,packing:Fd,premultiplied_alpha_fragment:Od,project_vertex:Bd,dithering_fragment:zd,dithering_pars_fragment:Vd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:kd,shadowmap_pars_fragment:Hd,shadowmap_pars_vertex:Wd,shadowmap_vertex:Xd,shadowmask_pars_fragment:qd,skinbase_vertex:Yd,skinning_pars_vertex:Zd,skinning_vertex:Jd,skinnormal_vertex:$d,specularmap_fragment:Kd,specularmap_pars_fragment:Qd,tonemapping_fragment:jd,tonemapping_pars_fragment:tf,transmission_fragment:ef,transmission_pars_fragment:nf,uv_pars_fragment:sf,uv_pars_vertex:rf,uv_vertex:af,worldpos_vertex:of,background_vert:lf,background_frag:cf,backgroundCube_vert:hf,backgroundCube_frag:uf,cube_vert:df,cube_frag:ff,depth_vert:pf,depth_frag:mf,distance_vert:gf,distance_frag:_f,equirect_vert:xf,equirect_frag:vf,linedashed_vert:yf,linedashed_frag:Mf,meshbasic_vert:Sf,meshbasic_frag:bf,meshlambert_vert:Tf,meshlambert_frag:Af,meshmatcap_vert:Ef,meshmatcap_frag:wf,meshnormal_vert:Cf,meshnormal_frag:Rf,meshphong_vert:If,meshphong_frag:Pf,meshphysical_vert:Lf,meshphysical_frag:Df,meshtoon_vert:Nf,meshtoon_frag:Uf,points_vert:Ff,points_frag:Of,shadow_vert:Bf,shadow_frag:zf,sprite_vert:Vf,sprite_frag:Gf},ht={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F2},probesMax:{value:new F2},probesResolution:{value:new F2}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},xn={basic:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ne([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ne([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ne([ht.points,ht.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ne([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ne([ht.common,ht.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ne([ht.sprite,ht.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Ne([ht.common,ht.displacementmap,{referencePosition:{value:new F2},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Ne([ht.lights,ht.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};xn.physical={uniforms:Ne([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Xa={r:0,b:0,g:0},kf=new se,sh=new Pt;sh.set(-1,0,0,0,1,0,0,0,1);function Hf(i19,t,e,n2,s,r){let a2=new Nt(0),o=s===!0?0:1,l,c,h2=null,f=0,u=null;function p(E){let D3=E.isScene===!0?E.background:null;if(D3&&D3.isTexture){let y=E.backgroundBlurriness>0;D3=t.get(D3,y)}return D3}function _(E){let D3=!1,y=p(E);y===null?g(a2,o):y&&y.isColor&&(g(y,1),D3=!0);let b=i19.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i19.autoClear||D3)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i19.clear(i19.autoClearColor,i19.autoClearDepth,i19.autoClearStencil))}function M(E,D3){let y=p(D3);y&&(y.isCubeTexture||y.mapping===Ps)?(c===void 0&&(c=new Ce(new ri(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:hi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T2,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n2.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=D3.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D3.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kf.makeRotationFromEuler(D3.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sh),c.material.toneMapped=Bt.getTransfer(y.colorSpace)!==qt,(h2!==y||f!==y.version||u!==i19.toneMapping)&&(c.material.needsUpdate=!0,h2=y,f=y.version,u=i19.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ce(new zi(2,2),new ue({name:"BackgroundMaterial",uniforms:hi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n2.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=D3.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h2!==y||f!==y.version||u!==i19.toneMapping)&&(l.material.needsUpdate=!0,h2=y,f=y.version,u=i19.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,D3){E.getRGB(Xa,Zo(i19)),e.buffers.color.setClear(Xa.r,Xa.g,Xa.b,D3,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a2},setClearColor:function(E,D3=1){a2.set(E),o=D3,g(a2,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(a2,o)},render:_,addToRenderList:M,dispose:d}}function Wf(i19,t){let e=i19.getParameter(i19.MAX_VERTEX_ATTRIBS),n2={},s=u(null),r=s,a2=!1;function o(N,O,G2,P3,k){let Z=!1,J=f(N,P3,G2,O);r!==J&&(r=J,c(r.object)),Z=p(N,P3,G2,k),Z&&_(N,P3,G2,k),k!==null&&t.update(k,i19.ELEMENT_ARRAY_BUFFER),(Z||a2)&&(a2=!1,y(N,O,G2,P3),k!==null&&i19.bindBuffer(i19.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i19.createVertexArray()}function c(N){return i19.bindVertexArray(N)}function h2(N){return i19.deleteVertexArray(N)}function f(N,O,G2,P3){let k=P3.wireframe===!0,Z=n2[O.id];Z===void 0&&(Z={},n2[O.id]=Z);let J=N.isInstancedMesh===!0?N.id:0,nt=Z[J];nt===void 0&&(nt={},Z[J]=nt);let X=nt[G2.id];X===void 0&&(X={},nt[G2.id]=X);let j=X[k];return j===void 0&&(j=u(l()),X[k]=j),j}function u(N){let O=[],G2=[],P3=[];for(let k=0;k<e;k++)O[k]=0,G2[k]=0,P3[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G2,attributeDivisors:P3,object:N,attributes:{},index:null}}function p(N,O,G2,P3){let k=r.attributes,Z=O.attributes,J=0,nt=G2.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=k[X],Et=Z[X];if(Et===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Et=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Et=N.instanceColor)),et===void 0||et.attribute!==Et||Et&&et.data!==Et.data)return!0;J++}return r.attributesNum!==J||r.index!==P3}function _(N,O,G2,P3){let k={},Z=O.attributes,J=0,nt=G2.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=Z[X];et===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let Et={};Et.attribute=et,et&&et.data&&(Et.data=et.data),k[X]=Et,J++}r.attributes=k,r.attributesNum=J,r.index=P3}function M(){let N=r.newAttributes;for(let O=0,G2=N.length;O<G2;O++)N[O]=0}function g(N){d(N,0)}function d(N,O){let G2=r.newAttributes,P3=r.enabledAttributes,k=r.attributeDivisors;G2[N]=1,P3[N]===0&&(i19.enableVertexAttribArray(N),P3[N]=1),k[N]!==O&&(i19.vertexAttribDivisor(N,O),k[N]=O)}function E(){let N=r.newAttributes,O=r.enabledAttributes;for(let G2=0,P3=O.length;G2<P3;G2++)O[G2]!==N[G2]&&(i19.disableVertexAttribArray(G2),O[G2]=0)}function D3(N,O,G2,P3,k,Z,J){J===!0?i19.vertexAttribIPointer(N,O,G2,k,Z):i19.vertexAttribPointer(N,O,G2,P3,k,Z)}function y(N,O,G2,P3){M();let k=P3.attributes,Z=G2.getAttributes(),J=O.defaultAttributeValues;for(let nt in Z){let X=Z[nt];if(X.location>=0){let j=k[nt];if(j===void 0&&(nt==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),nt==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let et=j.normalized,Et=j.itemSize,Tt=t.get(j);if(Tt===void 0)continue;let te=Tt.buffer,Ht=Tt.type,Yt=Tt.bytesPerElement,q2=Ht===i19.INT||Ht===i19.UNSIGNED_INT||j.gpuType===aa;if(j.isInterleavedBufferAttribute){let Q=j.data,_t=Q.stride,Lt=j.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<X.locationSize;mt++)d(X.location+mt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&P3._maxInstanceCount===void 0&&(P3._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)g(X.location+mt);i19.bindBuffer(i19.ARRAY_BUFFER,te);for(let mt=0;mt<X.locationSize;mt++)D3(X.location+mt,Et/X.locationSize,Ht,et,_t*Yt,(Lt+Et/X.locationSize*mt)*Yt,q2)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)d(X.location+Q,j.meshPerAttribute);N.isInstancedMesh!==!0&&P3._maxInstanceCount===void 0&&(P3._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<X.locationSize;Q++)g(X.location+Q);i19.bindBuffer(i19.ARRAY_BUFFER,te);for(let Q=0;Q<X.locationSize;Q++)D3(X.location+Q,Et/X.locationSize,Ht,et,Et*Yt,Et/X.locationSize*Q*Yt,q2)}}else if(J!==void 0){let et=J[nt];if(et!==void 0)switch(et.length){case 2:i19.vertexAttrib2fv(X.location,et);break;case 3:i19.vertexAttrib3fv(X.location,et);break;case 4:i19.vertexAttrib4fv(X.location,et);break;default:i19.vertexAttrib1fv(X.location,et)}}}}E()}function b(){A2();for(let N in n2){let O=n2[N];for(let G2 in O){let P3=O[G2];for(let k in P3){let Z=P3[k];for(let J in Z)h2(Z[J].object),delete Z[J];delete P3[k]}}delete n2[N]}}function T2(N){if(n2[N.id]===void 0)return;let O=n2[N.id];for(let G2 in O){let P3=O[G2];for(let k in P3){let Z=P3[k];for(let J in Z)h2(Z[J].object),delete Z[J];delete P3[k]}}delete n2[N.id]}function w(N){for(let O in n2){let G2=n2[O];for(let P3 in G2){let k=G2[P3];if(k[N.id]===void 0)continue;let Z=k[N.id];for(let J in Z)h2(Z[J].object),delete Z[J];delete k[N.id]}}}function x(N){for(let O in n2){let G2=n2[O],P3=N.isInstancedMesh===!0?N.id:0,k=G2[P3];if(k!==void 0){for(let Z in k){let J=k[Z];for(let nt in J)h2(J[nt].object),delete J[nt];delete k[Z]}delete G2[P3],Object.keys(G2).length===0&&delete n2[O]}}}function A2(){R(),a2=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A2,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:T2,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:g,disableUnusedAttributes:E}}function Xf(i19,t,e){let n2;function s(l){n2=l}function r(l,c){i19.drawArrays(n2,l,c),e.update(c,n2,1)}function a2(l,c,h2){h2!==0&&(i19.drawArraysInstanced(n2,l,c,h2),e.update(c,n2,h2))}function o(l,c,h2){if(h2===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n2,l,0,c,0,h2);let u=0;for(let p=0;p<h2;p++)u+=c[p];e.update(u,n2,1)}this.setMode=s,this.render=r,this.renderInstances=a2,this.renderMultiDraw=o}function qf(i19,t,e,n2){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i19.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a2(w){return!(w!==qe&&n2.convert(w)!==i19.getParameter(i19.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let x=w===Ae&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==We&&w!==Xe&&!x&&n2.convert(w)!==i19.getParameter(i19.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i19.getShaderPrecisionFormat(i19.VERTEX_SHADER,i19.HIGH_FLOAT).precision>0&&i19.getShaderPrecisionFormat(i19.FRAGMENT_SHADER,i19.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i19.getShaderPrecisionFormat(i19.VERTEX_SHADER,i19.MEDIUM_FLOAT).precision>0&&i19.getShaderPrecisionFormat(i19.FRAGMENT_SHADER,i19.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h2=l(c);h2!==c&&(It("WebGLRenderer:",c,"not supported, using",h2,"instead."),c=h2);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i19.getParameter(i19.MAX_TEXTURE_IMAGE_UNITS),_=i19.getParameter(i19.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i19.getParameter(i19.MAX_TEXTURE_SIZE),g=i19.getParameter(i19.MAX_CUBE_MAP_TEXTURE_SIZE),d=i19.getParameter(i19.MAX_VERTEX_ATTRIBS),E=i19.getParameter(i19.MAX_VERTEX_UNIFORM_VECTORS),D3=i19.getParameter(i19.MAX_VARYING_VECTORS),y=i19.getParameter(i19.MAX_FRAGMENT_UNIFORM_VECTORS),b=i19.getParameter(i19.MAX_SAMPLES),T2=i19.getParameter(i19.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a2,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:D3,maxFragmentUniforms:y,maxSamples:b,samples:T2}}function Yf(i19){let t=this,e=null,n2=0,s=!1,r=!1,a2=new nn,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n2!==0||s;return s=u,n2=f.length,p},this.beginShadows=function(){r=!0,h2(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h2(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,d=i19.get(f);if(!s||_===null||_.length===0||r&&!g)r?h2(null):c();else{let E=r?0:n2,D3=E*4,y=d.clippingState||null;l.value=y,y=h2(_,u,D3,p);for(let b=0;b!==D3;++b)y[b]=e[b];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n2>0),t.numPlanes=n2,t.numIntersection=0}function h2(f,u,p,_){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let d=p+M*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let D3=0,y=p;D3!==M;++D3,y+=4)a2.copy(f[D3]).applyMatrix4(E,o),a2.normal.toArray(g,y),g[y+3]=a2.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Yi=4,Zf=6,Jf=20,$f=256,zs=new ai,Fc=new Nt,Qo=null,jo=0,tl=0,el=!1,Kf=new F2,ui=new F2,Ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n2=.1,s=100,r={}){let{size:a2=256,position:o=Kf}=r;Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a2);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n2,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,jo,tl),this._renderer.xr.enabled=el,t.scissorTest=!1,qi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yn||t.mapping===ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n2=e||this._allocateTargets();return this._textureToCubeUV(t,n2),this._applyPMREM(n2),this._cleanup(n2),n2}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n2={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:Ae,format:qe,colorSpace:ls,depthBuffer:!1},s=Oc(t,e,n2);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n2);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Qf(r)),this._blurMaterial=tp(r,t,e),this._ggxMaterial=jf(r,t,e)}return s}_compileMaterial(t){let e=new Ce(new ye,t);this._renderer.compile(e,zs)}_sceneToCubeUV(t,e,n2,s,r){let l=new Oe(90,1,e,n2),c=[1,-1,1,1,1,1],h2=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Fc),f.toneMapping=Ke,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ce(new ri,new kn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,g=M.material,d=!1,E=t.background;E?E.isColor&&(g.color.copy(E),t.background=null,d=!0):(g.color.copy(Fc),d=!0);for(let D3=0;D3<6;D3++){let y=D3%3;y===0?(l.up.set(0,c[D3],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h2[D3],r.y,r.z)):y===1?(l.up.set(0,0,c[D3]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h2[D3],r.z)):(l.up.set(0,c[D3],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h2[D3]));let b=this._cubeSize;qi(s,y*b,D3>2?b:0,b,b),f.setRenderTarget(s),d&&f.render(M,l),f.render(t,l)}f.toneMapping=p,f.autoClear=u,t.background=E}_textureToCubeUV(t,e){let n2=this._renderer,s=t.mapping===Yn||t.mapping===ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());let r=s?this._cubemapMaterial:this._equirectMaterial,a2=this._lodMeshes[0];a2.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;qi(e,0,0,3*l,2*l),n2.setRenderTarget(e),n2.render(a2,zs)}_applyPMREM(t){let e=this._renderer,n2=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n2}_applyGGXFilter(t,e,n2){let s=this._renderer,r=this._pingPongRenderTarget,a2=this._ggxMaterial,o=this._lodMeshes[n2];o.material=a2;let l=a2.uniforms,c=n2/(this._lodMeshes.length-1),h2=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h2*h2),u=c*1.25,p=f*u,{_lodMax:_}=this,M=this._sizeLods[n2],g=3*M*(n2>_-Yi?n2-_+Yi:0),d=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=_-e,qi(r,g,d,3*M,2*M),s.setRenderTarget(r),s.render(o,zs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n2,qi(t,g,d,3*M,2*M),s.setRenderTarget(t),s.render(o,zs)}_blur(t,e,n2,s){let r=this._pingPongRenderTarget,a2=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n2,a2),this._blurPass(r,t,n2,n2,a2)}_blurPass(t,e,n2,s,r){let a2=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n2;let h2=this._sizeLods[s],f=3*h2*(s>this._lodMax-Yi?s-this._lodMax+Yi:0),u=4*(this._cubeSize-h2);qi(e,f,u,3*h2,2*h2),a2.setRenderTarget(e),a2.render(l,zs)}};function Qf(i19){let t=[],e=[],n2=i19,s=i19-Yi+1+Zf;for(let r=0;r<s;r++){let a2=Math.pow(2,n2);t.push(a2);let o=1/(a2-2),l=-o,c=1+o,h2=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,p=3,_=new Float32Array(p*u*f),M=new Float32Array(p*u*f);for(let d=0;d<f;d++){let E=d%3*2/3-1,D3=d>2?0:-1,y=[E,D3,0,E+2/3,D3,0,E+2/3,D3+1,0,E,D3,0,E+2/3,D3+1,0,E,D3+1,0];_.set(y,p*u*d);for(let b=0;b<u;b++){let T2=h2[b*2]*2-1,w=h2[b*2+1]*2-1;d===0?ui.set(1,w,T2):d===1?ui.set(-T2,1,-w):d===2?ui.set(-T2,w,1):d===3?ui.set(-1,w,-T2):d===4?ui.set(-T2,-1,w):ui.set(T2,w,-1),ui.toArray(M,(d*u+b)*p)}}let g=new ye;g.setAttribute("position",new Ee(_,p)),g.setAttribute("outputDirection",new Ee(M,p)),e.push(new Ce(g,null)),n2>Yi&&n2--}return{lodMeshes:e,sizeLods:t}}function Oc(i19,t,e){let n2=new fe(i19,t,e);return n2.texture.mapping=Ps,n2.texture.name="PMREM.cubeUv",n2.scissorTest=!0,n2}function qi(i19,t,e,n2,s){i19.viewport.set(t,e,n2,s),i19.scissor.set(t,e,n2,s)}function jf(i19,t,e){return new ue({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$f,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i19}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ja(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function tp(i19,t,e){return new ue({name:"SphericalGaussianBlur",defines:{SAMPLES:Jf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i19}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ja(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Bc(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function zc(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Ja(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Za=class extends fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n2={width:t,height:t,depth:1},s=[n2,n2,n2,n2,n2,n2];this.texture=new vs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n2={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ri(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:hi(n2.uniforms),vertexShader:n2.vertexShader,fragmentShader:n2.fragmentShader,side:De,blending:$e});r.uniforms.tEquirect.value=e;let a2=new Ce(s,r),o=e.minFilter;return e.minFilter===Rn&&(e.minFilter=_e),new jr(1,10,this).update(t,a2),e.minFilter=o,a2.geometry.dispose(),a2.material.dispose(),this}clear(t,e=!0,n2=!0,s=!0){let r=t.getRenderTarget();for(let a2=0;a2<6;a2++)t.setRenderTarget(this,a2),t.clear(e,n2,s);t.setRenderTarget(r)}};function ep(i19){let t=new WeakMap,e=new WeakMap,n2=null;function s(u,p=!1){return u==null?null:p?a2(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ia||p===sa)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Za(_.height);return M.fromEquirectangularTexture(i19,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a2(u){if(u&&u.isTexture){let p=u.mapping,_=p===ia||p===sa,M=p===Yn||p===ci;if(_||M){let g=e.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n2===null&&(n2=new Ya(i19)),g=_?n2.fromEquirectangular(u,g):n2.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return _&&E&&E.height>0||M&&E&&l(E)?(n2===null&&(n2=new Ya(i19)),g=_?n2.fromEquirectangular(u):n2.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h2),g.texture):null}}}return u}function o(u,p){return p===ia?u.mapping=Yn:p===sa&&(u.mapping=ci),u}function l(u){let p=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h2(u){let p=u.target;p.removeEventListener("dispose",h2);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n2!==null&&(n2.dispose(),n2=null)}return{get:s,dispose:f}}function np(i19){let t={};function e(n2){if(t[n2]!==void 0)return t[n2];let s=i19.getExtension(n2);return t[n2]=s,s}return{has:function(n2){return e(n2)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n2){let s=e(n2);return s===null&&ni("WebGLRenderer: "+n2+" extension not supported."),s}}}function ip(i19,t,e,n2){let s={},r=new WeakMap;function a2(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",a2),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n2.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a2),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i19.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,_=f.attributes.position,M=0;if(_===void 0)return;if(p!==null){let E=p.array;M=p.version;for(let D3=0,y=E.length;D3<y;D3+=3){let b=E[D3+0],T2=E[D3+1],w=E[D3+2];u.push(b,T2,T2,w,w,b)}}else{let E=_.array;M=_.version;for(let D3=0,y=E.length/3-1;D3<y;D3+=3){let b=D3+0,T2=D3+1,w=D3+2;u.push(b,T2,T2,w,w,b)}}let g=new(_.count>=65535?gs:ms)(u,1);g.version=M;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h2(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h2}}function sp(i19,t,e){let n2;function s(f){n2=f}let r,a2;function o(f){r=f.type,a2=f.bytesPerElement}function l(f,u){i19.drawElements(n2,u,r,f*a2),e.update(u,n2,1)}function c(f,u,p){p!==0&&(i19.drawElementsInstanced(n2,u,r,f*a2,p),e.update(u,n2,p))}function h2(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n2,u,0,r,f,0,p);let M=0;for(let g=0;g<p;g++)M+=u[g];e.update(M,n2,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h2}function rp(i19){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n2(r,a2,o){switch(e.calls++,a2){case i19.TRIANGLES:e.triangles+=o*(r/3);break;case i19.LINES:e.lines+=o*(r/2);break;case i19.LINE_STRIP:e.lines+=o*(r-1);break;case i19.LINE_LOOP:e.lines+=o*r;break;case i19.POINTS:e.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a2);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n2}}function ap(i19,t,e){let n2=new WeakMap,s=new le;function r(a2,o,l){let c=a2.morphTargetInfluences,h2=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h2!==void 0?h2.length:0,u=n2.get(o);if(u===void 0||u.count!==f){let A2=function(){w.dispose(),n2.delete(o),o.removeEventListener("dispose",A2)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],D3=0;p===!0&&(D3=1),_===!0&&(D3=2),M===!0&&(D3=3);let y=o.attributes.position.count*D3,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T2=new Float32Array(y*b*4*f),w=new fs(T2,y,b,f);w.type=Xe,w.needsUpdate=!0;let x=D3*4;for(let R=0;R<f;R++){let N=g[R],O=d[R],G2=E[R],P3=y*b*4*R;for(let k=0;k<N.count;k++){let Z=k*x;p===!0&&(s.fromBufferAttribute(N,k),T2[P3+Z+0]=s.x,T2[P3+Z+1]=s.y,T2[P3+Z+2]=s.z,T2[P3+Z+3]=0),_===!0&&(s.fromBufferAttribute(O,k),T2[P3+Z+4]=s.x,T2[P3+Z+5]=s.y,T2[P3+Z+6]=s.z,T2[P3+Z+7]=0),M===!0&&(s.fromBufferAttribute(G2,k),T2[P3+Z+8]=s.x,T2[P3+Z+9]=s.y,T2[P3+Z+10]=s.z,T2[P3+Z+11]=G2.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new wt(y,b)},n2.set(o,u),o.addEventListener("dispose",A2)}if(a2.isInstancedMesh===!0&&a2.morphTexture!==null)l.getUniforms().setValue(i19,"morphTexture",a2.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i19,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i19,"morphTargetInfluences",c)}l.getUniforms().setValue(i19,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i19,"morphTargetsTextureSize",u.size)}return{update:r}}function op(i19,t,e,n2,s){let r=new WeakMap;function a2(c){let h2=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h2&&(t.update(u),r.set(u,h2)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h2&&(e.update(c.instanceMatrix,i19.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i19.ARRAY_BUFFER),r.set(c,h2))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h2&&(p.update(),r.set(p,h2))}return u}function o(){r=new WeakMap}function l(c){let h2=c.target;h2.removeEventListener("dispose",l),n2.releaseStatesOfObject(h2),e.remove(h2.instanceMatrix),h2.instanceColor!==null&&e.remove(h2.instanceColor)}return{update:a2,dispose:o}}var lp={[As]:"LINEAR_TONE_MAPPING",[Es]:"REINHARD_TONE_MAPPING",[ws]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[Rs]:"AGX_TONE_MAPPING",[Is]:"NEUTRAL_TONE_MAPPING",[Hi]:"CUSTOM_TONE_MAPPING"};function cp(i19,t,e,n2,s,r){let a2=new fe(t,e,{type:i19,depthBuffer:s,stencilBuffer:r,samples:n2?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ye;c.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new he([0,2,0,0,2,0],2));let h2=new Vi({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(c,h2),u=new ai(-1,1,1,-1,0,1),p=null,_=null,M=!1,g,d=null,E=[],D3=!1;this.setSize=function(y,b){a2.setSize(y,b),o!==null&&o.setSize(y,b),l!==null&&l.setSize(y,b);for(let T2=0;T2<E.length;T2++){let w=E[T2];w.setSize&&w.setSize(y,b)}},this.setEffects=function(y){E=y,D3=E.length>0&&E[0].isRenderPass===!0;let b=a2.width,T2=a2.height;E.length>0&&o===null&&(o=new fe(b,T2,{type:Ae,depthBuffer:!1,stencilBuffer:!1}),l=new fe(b,T2,{type:Ae,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<E.length;w++){let x=E[w];x.setSize&&x.setSize(b,T2)}},this.begin=function(y,b){if(M||y.toneMapping===Ke&&E.length===0)return!1;if(d=b,b!==null){let T2=b.width,w=b.height;(a2.width!==T2||a2.height!==w)&&this.setSize(T2,w)}return D3===!1&&y.setRenderTarget(a2),g=y.toneMapping,y.toneMapping=Ke,!0},this.hasRenderPass=function(){return D3},this.end=function(y,b){y.toneMapping=g,M=!0;let T2=a2,w=o;for(let x=0;x<E.length;x++){let A2=E[x];A2.enabled!==!1&&(A2.render(y,w,T2,b),A2.needsSwap!==!1&&(T2=w,w=w===o?l:o))}if(p!==y.outputColorSpace||_!==y.toneMapping){p=y.outputColorSpace,_=y.toneMapping,h2.defines={},Bt.getTransfer(p)===qt&&(h2.defines.SRGB_TRANSFER="");let x=lp[_];x&&(h2.defines[x]=""),h2.needsUpdate=!0}h2.uniforms.tDiffuse.value=T2.texture,y.setRenderTarget(d),y.render(f,u),d=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a2.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h2.dispose()}}var rh=new we,sl=new Hn(1,1),ah=new fs,oh=new Ir,lh=new vs,Vc=[],Gc=[],kc=new Float32Array(16),Hc=new Float32Array(9),Wc=new Float32Array(4);function Ji(i19,t,e){let n2=i19[0];if(n2<=0||n2>0)return i19;let s=t*e,r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){n2.toArray(r,0);for(let a2=1,o=0;a2!==t;++a2)o+=e,i19[a2].toArray(r,o)}return r}function Me(i19,t){if(i19.length!==t.length)return!1;for(let e=0,n2=i19.length;e<n2;e++)if(i19[e]!==t[e])return!1;return!0}function Se(i19,t){for(let e=0,n2=t.length;e<n2;e++)i19[e]=t[e]}function $a(i19,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n2=0;n2!==t;++n2)e[n2]=i19.allocateTextureUnit();return e}function hp(i19,t){let e=this.cache;e[0]!==t&&(i19.uniform1f(this.addr,t),e[0]=t)}function up(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i19.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i19.uniform2fv(this.addr,t),Se(e,t)}}function dp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i19.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i19.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i19.uniform3fv(this.addr,t),Se(e,t)}}function fp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i19.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i19.uniform4fv(this.addr,t),Se(e,t)}}function pp(i19,t){let e=this.cache,n2=t.elements;if(n2===void 0){if(Me(e,t))return;i19.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n2))return;Wc.set(n2),i19.uniformMatrix2fv(this.addr,!1,Wc),Se(e,n2)}}function mp(i19,t){let e=this.cache,n2=t.elements;if(n2===void 0){if(Me(e,t))return;i19.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n2))return;Hc.set(n2),i19.uniformMatrix3fv(this.addr,!1,Hc),Se(e,n2)}}function gp(i19,t){let e=this.cache,n2=t.elements;if(n2===void 0){if(Me(e,t))return;i19.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n2))return;kc.set(n2),i19.uniformMatrix4fv(this.addr,!1,kc),Se(e,n2)}}function _p(i19,t){let e=this.cache;e[0]!==t&&(i19.uniform1i(this.addr,t),e[0]=t)}function xp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i19.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i19.uniform2iv(this.addr,t),Se(e,t)}}function vp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i19.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i19.uniform3iv(this.addr,t),Se(e,t)}}function yp2(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i19.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i19.uniform4iv(this.addr,t),Se(e,t)}}function Mp(i19,t){let e=this.cache;e[0]!==t&&(i19.uniform1ui(this.addr,t),e[0]=t)}function Sp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i19.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i19.uniform2uiv(this.addr,t),Se(e,t)}}function bp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i19.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i19.uniform3uiv(this.addr,t),Se(e,t)}}function Tp(i19,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i19.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i19.uniform4uiv(this.addr,t),Se(e,t)}}function Ap(i19,t,e){let n2=this.cache,s=e.allocateTextureUnit();n2[0]!==s&&(i19.uniform1i(this.addr,s),n2[0]=s);let r;this.type===i19.SAMPLER_2D_SHADOW?(sl.compareFunction=e.isReversedDepthBuffer()?Wa:Ha,r=sl):r=rh,e.setTexture2D(t||r,s)}function Ep(i19,t,e){let n2=this.cache,s=e.allocateTextureUnit();n2[0]!==s&&(i19.uniform1i(this.addr,s),n2[0]=s),e.setTexture3D(t||oh,s)}function wp(i19,t,e){let n2=this.cache,s=e.allocateTextureUnit();n2[0]!==s&&(i19.uniform1i(this.addr,s),n2[0]=s),e.setTextureCube(t||lh,s)}function Cp(i19,t,e){let n2=this.cache,s=e.allocateTextureUnit();n2[0]!==s&&(i19.uniform1i(this.addr,s),n2[0]=s),e.setTexture2DArray(t||ah,s)}function Rp(i19){switch(i19){case 5126:return hp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return vp;case 35669:case 35673:return yp2;case 5125:return Mp;case 36294:return Sp;case 36295:return bp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Cp}}function Ip(i19,t){i19.uniform1fv(this.addr,t)}function Pp(i19,t){let e=Ji(t,this.size,2);i19.uniform2fv(this.addr,e)}function Lp(i19,t){let e=Ji(t,this.size,3);i19.uniform3fv(this.addr,e)}function Dp(i19,t){let e=Ji(t,this.size,4);i19.uniform4fv(this.addr,e)}function Np(i19,t){let e=Ji(t,this.size,4);i19.uniformMatrix2fv(this.addr,!1,e)}function Up(i19,t){let e=Ji(t,this.size,9);i19.uniformMatrix3fv(this.addr,!1,e)}function Fp(i19,t){let e=Ji(t,this.size,16);i19.uniformMatrix4fv(this.addr,!1,e)}function Op(i19,t){i19.uniform1iv(this.addr,t)}function Bp(i19,t){i19.uniform2iv(this.addr,t)}function zp(i19,t){i19.uniform3iv(this.addr,t)}function Vp(i19,t){i19.uniform4iv(this.addr,t)}function Gp(i19,t){i19.uniform1uiv(this.addr,t)}function kp(i19,t){i19.uniform2uiv(this.addr,t)}function Hp(i19,t){i19.uniform3uiv(this.addr,t)}function Wp(i19,t){i19.uniform4uiv(this.addr,t)}function Xp(i19,t,e){let n2=this.cache,s=t.length,r=$a(e,s);Me(n2,r)||(i19.uniform1iv(this.addr,r),Se(n2,r));let a2;this.type===i19.SAMPLER_2D_SHADOW?a2=sl:a2=rh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a2,r[o])}function qp(i19,t,e){let n2=this.cache,s=t.length,r=$a(e,s);Me(n2,r)||(i19.uniform1iv(this.addr,r),Se(n2,r));for(let a2=0;a2!==s;++a2)e.setTexture3D(t[a2]||oh,r[a2])}function Yp(i19,t,e){let n2=this.cache,s=t.length,r=$a(e,s);Me(n2,r)||(i19.uniform1iv(this.addr,r),Se(n2,r));for(let a2=0;a2!==s;++a2)e.setTextureCube(t[a2]||lh,r[a2])}function Zp(i19,t,e){let n2=this.cache,s=t.length,r=$a(e,s);Me(n2,r)||(i19.uniform1iv(this.addr,r),Se(n2,r));for(let a2=0;a2!==s;++a2)e.setTexture2DArray(t[a2]||ah,r[a2])}function Jp(i19){switch(i19){case 5126:return Ip;case 35664:return Pp;case 35665:return Lp;case 35666:return Dp;case 35674:return Np;case 35675:return Up;case 35676:return Fp;case 5124:case 35670:return Op;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return Vp;case 5125:return Gp;case 36294:return kp;case 36295:return Hp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Zp}}var rl=class{constructor(t,e,n2){this.id=t,this.addr=n2,this.cache=[],this.type=e.type,this.setValue=Rp(e.type)}},al=class{constructor(t,e,n2){this.id=t,this.addr=n2,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jp(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n2){let s=this.seq;for(let r=0,a2=s.length;r!==a2;++r){let o=s[r];o.setValue(t,e[o.id],n2)}}},nl=/(\w+)(\])?(\[|\.)?/g;function Xc(i19,t){i19.seq.push(t),i19.map[t.id]=t}function $p(i19,t,e){let n2=i19.name,s=n2.length;for(nl.lastIndex=0;;){let r=nl.exec(n2),a2=nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a2+2===s){Xc(e,c===void 0?new rl(o,i19,t):new al(o,i19,t));break}else{let f=e.map[o];f===void 0&&(f=new ol(o),Xc(e,f)),e=f}}}var Zi=class{constructor(t,e){this.seq=[],this.map={};let n2=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a2=0;a2<n2;++a2){let o=t.getActiveUniform(e,a2),l=t.getUniformLocation(e,o.name);$p(o,l,this)}let s=[],r=[];for(let a2 of this.seq)a2.type===t.SAMPLER_2D_SHADOW||a2.type===t.SAMPLER_CUBE_SHADOW||a2.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a2):r.push(a2);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n2,s){let r=this.map[e];r!==void 0&&r.setValue(t,n2,s)}setOptional(t,e,n2){let s=e[n2];s!==void 0&&this.setValue(t,n2,s)}static upload(t,e,n2,s){for(let r=0,a2=e.length;r!==a2;++r){let o=e[r],l=n2[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n2=[];for(let s=0,r=t.length;s!==r;++s){let a2=t[s];a2.id in e&&n2.push(a2)}return n2}};function qc(i19,t,e){let n2=i19.createShader(t);return i19.shaderSource(n2,e),i19.compileShader(n2),n2}var Kp=37297,Qp=0;function jp(i19,t){let e=i19.split(`
`),n2=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a2=s;a2<r;a2++){let o=a2+1;n2.push(`${o===t?">":" "} ${o}: ${e[a2]}`)}return n2.join(`
`)}var Yc=new Pt;function tm(i19){Bt._getMatrix(Yc,Bt.workingColorSpace,i19);let t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(Bt.getTransfer(i19)){case cs:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i19),[t,"LinearTransferOETF"]}}function Zc(i19,t,e){let n2=i19.getShaderParameter(t,i19.COMPILE_STATUS),r=(i19.getShaderInfoLog(t)||"").trim();if(n2&&r==="")return"";let a2=/ERROR: 0:(\d+)/.exec(r);if(a2){let o=parseInt(a2[1]);return e.toUpperCase()+`

`+r+`

`+jp(i19.getShaderSource(t),o)}else return r}function em(i19,t){let e=tm(t);return[`vec4 ${i19}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var nm={[As]:"Linear",[Es]:"Reinhard",[ws]:"Cineon",[Cs]:"ACESFilmic",[Rs]:"AgX",[Is]:"Neutral",[Hi]:"Custom"};function im(i19,t){let e=nm[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i19+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i19+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new F2;function sm(){Bt.getLuminanceCoefficients(qa);let i19=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i19}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i19){return[i19.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i19.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function am(i19){let t=[];for(let e in i19){let n2=i19[e];n2!==!1&&t.push("#define "+e+" "+n2)}return t.join(`
`)}function om(i19,t){let e={},n2=i19.getProgramParameter(t,i19.ACTIVE_ATTRIBUTES);for(let s=0;s<n2;s++){let r=i19.getActiveAttrib(t,s),a2=r.name,o=1;r.type===i19.FLOAT_MAT2&&(o=2),r.type===i19.FLOAT_MAT3&&(o=3),r.type===i19.FLOAT_MAT4&&(o=4),e[a2]={type:r.type,location:i19.getAttribLocation(t,a2),locationSize:o}}return e}function Gs(i19){return i19!==""}function Jc(i19,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i19.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $c(i19,t){return i19.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i19){return i19.replace(lm,hm2)}var cm=new Map;function hm2(i19,t){let e=Ut[t];if(e===void 0){let n2=cm.get(t);if(n2!==void 0)e=Ut[n2],It('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n2);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ll(e)}var um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i19){return i19.replace(um,dm)}function dm(i19,t,e,n2){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n2.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(i19){let t=`precision ${i19.precision} float;
	precision ${i19.precision} int;
	precision ${i19.precision} sampler2D;
	precision ${i19.precision} samplerCube;
	precision ${i19.precision} sampler3D;
	precision ${i19.precision} sampler2DArray;
	precision ${i19.precision} sampler2DShadow;
	precision ${i19.precision} samplerCubeShadow;
	precision ${i19.precision} sampler2DArrayShadow;
	precision ${i19.precision} isampler2D;
	precision ${i19.precision} isampler3D;
	precision ${i19.precision} isamplerCube;
	precision ${i19.precision} isampler2DArray;
	precision ${i19.precision} usampler2D;
	precision ${i19.precision} usampler3D;
	precision ${i19.precision} usamplerCube;
	precision ${i19.precision} usampler2DArray;
	`;return i19.precision==="highp"?t+=`
#define HIGH_PRECISION`:i19.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i19.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var fm={[Ts]:"SHADOWMAP_TYPE_PCF",[Gi]:"SHADOWMAP_TYPE_VSM"};function pm(i19){return fm[i19.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mm={[Yn]:"ENVMAP_TYPE_CUBE",[ci]:"ENVMAP_TYPE_CUBE",[Ps]:"ENVMAP_TYPE_CUBE_UV"};function gm(i19){return i19.envMap===!1?"ENVMAP_TYPE_CUBE":mm[i19.envMapMode]||"ENVMAP_TYPE_CUBE"}var _m={[ci]:"ENVMAP_MODE_REFRACTION"};function xm(i19){return i19.envMap===!1?"ENVMAP_MODE_REFLECTION":_m[i19.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vm={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[mc]:"ENVMAP_BLENDING_MIX",[gc]:"ENVMAP_BLENDING_ADD"};function ym(i19){return i19.envMap===!1?"ENVMAP_BLENDING_NONE":vm[i19.combine]||"ENVMAP_BLENDING_NONE"}function Mm(i19){let t=i19.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n2=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n2,maxMip:e}}function Sm(i19,t,e,n2){let s=i19.getContext(),r=e.defines,a2=e.vertexShader,o=e.fragmentShader,l=pm(e),c=gm(e),h2=xm(e),f=ym(e),u=Mm(e),p=rm(e),_=am(r),M=s.createProgram(),g,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),d.length>0&&(d+=`
`)):(g=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h2:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),d=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h2:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ke?"#define TONE_MAPPING":"",e.toneMapping!==Ke?Ut.tonemapping_pars_fragment:"",e.toneMapping!==Ke?im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,em("linearToOutputTexel",e.outputColorSpace),sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a2=ll(a2),a2=Jc(a2,e),a2=$c(a2,e),o=ll(o),o=Jc(o,e),o=$c(o,e),a2=Kc(a2),o=Kc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let D3=E+g+a2,y=E+d+o,b=qc(s,s.VERTEX_SHADER,D3),T2=qc(s,s.FRAGMENT_SHADER,y);s.attachShader(M,b),s.attachShader(M,T2),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function w(N){if(i19.debug.checkShaderErrors){let O=s.getProgramInfoLog(M)||"",G2=s.getShaderInfoLog(b)||"",P3=s.getShaderInfoLog(T2)||"",k=O.trim(),Z=G2.trim(),J=P3.trim(),nt=!0,X=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(nt=!1,typeof i19.debug.onShaderError=="function")i19.debug.onShaderError(s,M,b,T2);else{let j=Zc(s,b,"vertex"),et=Zc(s,T2,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+j+`
`+et)}else k!==""?It("WebGLProgram: Program Info Log:",k):(Z===""||J==="")&&(X=!1);X&&(N.diagnostics={runnable:nt,programLog:k,vertexShader:{log:Z,prefix:g},fragmentShader:{log:J,prefix:d}})}s.deleteShader(b),s.deleteShader(T2),x=new Zi(s,M),A2=om(s,M)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let A2;this.getAttributes=function(){return A2===void 0&&w(this),A2};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,Kp)),R},this.destroy=function(){n2.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qp++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=T2,this}var bm=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n2){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n2)===!1&&(s.add(n2),n2.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n2 of e)n2.usedTimes--,n2.usedTimes===0&&this.shaderCache.delete(n2.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n2=e.get(t);return n2===void 0&&(n2=new Set,e.set(t,n2)),n2}_getShaderStage(t){let e=this.shaderCache,n2=e.get(t);return n2===void 0&&(n2=new hl(t),e.set(t,n2)),n2}},hl=class{constructor(t){this.id=bm++,this.code=t,this.usedTimes=0}};function Tm(i19){return i19===Jn||i19===Os||i19===Bs}function Am(i19,t,e,n2,s,r){let a2=new ps,o=new cl,l=new Set,c=[],h2=new Map,f=n2.logarithmicDepthBuffer,u=n2.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,A2,R,N,O,G2){let P3=N.fog,k=O.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,nt=t.get(x.envMap||Z,J),X=nt&&nt.mapping===Ps?nt.image.height:null,j=p[x.type];x.precision!==null&&(u=n2.getMaxPrecision(x.precision),u!==x.precision&&It("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Et=et!==void 0?et.length:0,Tt=0;k.morphAttributes.position!==void 0&&(Tt=1),k.morphAttributes.normal!==void 0&&(Tt=2),k.morphAttributes.color!==void 0&&(Tt=3);let te,Ht,Yt,q2;if(j){let ne=xn[j];te=ne.vertexShader,Ht=ne.fragmentShader}else{te=x.vertexShader,Ht=x.fragmentShader;let ne=o.getVertexShaderStage(x),Zt=o.getFragmentShaderStage(x);o.update(x,ne,Zt),Yt=ne.id,q2=Zt.id}let Q=i19.getRenderTarget(),_t=i19.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,mt=O.isBatchedMesh===!0,Ot=!!x.map,xe=!!x.matcap,zt=!!nt,Xt=!!x.aoMap,ee=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,be=!!x.displacementMap,Be=!!x.emissiveMap,ce=!!x.metalnessMap,pe=!!x.roughnessMap,L2=x.anisotropy>0,Re=x.clearcoat>0,$t=x.dispersion>0,S2=x.retroreflectivity>0,m=x.iridescence>0,U=x.sheen>0,V=x.transmission>0,W=L2&&!!x.anisotropyMap,it=Re&&!!x.clearcoatMap,st3=Re&&!!x.clearcoatNormalMap,Y=Re&&!!x.clearcoatRoughnessMap,K=m&&!!x.iridescenceMap,rt=m&&!!x.iridescenceThicknessMap,St=U&&!!x.sheenColorMap,ct=U&&!!x.sheenRoughnessMap,at=!!x.specularMap,bt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,Dt=V&&!!x.transmissionMap,I=V&&!!x.thicknessMap,ot=!!x.gradientMap,$2=!!x.alphaMap,lt=x.alphaTest>0,ft=!!x.alphaHash,tt=!!x.extensions,At=Ke;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(At=i19.toneMapping);let yt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:Ht,defines:x.defines,customVertexShaderID:Yt,customFragmentShaderID:q2,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:mt,batchingColor:mt&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,outputColorSpace:Q===null?i19.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:xe,envMap:zt,envMapMode:zt&&nt.mapping,envMapCubeUVHeight:X,aoMap:Xt,lightMap:ee,bumpMap:Gt,normalMap:oe,displacementMap:be,emissiveMap:Be,normalMapObjectSpace:oe&&x.normalMapType===vc,normalMapTangentSpace:oe&&x.normalMapType===Xo,packedNormalMap:oe&&x.normalMapType===Xo&&Tm(x.normalMap.format),metalnessMap:ce,roughnessMap:pe,anisotropy:L2,anisotropyMap:W,clearcoat:Re,clearcoatMap:it,clearcoatNormalMap:st3,clearcoatRoughnessMap:Y,dispersion:$t,retroreflection:S2,iridescence:m,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:U,sheenColorMap:St,sheenRoughnessMap:ct,specularMap:at,specularColorMap:bt,specularIntensityMap:Ct,transmission:V,transmissionMap:Dt,thicknessMap:I,gradientMap:ot,opaque:x.transparent===!1&&x.blending===oi&&x.alphaToCoverage===!1,alphaMap:$2,alphaTest:lt,alphaHash:ft,combine:x.combine,mapUv:Ot&&_(x.map.channel),aoMapUv:Xt&&_(x.aoMap.channel),lightMapUv:ee&&_(x.lightMap.channel),bumpMapUv:Gt&&_(x.bumpMap.channel),normalMapUv:oe&&_(x.normalMap.channel),displacementMapUv:be&&_(x.displacementMap.channel),emissiveMapUv:Be&&_(x.emissiveMap.channel),metalnessMapUv:ce&&_(x.metalnessMap.channel),roughnessMapUv:pe&&_(x.roughnessMap.channel),anisotropyMapUv:W&&_(x.anisotropyMap.channel),clearcoatMapUv:it&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:st3&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&_(x.sheenRoughnessMap.channel),specularMapUv:at&&_(x.specularMap.channel),specularColorMapUv:bt&&_(x.specularColorMap.channel),specularIntensityMapUv:Ct&&_(x.specularIntensityMap.channel),transmissionMapUv:Dt&&_(x.transmissionMap.channel),thicknessMapUv:I&&_(x.thicknessMap.channel),alphaMapUv:$2&&_(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(oe||L2),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Ot||$2),fog:!!P3,useFog:x.fog===!0,fogExp2:!!P3&&P3.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Tt,numSunLights:A2.sun.length,numDirLights:A2.directional.length,numPointLights:A2.point.length,numSpotLights:A2.spot.length,numSpotLightMaps:A2.spotLightMap.length,numRectAreaLights:A2.rectArea.length,numHemiLights:A2.hemi.length,numSunLightShadows:A2.sunShadowMap.length,numDirLightShadows:A2.directionalShadowMap.length,numPointLightShadows:A2.pointShadowMap.length,numSpotLightShadows:A2.spotShadowMap.length,numSpotLightShadowsWithMaps:A2.numSpotLightShadowsWithMaps,numLightProbes:A2.numLightProbes,numLightProbeGrids:G2.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i19.shadowMap.enabled&&R.length>0,shadowMapType:i19.shadowMap.type,toneMapping:At,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&Bt.getTransfer(x.map.colorSpace)===qt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(x.emissiveMap.colorSpace)===qt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===De,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function g(x){let A2=[];if(x.shaderID?A2.push(x.shaderID):(A2.push(x.customVertexShaderID),A2.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)A2.push(R),A2.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(A2,x),E(A2,x),A2.push(i19.outputColorSpace)),A2.push(x.customProgramCacheKey),A2.join()}function d(x,A2){x.push(A2.precision),x.push(A2.outputColorSpace),x.push(A2.envMapMode),x.push(A2.envMapCubeUVHeight),x.push(A2.mapUv),x.push(A2.alphaMapUv),x.push(A2.lightMapUv),x.push(A2.aoMapUv),x.push(A2.bumpMapUv),x.push(A2.normalMapUv),x.push(A2.displacementMapUv),x.push(A2.emissiveMapUv),x.push(A2.metalnessMapUv),x.push(A2.roughnessMapUv),x.push(A2.anisotropyMapUv),x.push(A2.clearcoatMapUv),x.push(A2.clearcoatNormalMapUv),x.push(A2.clearcoatRoughnessMapUv),x.push(A2.iridescenceMapUv),x.push(A2.iridescenceThicknessMapUv),x.push(A2.sheenColorMapUv),x.push(A2.sheenRoughnessMapUv),x.push(A2.specularMapUv),x.push(A2.specularColorMapUv),x.push(A2.specularIntensityMapUv),x.push(A2.transmissionMapUv),x.push(A2.thicknessMapUv),x.push(A2.combine),x.push(A2.fogExp2),x.push(A2.sizeAttenuation),x.push(A2.morphTargetsCount),x.push(A2.morphAttributeCount),x.push(A2.numSunLights),x.push(A2.numDirLights),x.push(A2.numPointLights),x.push(A2.numSpotLights),x.push(A2.numSpotLightMaps),x.push(A2.numHemiLights),x.push(A2.numRectAreaLights),x.push(A2.numSunLightShadows),x.push(A2.numDirLightShadows),x.push(A2.numPointLightShadows),x.push(A2.numSpotLightShadows),x.push(A2.numSpotLightShadowsWithMaps),x.push(A2.numLightProbes),x.push(A2.shadowMapType),x.push(A2.toneMapping),x.push(A2.numClippingPlanes),x.push(A2.numClipIntersection),x.push(A2.depthPacking)}function E(x,A2){a2.disableAll(),A2.instancing&&a2.enable(0),A2.instancingColor&&a2.enable(1),A2.instancingMorph&&a2.enable(2),A2.matcap&&a2.enable(3),A2.envMap&&a2.enable(4),A2.normalMapObjectSpace&&a2.enable(5),A2.normalMapTangentSpace&&a2.enable(6),A2.clearcoat&&a2.enable(7),A2.iridescence&&a2.enable(8),A2.alphaTest&&a2.enable(9),A2.vertexColors&&a2.enable(10),A2.vertexAlphas&&a2.enable(11),A2.vertexUv1s&&a2.enable(12),A2.vertexUv2s&&a2.enable(13),A2.vertexUv3s&&a2.enable(14),A2.vertexTangents&&a2.enable(15),A2.anisotropy&&a2.enable(16),A2.alphaHash&&a2.enable(17),A2.batching&&a2.enable(18),A2.dispersion&&a2.enable(19),A2.retroreflection&&a2.enable(24),A2.batchingColor&&a2.enable(20),A2.gradientMap&&a2.enable(21),A2.packedNormalMap&&a2.enable(22),A2.vertexNormals&&a2.enable(23),x.push(a2.mask),a2.disableAll(),A2.fog&&a2.enable(0),A2.useFog&&a2.enable(1),A2.flatShading&&a2.enable(2),A2.logarithmicDepthBuffer&&a2.enable(3),A2.reversedDepthBuffer&&a2.enable(4),A2.skinning&&a2.enable(5),A2.morphTargets&&a2.enable(6),A2.morphNormals&&a2.enable(7),A2.morphColors&&a2.enable(8),A2.premultipliedAlpha&&a2.enable(9),A2.shadowMapEnabled&&a2.enable(10),A2.doubleSided&&a2.enable(11),A2.flipSided&&a2.enable(12),A2.useDepthPacking&&a2.enable(13),A2.dithering&&a2.enable(14),A2.transmission&&a2.enable(15),A2.sheen&&a2.enable(16),A2.opaque&&a2.enable(17),A2.pointsUvs&&a2.enable(18),A2.decodeVideoTexture&&a2.enable(19),A2.decodeVideoTextureEmissive&&a2.enable(20),A2.alphaToCoverage&&a2.enable(21),A2.numLightProbeGrids>0&&a2.enable(22),A2.hasPositionAttribute&&a2.enable(23),x.push(a2.mask)}function D3(x){let A2=p[x.type],R;if(A2){let N=xn[A2];R=In.clone(N.uniforms)}else R=x.uniforms;return R}function y(x,A2){let R=h2.get(A2);return R!==void 0?++R.usedTimes:(R=new Sm(i19,A2,x,s),c.push(R),h2.set(A2,R)),R}function b(x){if(--x.usedTimes===0){let A2=c.indexOf(x);c[A2]=c[c.length-1],c.pop(),h2.delete(x.cacheKey),x.destroy()}}function T2(x){o.remove(x)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:D3,acquireProgram:y,releaseProgram:b,releaseShaderCache:T2,programs:c,dispose:w}}function Em(){let i19=new WeakMap;function t(a2){return i19.has(a2)}function e(a2){let o=i19.get(a2);return o===void 0&&(o={},i19.set(a2,o)),o}function n2(a2){i19.delete(a2)}function s(a2,o,l){i19.get(a2)[o]=l}function r(){i19=new WeakMap}return{has:t,get:e,remove:n2,update:s,dispose:r}}function wm(i19,t){return i19.groupOrder!==t.groupOrder?i19.groupOrder-t.groupOrder:i19.renderOrder!==t.renderOrder?i19.renderOrder-t.renderOrder:i19.material.id!==t.material.id?i19.material.id-t.material.id:i19.materialVariant!==t.materialVariant?i19.materialVariant-t.materialVariant:i19.z!==t.z?i19.z-t.z:i19.id-t.id}function jc(i19,t){return i19.groupOrder!==t.groupOrder?i19.groupOrder-t.groupOrder:i19.renderOrder!==t.renderOrder?i19.renderOrder-t.renderOrder:i19.z!==t.z?t.z-i19.z:i19.id-t.id}function th(){let i19=[],t=0,e=[],n2=[],s=[];function r(){t=0,e.length=0,n2.length=0,s.length=0}function a2(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,g,d){let E=i19[t];return E===void 0?(E={id:u.id,object:u,geometry:p,material:_,materialVariant:a2(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:d},i19[t]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=_,E.materialVariant=a2(u),E.groupOrder=M,E.renderOrder=u.renderOrder,E.z=g,E.group=d),t++,E}function l(u,p,_,M,g,d,E){E.reversedDepth===!0&&(g=-g);let D3=o(u,p,_,M,g,d);_.transmission>0?n2.push(D3):_.transparent===!0?s.push(D3):e.push(D3)}function c(u,p,_,M,g,d){let E=o(u,p,_,M,g,d);_.transmission>0?n2.unshift(E):_.transparent===!0?s.unshift(E):e.unshift(E)}function h2(u,p){e.length>1&&e.sort(u||wm),n2.length>1&&n2.sort(p||jc),s.length>1&&s.sort(p||jc)}function f(){for(let u=t,p=i19.length;u<p;u++){let _=i19[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n2,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h2}}function Cm(){let i19=new WeakMap;function t(n2,s){let r=i19.get(n2),a2;return r===void 0?(a2=new th,i19.set(n2,[a2])):s>=r.length?(a2=new th,r.push(a2)):a2=r[s],a2}function e(){i19=new WeakMap}return{get:t,dispose:e}}function Rm(){let i19={};return{get:function(t){if(i19[t.id]!==void 0)return i19[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F2,color:new Nt};break;case"SpotLight":e={position:new F2,direction:new F2,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F2,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F2,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F2,halfWidth:new F2,halfHeight:new F2};break}return i19[t.id]=e,e}}}function Im(){let i19={};return{get:function(t){if(i19[t.id]!==void 0)return i19[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i19[t.id]=e,e}}}var Pm=0;function Lm(i19,t){return(t.castShadow?2:0)-(i19.castShadow?2:0)+(t.map?1:0)-(i19.map?1:0)}function Dm(i19){let t=new Rm,e=Im(),n2={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n2.probe.push(new F2);let s=new F2,r=new se,a2=new se;function o(c){let h2=0,f=0,u=0;for(let O=0;O<9;O++)n2.probe[O].set(0,0,0);let p=0,_=0,M=0,g=0,d=0,E=0,D3=0,y=0,b=0,T2=0,w=0,x=0,A2=0,R=0;c.sort(Lm);for(let O=0,G2=c.length;O<G2;O++){let P3=c[O],k=P3.color,Z=P3.intensity,J=P3.distance,nt=null;if(P3.shadow&&P3.shadow.map&&(P3.shadow.map.texture.format===Jn?nt=P3.shadow.map.texture:nt=P3.shadow.map.depthTexture||P3.shadow.map.texture),P3.isAmbientLight)h2+=k.r*Z,f+=k.g*Z,u+=k.b*Z;else if(P3.isLightProbe){for(let X=0;X<9;X++)n2.probe[X].addScaledVector(P3.sh.coefficients[X],Z);R++}else if(P3.isSunLight){let X=t.get(P3);if(X.color.copy(P3.color).multiplyScalar(P3.intensity),P3.castShadow){let j=P3.shadow,et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n2.sunShadow[_]=et,n2.sunShadowMap[_]=nt;let Et=j.getViewportCount();for(let Tt=0;Tt<Et;Tt++)n2.sunShadowMatrix[M+Tt]=j.getMatrix(Tt),n2.sunShadowCascade[M+Tt]=j._cascadeData[Tt];M+=Et,_++}n2.sun[p]=X,p++}else if(P3.isDirectionalLight){let X=t.get(P3);if(X.color.copy(P3.color).multiplyScalar(P3.intensity),P3.castShadow){let j=P3.shadow,et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n2.directionalShadow[g]=et,n2.directionalShadowMap[g]=nt,n2.directionalShadowMatrix[g]=P3.shadow.matrix,b++}n2.directional[g]=X,g++}else if(P3.isSpotLight){let X=t.get(P3);X.position.setFromMatrixPosition(P3.matrixWorld),X.color.copy(k).multiplyScalar(Z),X.distance=J,X.coneCos=Math.cos(P3.angle),X.penumbraCos=Math.cos(P3.angle*(1-P3.penumbra)),X.decay=P3.decay,n2.spot[E]=X;let j=P3.shadow;if(P3.map&&(n2.spotLightMap[x]=P3.map,x++,j.updateMatrices(P3),P3.castShadow&&A2++),n2.spotLightMatrix[E]=j.matrix,P3.castShadow){let et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n2.spotShadow[E]=et,n2.spotShadowMap[E]=nt,w++}E++}else if(P3.isRectAreaLight){let X=t.get(P3);X.color.copy(k).multiplyScalar(Z),X.halfWidth.set(P3.width*.5,0,0),X.halfHeight.set(0,P3.height*.5,0),n2.rectArea[D3]=X,D3++}else if(P3.isPointLight){let X=t.get(P3);if(X.color.copy(P3.color).multiplyScalar(P3.intensity),X.distance=P3.distance,X.decay=P3.decay,P3.castShadow){let j=P3.shadow,et=e.get(P3);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n2.pointShadow[d]=et,n2.pointShadowMap[d]=nt,n2.pointShadowMatrix[d]=P3.shadow.matrix,T2++}n2.point[d]=X,d++}else if(P3.isHemisphereLight){let X=t.get(P3);X.skyColor.copy(P3.color).multiplyScalar(Z),X.groundColor.copy(P3.groundColor).multiplyScalar(Z),n2.hemi[y]=X,y++}}D3>0&&(i19.has("OES_texture_float_linear")===!0?(n2.rectAreaLTC1=ht.LTC_FLOAT_1,n2.rectAreaLTC2=ht.LTC_FLOAT_2):(n2.rectAreaLTC1=ht.LTC_HALF_1,n2.rectAreaLTC2=ht.LTC_HALF_2)),n2.ambient[0]=h2,n2.ambient[1]=f,n2.ambient[2]=u;let N=n2.hash;(N.sunLength!==p||N.directionalLength!==g||N.pointLength!==d||N.spotLength!==E||N.rectAreaLength!==D3||N.hemiLength!==y||N.numSunShadows!==_||N.numDirectionalShadows!==b||N.numPointShadows!==T2||N.numSpotShadows!==w||N.numSpotMaps!==x||N.numLightProbes!==R)&&(n2.sun.length=p,n2.directional.length=g,n2.spot.length=E,n2.rectArea.length=D3,n2.point.length=d,n2.hemi.length=y,n2.sunShadow.length=_,n2.sunShadowMap.length=_,n2.sunShadowMatrix.length=M,n2.sunShadowCascade.length=M,n2.directionalShadow.length=b,n2.directionalShadowMap.length=b,n2.directionalShadowMatrix.length=b,n2.pointShadow.length=T2,n2.pointShadowMap.length=T2,n2.pointShadowMatrix.length=T2,n2.spotShadow.length=w,n2.spotShadowMap.length=w,n2.spotLightMatrix.length=w+x-A2,n2.spotLightMap.length=x,n2.numSpotLightShadowsWithMaps=A2,n2.numLightProbes=R,N.sunLength=p,N.directionalLength=g,N.pointLength=d,N.spotLength=E,N.rectAreaLength=D3,N.hemiLength=y,N.numSunShadows=_,N.numDirectionalShadows=b,N.numPointShadows=T2,N.numSpotShadows=w,N.numSpotMaps=x,N.numLightProbes=R,n2.version=Pm++)}function l(c,h2){let f=0,u=0,p=0,_=0,M=0,g=0,d=h2.matrixWorldInverse;for(let E=0,D3=c.length;E<D3;E++){let y=c[E];if(y.isSunLight){let b=n2.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),f++}else if(y.isDirectionalLight){let b=n2.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),u++}else if(y.isSpotLight){let b=n2.spot[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),_++}else if(y.isRectAreaLight){let b=n2.rectArea[M];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),a2.identity(),r.copy(y.matrixWorld),r.premultiply(d),a2.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a2),b.halfHeight.applyMatrix4(a2),M++}else if(y.isPointLight){let b=n2.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let b=n2.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:n2}}function eh(i19){let t=new Dm(i19),e=[],n2=[],s=[];function r(u){f.camera=u,e.length=0,n2.length=0,s.length=0}function a2(u){e.push(u)}function o(u){n2.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h2(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n2,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h2,pushLight:a2,pushShadow:o,pushLightProbeGrid:l}}function Nm(i19){let t=new WeakMap;function e(s,r=0){let a2=t.get(s),o;return a2===void 0?(o=new eh(i19),t.set(s,[o])):r>=a2.length?(o=new eh(i19),a2.push(o)):o=a2[r],o}function n2(){t=new WeakMap}return{get:e,dispose:n2}}var Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Om=[new F2(1,0,0),new F2(-1,0,0),new F2(0,1,0),new F2(0,-1,0),new F2(0,0,1),new F2(0,0,-1)],Bm=[new F2(0,-1,0),new F2(0,-1,0),new F2(0,0,1),new F2(0,0,-1),new F2(0,-1,0),new F2(0,-1,0)],nh=new se,Vs=new F2,il=new F2;function zm(i19,t,e){let n2=new xs,s=new wt,r=new wt,a2=new le,o=new Vr,l=new Gr,c={},h2=e.maxTextureSize,f={[Cn]:De,[De]:Cn,[ln]:ln},u=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Um,fragmentShader:Fm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new ye;_.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ce(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let d=this.type;this.render=function(T2,w,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T2.length===0)return;this.type===jl&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let A2=i19.getRenderTarget(),R=i19.getActiveCubeFace(),N=i19.getActiveMipmapLevel(),O=i19.state;O.setBlending($e),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G2=d!==this.type;G2&&w.traverse(function(P3){P3.material&&(Array.isArray(P3.material)?P3.material.forEach(k=>k.needsUpdate=!0):P3.material.needsUpdate=!0)});for(let P3=0,k=T2.length;P3<k;P3++){let Z=T2[P3],J=Z.shadow;if(J===void 0){It("WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let nt=J.getFrameExtents();s.multiply(nt),r.copy(J.mapSize),(s.x>h2||s.y>h2)&&(s.x>h2&&(r.x=Math.floor(h2/nt.x),s.x=r.x*nt.x,J.mapSize.x=r.x),s.y>h2&&(r.y=Math.floor(h2/nt.y),s.y=r.y*nt.y,J.mapSize.y=r.y));let X=i19.state.buffers.depth.getReversed();if(J.camera._reversedDepth=X,J.map===null||G2===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Gi){if(Z.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new fe(s.x,s.y,{format:Jn,type:Ae,minFilter:_e,magFilter:_e,generateMipmaps:!1}),J.map.texture.name=Z.name+".shadowMap",J.map.depthTexture=new Hn(s.x,s.y,Xe),J.map.depthTexture.name=Z.name+".shadowMapDepth",J.map.depthTexture.format=pn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ve,J.map.depthTexture.magFilter=ve}else Z.isPointLight?(J.map=new Za(s.x),J.map.depthTexture=new Or(s.x,cn)):(J.map=new fe(s.x,s.y),J.map.depthTexture=new Hn(s.x,s.y,cn)),J.map.depthTexture.name=Z.name+".shadowMap",J.map.depthTexture.format=pn,this.type===Ts?(J.map.depthTexture.compareFunction=X?Wa:Ha,J.map.depthTexture.minFilter=_e,J.map.depthTexture.magFilter=_e):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ve,J.map.depthTexture.magFilter=ve);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let j=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Z.isPointLight!==!0&&J.updateMatrices(Z,x);for(let et=0;et<j;et++){let Et=J.getCamera(et);if(Z.isPointLight){let Tt=J.camera,te=J.matrix,Ht=Z.distance||Tt.far;Ht!==Tt.far&&(Tt.far=Ht,Tt.updateProjectionMatrix()),Vs.setFromMatrixPosition(Z.matrixWorld),Tt.position.copy(Vs),il.copy(Tt.position),il.add(Om[et]),Tt.up.copy(Bm[et]),Tt.lookAt(il),Tt.updateMatrixWorld(),te.makeTranslation(-Vs.x,-Vs.y,-Vs.z),nh.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),J._frustum.setFromProjectionMatrix(nh,Tt.coordinateSystem,Tt.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i19.setRenderTarget(J.map,et),i19.clear();else{et===0&&(i19.setRenderTarget(J.map),i19.clear());let Tt=J.getViewport(et);a2.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),O.viewport(a2)}n2=J.getFrustum(et),y(w,x,Et,Z,this.type)}J.isPointLightShadow!==!0&&this.type===Gi&&E(J,x),J.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i19.setRenderTarget(A2,R,N)};function E(T2,w){let x=t.update(M);u.defines.VSM_SAMPLES!==T2.blurSamples&&(u.defines.VSM_SAMPLES=T2.blurSamples,p.defines.VSM_SAMPLES=T2.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T2.mapPass===null?T2.mapPass=new fe(s.x,s.y,{format:Jn,type:Ae}):(T2.mapPass.width!==T2.map.width||T2.mapPass.height!==T2.map.height)&&T2.mapPass.setSize(T2.map.width,T2.map.height),u.uniforms.shadow_pass.value=T2.map.depthTexture,u.uniforms.resolution.value.set(T2.map.width,T2.map.height),u.uniforms.radius.value=T2.radius,i19.setRenderTarget(T2.mapPass),i19.clear(),i19.renderBufferDirect(w,null,x,u,M,null),p.uniforms.shadow_pass.value=T2.mapPass.texture,p.uniforms.resolution.value.set(T2.map.width,T2.map.height),p.uniforms.radius.value=T2.radius,i19.setRenderTarget(T2.map),i19.clear(),i19.renderBufferDirect(w,null,x,p,M,null)}function D3(T2,w,x,A2){let R=null,N=x.isPointLight===!0?T2.customDistanceMaterial:T2.customDepthMaterial;if(N!==void 0)R=N;else if(R=x.isPointLight===!0?l:o,i19.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=R.uuid,G2=w.uuid,P3=c[O];P3===void 0&&(P3={},c[O]=P3);let k=P3[G2];k===void 0&&(k=R.clone(),P3[G2]=k,w.addEventListener("dispose",b)),R=k}if(R.visible=w.visible,R.wireframe=w.wireframe,A2===Gi?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:f[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i19.properties.get(R);O.light=x}return R}function y(T2,w,x,A2,R){if(T2.visible===!1)return;if(T2.layers.test(w.layers)&&(T2.isMesh||T2.isLine||T2.isPoints)&&(T2.castShadow||T2.receiveShadow&&R===Gi)&&(!T2.frustumCulled||T2.intersectsFrustum(n2))){T2.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T2.matrixWorld);let G2=t.update(T2),P3=T2.material;if(Array.isArray(P3)){let k=G2.groups;for(let Z=0,J=k.length;Z<J;Z++){let nt=k[Z],X=P3[nt.materialIndex];if(X&&X.visible){let j=D3(T2,X,A2,R);T2.onBeforeShadow(i19,T2,w,x,G2,j,nt),i19.renderBufferDirect(x,null,G2,j,T2,nt),T2.onAfterShadow(i19,T2,w,x,G2,j,nt)}}}else if(P3.visible){let k=D3(T2,P3,A2,R);T2.onBeforeShadow(i19,T2,w,x,G2,k,null),i19.renderBufferDirect(x,null,G2,k,T2,null),T2.onAfterShadow(i19,T2,w,x,G2,k,null)}}let O=T2.children;for(let G2=0,P3=O.length;G2<P3;G2++)y(O[G2],w,x,A2,R)}function b(T2){T2.target.removeEventListener("dispose",b);for(let x in c){let A2=c[x],R=T2.target.uuid;R in A2&&(A2[R].dispose(),delete A2[R])}}}function Vm(i19,t){function e(){let I=!1,ot=new le,$2=null,lt=new le(0,0,0,0);return{setMask:function(ft){$2!==ft&&!I&&(i19.colorMask(ft,ft,ft,ft),$2=ft)},setLocked:function(ft){I=ft},setClear:function(ft,tt,At,yt,ne){ne===!0&&(ft*=yt,tt*=yt,At*=yt),ot.set(ft,tt,At,yt),lt.equals(ot)===!1&&(i19.clearColor(ft,tt,At,yt),lt.copy(ot))},reset:function(){I=!1,$2=null,lt.set(-1,0,0,0)}}}function n2(){let I=!1,ot=!1,$2=null,lt=null,ft=null;return{setReversed:function(tt){if(ot!==tt){let At=t.get("EXT_clip_control");tt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;let yt=ft;ft=null,this.setClear(yt)}},getReversed:function(){return ot},setTest:function(tt){tt?Q(i19.DEPTH_TEST):_t(i19.DEPTH_TEST)},setMask:function(tt){$2!==tt&&!I&&(i19.depthMask(tt),$2=tt)},setFunc:function(tt){if(ot&&(tt=Pc[tt]),lt!==tt){switch(tt){case xr:i19.depthFunc(i19.NEVER);break;case vr:i19.depthFunc(i19.ALWAYS);break;case yr:i19.depthFunc(i19.LESS);break;case Di:i19.depthFunc(i19.LEQUAL);break;case Mr:i19.depthFunc(i19.EQUAL);break;case Sr:i19.depthFunc(i19.GEQUAL);break;case br:i19.depthFunc(i19.GREATER);break;case Tr:i19.depthFunc(i19.NOTEQUAL);break;default:i19.depthFunc(i19.LEQUAL)}lt=tt}},setLocked:function(tt){I=tt},setClear:function(tt){ft!==tt&&(ft=tt,ot&&(tt=1-tt),i19.clearDepth(tt))},reset:function(){I=!1,$2=null,lt=null,ft=null,ot=!1}}}function s(){let I=!1,ot=null,$2=null,lt=null,ft=null,tt=null,At=null,yt=null,ne=null;return{setTest:function(Zt){I||(Zt?Q(i19.STENCIL_TEST):_t(i19.STENCIL_TEST))},setMask:function(Zt){ot!==Zt&&!I&&(i19.stencilMask(Zt),ot=Zt)},setFunc:function(Zt,Qe,hn){($2!==Zt||lt!==Qe||ft!==hn)&&(i19.stencilFunc(Zt,Qe,hn),$2=Zt,lt=Qe,ft=hn)},setOp:function(Zt,Qe,hn){(tt!==Zt||At!==Qe||yt!==hn)&&(i19.stencilOp(Zt,Qe,hn),tt=Zt,At=Qe,yt=hn)},setLocked:function(Zt){I=Zt},setClear:function(Zt){ne!==Zt&&(i19.clearStencil(Zt),ne=Zt)},reset:function(){I=!1,ot=null,$2=null,lt=null,ft=null,tt=null,At=null,yt=null,ne=null}}}let r=new e,a2=new n2,o=new s,l=new WeakMap,c=new WeakMap,h2={},f={},u={},p=new WeakMap,_=[],M=null,g=!1,d=null,E=null,D3=null,y=null,b=null,T2=null,w=null,x=new Nt(0,0,0),A2=0,R=!1,N=null,O=null,G2=null,P3=null,k=null,Z=i19.getParameter(i19.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,nt=0,X=i19.getParameter(i19.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),J=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),J=nt>=2);let j=null,et={},Et=i19.getParameter(i19.SCISSOR_BOX),Tt=i19.getParameter(i19.VIEWPORT),te=new le().fromArray(Et),Ht=new le().fromArray(Tt);function Yt(I,ot,$2,lt){let ft=new Uint8Array(4),tt=i19.createTexture();i19.bindTexture(I,tt),i19.texParameteri(I,i19.TEXTURE_MIN_FILTER,i19.NEAREST),i19.texParameteri(I,i19.TEXTURE_MAG_FILTER,i19.NEAREST);for(let At=0;At<$2;At++)I===i19.TEXTURE_3D||I===i19.TEXTURE_2D_ARRAY?i19.texImage3D(ot,0,i19.RGBA,1,1,lt,0,i19.RGBA,i19.UNSIGNED_BYTE,ft):i19.texImage2D(ot+At,0,i19.RGBA,1,1,0,i19.RGBA,i19.UNSIGNED_BYTE,ft);return tt}let q2={};q2[i19.TEXTURE_2D]=Yt(i19.TEXTURE_2D,i19.TEXTURE_2D,1),q2[i19.TEXTURE_CUBE_MAP]=Yt(i19.TEXTURE_CUBE_MAP,i19.TEXTURE_CUBE_MAP_POSITIVE_X,6),q2[i19.TEXTURE_2D_ARRAY]=Yt(i19.TEXTURE_2D_ARRAY,i19.TEXTURE_2D_ARRAY,1,1),q2[i19.TEXTURE_3D]=Yt(i19.TEXTURE_3D,i19.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a2.setClear(1),o.setClear(0),Q(i19.DEPTH_TEST),a2.setFunc(Di),Gt(!1),oe(Po),Q(i19.CULL_FACE),Xt($e);function Q(I){h2[I]!==!0&&(i19.enable(I),h2[I]=!0)}function _t(I){h2[I]!==!1&&(i19.disable(I),h2[I]=!1)}function Lt(I,ot){return u[I]!==ot?(i19.bindFramebuffer(I,ot),u[I]=ot,I===i19.DRAW_FRAMEBUFFER&&(u[i19.FRAMEBUFFER]=ot),I===i19.FRAMEBUFFER&&(u[i19.DRAW_FRAMEBUFFER]=ot),!0):!1}function mt(I,ot){let $2=_,lt=!1;if(I){$2=p.get(ot),$2===void 0&&($2=[],p.set(ot,$2));let ft=I.textures;if($2.length!==ft.length||$2[0]!==i19.COLOR_ATTACHMENT0){for(let tt=0,At=ft.length;tt<At;tt++)$2[tt]=i19.COLOR_ATTACHMENT0+tt;$2.length=ft.length,lt=!0}}else $2[0]!==i19.BACK&&($2[0]=i19.BACK,lt=!0);lt&&i19.drawBuffers($2)}function Ot(I){return M!==I?(i19.useProgram(I),M=I,!0):!1}let xe={[li]:i19.FUNC_ADD,[tc2]:i19.FUNC_SUBTRACT,[ec]:i19.FUNC_REVERSE_SUBTRACT};xe[nc]=i19.MIN,xe[ic]=i19.MAX;let zt={[Uo]:i19.ZERO,[Fo]:i19.ONE,[sc]:i19.SRC_COLOR,[ea]:i19.SRC_ALPHA,[hc]:i19.SRC_ALPHA_SATURATE,[lc]:i19.DST_COLOR,[ac]:i19.DST_ALPHA,[rc]:i19.ONE_MINUS_SRC_COLOR,[na]:i19.ONE_MINUS_SRC_ALPHA,[cc]:i19.ONE_MINUS_DST_COLOR,[oc]:i19.ONE_MINUS_DST_ALPHA,[uc]:i19.CONSTANT_COLOR,[dc]:i19.ONE_MINUS_CONSTANT_COLOR,[fc]:i19.CONSTANT_ALPHA,[pc]:i19.ONE_MINUS_CONSTANT_ALPHA};function Xt(I,ot,$2,lt,ft,tt,At,yt,ne,Zt){if(I===$e){g===!0&&(_t(i19.BLEND),g=!1);return}if(g===!1&&(Q(i19.BLEND),g=!0),I!==No){if(I!==d||Zt!==R){if((E!==li||b!==li)&&(i19.blendEquation(i19.FUNC_ADD),E=li,b=li),Zt)switch(I){case oi:i19.blendFuncSeparate(i19.ONE,i19.ONE_MINUS_SRC_ALPHA,i19.ONE,i19.ONE_MINUS_SRC_ALPHA);break;case ki:i19.blendFunc(i19.ONE,i19.ONE);break;case Lo:i19.blendFuncSeparate(i19.ZERO,i19.ONE_MINUS_SRC_COLOR,i19.ZERO,i19.ONE);break;case Do:i19.blendFuncSeparate(i19.DST_COLOR,i19.ONE_MINUS_SRC_ALPHA,i19.ZERO,i19.ONE);break;default:Rt("WebGLState: Invalid blending: ",I);break}else switch(I){case oi:i19.blendFuncSeparate(i19.SRC_ALPHA,i19.ONE_MINUS_SRC_ALPHA,i19.ONE,i19.ONE_MINUS_SRC_ALPHA);break;case ki:i19.blendFuncSeparate(i19.SRC_ALPHA,i19.ONE,i19.ONE,i19.ONE);break;case Lo:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",I);break}D3=null,y=null,T2=null,w=null,x.set(0,0,0),A2=0,d=I,R=Zt}return}ft=ft||ot,tt=tt||$2,At=At||lt,(ot!==E||ft!==b)&&(i19.blendEquationSeparate(xe[ot],xe[ft]),E=ot,b=ft),($2!==D3||lt!==y||tt!==T2||At!==w)&&(i19.blendFuncSeparate(zt[$2],zt[lt],zt[tt],zt[At]),D3=$2,y=lt,T2=tt,w=At),(yt.equals(x)===!1||ne!==A2)&&(i19.blendColor(yt.r,yt.g,yt.b,ne),x.copy(yt),A2=ne),d=I,R=!1}function ee(I,ot){I.side===ln?_t(i19.CULL_FACE):Q(i19.CULL_FACE);let $2=I.side===De;ot&&($2=!$2),Gt($2),I.blending===oi&&I.transparent===!1?Xt($e):Xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a2.setFunc(I.depthFunc),a2.setTest(I.depthTest),a2.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;o.setTest(lt),lt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Be(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(i19.SAMPLE_ALPHA_TO_COVERAGE):_t(i19.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(I){N!==I&&(I?i19.frontFace(i19.CW):i19.frontFace(i19.CCW),N=I)}function oe(I){I!==Kl?(Q(i19.CULL_FACE),I!==O&&(I===Po?i19.cullFace(i19.BACK):I===Ql?i19.cullFace(i19.FRONT):i19.cullFace(i19.FRONT_AND_BACK))):_t(i19.CULL_FACE),O=I}function be(I){I!==G2&&(J&&i19.lineWidth(I),G2=I)}function Be(I,ot,$2){I?(Q(i19.POLYGON_OFFSET_FILL),(P3!==ot||k!==$2)&&(P3=ot,k=$2,a2.getReversed()&&(ot=-ot),i19.polygonOffset(ot,$2))):_t(i19.POLYGON_OFFSET_FILL)}function ce(I){I?Q(i19.SCISSOR_TEST):_t(i19.SCISSOR_TEST)}function pe(I){I===void 0&&(I=i19.TEXTURE0+Z-1),j!==I&&(i19.activeTexture(I),j=I)}function L2(I,ot,$2){$2===void 0&&(j===null?$2=i19.TEXTURE0+Z-1:$2=j);let lt=et[$2];lt===void 0&&(lt={type:void 0,texture:void 0},et[$2]=lt),(lt.type!==I||lt.texture!==ot)&&(j!==$2&&(i19.activeTexture($2),j=$2),i19.bindTexture(I,ot||q2[I]),lt.type=I,lt.texture=ot)}function Re(){let I=et[j];I!==void 0&&I.type!==void 0&&(i19.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $t(){try{i19.compressedTexImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function S2(){try{i19.compressedTexImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function m(){try{i19.texSubImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function U(){try{i19.texSubImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function V(){try{i19.compressedTexSubImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function W(){try{i19.compressedTexSubImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function it(){try{i19.texStorage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function st3(){try{i19.texStorage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function Y(){try{i19.texImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function K(){try{i19.texImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function rt(I){return f[I]!==void 0?f[I]:i19.getParameter(I)}function St(I,ot){f[I]!==ot&&(i19.pixelStorei(I,ot),f[I]=ot)}function ct(I){te.equals(I)===!1&&(i19.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function at(I){Ht.equals(I)===!1&&(i19.viewport(I.x,I.y,I.z,I.w),Ht.copy(I))}function bt(I,ot){let $2=c.get(ot);$2===void 0&&($2=new WeakMap,c.set(ot,$2));let lt=$2.get(I);lt===void 0&&(lt=i19.getUniformBlockIndex(ot,I.name),$2.set(I,lt))}function Ct(I,ot){let lt=c.get(ot).get(I);l.get(ot)!==lt&&(i19.uniformBlockBinding(ot,lt,I.__bindingPointIndex),l.set(ot,lt))}function Dt(){i19.disable(i19.BLEND),i19.disable(i19.CULL_FACE),i19.disable(i19.DEPTH_TEST),i19.disable(i19.POLYGON_OFFSET_FILL),i19.disable(i19.SCISSOR_TEST),i19.disable(i19.STENCIL_TEST),i19.disable(i19.SAMPLE_ALPHA_TO_COVERAGE),i19.blendEquation(i19.FUNC_ADD),i19.blendFunc(i19.ONE,i19.ZERO),i19.blendFuncSeparate(i19.ONE,i19.ZERO,i19.ONE,i19.ZERO),i19.blendColor(0,0,0,0),i19.colorMask(!0,!0,!0,!0),i19.clearColor(0,0,0,0),i19.depthMask(!0),i19.depthFunc(i19.LESS),a2.setReversed(!1),i19.clearDepth(1),i19.stencilMask(4294967295),i19.stencilFunc(i19.ALWAYS,0,4294967295),i19.stencilOp(i19.KEEP,i19.KEEP,i19.KEEP),i19.clearStencil(0),i19.cullFace(i19.BACK),i19.frontFace(i19.CCW),i19.polygonOffset(0,0),i19.activeTexture(i19.TEXTURE0),i19.bindFramebuffer(i19.FRAMEBUFFER,null),i19.bindFramebuffer(i19.DRAW_FRAMEBUFFER,null),i19.bindFramebuffer(i19.READ_FRAMEBUFFER,null),i19.useProgram(null),i19.lineWidth(1),i19.scissor(0,0,i19.canvas.width,i19.canvas.height),i19.viewport(0,0,i19.canvas.width,i19.canvas.height),i19.pixelStorei(i19.PACK_ALIGNMENT,4),i19.pixelStorei(i19.UNPACK_ALIGNMENT,4),i19.pixelStorei(i19.UNPACK_FLIP_Y_WEBGL,!1),i19.pixelStorei(i19.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i19.pixelStorei(i19.UNPACK_COLORSPACE_CONVERSION_WEBGL,i19.BROWSER_DEFAULT_WEBGL),i19.pixelStorei(i19.PACK_ROW_LENGTH,0),i19.pixelStorei(i19.PACK_SKIP_PIXELS,0),i19.pixelStorei(i19.PACK_SKIP_ROWS,0),i19.pixelStorei(i19.UNPACK_ROW_LENGTH,0),i19.pixelStorei(i19.UNPACK_IMAGE_HEIGHT,0),i19.pixelStorei(i19.UNPACK_SKIP_PIXELS,0),i19.pixelStorei(i19.UNPACK_SKIP_ROWS,0),i19.pixelStorei(i19.UNPACK_SKIP_IMAGES,0),h2={},f={},j=null,et={},u={},p=new WeakMap,_=[],M=null,g=!1,d=null,E=null,D3=null,y=null,b=null,T2=null,w=null,x=new Nt(0,0,0),A2=0,R=!1,N=null,O=null,G2=null,P3=null,k=null,te.set(0,0,i19.canvas.width,i19.canvas.height),Ht.set(0,0,i19.canvas.width,i19.canvas.height),r.reset(),a2.reset(),o.reset()}return{buffers:{color:r,depth:a2,stencil:o},enable:Q,disable:_t,bindFramebuffer:Lt,drawBuffers:mt,useProgram:Ot,setBlending:Xt,setMaterial:ee,setFlipSided:Gt,setCullFace:oe,setLineWidth:be,setPolygonOffset:Be,setScissorTest:ce,activeTexture:pe,bindTexture:L2,unbindTexture:Re,compressedTexImage2D:$t,compressedTexImage3D:S2,texImage2D:Y,texImage3D:K,pixelStorei:St,getParameter:rt,updateUBOMapping:bt,uniformBlockBinding:Ct,texStorage2D:it,texStorage3D:st3,texSubImage2D:m,texSubImage3D:U,compressedTexSubImage2D:V,compressedTexSubImage3D:W,scissor:ct,viewport:at,reset:Dt}}function Gm(i19,t,e,n2,s,r,a2){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h2=new WeakMap,f=new Set,u,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(S2,m){return _?new OffscreenCanvas(S2,m):us("canvas")}function g(S2,m,U){let V=1,W=$t(S2);if((W.width>U||W.height>U)&&(V=U/Math.max(W.width,W.height)),V<1)if(typeof HTMLImageElement<"u"&&S2 instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S2 instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S2 instanceof ImageBitmap||typeof VideoFrame<"u"&&S2 instanceof VideoFrame){let it=Math.floor(V*W.width),st3=Math.floor(V*W.height);u===void 0&&(u=M(it,st3));let Y=m?M(it,st3):u;return Y.width=it,Y.height=st3,Y.getContext("2d").drawImage(S2,0,0,it,st3),It("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+it+"x"+st3+")."),Y}else return"data"in S2&&It("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),S2;return S2}function d(S2){return S2.generateMipmaps}function E(S2){i19.generateMipmap(S2)}function D3(S2){return S2.isWebGLCubeRenderTarget?i19.TEXTURE_CUBE_MAP:S2.isWebGL3DRenderTarget?i19.TEXTURE_3D:S2.isWebGLArrayRenderTarget||S2.isCompressedArrayTexture?i19.TEXTURE_2D_ARRAY:i19.TEXTURE_2D}function y(S2,m,U,V,W,it=!1){if(S2!==null){if(i19[S2]!==void 0)return i19[S2];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S2+"'")}let st3;V&&(st3=t.get("EXT_texture_norm16"),st3||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=m;if(m===i19.RED&&(U===i19.FLOAT&&(Y=i19.R32F),U===i19.HALF_FLOAT&&(Y=i19.R16F),U===i19.UNSIGNED_BYTE&&(Y=i19.R8),U===i19.UNSIGNED_SHORT&&st3&&(Y=st3.R16_EXT),U===i19.SHORT&&st3&&(Y=st3.R16_SNORM_EXT)),m===i19.RED_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.R8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.R16UI),U===i19.UNSIGNED_INT&&(Y=i19.R32UI),U===i19.BYTE&&(Y=i19.R8I),U===i19.SHORT&&(Y=i19.R16I),U===i19.INT&&(Y=i19.R32I)),m===i19.RG&&(U===i19.FLOAT&&(Y=i19.RG32F),U===i19.HALF_FLOAT&&(Y=i19.RG16F),U===i19.UNSIGNED_BYTE&&(Y=i19.RG8),U===i19.UNSIGNED_SHORT&&st3&&(Y=st3.RG16_EXT),U===i19.SHORT&&st3&&(Y=st3.RG16_SNORM_EXT)),m===i19.RG_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.RG8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.RG16UI),U===i19.UNSIGNED_INT&&(Y=i19.RG32UI),U===i19.BYTE&&(Y=i19.RG8I),U===i19.SHORT&&(Y=i19.RG16I),U===i19.INT&&(Y=i19.RG32I)),m===i19.RGB_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.RGB8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.RGB16UI),U===i19.UNSIGNED_INT&&(Y=i19.RGB32UI),U===i19.BYTE&&(Y=i19.RGB8I),U===i19.SHORT&&(Y=i19.RGB16I),U===i19.INT&&(Y=i19.RGB32I)),m===i19.RGBA_INTEGER&&(U===i19.UNSIGNED_BYTE&&(Y=i19.RGBA8UI),U===i19.UNSIGNED_SHORT&&(Y=i19.RGBA16UI),U===i19.UNSIGNED_INT&&(Y=i19.RGBA32UI),U===i19.BYTE&&(Y=i19.RGBA8I),U===i19.SHORT&&(Y=i19.RGBA16I),U===i19.INT&&(Y=i19.RGBA32I)),m===i19.RGB&&(U===i19.UNSIGNED_SHORT&&st3&&(Y=st3.RGB16_EXT),U===i19.SHORT&&st3&&(Y=st3.RGB16_SNORM_EXT),U===i19.UNSIGNED_INT_5_9_9_9_REV&&(Y=i19.RGB9_E5),U===i19.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i19.R11F_G11F_B10F)),m===i19.RGBA){let K=it?cs:Bt.getTransfer(W);U===i19.FLOAT&&(Y=i19.RGBA32F),U===i19.HALF_FLOAT&&(Y=i19.RGBA16F),U===i19.UNSIGNED_BYTE&&(Y=K===qt?i19.SRGB8_ALPHA8:i19.RGBA8),U===i19.UNSIGNED_SHORT&&st3&&(Y=st3.RGBA16_EXT),U===i19.SHORT&&st3&&(Y=st3.RGBA16_SNORM_EXT),U===i19.UNSIGNED_SHORT_4_4_4_4&&(Y=i19.RGBA4),U===i19.UNSIGNED_SHORT_5_5_5_1&&(Y=i19.RGB5_A1)}return(Y===i19.R16F||Y===i19.R32F||Y===i19.RG16F||Y===i19.RG32F||Y===i19.RGBA16F||Y===i19.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(S2,m){let U;return S2?m===null||m===cn||m===Xi?U=i19.DEPTH24_STENCIL8:m===Xe?U=i19.DEPTH32F_STENCIL8:m===Wi&&(U=i19.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===cn||m===Xi?U=i19.DEPTH_COMPONENT24:m===Xe?U=i19.DEPTH_COMPONENT32F:m===Wi&&(U=i19.DEPTH_COMPONENT16),U}function T2(S2,m){return d(S2)===!0||S2.isFramebufferTexture&&S2.minFilter!==ve&&S2.minFilter!==_e?Math.log2(Math.max(m.width,m.height))+1:S2.mipmaps!==void 0&&S2.mipmaps.length>0?S2.mipmaps.length:S2.isCompressedTexture&&Array.isArray(S2.image)?m.mipmaps.length:1}function w(S2){let m=S2.target;m.removeEventListener("dispose",w),A2(m),m.isVideoTexture&&h2.delete(m),m.isHTMLTexture&&f.delete(m)}function x(S2){let m=S2.target;m.removeEventListener("dispose",x),N(m)}function A2(S2){let m=n2.get(S2);if(m.__webglInit===void 0)return;let U=S2.source,V=p.get(U);if(V){let W=V[m.__cacheKey];W.usedTimes--,W.usedTimes===0&&R(S2),Object.keys(V).length===0&&p.delete(U)}n2.remove(S2)}function R(S2){let m=n2.get(S2);i19.deleteTexture(m.__webglTexture);let U=S2.source,V=p.get(U);delete V[m.__cacheKey],a2.memory.textures--}function N(S2){let m=n2.get(S2);if(S2.depthTexture&&(S2.depthTexture.dispose(),n2.remove(S2.depthTexture)),S2.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(m.__webglFramebuffer[V]))for(let W=0;W<m.__webglFramebuffer[V].length;W++)i19.deleteFramebuffer(m.__webglFramebuffer[V][W]);else i19.deleteFramebuffer(m.__webglFramebuffer[V]);m.__webglDepthbuffer&&i19.deleteRenderbuffer(m.__webglDepthbuffer[V])}else{if(Array.isArray(m.__webglFramebuffer))for(let V=0;V<m.__webglFramebuffer.length;V++)i19.deleteFramebuffer(m.__webglFramebuffer[V]);else i19.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i19.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i19.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let V=0;V<m.__webglColorRenderbuffer.length;V++)m.__webglColorRenderbuffer[V]&&i19.deleteRenderbuffer(m.__webglColorRenderbuffer[V]);m.__webglDepthRenderbuffer&&i19.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let U=S2.textures;for(let V=0,W=U.length;V<W;V++){let it=n2.get(U[V]);it.__webglTexture&&(i19.deleteTexture(it.__webglTexture),a2.memory.textures--),n2.remove(U[V])}n2.remove(S2)}let O=0;function G2(){O=0}function P3(){return O}function k(S2){O=S2}function Z(){let S2=O;return S2>=s.maxTextures&&It("WebGLTextures: Trying to use "+(S2+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,S2}function J(S2){let m=[];return m.push(S2.wrapS),m.push(S2.wrapT),m.push(S2.wrapR||0),m.push(S2.magFilter),m.push(S2.minFilter),m.push(S2.anisotropy),m.push(S2.internalFormat),m.push(S2.format),m.push(S2.type),m.push(S2.generateMipmaps),m.push(S2.premultiplyAlpha),m.push(S2.flipY),m.push(S2.unpackAlignment),m.push(S2.colorSpace),m.join()}function nt(S2,m){let U=n2.get(S2);if(S2.isVideoTexture&&L2(S2),S2.isRenderTargetTexture===!1&&S2.isExternalTexture!==!0&&S2.version>0&&U.__version!==S2.version){let V=S2.image;if(V===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(U,S2,m);return}}else S2.isExternalTexture&&(U.__webglTexture=S2.sourceTexture?S2.sourceTexture:null);e.bindTexture(i19.TEXTURE_2D,U.__webglTexture,i19.TEXTURE0+m)}function X(S2,m){let U=n2.get(S2);if(S2.isRenderTargetTexture===!1&&S2.version>0&&U.__version!==S2.version){_t(U,S2,m);return}else S2.isExternalTexture&&(U.__webglTexture=S2.sourceTexture?S2.sourceTexture:null);e.bindTexture(i19.TEXTURE_2D_ARRAY,U.__webglTexture,i19.TEXTURE0+m)}function j(S2,m){let U=n2.get(S2);if(S2.isRenderTargetTexture===!1&&S2.version>0&&U.__version!==S2.version){_t(U,S2,m);return}e.bindTexture(i19.TEXTURE_3D,U.__webglTexture,i19.TEXTURE0+m)}function et(S2,m){let U=n2.get(S2);if(S2.isCubeDepthTexture!==!0&&S2.version>0&&U.__version!==S2.version){Lt(U,S2,m);return}e.bindTexture(i19.TEXTURE_CUBE_MAP,U.__webglTexture,i19.TEXTURE0+m)}let Et={[as]:i19.REPEAT,[sn]:i19.CLAMP_TO_EDGE,[Ar]:i19.MIRRORED_REPEAT},Tt={[ve]:i19.NEAREST,[_c]:i19.NEAREST_MIPMAP_NEAREST,[Ls]:i19.NEAREST_MIPMAP_LINEAR,[_e]:i19.LINEAR,[ra]:i19.LINEAR_MIPMAP_NEAREST,[Rn]:i19.LINEAR_MIPMAP_LINEAR},te={[Mc]:i19.NEVER,[Ec]:i19.ALWAYS,[Sc]:i19.LESS,[Ha]:i19.LEQUAL,[bc]:i19.EQUAL,[Wa]:i19.GEQUAL,[Tc]:i19.GREATER,[Ac]:i19.NOTEQUAL};function Ht(S2,m){if(m.type===Xe&&t.has("OES_texture_float_linear")===!1&&(m.magFilter===_e||m.magFilter===ra||m.magFilter===Ls||m.magFilter===Rn||m.minFilter===_e||m.minFilter===ra||m.minFilter===Ls||m.minFilter===Rn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i19.texParameteri(S2,i19.TEXTURE_WRAP_S,Et[m.wrapS]),i19.texParameteri(S2,i19.TEXTURE_WRAP_T,Et[m.wrapT]),(S2===i19.TEXTURE_3D||S2===i19.TEXTURE_2D_ARRAY)&&i19.texParameteri(S2,i19.TEXTURE_WRAP_R,Et[m.wrapR]),i19.texParameteri(S2,i19.TEXTURE_MAG_FILTER,Tt[m.magFilter]),i19.texParameteri(S2,i19.TEXTURE_MIN_FILTER,Tt[m.minFilter]),m.compareFunction&&(i19.texParameteri(S2,i19.TEXTURE_COMPARE_MODE,i19.COMPARE_REF_TO_TEXTURE),i19.texParameteri(S2,i19.TEXTURE_COMPARE_FUNC,te[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===ve||m.minFilter!==Ls&&m.minFilter!==Rn||m.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n2.get(m).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i19.texParameterf(S2,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n2.get(m).__currentAnisotropy=m.anisotropy}}}function Yt(S2,m){let U=!1;S2.__webglInit===void 0&&(S2.__webglInit=!0,m.addEventListener("dispose",w));let V=m.source,W=p.get(V);W===void 0&&(W={},p.set(V,W));let it=J(m);if(it!==S2.__cacheKey){W[it]===void 0&&(W[it]={texture:i19.createTexture(),usedTimes:0},a2.memory.textures++,U=!0),W[it].usedTimes++;let st3=W[S2.__cacheKey];st3!==void 0&&(W[S2.__cacheKey].usedTimes--,st3.usedTimes===0&&R(m)),S2.__cacheKey=it,S2.__webglTexture=W[it].texture}return U}function q2(S2,m,U){return Math.floor(Math.floor(S2/U)/m)}function Q(S2,m,U,V){let it=S2.updateRanges;if(it.length===0)e.texSubImage2D(i19.TEXTURE_2D,0,0,0,m.width,m.height,U,V,m.data);else{it.sort((St,ct)=>St.start-ct.start);let st3=0;for(let St=1;St<it.length;St++){let ct=it[st3],at=it[St],bt=ct.start+ct.count,Ct=q2(at.start,m.width,4),Dt=q2(ct.start,m.width,4);at.start<=bt+1&&Ct===Dt&&q2(at.start+at.count-1,m.width,4)===Ct?ct.count=Math.max(ct.count,at.start+at.count-ct.start):(++st3,it[st3]=at)}it.length=st3+1;let Y=e.getParameter(i19.UNPACK_ROW_LENGTH),K=e.getParameter(i19.UNPACK_SKIP_PIXELS),rt=e.getParameter(i19.UNPACK_SKIP_ROWS);e.pixelStorei(i19.UNPACK_ROW_LENGTH,m.width);for(let St=0,ct=it.length;St<ct;St++){let at=it[St],bt=Math.floor(at.start/4),Ct=Math.ceil(at.count/4),Dt=bt%m.width,I=Math.floor(bt/m.width),ot=Ct;e.pixelStorei(i19.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i19.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i19.TEXTURE_2D,0,Dt,I,ot,1,U,V,m.data)}S2.clearUpdateRanges(),e.pixelStorei(i19.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i19.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i19.UNPACK_SKIP_ROWS,rt)}}function _t(S2,m,U){let V=i19.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(V=i19.TEXTURE_2D_ARRAY),m.isData3DTexture&&(V=i19.TEXTURE_3D);let W=Yt(S2,m),it=m.source;e.bindTexture(V,S2.__webglTexture,i19.TEXTURE0+U);let st3=n2.get(it);if(it.version!==st3.__version||W===!0){if(e.activeTexture(i19.TEXTURE0+U),!(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)){let $2=Bt.getPrimaries(Bt.workingColorSpace),lt=m.colorSpace===gn?null:Bt.getPrimaries(m.colorSpace),ft=m.colorSpace===gn||$2===lt?i19.NONE:i19.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i19.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i19.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i19.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}e.pixelStorei(i19.UNPACK_ALIGNMENT,m.unpackAlignment);let K=g(m.image,!1,s.maxTextureSize);K=Re(m,K);let rt=r.convert(m.format,m.colorSpace),St=r.convert(m.type),ct=y(m.internalFormat,rt,St,m.normalized,m.colorSpace,m.isVideoTexture);Ht(V,m);let at,bt=m.mipmaps,Ct=m.isVideoTexture!==!0,Dt=st3.__version===void 0||W===!0,I=it.dataReady,ot=T2(m,K);if(m.isDepthTexture)ct=b(m.format===Zn,m.type),Dt&&(Ct?e.texStorage2D(i19.TEXTURE_2D,1,ct,K.width,K.height):e.texImage2D(i19.TEXTURE_2D,0,ct,K.width,K.height,0,rt,St,null));else if(m.isDataTexture)if(bt.length>0){Ct&&Dt&&e.texStorage2D(i19.TEXTURE_2D,ot,ct,bt[0].width,bt[0].height);for(let $2=0,lt=bt.length;$2<lt;$2++)at=bt[$2],Ct?I&&e.texSubImage2D(i19.TEXTURE_2D,$2,0,0,at.width,at.height,rt,St,at.data):e.texImage2D(i19.TEXTURE_2D,$2,ct,at.width,at.height,0,rt,St,at.data);m.generateMipmaps=!1}else Ct?(Dt&&e.texStorage2D(i19.TEXTURE_2D,ot,ct,K.width,K.height),I&&Q(m,K,rt,St)):e.texImage2D(i19.TEXTURE_2D,0,ct,K.width,K.height,0,rt,St,K.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){Ct&&Dt&&e.texStorage3D(i19.TEXTURE_2D_ARRAY,ot,ct,bt[0].width,bt[0].height,K.depth);for(let $2=0,lt=bt.length;$2<lt;$2++)if(at=bt[$2],m.format!==qe)if(rt!==null)if(Ct){if(I)if(m.layerUpdates.size>0){let ft=Ko(at.width,at.height,m.format,m.type);for(let tt of m.layerUpdates){let At=at.data.subarray(tt*ft/at.data.BYTES_PER_ELEMENT,(tt+1)*ft/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i19.TEXTURE_2D_ARRAY,$2,0,0,tt,at.width,at.height,1,rt,At)}}else e.compressedTexSubImage3D(i19.TEXTURE_2D_ARRAY,$2,0,0,0,at.width,at.height,K.depth,rt,at.data)}else e.compressedTexImage3D(i19.TEXTURE_2D_ARRAY,$2,ct,at.width,at.height,K.depth,0,at.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?I&&e.texSubImage3D(i19.TEXTURE_2D_ARRAY,$2,0,0,0,at.width,at.height,K.depth,rt,St,at.data):e.texImage3D(i19.TEXTURE_2D_ARRAY,$2,ct,at.width,at.height,K.depth,0,rt,St,at.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{Ct&&Dt&&e.texStorage2D(i19.TEXTURE_2D,ot,ct,bt[0].width,bt[0].height);for(let $2=0,lt=bt.length;$2<lt;$2++)at=bt[$2],m.format!==qe?rt!==null?Ct?I&&e.compressedTexSubImage2D(i19.TEXTURE_2D,$2,0,0,at.width,at.height,rt,at.data):e.compressedTexImage2D(i19.TEXTURE_2D,$2,ct,at.width,at.height,0,at.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?I&&e.texSubImage2D(i19.TEXTURE_2D,$2,0,0,at.width,at.height,rt,St,at.data):e.texImage2D(i19.TEXTURE_2D,$2,ct,at.width,at.height,0,rt,St,at.data)}else if(m.isDataArrayTexture)if(Ct){if(Dt&&e.texStorage3D(i19.TEXTURE_2D_ARRAY,ot,ct,K.width,K.height,K.depth),I)if(m.layerUpdates.size>0){let $2=Ko(K.width,K.height,m.format,m.type);for(let lt of m.layerUpdates){let ft=K.data.subarray(lt*$2/K.data.BYTES_PER_ELEMENT,(lt+1)*$2/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i19.TEXTURE_2D_ARRAY,0,0,0,lt,K.width,K.height,1,rt,St,ft)}m.clearLayerUpdates()}else e.texSubImage3D(i19.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)}else e.texImage3D(i19.TEXTURE_2D_ARRAY,0,ct,K.width,K.height,K.depth,0,rt,St,K.data);else if(m.isData3DTexture)Ct?(Dt&&e.texStorage3D(i19.TEXTURE_3D,ot,ct,K.width,K.height,K.depth),I&&e.texSubImage3D(i19.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)):e.texImage3D(i19.TEXTURE_3D,0,ct,K.width,K.height,K.depth,0,rt,St,K.data);else if(m.isFramebufferTexture){if(Dt)if(Ct)e.texStorage2D(i19.TEXTURE_2D,ot,ct,K.width,K.height);else{let $2=K.width,lt=K.height;for(let ft=0;ft<ot;ft++)e.texImage2D(i19.TEXTURE_2D,ft,ct,$2,lt,0,rt,St,null),$2>>=1,lt>>=1}}else if(m.isHTMLTexture){if("texElementImage2D"in i19){let $2=i19.canvas;if($2.hasAttribute("layoutsubtree")||$2.setAttribute("layoutsubtree","true"),K.parentNode!==$2){$2.appendChild(K),f.add(m),$2.onpaint=lt=>{let ft=lt.changedElements;for(let tt of f)ft.includes(tt.image)&&(tt.needsUpdate=!0)},$2.requestPaint();return}if(i19.texElementImage2D.length===3)i19.texElementImage2D(i19.TEXTURE_2D,i19.RGBA8,K);else{let ft=i19.RGBA,tt=i19.RGBA,At=i19.UNSIGNED_BYTE;i19.texElementImage2D(i19.TEXTURE_2D,0,ft,tt,At,K)}i19.texParameteri(i19.TEXTURE_2D,i19.TEXTURE_MIN_FILTER,i19.LINEAR),i19.texParameteri(i19.TEXTURE_2D,i19.TEXTURE_WRAP_S,i19.CLAMP_TO_EDGE),i19.texParameteri(i19.TEXTURE_2D,i19.TEXTURE_WRAP_T,i19.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Ct&&Dt){let $2=$t(bt[0]);e.texStorage2D(i19.TEXTURE_2D,ot,ct,$2.width,$2.height)}for(let $2=0,lt=bt.length;$2<lt;$2++)at=bt[$2],Ct?I&&e.texSubImage2D(i19.TEXTURE_2D,$2,0,0,rt,St,at):e.texImage2D(i19.TEXTURE_2D,$2,ct,rt,St,at);m.generateMipmaps=!1}else if(Ct){if(Dt){let $2=$t(K);e.texStorage2D(i19.TEXTURE_2D,ot,ct,$2.width,$2.height)}I&&e.texSubImage2D(i19.TEXTURE_2D,0,0,0,rt,St,K)}else e.texImage2D(i19.TEXTURE_2D,0,ct,rt,St,K);d(m)&&E(V),st3.__version=it.version,m.onUpdate&&m.onUpdate(m)}S2.__version=m.version}function Lt(S2,m,U){if(m.image.length!==6)return;let V=Yt(S2,m),W=m.source;e.bindTexture(i19.TEXTURE_CUBE_MAP,S2.__webglTexture,i19.TEXTURE0+U);let it=n2.get(W);if(W.version!==it.__version||V===!0){e.activeTexture(i19.TEXTURE0+U);let st3=Bt.getPrimaries(Bt.workingColorSpace),Y=m.colorSpace===gn?null:Bt.getPrimaries(m.colorSpace),K=m.colorSpace===gn||st3===Y?i19.NONE:i19.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i19.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i19.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i19.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(i19.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=m.isCompressedTexture||m.image[0].isCompressedTexture,St=m.image[0]&&m.image[0].isDataTexture,ct=[];for(let tt=0;tt<6;tt++)!rt&&!St?ct[tt]=g(m.image[tt],!0,s.maxCubemapSize):ct[tt]=St?m.image[tt].image:m.image[tt],ct[tt]=Re(m,ct[tt]);let at=ct[0],bt=r.convert(m.format,m.colorSpace),Ct=r.convert(m.type),Dt=y(m.internalFormat,bt,Ct,m.normalized,m.colorSpace),I=m.isVideoTexture!==!0,ot=it.__version===void 0||V===!0,$2=W.dataReady,lt=T2(m,at);Ht(i19.TEXTURE_CUBE_MAP,m);let ft;if(rt){I&&ot&&e.texStorage2D(i19.TEXTURE_CUBE_MAP,lt,Dt,at.width,at.height);for(let tt=0;tt<6;tt++){ft=ct[tt].mipmaps;for(let At=0;At<ft.length;At++){let yt=ft[At];m.format!==qe?bt!==null?I?$2&&e.compressedTexSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,yt.width,yt.height,bt,yt.data):e.compressedTexImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,Dt,yt.width,yt.height,0,yt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?$2&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,yt.width,yt.height,bt,Ct,yt.data):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,Dt,yt.width,yt.height,0,bt,Ct,yt.data)}}}else{if(ft=m.mipmaps,I&&ot){ft.length>0&&lt++;let tt=$t(ct[0]);e.texStorage2D(i19.TEXTURE_CUBE_MAP,lt,Dt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(St){I?$2&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ct[tt].width,ct[tt].height,bt,Ct,ct[tt].data):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Dt,ct[tt].width,ct[tt].height,0,bt,Ct,ct[tt].data);for(let At=0;At<ft.length;At++){let ne=ft[At].image[tt].image;I?$2&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,ne.width,ne.height,bt,Ct,ne.data):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,Dt,ne.width,ne.height,0,bt,Ct,ne.data)}}else{I?$2&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,bt,Ct,ct[tt]):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Dt,bt,Ct,ct[tt]);for(let At=0;At<ft.length;At++){let yt=ft[At];I?$2&&e.texSubImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,bt,Ct,yt.image[tt]):e.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,Dt,bt,Ct,yt.image[tt])}}}d(m)&&E(i19.TEXTURE_CUBE_MAP),it.__version=W.version,m.onUpdate&&m.onUpdate(m)}S2.__version=m.version}function mt(S2,m,U,V,W,it){let st3=r.convert(U.format,U.colorSpace),Y=r.convert(U.type),K=y(U.internalFormat,st3,Y,U.normalized,U.colorSpace),rt=n2.get(m),St=n2.get(U);if(St.__renderTarget=m,!rt.__hasExternalTextures){let ct=Math.max(1,m.width>>it),at=Math.max(1,m.height>>it);W===i19.TEXTURE_3D||W===i19.TEXTURE_2D_ARRAY?e.texImage3D(W,it,K,ct,at,m.depth,0,st3,Y,null):e.texImage2D(W,it,K,ct,at,0,st3,Y,null)}e.bindFramebuffer(i19.FRAMEBUFFER,S2),pe(m)?o.framebufferTexture2DMultisampleEXT(i19.FRAMEBUFFER,V,W,St.__webglTexture,0,ce(m)):(W===i19.TEXTURE_2D||W>=i19.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i19.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i19.framebufferTexture2D(i19.FRAMEBUFFER,V,W,St.__webglTexture,it),e.bindFramebuffer(i19.FRAMEBUFFER,null)}function Ot(S2,m,U){if(i19.bindRenderbuffer(i19.RENDERBUFFER,S2),m.depthBuffer){let V=m.depthTexture,W=V&&V.isDepthTexture?V.type:null,it=b(m.stencilBuffer,W),st3=m.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT;pe(m)?o.renderbufferStorageMultisampleEXT(i19.RENDERBUFFER,ce(m),it,m.width,m.height):U?i19.renderbufferStorageMultisample(i19.RENDERBUFFER,ce(m),it,m.width,m.height):i19.renderbufferStorage(i19.RENDERBUFFER,it,m.width,m.height),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,st3,i19.RENDERBUFFER,S2)}else{let V=m.textures;for(let W=0;W<V.length;W++){let it=V[W],st3=r.convert(it.format,it.colorSpace),Y=r.convert(it.type),K=y(it.internalFormat,st3,Y,it.normalized,it.colorSpace);pe(m)?o.renderbufferStorageMultisampleEXT(i19.RENDERBUFFER,ce(m),K,m.width,m.height):U?i19.renderbufferStorageMultisample(i19.RENDERBUFFER,ce(m),K,m.width,m.height):i19.renderbufferStorage(i19.RENDERBUFFER,K,m.width,m.height)}}i19.bindRenderbuffer(i19.RENDERBUFFER,null)}function xe(S2,m,U){let V=m.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i19.FRAMEBUFFER,S2),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n2.get(m.depthTexture);if(W.__renderTarget=m,(!W.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),V){if(W.__webglInit===void 0&&(W.__webglInit=!0,m.depthTexture.addEventListener("dispose",w)),W.__webglTexture===void 0){W.__webglTexture=i19.createTexture(),e.bindTexture(i19.TEXTURE_CUBE_MAP,W.__webglTexture),Ht(i19.TEXTURE_CUBE_MAP,m.depthTexture);let rt=r.convert(m.depthTexture.format),St=r.convert(m.depthTexture.type),ct;m.depthTexture.format===pn?ct=i19.DEPTH_COMPONENT24:m.depthTexture.format===Zn&&(ct=i19.DEPTH24_STENCIL8);for(let at=0;at<6;at++)i19.texImage2D(i19.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ct,m.width,m.height,0,rt,St,null)}}else nt(m.depthTexture,0);let it=W.__webglTexture,st3=ce(m),Y=V?i19.TEXTURE_CUBE_MAP_POSITIVE_X+U:i19.TEXTURE_2D,K=m.depthTexture.format===Zn?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT;if(m.depthTexture.format===pn)pe(m)?o.framebufferTexture2DMultisampleEXT(i19.FRAMEBUFFER,K,Y,it,0,st3):i19.framebufferTexture2D(i19.FRAMEBUFFER,K,Y,it,0);else if(m.depthTexture.format===Zn)pe(m)?o.framebufferTexture2DMultisampleEXT(i19.FRAMEBUFFER,K,Y,it,0,st3):i19.framebufferTexture2D(i19.FRAMEBUFFER,K,Y,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(S2){let m=n2.get(S2),U=S2.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==S2.depthTexture){let V=S2.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),V){let W=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,V.removeEventListener("dispose",W)};V.addEventListener("dispose",W),m.__depthDisposeCallback=W}m.__boundDepthTexture=V}if(S2.depthTexture&&!m.__autoAllocateDepthBuffer)if(U)for(let V=0;V<6;V++)xe(m.__webglFramebuffer[V],S2,V);else{let V=S2.texture.mipmaps;V&&V.length>0?xe(m.__webglFramebuffer[0],S2,0):xe(m.__webglFramebuffer,S2,0)}else if(U){m.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i19.FRAMEBUFFER,m.__webglFramebuffer[V]),m.__webglDepthbuffer[V]===void 0)m.__webglDepthbuffer[V]=i19.createRenderbuffer(),Ot(m.__webglDepthbuffer[V],S2,!1);else{let W=S2.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT,it=m.__webglDepthbuffer[V];i19.bindRenderbuffer(i19.RENDERBUFFER,it),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,W,i19.RENDERBUFFER,it)}}else{let V=S2.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i19.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i19.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i19.createRenderbuffer(),Ot(m.__webglDepthbuffer,S2,!1);else{let W=S2.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT,it=m.__webglDepthbuffer;i19.bindRenderbuffer(i19.RENDERBUFFER,it),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,W,i19.RENDERBUFFER,it)}}e.bindFramebuffer(i19.FRAMEBUFFER,null)}function Xt(S2,m,U){let V=n2.get(S2);m!==void 0&&mt(V.__webglFramebuffer,S2,S2.texture,i19.COLOR_ATTACHMENT0,i19.TEXTURE_2D,0),U!==void 0&&zt(S2)}function ee(S2){let m=S2.texture,U=n2.get(S2),V=n2.get(m);S2.addEventListener("dispose",x);let W=S2.textures,it=S2.isWebGLCubeRenderTarget===!0,st3=W.length>1;if(st3||(V.__webglTexture===void 0&&(V.__webglTexture=i19.createTexture()),V.__version=m.version,a2.memory.textures++),it){U.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer[Y]=[];for(let K=0;K<m.mipmaps.length;K++)U.__webglFramebuffer[Y][K]=i19.createFramebuffer()}else U.__webglFramebuffer[Y]=i19.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer=[];for(let Y=0;Y<m.mipmaps.length;Y++)U.__webglFramebuffer[Y]=i19.createFramebuffer()}else U.__webglFramebuffer=i19.createFramebuffer();if(st3)for(let Y=0,K=W.length;Y<K;Y++){let rt=n2.get(W[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=i19.createTexture(),a2.memory.textures++)}if(S2.samples>0&&pe(S2)===!1){U.__webglMultisampledFramebuffer=i19.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i19.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Y=0;Y<W.length;Y++){let K=W[Y];U.__webglColorRenderbuffer[Y]=i19.createRenderbuffer(),i19.bindRenderbuffer(i19.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let rt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),ct=y(K.internalFormat,rt,St,K.normalized,K.colorSpace,S2.isXRRenderTarget===!0),at=ce(S2);i19.renderbufferStorageMultisample(i19.RENDERBUFFER,at,ct,S2.width,S2.height),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,i19.COLOR_ATTACHMENT0+Y,i19.RENDERBUFFER,U.__webglColorRenderbuffer[Y])}i19.bindRenderbuffer(i19.RENDERBUFFER,null),S2.depthBuffer&&(U.__webglDepthRenderbuffer=i19.createRenderbuffer(),Ot(U.__webglDepthRenderbuffer,S2,!0)),e.bindFramebuffer(i19.FRAMEBUFFER,null)}}if(it){e.bindTexture(i19.TEXTURE_CUBE_MAP,V.__webglTexture),Ht(i19.TEXTURE_CUBE_MAP,m);for(let Y=0;Y<6;Y++)if(m.mipmaps&&m.mipmaps.length>0)for(let K=0;K<m.mipmaps.length;K++)mt(U.__webglFramebuffer[Y][K],S2,m,i19.COLOR_ATTACHMENT0,i19.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else mt(U.__webglFramebuffer[Y],S2,m,i19.COLOR_ATTACHMENT0,i19.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);d(m)&&E(i19.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st3){for(let Y=0,K=W.length;Y<K;Y++){let rt=W[Y],St=n2.get(rt),ct=i19.TEXTURE_2D;(S2.isWebGL3DRenderTarget||S2.isWebGLArrayRenderTarget)&&(ct=S2.isWebGL3DRenderTarget?i19.TEXTURE_3D:i19.TEXTURE_2D_ARRAY),e.bindTexture(ct,St.__webglTexture),Ht(ct,rt),mt(U.__webglFramebuffer,S2,rt,i19.COLOR_ATTACHMENT0+Y,ct,0),d(rt)&&E(ct)}e.unbindTexture()}else{let Y=i19.TEXTURE_2D;if((S2.isWebGL3DRenderTarget||S2.isWebGLArrayRenderTarget)&&(Y=S2.isWebGL3DRenderTarget?i19.TEXTURE_3D:i19.TEXTURE_2D_ARRAY),e.bindTexture(Y,V.__webglTexture),Ht(Y,m),m.mipmaps&&m.mipmaps.length>0)for(let K=0;K<m.mipmaps.length;K++)mt(U.__webglFramebuffer[K],S2,m,i19.COLOR_ATTACHMENT0,Y,K);else mt(U.__webglFramebuffer,S2,m,i19.COLOR_ATTACHMENT0,Y,0);d(m)&&E(Y),e.unbindTexture()}S2.depthBuffer&&zt(S2)}function Gt(S2){let m=S2.textures;for(let U=0,V=m.length;U<V;U++){let W=m[U];if(d(W)){let it=D3(S2),st3=n2.get(W).__webglTexture;e.bindTexture(it,st3),E(it),e.unbindTexture()}}}let oe=[],be=[];function Be(S2){if(S2.samples>0){if(pe(S2)===!1){let m=S2.textures,U=S2.width,V=S2.height,W=i19.COLOR_BUFFER_BIT,it=S2.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT,st3=n2.get(S2),Y=m.length>1;if(Y)for(let rt=0;rt<m.length;rt++)e.bindFramebuffer(i19.FRAMEBUFFER,st3.__webglMultisampledFramebuffer),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.RENDERBUFFER,null),e.bindFramebuffer(i19.FRAMEBUFFER,st3.__webglFramebuffer),i19.framebufferTexture2D(i19.DRAW_FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.TEXTURE_2D,null,0);e.bindFramebuffer(i19.READ_FRAMEBUFFER,st3.__webglMultisampledFramebuffer);let K=S2.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,st3.__webglFramebuffer[0]):e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,st3.__webglFramebuffer);for(let rt=0;rt<m.length;rt++){if(S2.resolveDepthBuffer&&(S2.depthBuffer&&(W|=i19.DEPTH_BUFFER_BIT),S2.stencilBuffer&&S2.resolveStencilBuffer&&(W|=i19.STENCIL_BUFFER_BIT)),Y){i19.framebufferRenderbuffer(i19.READ_FRAMEBUFFER,i19.COLOR_ATTACHMENT0,i19.RENDERBUFFER,st3.__webglColorRenderbuffer[rt]);let St=n2.get(m[rt]).__webglTexture;i19.framebufferTexture2D(i19.DRAW_FRAMEBUFFER,i19.COLOR_ATTACHMENT0,i19.TEXTURE_2D,St,0)}i19.blitFramebuffer(0,0,U,V,0,0,U,V,W,i19.NEAREST),l===!0&&(oe.length=0,be.length=0,oe.push(i19.COLOR_ATTACHMENT0+rt),S2.depthBuffer&&S2.storeMultisampledDepthBuffer===!1&&(oe.push(it),be.push(it),i19.invalidateFramebuffer(i19.DRAW_FRAMEBUFFER,be)),i19.invalidateFramebuffer(i19.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i19.READ_FRAMEBUFFER,null),e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<m.length;rt++){e.bindFramebuffer(i19.FRAMEBUFFER,st3.__webglMultisampledFramebuffer),i19.framebufferRenderbuffer(i19.FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.RENDERBUFFER,st3.__webglColorRenderbuffer[rt]);let St=n2.get(m[rt]).__webglTexture;e.bindFramebuffer(i19.FRAMEBUFFER,st3.__webglFramebuffer),i19.framebufferTexture2D(i19.DRAW_FRAMEBUFFER,i19.COLOR_ATTACHMENT0+rt,i19.TEXTURE_2D,St,0)}e.bindFramebuffer(i19.DRAW_FRAMEBUFFER,st3.__webglMultisampledFramebuffer)}else if(S2.depthBuffer&&S2.storeMultisampledDepthBuffer===!1&&l){let m=S2.stencilBuffer?i19.DEPTH_STENCIL_ATTACHMENT:i19.DEPTH_ATTACHMENT;i19.invalidateFramebuffer(i19.DRAW_FRAMEBUFFER,[m])}}}function ce(S2){return Math.min(s.maxSamples,S2.samples)}function pe(S2){let m=n2.get(S2);return S2.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function L2(S2){let m=a2.render.frame;h2.get(S2)!==m&&(h2.set(S2,m),S2.update())}function Re(S2,m){let U=S2.colorSpace,V=S2.format,W=S2.type;return S2.isCompressedTexture===!0||S2.isVideoTexture===!0||U!==ls&&U!==gn&&(Bt.getTransfer(U)===qt?(V!==qe||W!==We)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",U)),m}function $t(S2){return typeof HTMLImageElement<"u"&&S2 instanceof HTMLImageElement?(c.width=S2.naturalWidth||S2.width,c.height=S2.naturalHeight||S2.height):typeof VideoFrame<"u"&&S2 instanceof VideoFrame?(c.width=S2.displayWidth,c.height=S2.displayHeight):(c.width=S2.width,c.height=S2.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=G2,this.getTextureUnits=P3,this.setTextureUnits=k,this.setTexture2D=nt,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=et,this.rebindTextures=Xt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=pe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function km(i19,t){function e(n2,s=gn){let r,a2=Bt.getTransfer(s);if(n2===We)return i19.UNSIGNED_BYTE;if(n2===oa)return i19.UNSIGNED_SHORT_4_4_4_4;if(n2===la)return i19.UNSIGNED_SHORT_5_5_5_1;if(n2===Go)return i19.UNSIGNED_INT_5_9_9_9_REV;if(n2===ko)return i19.UNSIGNED_INT_10F_11F_11F_REV;if(n2===zo)return i19.BYTE;if(n2===Vo)return i19.SHORT;if(n2===Wi)return i19.UNSIGNED_SHORT;if(n2===aa)return i19.INT;if(n2===cn)return i19.UNSIGNED_INT;if(n2===Xe)return i19.FLOAT;if(n2===Ae)return i19.HALF_FLOAT;if(n2===Ho)return i19.ALPHA;if(n2===Wo)return i19.RGB;if(n2===qe)return i19.RGBA;if(n2===pn)return i19.DEPTH_COMPONENT;if(n2===Zn)return i19.DEPTH_STENCIL;if(n2===ca)return i19.RED;if(n2===ha)return i19.RED_INTEGER;if(n2===Jn)return i19.RG;if(n2===ua)return i19.RG_INTEGER;if(n2===da)return i19.RGBA_INTEGER;if(n2===Ds||n2===Ns||n2===Us||n2===Fs)if(a2===qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n2===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n2===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n2===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n2===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n2===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n2===Ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n2===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n2===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n2===fa||n2===pa||n2===ma||n2===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n2===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n2===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n2===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n2===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n2===_a||n2===xa||n2===va||n2===ya||n2===Ma||n2===Os||n2===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n2===_a||n2===xa)return a2===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n2===va)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n2===ya)return r.COMPRESSED_R11_EAC;if(n2===Ma)return r.COMPRESSED_SIGNED_R11_EAC;if(n2===Os)return r.COMPRESSED_RG11_EAC;if(n2===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n2===ba||n2===Ta||n2===Aa||n2===Ea||n2===wa||n2===Ca||n2===Ra||n2===Ia||n2===Pa||n2===La||n2===Da||n2===Na||n2===Ua||n2===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n2===ba)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n2===Ta)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n2===Aa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n2===Ea)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n2===wa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n2===Ca)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n2===Ra)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n2===Ia)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n2===Pa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n2===La)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n2===Da)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n2===Na)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n2===Ua)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n2===Fa)return a2===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n2===Oa||n2===Ba||n2===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n2===Oa)return a2===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n2===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n2===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n2===Va||n2===Ga||n2===Bs||n2===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n2===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n2===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n2===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n2===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n2===Xi?i19.UNSIGNED_INT_24_8:i19[n2]!==void 0?i19[n2]:null}return{convert:e}}var Hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n2=new ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n2}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n2=new ue({vertexShader:Hm,fragmentShader:Wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new zi(20,20),n2)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends mn{constructor(t,e){super();let n2=this,s=null,r=1,a2=null,o="local-floor",l=1,c=null,h2=null,f=null,u=null,p=null,_=null,M=typeof XRWebGLBinding<"u",g=new ul,d={},E=e.getContextAttributes(),D3=null,y=null,b=[],T2=[],w=new wt,x=null,A2=null,R=new Oe;R.viewport=new le;let N=new Oe;N.viewport=new le;let O=[R,N],G2=new ta,P3=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q2){let Q=b[q2];return Q===void 0&&(Q=new Fi,b[q2]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q2){let Q=b[q2];return Q===void 0&&(Q=new Fi,b[q2]=Q),Q.getGripSpace()},this.getHand=function(q2){let Q=b[q2];return Q===void 0&&(Q=new Fi,b[q2]=Q),Q.getHandSpace()};function Z(q2){let Q=T2.indexOf(q2.inputSource);if(Q===-1)return;let _t=b[Q];_t!==void 0&&(_t.update(q2.inputSource,q2.frame,c||a2),_t.dispatchEvent({type:q2.type,data:q2.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",nt);for(let q2=0;q2<b.length;q2++){let Q=T2[q2];Q!==null&&(T2[q2]=null,b[q2].disconnect(Q))}P3=null,k=null,g.reset();for(let q2 in d)delete d[q2];if(t.setRenderTarget(D3),p=null,u=null,f=null,s=null,y=null,Yt.stop(),n2.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),A2!==null){let q2=A2.camera;q2.fov=A2.fov,q2.zoom=A2.zoom,q2.updateProjectionMatrix(),A2=null}n2.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q2){r=q2,n2.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q2){o=q2,n2.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a2},this.setReferenceSpace=function(q2){c=q2},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q2){if(s=q2,s!==null){if(D3=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",nt),E.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Lt=null,mt=null;E.depth&&(mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=E.stencil?Zn:pn,Lt=E.stencil?Xi:cn);let Ot={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new fe(u.textureWidth,u.textureHeight,{format:qe,type:We,depthTexture:new Hn(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _t={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fe(p.framebufferWidth,p.framebufferHeight,{format:qe,type:We,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a2=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n2.isPresenting=!0,n2.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(q2){for(let Q=0;Q<q2.removed.length;Q++){let _t=q2.removed[Q],Lt=T2.indexOf(_t);Lt>=0&&(T2[Lt]=null,b[Lt].disconnect(_t))}for(let Q=0;Q<q2.added.length;Q++){let _t=q2.added[Q],Lt=T2.indexOf(_t);if(Lt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=T2.length){T2.push(_t),Lt=Ot;break}else if(T2[Ot]===null){T2[Ot]=_t,Lt=Ot;break}if(Lt===-1)break}let mt=b[Lt];mt&&mt.connect(_t)}}let X=new F2,j=new F2;function et(q2,Q,_t){X.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);let Lt=X.distanceTo(j),mt=Q.projectionMatrix.elements,Ot=_t.projectionMatrix.elements,xe=mt[14]/(mt[10]-1),zt=mt[14]/(mt[10]+1),Xt=(mt[9]+1)/mt[5],ee=(mt[9]-1)/mt[5],Gt=(mt[8]-1)/mt[0],oe=(Ot[8]+1)/Ot[0],be=xe*Gt,Be=xe*oe,ce=Lt/(-Gt+oe),pe=ce*-Gt;if(Q.matrixWorld.decompose(q2.position,q2.quaternion,q2.scale),q2.translateX(pe),q2.translateZ(ce),q2.matrixWorld.compose(q2.position,q2.quaternion,q2.scale),q2.matrixWorldInverse.copy(q2.matrixWorld).invert(),mt[10]===-1)q2.projectionMatrix.copy(Q.projectionMatrix),q2.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let L2=xe+ce,Re=zt+ce,$t=be-pe,S2=Be+(Lt-pe),m=Xt*zt/Re*L2,U=ee*zt/Re*L2;q2.projectionMatrix.makePerspective($t,S2,m,U,L2,Re),q2.projectionMatrixInverse.copy(q2.projectionMatrix).invert()}}function Et(q2,Q){Q===null?q2.matrixWorld.copy(q2.matrix):q2.matrixWorld.multiplyMatrices(Q.matrixWorld,q2.matrix),q2.matrixWorldInverse.copy(q2.matrixWorld).invert()}this.updateCamera=function(q2){if(s===null)return;let Q=q2.near,_t=q2.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),G2.near=N.near=R.near=Q,G2.far=N.far=R.far=_t,(P3!==G2.near||k!==G2.far)&&(s.updateRenderState({depthNear:G2.near,depthFar:G2.far}),P3=G2.near,k=G2.far),G2.layers.mask=q2.layers.mask|6,R.layers.mask=G2.layers.mask&-5,N.layers.mask=G2.layers.mask&-3;let Lt=q2.parent,mt=G2.cameras;Et(G2,Lt);for(let Ot=0;Ot<mt.length;Ot++)Et(mt[Ot],Lt);mt.length===2?et(G2,R,N):G2.projectionMatrix.copy(R.projectionMatrix),A2===null&&q2.isPerspectiveCamera&&(A2={camera:q2,fov:q2.fov,zoom:q2.zoom}),Tt(q2,G2,Lt)};function Tt(q2,Q,_t){_t===null?q2.matrix.copy(Q.matrixWorld):(q2.matrix.copy(_t.matrixWorld),q2.matrix.invert(),q2.matrix.multiply(Q.matrixWorld)),q2.matrix.decompose(q2.position,q2.quaternion,q2.scale),q2.updateMatrixWorld(!0),q2.projectionMatrix.copy(Q.projectionMatrix),q2.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q2.isPerspectiveCamera&&(q2.fov=wr*2*Math.atan(1/q2.projectionMatrix.elements[5]),q2.zoom=1)}this.getCamera=function(){return G2},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q2){l=q2,u!==null&&(u.fixedFoveation=q2),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q2)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G2)},this.getCameraTexture=function(q2){return d[q2]};let te=null;function Ht(q2,Q){if(h2=Q.getViewerPose(c||a2),_=Q,h2!==null){let _t=h2.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Lt=!1;_t.length!==G2.cameras.length&&(G2.cameras.length=0,Lt=!0);for(let zt=0;zt<_t.length;zt++){let Xt=_t[zt],ee=null;if(p!==null)ee=p.getViewport(Xt);else{let oe=f.getViewSubImage(u,Xt);ee=oe.viewport,zt===0&&(t.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(y))}let Gt=O[zt];Gt===void 0&&(Gt=new Oe,Gt.layers.enable(zt),Gt.viewport=new le,O[zt]=Gt),Gt.matrix.fromArray(Xt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Xt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ee.x,ee.y,ee.width,ee.height),zt===0&&(G2.matrix.copy(Gt.matrix),G2.matrix.decompose(G2.position,G2.quaternion,G2.scale)),Lt===!0&&G2.cameras.push(Gt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n2.getBinding();let zt=f.getDepthInformation(_t[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),f=n2.getBinding();for(let zt=0;zt<_t.length;zt++){let Xt=_t[zt].camera;if(Xt){let ee=d[Xt];ee||(ee=new ys,d[Xt]=ee);let Gt=f.getCameraImage(Xt);ee.sourceTexture=Gt}}}}for(let _t=0;_t<b.length;_t++){let Lt=T2[_t],mt=b[_t];Lt!==null&&mt!==void 0&&mt.update(Lt,Q,c||a2)}te&&te(q2,Q),Q.detectedPlanes&&n2.dispatchEvent({type:"planesdetected",data:Q}),_=null}let Yt=new ih;Yt.setAnimationLoop(Ht),this.setAnimationLoop=function(q2){te=q2},this.dispose=function(){}}},Xm=new se,ch=new Pt;ch.set(-1,0,0,0,1,0,0,0,1);function qm(i19,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n2(g,d){d.color.getRGB(g.fogColor.value,Zo(i19)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,D3,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h2(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),_(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),M(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a2(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,E,D3):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===De&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===De&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=t.get(d),D3=E.envMap,y=E.envMapRotation;D3&&(g.envMap.value=D3,g.envMapRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(y)).transpose(),D3.isCubeTexture&&D3.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ch),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a2(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,E,D3){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=D3*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h2(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,E){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===De&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){let E=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n2,refreshMaterialUniforms:s}}function Ym(i19,t,e,n2){let s={},r={},a2=[],o=i19.getParameter(i19.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let T2=b.program;n2.uniformBlockBinding(y,T2)}function c(y,b){let T2=s[y.id];T2===void 0&&(g(y),T2=h2(y),s[y.id]=T2,y.addEventListener("dispose",E));let w=b.program;n2.updateUBOMapping(y,w);let x=t.render.frame;r[y.id]!==x&&(u(y),r[y.id]=x)}function h2(y){let b=f();y.__bindingPointIndex=b;let T2=i19.createBuffer(),w=y.__size,x=y.usage;return i19.bindBuffer(i19.UNIFORM_BUFFER,T2),i19.bufferData(i19.UNIFORM_BUFFER,w,x),i19.bindBuffer(i19.UNIFORM_BUFFER,null),i19.bindBufferBase(i19.UNIFORM_BUFFER,b,T2),T2}function f(){for(let y=0;y<o;y++)if(a2.indexOf(y)===-1)return a2.push(y),y;return Rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=s[y.id],T2=y.uniforms,w=y.__cache;i19.bindBuffer(i19.UNIFORM_BUFFER,b);for(let x=0,A2=T2.length;x<A2;x++){let R=T2[x];if(Array.isArray(R))for(let N=0,O=R.length;N<O;N++)p(R[N],x,N,w);else p(R,x,0,w)}i19.bindBuffer(i19.UNIFORM_BUFFER,null)}function p(y,b,T2,w){if(M(y,b,T2,w)===!0){let x=y.__offset,A2=y.value;if(Array.isArray(A2)){let R=0;for(let N=0;N<A2.length;N++){let O=A2[N],G2=d(O);_(O,y.__data,R),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(R+=G2.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(A2,y.__data,0);i19.bufferSubData(i19.UNIFORM_BUFFER,x,y.__data)}}function _(y,b,T2){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,T2)}function M(y,b,T2,w){let x=y.value,A2=b+"_"+T2;if(w[A2]===void 0)return typeof x=="number"||typeof x=="boolean"?w[A2]=x:ArrayBuffer.isView(x)?w[A2]=x.slice():w[A2]=x.clone(),!0;{let R=w[A2];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return w[A2]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function g(y){let b=y.uniforms,T2=0,w=16;for(let A2=0,R=b.length;A2<R;A2++){let N=Array.isArray(b[A2])?b[A2]:[b[A2]];for(let O=0,G2=N.length;O<G2;O++){let P3=N[O],k=Array.isArray(P3.value)?P3.value:[P3.value];for(let Z=0,J=k.length;Z<J;Z++){let nt=k[Z],X=d(nt),j=T2%w,et=j%X.boundary,Et=j+et;T2+=et,Et!==0&&w-Et<X.storage&&(T2+=w-Et),P3.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P3.__offset=T2,T2+=X.storage}}}let x=T2%w;return x>0&&(T2+=w-x),y.__size=T2,y.__cache={},this}function d(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):It("WebGLRenderer: Unsupported uniform value type.",y),b}function E(y){let b=y.target;b.removeEventListener("dispose",E);let T2=a2.indexOf(b.__bindingPointIndex);a2.splice(T2,1),i19.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function D3(){for(let y in s)i19.deleteBuffer(s[y]);a2=[],s={},r={}}return{bind:l,update:c,dispose:D3}}var Zm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function Jm(){return _n===null&&(_n=new Bi(Zm,16,16,Jn,Ae),_n.name="DFG_LUT",_n.minFilter=_e,_n.magFilter=_e,_n.wrapS=sn,_n.wrapT=sn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var fl=class{constructor(t={}){let{canvas:e=Cc(),context:n2=null,depth:s=!0,stencil:r=!1,alpha:a2=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h2="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=We}=t;this.isWebGLRenderer=!0;let _;if(n2!==null){if(typeof WebGLRenderingContext<"u"&&n2 instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n2.getContextAttributes().alpha}else _=a2;let M=p,g=new Set([da,ua,ha]),d=new Set([We,cn,Wi,Xi,oa,la]),E=new Uint32Array(4),D3=new Int32Array(4),y=new F2,b=null,T2=null,w=[],x=[],A2=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ke,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,G2=null,P3=null,k=null;this._outputColorSpace=ze;let Z=0,J=0,nt=null,X=-1,j=null,et=new le,Et=new le,Tt=null,te=new Nt(0),Ht=0,Yt=e.width,q2=e.height,Q=1,_t=null,Lt=null,mt=new le(0,0,Yt,q2),Ot=new le(0,0,Yt,q2),xe=!1,zt=new xs,Xt=!1,ee=!1,Gt=new se,oe=new F2,be=new le,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function pe(){return nt===null?Q:1}let L2=n2;function Re(v,C){return e.getContext(v,C)}let $t,S2,m,U,V,W,it,st3,Y,K,rt,St,ct,at,bt,Ct,Dt,I,ot,$2,lt,ft,tt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h2,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r186"),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Qe,!1),L2===null){let C="webgl2";if(L2=Re(C,v),L2===null)throw Re(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(v){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Rt("WebGLRenderer: "+v.message),v}function At(){$t=new np(L2),$t.init(),lt=new km(L2,$t),S2=new qf(L2,$t,t,lt),m=new Vm(L2,$t),S2.reversedDepthBuffer&&u&&m.buffers.depth.setReversed(!0),G2=L2.createFramebuffer(),P3=L2.createFramebuffer(),k=L2.createFramebuffer(),U=new rp(L2),V=new Em,W=new Gm(L2,$t,m,V,S2,lt,U),it=new ep(R),st3=new au(L2),ft=new Wf(L2,st3),Y=new ip(L2,st3,U,ft),K=new op(L2,Y,st3,ft,U),I=new ap(L2,S2,W),bt=new Yf(V),rt=new Am(R,it,$t,S2,ft,bt),St=new qm(R,V),ct=new Cm,at=new Nm($t),Dt=new Hf(R,it,m,K,_,l),Ct=new zm(R,K,S2),tt=new Ym(L2,U,S2,m),ot=new Xf(L2,$t,U),$2=new sp(L2,$t,U),U.programs=rt.programs,R.capabilities=S2,R.extensions=$t,R.properties=V,R.renderLists=ct,R.shadowMap=Ct,R.state=m,R.info=U}M!==We&&(A2=new cp(M,e.width,e.height,o,s,r));let yt=new dl(R,L2);this.xr=yt,this.getContext=function(){return L2},this.getContextAttributes=function(){return L2.getContextAttributes()},this.forceContextLoss=function(){let v=$t.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=$t.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){v!==void 0&&(Q=v,this.setSize(Yt,q2,!1))},this.getSize=function(v){return v.set(Yt,q2)},this.setSize=function(v,C,H=!0){if(yt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Yt=v,q2=C,e.width=Math.floor(v*Q),e.height=Math.floor(C*Q),H===!0&&(e.style.width=v+"px",e.style.height=C+"px"),A2!==null&&A2.setSize(e.width,e.height),this.setViewport(0,0,v,C)},this.getDrawingBufferSize=function(v){return v.set(Yt*Q,q2*Q).floor()},this.setDrawingBufferSize=function(v,C,H){Yt=v,q2=C,Q=H,e.width=Math.floor(v*H),e.height=Math.floor(C*H),this.setViewport(0,0,v,C)},this.setEffects=function(v){if(M===We){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let C=0;C<v.length;C++)if(v[C].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A2.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(et)},this.getViewport=function(v){return v.copy(mt)},this.setViewport=function(v,C,H,B2){v.isVector4?mt.set(v.x,v.y,v.z,v.w):mt.set(v,C,H,B2),m.viewport(et.copy(mt).multiplyScalar(Q).round())},this.getScissor=function(v){return v.copy(Ot)},this.setScissor=function(v,C,H,B2){v.isVector4?Ot.set(v.x,v.y,v.z,v.w):Ot.set(v,C,H,B2),m.scissor(Et.copy(Ot).multiplyScalar(Q).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){m.setScissorTest(xe=v)},this.setOpaqueSort=function(v){_t=v},this.setTransparentSort=function(v){Lt=v},this.getClearColor=function(v){return v.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(v=!0,C=!0,H=!0){let B2=0;if(v){let z=!1;if(nt!==null){let dt=nt.texture.format;z=g.has(dt)}if(z){let dt=nt.texture.type,gt=d.has(dt),ut=Dt.getClearColor(),xt=Dt.getClearAlpha(),Mt=ut.r,Ft=ut.g,Vt=ut.b;gt?(E[0]=Mt,E[1]=Ft,E[2]=Vt,E[3]=xt,L2.clearBufferuiv(L2.COLOR,0,E)):(D3[0]=Mt,D3[1]=Ft,D3[2]=Vt,D3[3]=xt,L2.clearBufferiv(L2.COLOR,0,D3))}else B2|=L2.COLOR_BUFFER_BIT}C&&(B2|=L2.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B2|=L2.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B2!==0&&L2.clear(B2)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Dt.dispose(),ct.dispose(),at.dispose(),V.dispose(),it.dispose(),K.dispose(),ft.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",vl),yt.removeEventListener("sessionend",yl),Kn.stop()};function ne(v){v.preventDefault(),ds("WebGLRenderer: Context Lost."),N=!0}function Zt(){ds("WebGLRenderer: Context Restored."),N=!1;let v=U.autoReset,C=Ct.enabled,H=Ct.autoUpdate,B2=Ct.needsUpdate,z=Ct.type;At(),U.autoReset=v,Ct.enabled=C,Ct.autoUpdate=H,Ct.needsUpdate=B2,Ct.type=z}function Qe(v){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function hn(v){let C=v.target;C.removeEventListener("dispose",hn),dh(C)}function dh(v){fh(v),V.remove(v)}function fh(v){let C=V.get(v).programs;C!==void 0&&(C.forEach(function(H){rt.releaseProgram(H)}),v.isShaderMaterial&&rt.releaseShaderCache(v))}this.renderBufferDirect=function(v,C,H,B2,z,dt){C===null&&(C=Be);let gt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ut=gh(v,C,H,B2,z);m.setMaterial(B2,gt);let xt=H.index,Mt=1;if(B2.wireframe===!0){if(xt=Y.getWireframeAttribute(H),xt===void 0)return;Mt=2}let Ft=H.drawRange,Vt=H.attributes.position,vt=Ft.start*Mt,Jt=(Ft.start+Ft.count)*Mt;dt!==null&&(vt=Math.max(vt,dt.start*Mt),Jt=Math.min(Jt,(dt.start+dt.count)*Mt)),xt!==null?(vt=Math.max(vt,0),Jt=Math.min(Jt,xt.count)):Vt!=null&&(vt=Math.max(vt,0),Jt=Math.min(Jt,Vt.count));let me=Jt-vt;if(me<0||me===1/0)return;ft.setup(z,B2,ut,H,xt);let re,jt=ot;if(xt!==null&&(re=st3.get(xt),jt=$2,jt.setIndex(re)),z.isMesh)B2.wireframe===!0?(m.setLineWidth(B2.wireframeLinewidth*pe()),jt.setMode(L2.LINES)):jt.setMode(L2.TRIANGLES);else if(z.isLine){let Ie=B2.linewidth;Ie===void 0&&(Ie=1),m.setLineWidth(Ie*pe()),z.isLineSegments?jt.setMode(L2.LINES):z.isLineLoop?jt.setMode(L2.LINE_LOOP):jt.setMode(L2.LINE_STRIP)}else z.isPoints?jt.setMode(L2.POINTS):z.isSprite&&jt.setMode(L2.TRIANGLES);if(z.isBatchedMesh)if($t.get("WEBGL_multi_draw"))jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ie=z._multiDrawStarts,pt=z._multiDrawCounts,Ue=z._multiDrawCount,Wt=xt?st3.get(xt).bytesPerElement:1,Ze=V.get(B2).currentProgram.getUniforms();for(let un=0;un<Ue;un++)Ze.setValue(L2,"_gl_DrawID",un),jt.render(Ie[un]/Wt,pt[un])}else if(z.isInstancedMesh)jt.renderInstances(vt,me,z.count);else if(H.isInstancedBufferGeometry){let Ie=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pt=Math.min(H.instanceCount,Ie);jt.renderInstances(vt,me,pt)}else jt.render(vt,me)};function xl(v,C,H,B2){O!==null&&v.isNodeMaterial&&O.setObject(B2,v),Xt===!0&&bt.setState(v,H,!1),v.transparent===!0&&v.side===ln&&v.forceSinglePass===!1?(v.side=De,v.needsUpdate=!0,qs(v,C,B2),v.side=Cn,v.needsUpdate=!0,qs(v,C,B2),v.side=ln):qs(v,C,B2)}this.compile=function(v,C,H=null){H===null&&(H=v),O!==null&&O.renderStart(v,C,H),T2=at.get(H),T2.init(C),x.push(T2),H.traverseVisible(function(z){z.isLight&&z.layers.test(C.layers)&&(T2.pushLight(z),z.castShadow&&T2.pushShadow(z))}),v!==H&&v.traverseVisible(function(z){z.isLight&&z.layers.test(C.layers)&&(T2.pushLight(z),z.castShadow&&T2.pushShadow(z))}),T2.setupLights(),O!==null&&O.updateLights(T2.state.lightsArray),ee=this.localClippingEnabled,Xt=bt.init(this.clippingPlanes,ee),Xt===!0&&bt.setGlobalState(this.clippingPlanes,C),O!==null&&Ct.render(T2.state.shadowsArray,H,C);let B2=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let gt=0;gt<dt.length;gt++){let ut=dt[gt];xl(ut,H,C,z),B2.add(ut)}else xl(dt,H,C,z),B2.add(dt)}),T2=x.pop(),O!==null&&O.renderEnd(),B2},this.compileAsync=function(v,C,H=null){let B2=this.compile(v,C,H);return new Promise(z=>{function dt(){if(B2.forEach(function(gt){let xt=V.get(gt).currentProgram;(xt===void 0||xt.isReady())&&B2.delete(gt)}),B2.size===0){z(v);return}setTimeout(dt,10)}$t.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ja=null;function ph(v){ja&&ja(v)}function vl(){Kn.stop()}function yl(){Kn.start()}let Kn=new ih;Kn.setAnimationLoop(ph),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(v){ja=v,yt.setAnimationLoop(v),v===null?Kn.stop():Kn.start()},yt.addEventListener("sessionstart",vl),yt.addEventListener("sessionend",yl),this.render=function(v,C){if(C!==void 0&&C.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(v,C);let H=yt.enabled===!0&&yt.isPresenting===!0,B2=A2!==null&&(nt===null||H)&&A2.begin(R,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(A2===null||A2.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(C),C=yt.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,C,nt),T2=at.get(v,x.length),T2.init(C),T2.state.textureUnits=W.getTextureUnits(),x.push(T2),Gt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),zt.setFromProjectionMatrix(Gt,rn,C.reversedDepth),ee=this.localClippingEnabled,Xt=bt.init(this.clippingPlanes,ee),b=ct.get(v,w.length),b.init(),w.push(b),yt.enabled===!0&&yt.isPresenting===!0){let gt=R.xr.getDepthSensingMesh();gt!==null&&to(gt,C,-1/0,R.sortObjects)}to(v,C,0,R.sortObjects),b.finish(),O!==null&&O.updateLights(T2.state.lightsArray),R.sortObjects===!0&&b.sort(_t,Lt),ce=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ce&&Dt.addToRenderList(b,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Xt===!0&&bt.beginShadows();let z=T2.state.shadowsArray;if(Ct.render(z,v,C),Xt===!0&&bt.endShadows(),(B2&&A2.hasRenderPass())===!1){let gt=b.opaque,ut=b.transmissive;if(T2.setupLights(),C.isArrayCamera){let xt=C.cameras;if(ut.length>0)for(let Mt=0,Ft=xt.length;Mt<Ft;Mt++){let Vt=xt[Mt];Sl(gt,ut,v,Vt)}ce&&Dt.render(v);for(let Mt=0,Ft=xt.length;Mt<Ft;Mt++){let Vt=xt[Mt];Ml(b,v,Vt,Vt.viewport)}}else ut.length>0&&Sl(gt,ut,v,C),ce&&Dt.render(v),Ml(b,v,C)}nt!==null&&J===0&&(W.updateMultisampleRenderTarget(nt),W.updateRenderTargetMipmap(nt)),B2&&A2.end(R),v.isScene===!0&&v.onAfterRender(R,v,C),ft.resetDefaultState(),X=-1,j=null,x.pop(),x.length>0?(T2=x[x.length-1],W.setTextureUnits(T2.state.textureUnits),Xt===!0&&bt.setGlobalState(R.clippingPlanes,T2.state.camera)):T2=null,w.pop(),w.length>0?b=w[w.length-1]:b=null,O!==null&&O.renderEnd()};function to(v,C,H,B2){if(v.visible===!1)return;if(v.layers.test(C.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(C);else if(v.isLightProbeGrid)T2.pushLightProbeGrid(v);else if(v.isLight)T2.pushLight(v),v.castShadow&&T2.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||v.intersectsFrustum(zt)){B2&&be.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Gt);let gt=K.update(v),ut=v.material;ut.visible&&b.push(v,gt,ut,H,be.z,null,C)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||v.intersectsFrustum(zt))){let gt=K.update(v),ut=v.material;if(B2&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),be.copy(v.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),be.copy(gt.boundingSphere.center)),be.applyMatrix4(v.matrixWorld).applyMatrix4(Gt)),Array.isArray(ut)){let xt=gt.groups;for(let Mt=0,Ft=xt.length;Mt<Ft;Mt++){let Vt=xt[Mt],vt=ut[Vt.materialIndex];vt&&vt.visible&&b.push(v,gt,vt,H,be.z,Vt,C)}}else ut.visible&&b.push(v,gt,ut,H,be.z,null,C)}}let dt=v.children;for(let gt=0,ut=dt.length;gt<ut;gt++)to(dt[gt],C,H,B2)}function Ml(v,C,H,B2){let{opaque:z,transmissive:dt,transparent:gt}=v;T2.setupLightsView(H),Xt===!0&&bt.setGlobalState(R.clippingPlanes,H),B2&&m.viewport(et.copy(B2)),z.length>0&&Xs(z,C,H),dt.length>0&&Xs(dt,C,H),gt.length>0&&Xs(gt,C,H),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function Sl(v,C,H,B2){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T2.state.transmissionRenderTarget[B2.id]===void 0){let vt=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");T2.state.transmissionRenderTarget[B2.id]=new fe(1,1,{generateMipmaps:!0,type:vt?Ae:We,minFilter:Rn,samples:Math.max(4,S2.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let dt=T2.state.transmissionRenderTarget[B2.id],gt=B2.viewport||et;dt.setSize(gt.z*R.transmissionResolutionScale,gt.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),xt=R.getActiveCubeFace(),Mt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(te),Ht=R.getClearAlpha(),Ht<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Dt.render(H);let Ft=R.toneMapping;R.toneMapping=Ke;let Vt=B2.viewport;if(B2.viewport!==void 0&&(B2.viewport=void 0),T2.setupLightsView(B2),Xt===!0&&bt.setGlobalState(R.clippingPlanes,B2),Xs(v,H,B2),W.updateMultisampleRenderTarget(dt),W.updateRenderTargetMipmap(dt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Jt=0,me=C.length;Jt<me;Jt++){let re=C[Jt],{object:jt,geometry:Ie,material:pt,group:Ue}=re;if(pt.side===ln&&jt.layers.test(B2.layers)){let Wt=pt.side;pt.side=De,pt.needsUpdate=!0,bl(jt,H,B2,Ie,pt,Ue),pt.side=Wt,pt.needsUpdate=!0,vt=!0}}vt===!0&&(W.updateMultisampleRenderTarget(dt),W.updateRenderTargetMipmap(dt))}R.setRenderTarget(ut,xt,Mt),R.setClearColor(te,Ht),Vt!==void 0&&(B2.viewport=Vt),R.toneMapping=Ft}function Xs(v,C,H){let B2=C.isScene===!0?C.overrideMaterial:null;for(let z=0,dt=v.length;z<dt;z++){let gt=v[z],{object:ut,geometry:xt,group:Mt}=gt,Ft=gt.material;Ft.allowOverride===!0&&B2!==null&&(Ft=B2),ut.layers.test(H.layers)&&bl(ut,C,H,xt,Ft,Mt)}}function bl(v,C,H,B2,z,dt){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(R,C,H,B2,z,dt),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(R,C,H,B2,v,dt),z.transparent===!0&&z.side===ln&&z.forceSinglePass===!1?(z.side=De,z.needsUpdate=!0,R.renderBufferDirect(H,C,B2,z,v,dt),z.side=Cn,z.needsUpdate=!0,R.renderBufferDirect(H,C,B2,z,v,dt),z.side=ln):R.renderBufferDirect(H,C,B2,z,v,dt),v.onAfterRender(R,C,H,B2,z,dt)}function qs(v,C,H){C.isScene!==!0&&(C=Be);let B2=V.get(v),z=T2.state.lights,dt=T2.state.shadowsArray,gt=z.state.version,ut=rt.getParameters(v,z.state,dt,C,H,T2.state.lightProbeGridArray),xt=rt.getProgramCacheKey(ut),Mt=B2.programs;B2.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,B2.fog=C.fog;let Ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B2.envMap=it.get(v.envMap||B2.environment,Ft),B2.envMapRotation=B2.environment!==null&&v.envMap===null?C.environmentRotation:v.envMapRotation,Mt===void 0&&(v.addEventListener("dispose",hn),Mt=new Map,B2.programs=Mt);let Vt=Mt.get(xt);if(Vt!==void 0){if(B2.currentProgram===Vt&&B2.lightsStateVersion===gt)return Al(v,ut),Vt}else ut.uniforms=rt.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,H,ut),v.onBeforeCompile(ut,R),Vt=rt.acquireProgram(ut,xt),Mt.set(xt,Vt),B2.uniforms=ut.uniforms;let vt=B2.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(vt.clippingPlanes=bt.uniform),Al(v,ut),B2.needsLights=xh(v),B2.lightsStateVersion=gt,B2.needsLights&&(vt.ambientLightColor.value=z.state.ambient,vt.lightProbe.value=z.state.probe,vt.sunLights.value=z.state.sun,vt.sunLightShadows.value=z.state.sunShadow,vt.directionalLights.value=z.state.directional,vt.directionalLightShadows.value=z.state.directionalShadow,vt.spotLights.value=z.state.spot,vt.spotLightShadows.value=z.state.spotShadow,vt.rectAreaLights.value=z.state.rectArea,vt.ltc_1.value=z.state.rectAreaLTC1,vt.ltc_2.value=z.state.rectAreaLTC2,vt.pointLights.value=z.state.point,vt.pointLightShadows.value=z.state.pointShadow,vt.hemisphereLights.value=z.state.hemi,vt.sunShadowMatrix.value=z.state.sunShadowMatrix,vt.sunShadowCascade.value=z.state.sunShadowCascade,vt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,vt.spotLightMatrix.value=z.state.spotLightMatrix,vt.spotLightMap.value=z.state.spotLightMap,vt.pointShadowMatrix.value=z.state.pointShadowMatrix),B2.lightProbeGrid=T2.state.lightProbeGridArray.length>0,B2.currentProgram=Vt,B2.uniformsList=null,Vt}function Tl(v){if(v.uniformsList===null){let C=v.currentProgram.getUniforms();v.uniformsList=Zi.seqWithValue(C.seq,v.uniforms)}return v.uniformsList}function Al(v,C){let H=V.get(v);H.outputColorSpace=C.outputColorSpace,H.batching=C.batching,H.batchingColor=C.batchingColor,H.instancing=C.instancing,H.instancingColor=C.instancingColor,H.instancingMorph=C.instancingMorph,H.skinning=C.skinning,H.morphTargets=C.morphTargets,H.morphNormals=C.morphNormals,H.morphColors=C.morphColors,H.morphTargetsCount=C.morphTargetsCount,H.numClippingPlanes=C.numClippingPlanes,H.numIntersection=C.numClipIntersection,H.vertexAlphas=C.vertexAlphas,H.vertexTangents=C.vertexTangents,H.toneMapping=C.toneMapping}function mh(v,C){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;y.setFromMatrixPosition(C.matrixWorld);for(let H=0,B2=v.length;H<B2;H++){let z=v[H];if(z.texture!==null&&z.boundingBox.containsPoint(y))return z}return null}function gh(v,C,H,B2,z){C.isScene!==!0&&(C=Be),W.resetTextureUnits();let dt=C.fog,gt=B2.isMeshStandardMaterial||B2.isMeshLambertMaterial||B2.isMeshPhongMaterial?C.environment:null,ut=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Bt.workingColorSpace,xt=B2.isMeshStandardMaterial||B2.isMeshLambertMaterial&&!B2.envMap||B2.isMeshPhongMaterial&&!B2.envMap,Mt=it.get(B2.envMap||gt,xt),Ft=B2.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!B2.normalMap||B2.anisotropy>0),vt=!!H.morphAttributes.position,Jt=!!H.morphAttributes.normal,me=!!H.morphAttributes.color,re=Ke;B2.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(re=R.toneMapping);let jt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ie=jt!==void 0?jt.length:0,pt=V.get(B2),Ue=T2.state.lights;if(Xt===!0&&(ee===!0||v!==j)){let ie=v===j&&B2.id===X;bt.setState(B2,v,ie)}let Wt=!1;B2.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Ue.state.version||pt.outputColorSpace!==ut||z.isBatchedMesh&&pt.batching===!1||!z.isBatchedMesh&&pt.batching===!0||z.isBatchedMesh&&pt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&pt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&pt.instancing===!1||!z.isInstancedMesh&&pt.instancing===!0||z.isSkinnedMesh&&pt.skinning===!1||!z.isSkinnedMesh&&pt.skinning===!0||z.isInstancedMesh&&pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&pt.instancingMorph===!1&&z.morphTexture!==null||pt.envMap!==Mt||B2.fog===!0&&pt.fog!==dt||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==bt.numPlanes||pt.numIntersection!==bt.numIntersection)||pt.vertexAlphas!==Ft||pt.vertexTangents!==Vt||pt.morphTargets!==vt||pt.morphNormals!==Jt||pt.morphColors!==me||pt.toneMapping!==re||pt.morphTargetsCount!==Ie||!!pt.lightProbeGrid!=T2.state.lightProbeGridArray.length>0)&&(Wt=!0):(Wt=!0,pt.__version=B2.version);let Ze=pt.currentProgram;Wt===!0&&(Ze=qs(B2,C,z),O&&B2.isNodeMaterial&&O.onUpdateProgram(B2,Ze,pt));let un=!1,Pn=!1,di=!1,Kt=Ze.getUniforms(),de=pt.uniforms;if(m.useProgram(Ze.program)&&(un=!0,Pn=!0,di=!0),B2.id!==X&&(X=B2.id,Pn=!0),pt.needsLights){let ie=mh(T2.state.lightProbeGridArray,z);pt.lightProbeGrid!==ie&&(pt.lightProbeGrid=ie,Pn=!0)}if(un||j!==v){m.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Kt.setValue(L2,"projectionMatrix",v.projectionMatrix),Kt.setValue(L2,"viewMatrix",v.matrixWorldInverse);let Dn=Kt.map.cameraPosition;Dn!==void 0&&Dn.setValue(L2,oe.setFromMatrixPosition(v.matrixWorld)),S2.logarithmicDepthBuffer&&Kt.setValue(L2,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B2.isMeshPhongMaterial||B2.isMeshToonMaterial||B2.isMeshLambertMaterial||B2.isMeshBasicMaterial||B2.isMeshStandardMaterial||B2.isShaderMaterial)&&Kt.setValue(L2,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,Pn=!0,di=!0)}if(pt.needsLights&&(Ue.state.sunShadowMap.length>0&&Kt.setValue(L2,"sunShadowMap",Ue.state.sunShadowMap,W),Ue.state.directionalShadowMap.length>0&&Kt.setValue(L2,"directionalShadowMap",Ue.state.directionalShadowMap,W),Ue.state.spotShadowMap.length>0&&Kt.setValue(L2,"spotShadowMap",Ue.state.spotShadowMap,W),Ue.state.pointShadowMap.length>0&&Kt.setValue(L2,"pointShadowMap",Ue.state.pointShadowMap,W)),z.isSkinnedMesh){Kt.setOptional(L2,z,"bindMatrix"),Kt.setOptional(L2,z,"bindMatrixInverse");let ie=z.skeleton;ie&&(ie.boneTexture===null&&ie.computeBoneTexture(),Kt.setValue(L2,"boneTexture",ie.boneTexture,W))}z.isBatchedMesh&&(Kt.setOptional(L2,z,"batchingTexture"),Kt.setValue(L2,"batchingTexture",z._matricesTexture,W),Kt.setOptional(L2,z,"batchingIdTexture"),Kt.setValue(L2,"batchingIdTexture",z._indirectTexture,W),Kt.setOptional(L2,z,"batchingColorTexture"),z._colorsTexture!==null&&Kt.setValue(L2,"batchingColorTexture",z._colorsTexture,W));let Ln=H.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&I.update(z,H,Ze),(Pn||pt.receiveShadow!==z.receiveShadow)&&(pt.receiveShadow=z.receiveShadow,Kt.setValue(L2,"receiveShadow",z.receiveShadow)),(B2.isMeshStandardMaterial||B2.isMeshLambertMaterial||B2.isMeshPhongMaterial)&&B2.envMap===null&&C.environment!==null&&(de.envMapIntensity.value=C.environmentIntensity),de.dfgLUT!==void 0&&(de.dfgLUT.value=Jm()),Pn){if(Kt.setValue(L2,"toneMappingExposure",R.toneMappingExposure),pt.needsLights&&_h(de,di),dt&&B2.fog===!0&&St.refreshFogUniforms(de,dt),St.refreshMaterialUniforms(de,B2,Q,q2,T2.state.transmissionRenderTarget[v.id]),pt.needsLights&&pt.lightProbeGrid){let ie=pt.lightProbeGrid;de.probesSH.value=ie.texture,de.probesMin.value.copy(ie.boundingBox.min),de.probesMax.value.copy(ie.boundingBox.max),de.probesResolution.value.copy(ie.resolution)}Zi.upload(L2,Tl(pt),de,W)}if(B2.isShaderMaterial&&B2.uniformsNeedUpdate===!0&&(Zi.upload(L2,Tl(pt),de,W),B2.uniformsNeedUpdate=!1),B2.isSpriteMaterial&&Kt.setValue(L2,"center",z.center),Kt.setValue(L2,"modelViewMatrix",z.modelViewMatrix),Kt.setValue(L2,"normalMatrix",z.normalMatrix),Kt.setValue(L2,"modelMatrix",z.matrixWorld),B2.uniformsGroups!==void 0){let ie=B2.uniformsGroups;for(let Dn=0,fi=ie.length;Dn<fi;Dn++){let wl=ie[Dn];tt.update(wl,Ze),tt.bind(wl,Ze)}}return Ze}function _h(v,C){v.ambientLightColor.needsUpdate=C,v.lightProbe.needsUpdate=C,v.sunLights.needsUpdate=C,v.sunLightShadows.needsUpdate=C,v.directionalLights.needsUpdate=C,v.directionalLightShadows.needsUpdate=C,v.pointLights.needsUpdate=C,v.pointLightShadows.needsUpdate=C,v.spotLights.needsUpdate=C,v.spotLightShadows.needsUpdate=C,v.rectAreaLights.needsUpdate=C,v.hemisphereLights.needsUpdate=C}function xh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,C,H){let B2=V.get(v);B2.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B2.__autoAllocateDepthBuffer===!1&&(B2.__useRenderToTexture=!1),V.get(v.texture).__webglTexture=C,V.get(v.depthTexture).__webglTexture=B2.__autoAllocateDepthBuffer?void 0:H,B2.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,C){let H=V.get(v);H.__webglFramebuffer=C,H.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(v,C=0,H=0){nt=v,Z=C,J=H;let B2=null,z=!1,dt=!1;if(v){let ut=V.get(v);if(ut.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(L2.FRAMEBUFFER,ut.__webglFramebuffer),et.copy(v.viewport),Et.copy(v.scissor),Tt=v.scissorTest,m.viewport(et),m.scissor(Et),m.setScissorTest(Tt),X=-1;return}else if(ut.__webglFramebuffer===void 0)W.setupRenderTarget(v);else if(ut.__hasExternalTextures)W.rebindTextures(v,V.get(v.texture).__webglTexture,V.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ft=v.depthTexture;if(ut.__boundDepthTexture!==Ft){if(Ft!==null&&V.has(Ft)&&(v.width!==Ft.image.width||v.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let Mt=V.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Mt[C])?B2=Mt[C][H]:B2=Mt[C],z=!0):v.samples>0&&W.useMultisampledRTT(v)===!1?B2=V.get(v).__webglMultisampledFramebuffer:Array.isArray(Mt)?B2=Mt[H]:B2=Mt,et.copy(v.viewport),Et.copy(v.scissor),Tt=v.scissorTest}else et.copy(mt).multiplyScalar(Q).floor(),Et.copy(Ot).multiplyScalar(Q).floor(),Tt=xe;if(H!==0&&(B2=G2),m.bindFramebuffer(L2.FRAMEBUFFER,B2)&&m.drawBuffers(v,B2),m.viewport(et),m.scissor(Et),m.setScissorTest(Tt),z){let ut=V.get(v.texture);L2.framebufferTexture2D(L2.FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_CUBE_MAP_POSITIVE_X+C,ut.__webglTexture,H)}else if(dt){let ut=C;for(let xt=0;xt<v.textures.length;xt++){let Mt=V.get(v.textures[xt]);L2.framebufferTextureLayer(L2.FRAMEBUFFER,L2.COLOR_ATTACHMENT0+xt,Mt.__webglTexture,H,ut)}}else if(v!==null&&H!==0){let ut=V.get(v.texture);L2.framebufferTexture2D(L2.FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_2D,ut.__webglTexture,H)}X=-1};function El(v){let C=V.get(v);return(C.__readFormat!==v.format||C.__readType!==v.type)&&(C.__readFormat=v.format,C.__readType=v.type,C.__formatReadable=S2.textureFormatReadable(v.format),C.__typeReadable=S2.textureTypeReadable(v.type)),C}this.readRenderTargetPixels=function(v,C,H,B2,z,dt,gt,ut=0){if(!(v&&v.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=V.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt){m.bindFramebuffer(L2.FRAMEBUFFER,xt);try{let Mt=v.textures[ut],Ft=Mt.format,Vt=Mt.type;v.textures.length>1&&L2.readBuffer(L2.COLOR_ATTACHMENT0+ut);let vt=El(Mt);if(vt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=v.width-B2&&H>=0&&H<=v.height-z&&L2.readPixels(C,H,B2,z,lt.convert(Ft),lt.convert(Vt),dt)}finally{let Mt=nt!==null?V.get(nt).__webglFramebuffer:null;m.bindFramebuffer(L2.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(v,C,H,B2,z,dt,gt,ut=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=V.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt)if(C>=0&&C<=v.width-B2&&H>=0&&H<=v.height-z){m.bindFramebuffer(L2.FRAMEBUFFER,xt);let Mt=v.textures[ut],Ft=Mt.format,Vt=Mt.type;v.textures.length>1&&L2.readBuffer(L2.COLOR_ATTACHMENT0+ut);let vt=El(Mt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=L2.createBuffer();L2.bindBuffer(L2.PIXEL_PACK_BUFFER,Jt),L2.bufferData(L2.PIXEL_PACK_BUFFER,dt.byteLength,L2.STREAM_READ),L2.readPixels(C,H,B2,z,lt.convert(Ft),lt.convert(Vt),0),L2.bindBuffer(L2.PIXEL_PACK_BUFFER,null);let me=nt!==null?V.get(nt).__webglFramebuffer:null;m.bindFramebuffer(L2.FRAMEBUFFER,me);let re=L2.fenceSync(L2.SYNC_GPU_COMMANDS_COMPLETE,0);return L2.flush(),await Ic(L2,re,4),L2.bindBuffer(L2.PIXEL_PACK_BUFFER,Jt),L2.getBufferSubData(L2.PIXEL_PACK_BUFFER,0,dt),L2.bindBuffer(L2.PIXEL_PACK_BUFFER,null),L2.deleteBuffer(Jt),L2.deleteSync(re),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,C=null,H=0){let B2=Math.pow(2,-H),z=Math.floor(v.image.width*B2),dt=Math.floor(v.image.height*B2),gt=C!==null?C.x:0,ut=C!==null?C.y:0;W.setTexture2D(v,0),L2.copyTexSubImage2D(L2.TEXTURE_2D,H,0,0,gt,ut,z,dt),m.unbindTexture()},this.copyTextureToTexture=function(v,C,H=null,B2=null,z=0,dt=0){let gt,ut,xt,Mt,Ft,Vt,vt,Jt,me,re=v.isCompressedTexture?v.mipmaps[dt]:v.image;if(H!==null)gt=H.max.x-H.min.x,ut=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,Mt=H.min.x,Ft=H.min.y,Vt=H.isBox3?H.min.z:0;else{let de=Math.pow(2,-z);gt=Math.floor(re.width*de),ut=Math.floor(re.height*de),v.isDataArrayTexture?xt=re.depth:v.isData3DTexture?xt=Math.floor(re.depth*de):xt=1,Mt=0,Ft=0,Vt=0}B2!==null?(vt=B2.x,Jt=B2.y,me=B2.z):(vt=0,Jt=0,me=0);let jt=lt.convert(C.format),Ie=lt.convert(C.type),pt;C.isData3DTexture?(W.setTexture3D(C,0),pt=L2.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(W.setTexture2DArray(C,0),pt=L2.TEXTURE_2D_ARRAY):(W.setTexture2D(C,0),pt=L2.TEXTURE_2D),m.activeTexture(L2.TEXTURE0),m.pixelStorei(L2.UNPACK_FLIP_Y_WEBGL,C.flipY),m.pixelStorei(L2.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),m.pixelStorei(L2.UNPACK_ALIGNMENT,C.unpackAlignment);let Ue=m.getParameter(L2.UNPACK_ROW_LENGTH),Wt=m.getParameter(L2.UNPACK_IMAGE_HEIGHT),Ze=m.getParameter(L2.UNPACK_SKIP_PIXELS),un=m.getParameter(L2.UNPACK_SKIP_ROWS),Pn=m.getParameter(L2.UNPACK_SKIP_IMAGES);m.pixelStorei(L2.UNPACK_ROW_LENGTH,re.width),m.pixelStorei(L2.UNPACK_IMAGE_HEIGHT,re.height),m.pixelStorei(L2.UNPACK_SKIP_PIXELS,Mt),m.pixelStorei(L2.UNPACK_SKIP_ROWS,Ft),m.pixelStorei(L2.UNPACK_SKIP_IMAGES,Vt);let di=v.isDataArrayTexture||v.isData3DTexture,Kt=C.isDataArrayTexture||C.isData3DTexture;if(v.isDepthTexture){let de=V.get(v),Ln=V.get(C),ie=V.get(de.__renderTarget),Dn=V.get(Ln.__renderTarget);m.bindFramebuffer(L2.READ_FRAMEBUFFER,ie.__webglFramebuffer),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let fi=0;fi<xt;fi++)di&&(L2.framebufferTextureLayer(L2.READ_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,V.get(v).__webglTexture,z,Vt+fi),L2.framebufferTextureLayer(L2.DRAW_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,V.get(C).__webglTexture,dt,me+fi)),L2.blitFramebuffer(Mt,Ft,gt,ut,vt,Jt,gt,ut,L2.DEPTH_BUFFER_BIT,L2.NEAREST);m.bindFramebuffer(L2.READ_FRAMEBUFFER,null),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||V.has(v)){let de=V.get(v),Ln=V.get(C);m.bindFramebuffer(L2.READ_FRAMEBUFFER,P3),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,k);for(let ie=0;ie<xt;ie++)di?L2.framebufferTextureLayer(L2.READ_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,de.__webglTexture,z,Vt+ie):L2.framebufferTexture2D(L2.READ_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_2D,de.__webglTexture,z),Kt?L2.framebufferTextureLayer(L2.DRAW_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,Ln.__webglTexture,dt,me+ie):L2.framebufferTexture2D(L2.DRAW_FRAMEBUFFER,L2.COLOR_ATTACHMENT0,L2.TEXTURE_2D,Ln.__webglTexture,dt),z!==0?L2.blitFramebuffer(Mt,Ft,gt,ut,vt,Jt,gt,ut,L2.COLOR_BUFFER_BIT,L2.NEAREST):Kt?L2.copyTexSubImage3D(pt,dt,vt,Jt,me+ie,Mt,Ft,gt,ut):L2.copyTexSubImage2D(pt,dt,vt,Jt,Mt,Ft,gt,ut);m.bindFramebuffer(L2.READ_FRAMEBUFFER,null),m.bindFramebuffer(L2.DRAW_FRAMEBUFFER,null)}else Kt?v.isDataTexture||v.isData3DTexture?L2.texSubImage3D(pt,dt,vt,Jt,me,gt,ut,xt,jt,Ie,re.data):C.isCompressedArrayTexture?L2.compressedTexSubImage3D(pt,dt,vt,Jt,me,gt,ut,xt,jt,re.data):L2.texSubImage3D(pt,dt,vt,Jt,me,gt,ut,xt,jt,Ie,re):v.isDataTexture?L2.texSubImage2D(L2.TEXTURE_2D,dt,vt,Jt,gt,ut,jt,Ie,re.data):v.isCompressedTexture?L2.compressedTexSubImage2D(L2.TEXTURE_2D,dt,vt,Jt,re.width,re.height,jt,re.data):L2.texSubImage2D(L2.TEXTURE_2D,dt,vt,Jt,gt,ut,jt,Ie,re);m.pixelStorei(L2.UNPACK_ROW_LENGTH,Ue),m.pixelStorei(L2.UNPACK_IMAGE_HEIGHT,Wt),m.pixelStorei(L2.UNPACK_SKIP_PIXELS,Ze),m.pixelStorei(L2.UNPACK_SKIP_ROWS,un),m.pixelStorei(L2.UNPACK_SKIP_IMAGES,Pn),dt===0&&C.generateMipmaps&&L2.generateMipmap(pt),m.unbindTexture()},this.initRenderTarget=function(v){V.get(v).__webglFramebuffer===void 0&&W.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?W.setTextureCube(v,0):v.isData3DTexture?W.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?W.setTexture2DArray(v,0):W.setTexture2D(v,0),m.unbindTexture()},this.resetState=function(){Z=0,J=0,nt=null,m.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Bt._getUnpackColorSpace()}},$i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Ye=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$m=new ai(-1,1,1,-1,0,1),pl=class extends ye{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}},Km=new pl,$n=class{constructor(t){this._mesh=new Ce(Km,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$m)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}},Ka=class extends Ye{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=In.clone(t.uniforms),this.material=new ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $n(this.material)}render(t,e,n2){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n2.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ks=class extends Ye{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n2){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a2,o;this.inverse?(a2=0,o=1):(a2=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a2,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n2),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qa=class extends Ye{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}},ml=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n2=t.getSize(new wt);this._width=n2.width,this._height=n2.height,e=new fe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ae}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ka($i),this.copyPass.material.blending=$e,this.timer=new bs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n2=!1;for(let s=0,r=this.passes.length;s<r;s++){let a2=this.passes[s];if(a2.enabled!==!1){if(a2.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a2.render(this.renderer,this.writeBuffer,this.readBuffer,t,n2),a2.needsSwap){if(n2){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ks!==void 0&&(a2 instanceof ks?n2=!0:a2 instanceof Qa&&(n2=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n2=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n2,s),this.renderTarget2.setSize(n2,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n2,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},gl=class extends Ye{constructor(t,e,n2=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n2,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Nt}render(t,e,n2){let s=t.autoClear;t.autoClear=!1;let r,a2;this.overrideMaterial!==null&&(a2=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n2),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a2),t.autoClear=s}},hh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Hs=class i18 extends Ye{constructor(t,e=1,n2,s){super(),this.strength=e,this.radius=n2,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a2=Math.round(this.resolution.y/2);this.renderTargetBright=new fe(r,a2,{type:Ae,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h2=0;h2<this.nMips;h2++){let f=new fe(r,a2,{type:Ae,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h2,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new fe(r,a2,{type:Ae,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h2,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a2=Math.round(a2/2)}let o=hh;this.highPassUniforms=In.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a2=Math.round(this.resolution.y/2);for(let h2=0;h2<this.nMips;h2++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h2])),this.separableBlurMaterials[h2].uniforms.invSize.value=new wt(1/r,1/a2),r=Math.round(r/2),a2=Math.round(a2/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F2(1,1,1),new F2(1,1,1),new F2(1,1,1),new F2(1,1,1),new F2(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=In.clone($i.uniforms),this.blendMaterial=new ue({uniforms:this.copyUniforms,vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,premultipliedAlpha:!0,blending:ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new $n(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n2=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n2,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n2,s),this.renderTargetsVertical[r].setSize(n2,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/n2,1/s),n2=Math.round(n2/2),s=Math.round(s/2)}render(t,e,n2,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a2=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n2.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n2.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i18.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i18.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n2),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a2}_getSeparableBlurMaterial(t){let e=[],n2=t/3;for(let a2=0;a2<t;a2++)e.push(.39894*Math.exp(-.5*a2*a2/(n2*n2))/n2);let s=[],r=[];for(let a2=1;a2<t;a2+=2){let o=e[a2],l=a2+1<t?e[a2+1]:0,c=o+l;s.push((a2*o+(a2+1)*l)/c),r.push(c)}return new ue({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Hs.BlurDirectionX=new wt(1,0);Hs.BlurDirectionY=new wt(0,1);var Ws={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},_l=class extends Ye{constructor(){super(),this.isOutputPass=!0,this.uniforms=In.clone(Ws.uniforms),this.material=new Vi({name:Ws.name,uniforms:this.uniforms,vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader}),this._fsQuad=new $n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n2){this.uniforms.tDiffuse.value=n2.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===As?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Es?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Is?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var a="vec3 CustomToneMapping( vec3 color ) { return color; }";Ut.tonemapping_pars_fragment.includes(a)?Ut.tonemapping_pars_fragment=Ut.tonemapping_pars_fragment.replace(a,`vec3 CustomToneMapping( vec3 c ) {
  const mat3 I=mat3(vec3(.856627153315983,.137318972929847,.11189821299995),vec3(.0951212405381588,.761241990602591,.0767994186031903),vec3(.0482516061458583,.101439036467562,.811302368396859));
  const mat3 O=mat3(vec3(1.1271005818144368,-.1413297634984383,-.14132976349843826),vec3(-.11060664309660323,1.157823702216272,-.11060664309660294),vec3(-.016493938717834573,-.016493938717834257,1.2519364065950405));
  c=max(I*(LINEAR_SRGB_TO_LINEAR_REC2020*(c*toneMappingExposure)),1e-10); c=(log2(c)+12.47393)/16.5; c=clamp((c-.606)*1.22+.606,0.,1.);
  vec3 x2=c*c,x4=x2*x2; c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=O*c; c=pow(max(vec3(0.),c),vec3(2.2)); return clamp(LINEAR_REC2020_TO_LINEAR_SRGB*c,0.,1.); }`):console.warn("調色沒套上");var EXPO=1.95;Ut.colorspace_pars_fragment+=`
#ifdef UNTONE
const float IT[65]=float[65](0.01857,0.15230,0.23386,0.27591,0.30545,0.32891,0.34874,0.36613,0.38176,0.39605,0.40930,0.42171,0.43342,0.44456,0.45520,0.46542,0.47527,0.48481,0.49407,0.50308,0.51188,0.52049,0.52893,0.53722,0.54538,0.55343,0.56138,0.56923,0.57702,0.58474,0.59242,0.60005,0.60765,0.61523,0.62280,0.63038,0.63796,0.64557,0.65320,0.66088,0.66862,0.67642,0.68431,0.69229,0.70039,0.70862,0.71700,0.72556,0.73432,0.74332,0.75259,0.76219,0.77216,0.78257,0.79353,0.80513,0.81754,0.83098,0.84575,0.86235,0.88153,0.90461,0.93358,0.96898,1.00000);
float itn(float q){ float x=clamp(q,0.,1.)*64.; int i=int(min(x,63.)); return mix(IT[i],IT[i+1],x-float(i)); }
vec3 untone(vec3 c){ c=min(c,vec3(.93)); vec3 y=mat3(vec3(0.899797,0.111421,0.111421),vec3(0.087200,0.875576,0.087200),vec3(0.013003,0.013003,0.801379))*pow(max(mat3(vec3(0.627400,0.069100,0.016400),vec3(0.329300,0.919500,0.088000),vec3(0.043300,0.011300,0.895600))*c,vec3(0.)),vec3(.4545455)); float l=dot(y,vec3(.2126,.7152,.0722)); vec3 q=l+(y-l)/1.12, k=vec3(itn(q.r),itn(q.g),itn(q.b)); k=exp2(((k-.606)/1.22+.606)*16.5-12.47393); return max(mat3(vec3(2.114514,-0.370541,-0.165953),vec3(-1.027466,1.552986,-0.254686),vec3(-0.087107,-0.182332,1.420629))*k,vec3(-.5))/1.950; }
#endif
`;Ut.colorspace_fragment=`
#ifdef UNTONE
	gl_FragColor.rgb = untone( gl_FragColor.rgb );
#endif
`+Ut.colorspace_fragment;var L=[],st={hi:!1},hiOn=()=>{st.hi=!0},disp=m=>(L.push(new WeakRef(m)),st.hi&&(m.defines={...m.defines,UNTONE:""}),m),hiOff=()=>{st.hi=!1;for(let r of L){let m=r.deref();m?.defines?.UNTONE===""&&(delete m.defines.UNTONE,m.needsUpdate=!0)}};var STYLE=["長髮","短髮","鮑伯頭"],HAIR=[["#4b3d8f","#9f8fe8","#efe8ff"],["#0f2f3f","#2b8093","#a8ece6"],["#9c3a1e","#ff8650","#ffe0b0"],["#7a2048","#f0689c","#ffd9e8"],["#1a1720","#4a4152","#a79cb4"],["#7a5a1c","#ecc258","#fff3c4"],["#1c4a34","#4fae7c","#d4f7dd"],["#5a6070","#c4cad6","#ffffff"]],TOP=["#f3eee6","#ffd257","#2a2e3d","#ff9fc0","#7fb6f0","#3f7a63","#e4574f","#b9a2f0"],BOT=["#3a62c8","#d8c6a4","#6a4f7c","#2f313c","#6d7a4a","#8a3346","#5b7fb5","#9aa0ac"],ACC=[["#ffa884","#39e6ff"],["#4fd6c4","#6bffe6"],["#ff5f8a","#ffd257"],["#9b7bff","#d9c8ff"],["#ffd23f","#fff3b0"],["#5aa9ff","#9fd8ff"],["#e4574f","#ff9b7a"],["#2a2e3d","#ffffff"]],EYE=[["#0c2440","#1aa6c4","#d4fff6"],["#3a1c08","#d9822b","#ffe7b0"],["#0e3322","#35b86b","#e4ffd9"]],AVMAX=3*8**4-1,DEF=[[0,0,0,0],[1,2,1,1],[2,1,2,2]],avEnc=(st3,h2,t,b,a2)=>st3+3*(h2+8*(t+8*(b+8*a2))),avDec=av=>{av=Math.max(0,Math.min(AVMAX,av|0));let st3=av%3,q2=(av-st3)/3;return[st3,q2&7,q2>>3&7,q2>>6&7,q2>>9&7]},avDef=st3=>avEnc(st3,...DEF[st3]);var sub=(a2,b)=>[a2[0]-b[0],a2[1]-b[1],a2[2]-b[2]],add=(a2,b,s=1)=>[a2[0]+b[0]*s,a2[1]+b[1]*s,a2[2]+b[2]*s],dot=(a2,b)=>a2[0]*b[0]+a2[1]*b[1]+a2[2]*b[2],len=a2=>Math.hypot(a2[0],a2[1],a2[2]),nz=a2=>{let l=len(a2)||1;return[a2[0]/l,a2[1]/l,a2[2]/l]},cross=(a2,b)=>[a2[1]*b[2]-a2[2]*b[1],a2[2]*b[0]-a2[0]*b[2],a2[0]*b[1]-a2[1]*b[0]],lerp=(a2,b,t)=>[a2[0]+(b[0]-a2[0])*t,a2[1]+(b[1]-a2[1])*t,a2[2]+(b[2]-a2[2])*t],cl2=(x,a2,b)=>x<a2?a2:x>b?b:x,qm2=(a2,b)=>[a2[3]*b[0]+a2[0]*b[3]+a2[1]*b[2]-a2[2]*b[1],a2[3]*b[1]-a2[0]*b[2]+a2[1]*b[3]+a2[2]*b[0],a2[3]*b[2]+a2[0]*b[1]-a2[1]*b[0]+a2[2]*b[3],a2[3]*b[3]-a2[0]*b[0]-a2[1]*b[1]-a2[2]*b[2]],qc2=a2=>[-a2[0],-a2[1],-a2[2],a2[3]],qr2=(q2,v)=>{let[x,y,z,w]=q2,tx2=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return[v[0]+w*tx2+y*tz-z*ty,v[1]+w*ty+z*tx2-x*tz,v[2]+w*tz+x*ty-y*tx2]},qn2=q2=>{let l=Math.hypot(...q2)||1;return[q2[0]/l,q2[1]/l,q2[2]/l,q2[3]/l]},ql2=(a2,b,t)=>{let s=a2[0]*b[0]+a2[1]*b[1]+a2[2]*b[2]+a2[3]*b[3]<0?-t:t,u=1-t;return qn2([a2[0]*u+b[0]*s,a2[1]*u+b[1]*s,a2[2]*u+b[2]*s,a2[3]*u+b[3]*s])},qa2=(x,y,z,a2)=>{let s=Math.sin(a2/2);return[x*s,y*s,z*s,Math.cos(a2/2)]},qmat=(a2,b,c)=>{let t=a2[0]+b[1]+c[2];if(t>0){let s2=Math.sqrt(t+1)*2;return[(b[2]-c[1])/s2,(c[0]-a2[2])/s2,(a2[1]-b[0])/s2,s2/4]}if(a2[0]>b[1]&&a2[0]>c[2]){let s2=Math.sqrt(1+a2[0]-b[1]-c[2])*2;return[s2/4,(b[0]+a2[1])/s2,(c[0]+a2[2])/s2,(b[2]-c[1])/s2]}if(b[1]>c[2]){let s2=Math.sqrt(1+b[1]-a2[0]-c[2])*2;return[(b[0]+a2[1])/s2,s2/4,(c[1]+b[2])/s2,(c[0]-a2[2])/s2]}let s=Math.sqrt(1+c[2]-a2[0]-b[1])*2;return[(c[0]+a2[2])/s,(c[1]+b[2])/s,s/4,(a2[1]-b[0])/s]},frame=(d,u)=>{let a2=nz(d),b=nz(add(u,a2,-dot(u,a2)));return qmat(a2,b,cross(a2,b))},turn=(d0,u0,d1,u1)=>qm2(frame(d1,u1),qc2(frame(d0,u0))),lin=h2=>{let q2=parseInt(h2.slice(1),16),f=v=>(v/=255,v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return[f(q2>>16),f(q2>>8&255),f(q2&255)]},mul=(c,k)=>c.map(v=>Math.min(1,v*k)),srgb=h2=>{let q2=parseInt(h2.slice(1),16);return new F2((q2>>16)/255,(q2>>8&255)/255,(q2&255)/255)},PAR=[-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,0,16,17];for(let h2=0;h2<2;h2++)for(let k=0;k<5;k++)PAR.push(h2?12:8,19+h2*10+k*2);var FN=["Thumb","Index","Middle","Ring","Little"],KEY=[null,...[0,1,2,3,4,5,6].map(i19=>({x:-.04695+i19*.02165,z:i19%2?.23:.294,y:1.0065}))],DISC={x:-.255,z:.25,r:.118,y:1.003},MAP=[{1:0,2:2,3:1},{4:1,5:0,6:2,7:3}],BODY=[{up:1.24,fo:1.1,bx:.185,bz:.06,cr:.045,ln:1},{up:1.48,fo:1.1,bx:.165,bz:.06,cr:.095,ln:1.12},{up:1.24,fo:1.1,bx:.185,bz:.06,cr:.03,ln:1}],BODY2={up:1.13,fo:1.05,bx:.185,bz:.06,cr:.06,ln:1},VS=`
#define NB 117
#ifdef SHADOW
uniform mat4 uInv; uniform vec4 uSB; uniform vec3 uSL; varying float vH;
#endif
uniform vec4 uB[NB]; uniform vec3 uP[21]; uniform vec4 uLo; uniform vec4 uM; uniform vec3 uSw; uniform vec3 uAC[6]; uniform float uO; uniform float uMir; uniform float uGain; uniform vec3 uPov;
attribute vec4 nw; attribute vec4 bi; attribute vec4 bw; attribute vec4 sl; attribute vec3 mo0; attribute vec3 mo1; attribute vec3 nl; attribute vec3 hd; uniform vec4 uKL[8]; uniform vec4 uKM;
varying vec2 vU; varying vec3 vC; varying vec3 vD; varying float vT; varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec2 vK; varying float vA; varying vec3 vNl; varying vec3 vG; varying vec3 vHd;
#ifdef V2
varying vec2 vS; uniform vec4 uFx; uniform vec3 uPa; uniform vec3 uPb;
#endif
#ifdef V3
uniform sampler2D uMt; uniform vec2 uMi; uniform float uMw[NM]; varying vec4 vE; varying float vEd;
#endif
float arm(int j){ return j>18||j==7||j==8||j==11||j==12?1.:0.; }
void main(){
#ifdef V3
  vec3 p=position*uLo.w+uLo.xyz; vE=vec4(mo0,mo1.y); vEd=mo1.z; if(mo1.x>.5){ int vi=gl_VertexID-int(uMi.x); if(vi>=0&&vi<int(uMi.y)) for(int m=0;m<NM;m++){ float k=uMw[m]; if(k>.003) p+=texelFetch(uMt,ivec2(vi%1024,vi/1024+m*((int(uMi.y)+1023)/1024)),0).xyz*k; } } /* 表情 */
#else
  vec3 p=position*uLo.w+uLo.xyz+mo0*uM.x+mo1*uM.y;
#endif
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); ivec4 I=ivec4(bi+.5)*3; vA=1.; if(uPov.x>.5){ ivec4 j=ivec4(bi+.5); vA=smoothstep(.35,.8,dot(vec4(arm(j.x),arm(j.y),arm(j.z),arm(j.w)),bw)); 
#ifdef V2
    float u=dot(vec3(abs(p.x),p.yz)-uPa,uPb);
#else
    float u=(abs(p.x)-uPov.y)/uPov.z;
#endif

#ifdef V2
    vA*=uO>0.?smoothstep(.22,.32,u):smoothstep(-.04,.20,u); }
#else
    vA*=uO>0.?smoothstep(.09,.15,u):smoothstep(-.06,.12,u); }
#endif
    /* 手元視角：只畫手和整條前臂，手肘那頭淡掉；上臂會擋住鍵所以不畫 */
  a+=uB[I.x]*bw.x+uB[I.y]*bw.y+uB[I.z]*bw.z+uB[I.w]*bw.w; b+=uB[I.x+1]*bw.x+uB[I.y+1]*bw.y+uB[I.z+1]*bw.z+uB[I.w+1]*bw.w; c+=uB[I.x+2]*bw.x+uB[I.y+2]*bw.y+uB[I.z+2]*bw.z+uB[I.w+2]*bw.w;
  vec4 h=vec4(p,1.); vec3 q=vec3(dot(a,h),dot(b,h),dot(c,h)), n=normalize(vec3(dot(a.xyz,nw.xyz),dot(b.xyz,nw.xyz),dot(c.xyz,nw.xyz))); q+=uSw*nw.w;
  vec4 w=modelMatrix*vec4(q,1.); vec3 wn=normalize(mat3(modelMatrix)*n); vec3 s=wn*wn; vL=(s.x*(wn.x>0.?uAC[0]:uAC[1])+s.y*(wn.y>0.?uAC[2]:uAC[3])+s.z*(wn.z>0.?uAC[4]:uAC[5]))*uGain; vNl=nl; vHd=hd; vG=vec3(0.);
  if(uPov.x>.5){ float m=dot(vL,vec3(.3,.45,.25)); vL=mix(vL,m*vec3(1.08,1.,.94),.62)*1.12; }
#ifdef V3
  if(uPov.x>.5) vL*=.74; /* 手元：不要過曝 */
#endif
  /* 手元：館內紫光別把膚色染掉 */
  if(uKM.w>.5) for(int i=0;i<8;i++){ if(uKL[i].w<.02) continue; vec3 d=uKL[i].xyz-w.xyz; float r=dot(d,d), q=i==0?.0090:.0016; vec3 kc=i==0?vec3(1.,.16,.20):(i==2||i==4||i==6)?vec3(.16,.46,1.):vec3(.62,.58,.52); vG+=kc*uKL[i].w*(.30+.70*max(0.,dot(wn,normalize(d+vec3(0.,-.004,0.)))))*q/(r+q)*.85; } /* 亮著的鍵照在手指上 */
  int A=int(sl.x+.5),B=int(sl.y+.5); vC=uP[A]; vD=uP[B]; vT=sl.z/255.; vK=vec2(sl.w,A==18?1.:0.); vU=uv;
#ifdef V2
  vS=sl.xy;
#ifndef V3
  if(sl.w>5.5) vU+=uFx.zw; else if(sl.w>4.5) vU+=uFx.xy;
#endif
#endif
  vV=cameraPosition-w.xyz; vN=wn;
  if(uO>0.){ float d=length(vV); float ow=1.;
#ifdef V3
    ow=1.-sl.z/255.;
#endif
    w.xyz+=wn*uO*ow*clamp(d*.55,.45,2.2); }
  if(uMir>.5){ w.y=(w.x>9.45?-.24:0.)-w.y; vN.y=-vN.y; }
  gl_Position=projectionMatrix*viewMatrix*w;
#ifdef V3
  if(uO>0.&&sl.z>254.5) gl_Position=vec4(2.,2.,2.,1.); /* 內裡不描線 */
#endif
#ifdef V2
#ifdef V3
  float bz=sl.z*.0001;
#else
  float bz=.0045;
#endif
  if(sl.w>4.5&&uMir<.5){ vec4 z=projectionMatrix*viewMatrix*vec4(w.xyz+normalize(vV)*bz,1.); gl_Position.z=z.z/z.w*gl_Position.w; } /* 五官貼在臉上，往鏡頭靠一點點才不會被臉蓋住 */
#endif
#ifdef SHADOW
  vec3 cq=(uInv*w).xyz; vH=max(0.,cq.y-uSL.z); gl_Position=vec4((cq.x+vH*uSL.x-uSB.x)/uSB.z,-(cq.z+vH*uSL.y-uSB.y)/uSB.w,0.,1.); /* 沿著光的方向壓到檯面上 */
#endif
}`,FS=`
uniform sampler2D map; uniform vec3 uH[3]; uniform vec3 uE[3]; uniform vec3 uS[3]; uniform vec3 uD; uniform vec3 uRim; uniform float uO; uniform float uFade;
varying vec3 vNl; varying vec3 vG; varying vec3 vHd; uniform vec3 uKn[5];
varying vec2 vU; varying vec3 vC; varying vec3 vD; varying float vT; varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec2 vK; varying float vA;
vec3 gr(vec3 a,vec3 b,vec3 c,float t){ vec3 s=t<.5?mix(a,b,t*2.):mix(b,c,t*2.-1.); return pow(max(s,vec3(0.)),vec3(2.2)); }
void main(){
  vec4 t=texture2D(map,vU); float al=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.); if(al<.1) discard; if(vA<.995){ float q=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),cv=clamp(vA+(q-.5)*.25,0.,1.); if(vA<.02||cv<.13) discard; al*=cv; }
  float fw=clamp(fwidth(vT)*.9,.02,.5); vec3 cl=mix(vC,vD,smoothstep(.5-fw,.5+fw,vT)); float g=pow(t.r,.4545); vec3 c= vK.x<.5? t.rgb*cl : vK.x<1.5? gr(uH[0],uH[1],uH[2],g) : vK.x<2.5? gr(uE[0],uE[1],uE[2],g) : gr(uS[0],uS[1],uS[2],g);
  if(vHd.z>.02&&uO<=0.){ float f=smoothstep(.02,.45,vHd.z), kb=0., tn=0., tg=0.; vec2 q=vHd.xy; for(int i=0;i<4;i++){ vec2 a=uKn[i].xy, d=(q-a)/vec2(.0070,.0082); kb+=exp(-dot(d,d)); vec2 b=vec2(a.x*.30,.026), e=b-a; float h=clamp(dot(q-a,e)/dot(e,e),0.,1.), x=length(q-a-e*h); float w=smoothstep(.02,.16,h)*(1.-smoothstep(.40,1.,h)); tn+=exp(-x*x/3.6e-6)*w; tg+=exp(-x*x/2.6e-5)*w; }
    c*=mix(vec3(1.),vec3(1.02,.835,.82),min(kb,1.)*.62*f); c*=1.+(tn*.075-tg*.030)*f; } /* 指關節泛紅、手背的筋 */
  if(vHd.z!=0.&&uO<=0.) c*=mix(vec3(.66,.50,.56),vec3(1.),smoothstep(uKn[4].x-.001,uKn[4].x+.0095,vHd.y)); /* 袖口落在手腕上的影子 */
  vec3 n=normalize(vN+vec3(1e-5)), v=normalize(vV); float d=dot(n,uD), k=smoothstep(-.10,.06,d); vec3 L=mix(vL,vec3(dot(vL,vec3(.33))),.25);
  if(uO>0.){ c=mix(c*.20,vec3(.030,.018,.045),.45)*(L+.10); }
  else { vec3 sh=c*mix(vec3(.60,.52,.74),vec3(.74,.62,.72),clamp(c.r*1.2,0.,1.)); float r=pow(1.-clamp(dot(n,v),0.,1.),3.5); float hl=0.; if(vNl.z>.05){ vec2 q=vNl.xy; float e=pow(abs(q.x),2.6)+pow(abs(q.y),q.y>0.?2.4:2.0), w=max(fwidth(e),.02)*1.2, m=1.-smoothstep(1.-w,1.+w,e), in_=1.-smoothstep(.72,1.,e); vec3 nc=mix(c*vec3(1.02,.84,.86),vec3(1.,.90,.88),smoothstep(.45,.80,q.y)*.75); c=mix(c,mix(c*vec3(.86,.62,.62),nc,in_),m*smoothstep(.05,.35,vNl.z)); sh=mix(sh,c*.86,m); hl=m*in_*smoothstep(.34,.0,abs(q.x+.26))*smoothstep(1.,.2,abs(q.y+.1))*.16; } /* 指甲 */
    c=mix(mix(sh,c,k)*(L*1.0+.06)+uRim*r*(.30+.5*c)+c*vG+hl*L,vC*1.5,vK.y); }
  gl_FragColor=vec4(c*uFade,al);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,FS2=`
uniform sampler2D map; uniform sampler2D map2; uniform vec3 uP[21]; uniform vec3 uQ[21]; uniform vec4 uG[21]; uniform vec3 uD; uniform vec3 uRim; uniform float uO; uniform float uFade; uniform float uMir; uniform vec4 uTn; uniform vec3 uKn[5];
varying vec2 vS; varying vec3 vNl; varying vec3 vG; varying vec3 vHd; varying vec2 vU; varying vec3 vC; varying vec3 vD; varying float vT; varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec2 vK; varying float vA;
#ifdef V3
varying vec4 vE; varying float vEd;
#endif
void main(){
  vec3 t1=texture2D(map,vU).rgb, t2=texture2D(map2,vU).rgb, N=normalize(vN+vec3(1e-5)), V=normalize(vV), dp1=dFdx(-vV), dp2=dFdy(-vV); vec2 d1=dFdx(vU), d2=dFdy(vU); float K=vK.x, al=1.; int a=int(vS.x+.5), b=int(vS.y+.5);
  if(vA<.995){ float q=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),cv=clamp(vA+(q-.5)*.25,0.,1.); if(vA<.02||cv<.13) discard; al*=cv; }
  float lm=dot(vL,vec3(.3333)); vec3 L=mix(vL,vec3(lm),uTn.y)*pow(max(lm,.02),-uTn.z)*uTn.x; /* 館內的光只染一點色，角色本身保持乾淨明亮 */
  vec3 c; 
  if(K>4.5){ if(uO>0.) discard; al*=t2.b; if(al<.02) discard; c=pow(t1,vec3(2.2));
#ifdef V3
    if(K>5.5) c=mix(uQ[13]*.30,uQ[13]*.95,smoothstep(.02,.24,c.r)); /* 眉毛跟著頭髮的顏色 */
#endif
    c*=(vec3(dot(L,vec3(.3333)))*.55+L*.45); }
  else if(uO>0.){ if(K<1.5) a=0; vec3 s=uQ[a]; if(a==12&&t1.g>.5) s=uQ[13];
#ifdef V3
    if(K>.5&&K<1.5) s=mix(pow(t1,vec3(2.2))*.8,s,smoothstep(.25,.62,t1.g));
#endif
    c=(a==12||a==13?
#ifdef V3
      s*mix(.46,.34,t1.g):
#else
      s*mix(.30,.22,t1.g):
#endif
      s*s*.62+s*.10+vec3(.004,.002,.008))*(L*.9+.08); }
  else {
    vec3 n=N, B=vec3(0.,-1.,0.);
    if(K>.5&&uMir<.5){ vec3 x2=cross(dp2,N), x1=cross(N,dp1), T=x2*d1.x+x1*d2.x; B=x2*d1.y+x1*d2.y; T*=inversesqrt(max(dot(T,T),1e-24)); B*=inversesqrt(max(dot(B,B),1e-24)); vec2 s=(t2.xy*255.-127.5)/127.5; n=normalize(N+T*s.x+B*s.y); }
    float ao=K<.5?1.:t2.b;
#ifdef V3
    if(K>.5) ao*=1.-vE.x;
#endif
    vec4 g=uG[a]; vec3 cA, cS; bool sk=K<.5;
#ifdef V3
    if(K>.5&&K<1.5){ cA=pow(t1,vec3(2.2)); cS=cA*uQ[0]/max(uP[0],vec3(.01)); sk=true; } else
#endif
    if(K<.5){ cA=pow(t1,vec3(2.2))*uP[20]; 
      if(vHd.z>.02){ float f=smoothstep(.02,.45,vHd.z), kb=0., tn=0., tg=0.; vec2 q=vHd.xy; for(int i=0;i<4;i++){ vec2 a_=uKn[i].xy, d=(q-a_)/vec2(.0070,.0082); kb+=exp(-dot(d,d)); vec2 b_=vec2(a_.x*.30,.026), e=b_-a_; float h=clamp(dot(q-a_,e)/dot(e,e),0.,1.), x=length(q-a_-e*h); float w=smoothstep(.02,.16,h)*(1.-smoothstep(.40,1.,h)); tn+=exp(-x*x/3.6e-6)*w; tg+=exp(-x*x/2.6e-5)*w; }
        cA*=mix(vec3(1.),vec3(1.02,.835,.82),min(kb,1.)*.62*f); cA*=1.+(tn*.075-tg*.030)*f; }
      if(vHd.z!=0.) cA*=mix(vec3(.70,.54,.56),vec3(1.),smoothstep(uKn[4].x-.001,uKn[4].x+.0095,vHd.y));
      cS=cA*uQ[0]/max(uP[0],vec3(.01)); }
    else { float m=t1.r*1.25, mx_=t1.g;
#ifdef V3
      if(a==12){ mx_=smoothstep(.22,.80,vE.y+(t1.r-.8)*.8); m*=1.-.17*smoothstep(.35,1.,vEd); mx_=min(1.,mx_+.16*smoothstep(.5,1.,vEd)); }
#endif
      cA=mix(uP[a],uP[b],mx_)*m; cS=mix(uQ[a],uQ[b],mx_)*m; }
    float sh=(dot(n,uD)*.5+.5)*mix(a==12||a==13?.84:.42,1.,smoothstep(.26,.74,ao)), w=clamp(fwidth(sh)*.8,.006,.05)+g.w, lit=smoothstep(.47-w,.47+w,sh), deep=smoothstep(.12,.46,ao);
    if(K<.5&&vNl.z>.05){ vec2 q=vNl.xy; float e=pow(abs(q.x),2.6)+pow(abs(q.y),q.y>0.?2.4:2.0), w2=max(fwidth(e),.02)*1.2, m=1.-smoothstep(1.-w2,1.+w2,e), in_=1.-smoothstep(.72,1.,e); vec3 nc=mix(cA*vec3(1.02,.84,.86),vec3(1.,.90,.88),smoothstep(.45,.80,q.y)*.75); cA=mix(cA,mix(cA*vec3(.86,.62,.62),nc,in_),m*smoothstep(.05,.35,vNl.z)); cS=mix(cS,cA*.86,m); cA+=m*in_*smoothstep(.34,.0,abs(q.x+.26))*smoothstep(1.,.2,abs(q.y+.1))*.16; } /* 指甲 */
    c=mix(cS*mix(vec3(.70,.66,.76),vec3(1.),deep),cA,lit);
    if(a==0||sk) c+=cA*vec3(.20,.035,.0)*(4.*lit*(1.-lit)); /* 皮膚：明暗交界透一點紅 */
    vec3 H=normalize(uD+V); float gl=K<.5?0.:t1.b;
#ifdef V3
    if(a==12){ float r=abs(vE.z*3.+(t1.b-.5)*1.5); gl=vE.w*(1.-smoothstep(.50,.92,r)); }
#endif
    if(a==12){ vec3 Hh=normalize(vec3(V.x,V.y+.55,V.z)); float s=gl*smoothstep(-.10,.30,dot(N,Hh))*mix(.50,1.,lit); 
#ifdef V3
      c=mix(c,mix(cA*1.10,vec3(1.),.54),s*.92); }
#else
      c=mix(c,mix(cA*1.15,vec3(1.),.66),s*.92); }
#endif
    /* 頭髮那圈亮光：位置照設計圖，背光時變淡 */
    else if(g.x>0.){ float s=pow(max(dot(n,H),0.),g.y); s=smoothstep(.32,.52,s); c=mix(c,mix(cA,vec3(1.),.85),s*g.x*gl*mix(.3,1.,lit)); }
    float f=1.-max(dot(n,V),0.), rm=smoothstep(.60,.74,1.-max(dot(N,V),0.))*smoothstep(-.15,.45,dot(N,normalize(uD+vec3(0.,.35,-.25))))*smoothstep(.25,.6,ao);
    c=c*L+(cA*.55+.10)*uRim*rm*g.z*(sk?.45:1.)+cA*vG+(a==0?.0:.03)*cA*f*f*L;
    if(vK.y>.5){ c=uP[18]*mix(.95,1.25,f)*t1.r*1.25;
#ifdef V3
      c*=mix(vec3(.42,.62,.78),vec3(1.06),smoothstep(-.55,.25,N.y)); c+=vec3(.22)*smoothstep(.55,.75,N.y);
#endif
    }
  }
  c*=uFade; float mx=max(c.r,max(c.g,c.b)); if(mx>.92) c=mix(c,vec3(mx),smoothstep(.92,1.8,mx)*.35); gl_FragColor=vec4(min(c,1.),al);
  #include <colorspace_fragment>
}`,RES=null,i162=s=>new Int16Array(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);async function loadActors(json2,prog=()=>{},only=[0,1,2]){if(RES)return RES;let R={st:[],mv:{}},n2=1+only.length,done2=0,mv=json2("moves.json").then(m=>{for(let k in m)R.mv[k]={n:m[k].n,fps:m[k].fps,q:Float32Array.from(i162(m[k].q),v=>v/32767),d:Float32Array.from(i162(m[k].d),v=>v/32767)};prog(++done2/n2)});return await Promise.all([mv,...only.map(async i19=>{let{h:h2,b,t,t2}=await json2(`a${i19}.json`),B2=Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,nv=h2.nv,O=h2.o,A2=(a2,s,nn2)=>new Ee(a2,s,nn2),at={position:new ii(new Oi(new Uint16Array(B2,O[0],nv*4),4),3,0,!0),uv:A2(new Uint16Array(B2,O[2],nv*2),2,!0),bi:A2(new Uint8Array(B2,O[3],nv*4),4),bw:A2(new Uint8Array(B2,O[4],nv*4),4,!0),sl:A2(new Uint8Array(B2,O[5],nv*4),4)},nr2=new Int8Array(nv*4),n0=new Int8Array(B2,O[1],nv*4),p0=new Uint16Array(B2,O[0],nv*4);for(let v=0;v<nv;v++)nr2[v*4]=n0[v*4],nr2[v*4+1]=n0[v*4+1],nr2[v*4+2]=n0[v*4+2],nr2[v*4+3]=Math.round(p0[v*4+3]/65535*127);at.nw=A2(nr2,4,!0);for(let[k,o]of[["mo0",O[6]],["mo1",O[7]]]){let m=new Int8Array(nv*4);m.set(new Int8Array(B2,o,h2.nf*4)),at[k]=new ii(new Oi(m,4),3,0,!0)}cuff(h2,B2,O,nv);let ix=new Uint16Array(B2,O[8]),G2=h2.l.map(([s,c])=>{let g=new ye;for(let k in at)g.setAttribute(k,at[k]);return g.setIndex(A2(ix.slice(s,s+c),1)),g.boundingSphere=new wn(new F2(0,h2.h/2,0),h2.h*.72),g.boundingBox=new on(new F2(-.8,0,-.8),new F2(.8,h2.h,.8)),g}),pic=async(t3,lin_)=>{let tx3=new we,im2=new Image;return await new Promise((ok,no2)=>{im2.onload=ok,im2.onerror=()=>no2(Error("造型圖載不進來")),im2.src="data:image/webp;base64,"+t3}),tx3.image=im2,tx3.flipY=!1,tx3.colorSpace=lin_?gn:ze,tx3.generateMipmaps=!0,tx3.minFilter=Rn,tx3.anisotropy=4,tx3.needsUpdate=!0,tx3},tx2=await pic(t,h2.v>=2),tx22=t2?await pic(t2,!0):null,J=h2.J,X=h2.x,r={h:h2,G:G2,tx:tx2,tx2:tx22,v2:h2.v>=2,v3:h2.v===3,fix:h2.fix||null,J,B:B2,O,nv,ix,hip:J[0][1],eye:(J[4][1]+X.leftEye[1])/2+.02,eyeY:X.leftEye[1],hands:[],body:h2.v>=2?BODY2:BODY[i19],al:J.map((p,j)=>j===6||j===10?(h2.v>=2?BODY2:BODY[i19]).up:j===7||j===11?(h2.v>=2?BODY2:BODY[i19]).fo:1),ad:J.map((p,j)=>isArm(j)?nz(sub(J[j+1],p)):null)};if(h2.v===3){let[f0,nf2]=h2.mf,M=h2.mn.length,D3=new Int8Array(B2,O[9],nf2*M*3),Hh2=Math.ceil(nf2/1024),F3=new Float32Array(1024*Hh2*M*4);for(let v=0;v<nf2;v++)for(let m=0;m<M;m++)for(let k=0;k<3;k++)F3[(m*Hh2*1024+v)*4+k]=D3[(v*M+m)*3+k]/127*h2.ms3[m];let x=new Bi(F3,1024,Hh2*M,qe,Xe);x.needsUpdate=!0,r.mt=x,r.mi=new wt(f0,nf2),r.nm=M,r.mk=Object.fromEntries(h2.mn.map((n3,i20)=>[n3,i20]))}for(let s=0;s<2;s++){let w=8+s*4,f=19+s*10,S2=s?"right":"left",fw=nz(sub(J[f+4],J[w])),sd2=nz(sub(J[f+2],J[f+8])),up2=nz(cross(fw,sd2));s&&(up2=up2.map(v=>-v)),up2[1]<0&&(up2=up2.map(v=>-v)),r.hands.push({w,f,fw,up:up2,sd:nz(add(sd2,fw,-dot(sd2,fw))),ua:sub(J[w-1],J[w-2]),fa:sub(J[w],J[w-1]),fg:FN.map((nm2,k)=>{let a2=J[f+k*2],b2=J[f+k*2+1],d=X[S2+nm2+"Distal"]||b2,dir=nz(sub(d,b2)),tip=add(d,dir,k?.017:.02);return{a:a2,b:b2,tip,la:len(sub(b2,a2)),lb:len(sub(tip,b2)),da:nz(sub(b2,a2)),db:nz(sub(tip,b2))}})})}R.st[i19]=r,prog(++done2/n2)})]),RES=R}var prep=i19=>{RES?.st[i19]&&fine(RES.st[i19])},wAt=(h2,s)=>{let J=h2.J,w=J[s?12:8],k=J[(s?29:19)+4],fw=nz(sub(k,w));return{w,fw,ln:len(sub(k,w))}};function cuff(h2,B2,O,nv){let p=new Uint16Array(B2,O[0],nv*4),bi2=new Uint8Array(B2,O[3],nv*4),bw=new Uint8Array(B2,O[4],nv*4),sl2=new Uint8Array(B2,O[5],nv*4),lo2=h2.lo,sc2=h2.sc;if(!h2.cuffed){h2.cuffed=1;for(let s of[0,1]){let{w,fw}=wAt(h2,s),f=s?11:7,q2=s?12:8,ed2=-1;for(let v=0;v<nv;v++){let a2=0,b=0,ia2=-1,fr3=-1;for(let k=0;k<4;k++){let j=bi2[v*4+k],x=bw[v*4+k];if(!x){fr3=k;continue}j===f?(a2+=x,ia2=k):(j===q2||j>18+s*10&&j<29+s*10)&&(b+=x)}if(a2+b<128)continue;let P3=[0,1,2].map(k=>p[v*4+k]/65535*sc2+lo2[k]),d=sub(P3,w),t=dot(d,fw);if(sl2[v*4]){let x=cl2((t+.11)/.102,0,1),up2=.026*x*x*(3-2*x);if(up2>0){t-=up2;for(let k=0;k<3;k++)p[v*4+k]=Math.round((P3[k]-fw[k]*up2-lo2[k])/sc2*65535)}t>-.03&&(ed2=Math.max(ed2,t))}else if(t<.016){let g=.13*cl2((.016-t)/.012,0,1);for(let k=0;k<3;k++)p[v*4+k]=Math.round((P3[k]-(d[k]-fw[k]*t)*g-lo2[k])/sc2*65535)}if(sl2[v*4]&&ia2>=0){let mv=Math.round(bw[v*4+ia2]*cl2((t+.004)/.03,0,1));mv&&fr3>=0&&(bw[v*4+ia2]-=mv,bi2[v*4+fr3]=q2,bw[v*4+fr3]=mv)}}h2.edge=ed2}}}function fine(R){if(R.fine)return R.fine;let{h:h2,B:B2,O,nv,ix}=R,[s0,n0]=h2.l[0],p0=new Uint16Array(B2,O[0],nv*4),nr2=new Int8Array(B2,O[1],nv*4),uv=new Uint16Array(B2,O[2],nv*2),bi2=new Uint8Array(B2,O[3],nv*4),bw=new Uint8Array(B2,O[4],nv*4),sl2=new Uint8Array(B2,O[5],nv*4),id2=new Map,V=[],F3=[],isA=j=>j>18||j===7||j===8||j===11||j===12,ex=[Math.abs(h2.J[7][0]),Math.abs(h2.J[8][0])],cutx=ex[0]-(ex[1]-ex[0])*.1,NU=h2.nu||[[.5255,.533,.6255,.6335],[.235,.294]],fwd=sub(h2.J[8],h2.J[7]),fl2=dot(fwd,fwd),alongA=v=>dot(sub([Math.abs(p0[v*4]/65535*h2.sc+h2.lo[0]),p0[v*4+1]/65535*h2.sc+h2.lo[1],p0[v*4+2]/65535*h2.sc+h2.lo[2]],h2.J[7]),fwd)/fl2,isN=v=>{let x=uv[v*2]/65535,y=uv[v*2+1]/65535;return!sl2[v*4]&&y>NU[1][0]&&y<NU[1][1]&&(x>NU[0][0]&&x<NU[0][1]||x>NU[0][2]&&x<NU[0][3])},NL=R.hands.map(H=>H.fg.map(()=>[1,-1,9])),dorsal=R.hands.map(H=>H.fg.map((f,k)=>{let u0=k?H.up:nz(add(add([0,0,0],H.up,.55),H.sd,.85)),d=nz(add(u0,f.db,-dot(u0,f.db)));return{d,l:cross(f.db,d)}})),aw=v=>{let a2=0;for(let k=0;k<4;k++)isA(bi2[v*4+k])&&(a2+=bw[v*4+k]);return a2},get=v=>{let i19=id2.get(v);if(i19!==void 0)return i19;let w={};for(let k=0;k<4;k++)bw[v*4+k]&&(w[bi2[v*4+k]]=(w[bi2[v*4+k]]||0)+bw[v*4+k]/255);return i19=V.length,id2.set(v,i19),V.push({p:[0,1,2].map(k=>p0[v*4+k]/65535*h2.sc+h2.lo[k]),n:nz([nr2[v*4],nr2[v*4+1],nr2[v*4+2]]),u:[uv[v*2]/65535,uv[v*2+1]/65535],w,s:[sl2[v*4],sl2[v*4+1],sl2[v*4+2],sl2[v*4+3]]}),i19};for(let i19=s0;i19<s0+n0;i19+=3){let t=[ix[i19],ix[i19+1],ix[i19+2]];if(!(Math.max(...t.map(aw))<90||(h2.v>=2?Math.max(...t.map(alongA))<-.1:Math.max(...t.map(v=>Math.abs(p0[v*4]/65535*h2.sc+h2.lo[0])))<cutx))){if(t.every(isN)){for(let v of t){let P4=[0,1,2].map(k=>p0[v*4+k]/65535*h2.sc+h2.lo[k]);R.hands.forEach((H,q2)=>H.fg.forEach((f,k)=>{let j=H.f+k*2+1,w=0;for(let z=0;z<4;z++)bi2[v*4+z]===j&&(w+=bw[v*4+z]);if(w<150)return;let e=sub(P4,f.b),y=dot(e,f.db)/f.lb,x=dot(e,dorsal[q2][k].l),r=NL[q2][k];r[0]=Math.min(r[0],x),r[1]=Math.max(r[1],x),r[2]=Math.min(r[2],y)}))}continue}F3.push(t.map(get))}}let E=new Map,G2=[],mid=(a2,b)=>{let key=a2<b?a2*65536+b:b*65536+a2,i19=E.get(key);if(i19!==void 0)return i19;let A3=V[a2],C=V[b],m=lerp(A3.p,C.p,.5),pa2=add(m,A3.n,-dot(sub(m,A3.p),A3.n)),pb=add(m,C.n,-dot(sub(m,C.p),C.n)),k=dot(A3.n,C.n)<.2?0:A3.s[0]?.45:.72,w={};for(let o of[A3.w,C.w])for(let j in o)w[j]=(w[j]||0)+o[j]/2;let same2=A3.s[0]===C.s[0]&&A3.s[1]===C.s[1];return i19=V.length,E.set(key,i19),V.push({p:lerp(m,lerp(pa2,pb,.5),k),n:nz(add(A3.n,C.n)),u:[(A3.u[0]+C.u[0])/2,(A3.u[1]+C.u[1])/2],w,s:same2?[A3.s[0],A3.s[1],(A3.s[2]+C.s[2])/2,A3.s[3]]:A3.s}),i19};for(let[a2,b,c]of F3){let x=mid(a2,b),y=mid(b,c),z=mid(c,a2);G2.push(a2,x,z,x,b,y,z,y,c,x,y,z)}let own=v=>{if(v.s[0])return null;let j=0,m=0;for(let x in v.w)v.w[x]>m&&(m=v.w[x],j=+x);if(j<19)return null;let q2=j>28?1:0,k=j-19-q2*10>>1,d=j-19&1;return{q:q2,k,f:R.hands[q2].fg[k],d:d&&m>=.6}};{let T0=new Map,id_=new Map,P_=[],N_=[],K_=[],A_=[];V.forEach((v,i19)=>{let o=own(v);if(!o||!o.d)return;let f=o.f,y=dot(sub(v.p,f.b),f.db)/f.lb;if(y<.72)return;let q2=(Math.round(v.p[0]*2e4)+32768)*4294967296+(Math.round(v.p[1]*2e4)+32768)*65536+Math.round(v.p[2]*2e4)+32768,g2=id_.get(q2);g2===void 0&&(id_.set(q2,g2=P_.length),P_.push(v.p),N_.push(v.n),K_.push(cl2((y-.76)/.14,0,1)),A_.push(new Set)),T0.set(i19,g2)});for(let i19=0;i19<G2.length;i19+=3){let t=[T0.get(G2[i19]),T0.get(G2[i19+1]),T0.get(G2[i19+2])];for(let a2=0;a2<3;a2++)for(let b=0;b<3;b++)t[a2]!==void 0&&t[b]!==void 0&&t[a2]!==t[b]&&A_[t[a2]].add(t[b])}for(let r=0;r<6;r++){let q2=P_.map((x,i19)=>{let m=[0,0,0],c=0;for(let j of A_[i19])m=add(m,P_[j]),c++;return c>2?lerp(x,m.map(v=>v/c),.55*K_[i19]):x}),o=N_.map((x,i19)=>{let m=x;for(let j of A_[i19])m=add(m,N_[j],.5*K_[i19]);return nz(m)});for(let i19=0;i19<q2.length;i19++)P_[i19]=q2[i19],N_[i19]=o[i19]}for(let[i19,g2]of T0)V[i19].p=P_[g2],V[i19].n=N_[g2]}let n2=V.length,P3=new Float32Array(n2*3),N=new Float32Array(n2*4),U=new Float32Array(n2*2),I=new Uint8Array(n2*4),W=new Uint8Array(n2*4),S2=new Uint8Array(n2*4),L2=new Float32Array(n2*3),D3=new Float32Array(n2*3),OW=V.map(own),ST2=R.hands.map(H=>H.fg.map(()=>[1,-1,0]));V.forEach((v,i19)=>{let o=OW[i19];if(!o||!o.d)return;let{q:q2,k,f}=o,e=sub(v.p,f.b),t=dot(e,f.db)/f.lb,x=dot(e,dorsal[q2][k].l),z=ST2[q2][k];z[2]=Math.max(z[2],t),t>.25&&t<.85&&(z[0]=Math.min(z[0],x),z[1]=Math.max(z[1],x))});let wd2=R.hands.map((H,q2)=>H.fg.map((f,k)=>{let[a2,b,y1]=ST2[q2][k],r=NL[q2][k],up2=.14,y0=r[2]-up2,ye2=y1-up2;return{c:(r[0]+r[1])/2,w:Math.max((r[1]-r[0])*.6,(b-a2)*.32),m:(y0+ye2)/2,l:(ye2-y0)/2}}));V.forEach((v,i19)=>{for(let k=0;k<3;k++)P3[i19*3+k]=(v.p[k]-h2.lo[k])/h2.sc;N.set(v.n,i19*4),U.set(v.u,i19*2);let w=Object.entries(v.w).sort((a2,b)=>b[1]-a2[1]).slice(0,4),t=w.reduce((a2,x)=>a2+x[1],0),r=255;if(w.forEach(([j,x],k)=>{I[i19*4+k]=+j;let y=k===w.length-1?r:Math.round(x/t*255);W[i19*4+k]=y,r-=y}),S2.set(v.s.map(Math.round),i19*4),!v.s[0]){let H=R.hands[v.p[0]*h2.J[8][0]>0?0:1],e=sub(v.p,h2.J[H.w]);D3[i19*3]=dot(e,H.sd),D3[i19*3+1]=dot(e,H.fw),D3[i19*3+2]=dot(v.n,H.up)||1e-4}if(L2[i19*3+1]=-9,OW[i19]){let{q:q2,k,f}=OW[i19],e=sub(v.p,f.b),D4=dorsal[q2][k],g2=wd2[q2][k];L2[i19*3]=(dot(e,D4.l)-g2.c)/g2.w,L2[i19*3+1]=(dot(e,f.db)/f.lb-g2.m)/g2.l,L2[i19*3+2]=dot(v.n,D4.d)}});let g=new ye,A2=(a2,k,z)=>new Ee(a2,k,z);return g.setAttribute("position",A2(P3,3)),g.setAttribute("nw",A2(N,4)),g.setAttribute("uv",A2(U,2)),g.setAttribute("bi",A2(I,4)),g.setAttribute("bw",A2(W,4,!0)),g.setAttribute("sl",A2(S2,4)),g.setAttribute("nl",A2(L2,3)),g.setAttribute("hd",A2(D3,3)),g.setIndex(A2(n2>65535?Uint32Array.from(G2):Uint16Array.from(G2),1)),g.boundingSphere=R.G[0].boundingSphere,g.boundingBox=R.G[0].boundingBox,R.fine=g}function shadowOf(P3,box2,light){return P3.shm||=new Ce(fine(P3.S),new ue({uniforms:{...P3.u,uInv:{value:new se},uSB:{value:box2},uSL:{value:light}},defines:P3.S.v3?{SHADOW:1,V2:1,V3:1,NM:P3.S.nm}:P3.S.v2?{SHADOW:1,V2:1}:{SHADOW:1},vertexShader:VS,fragmentShader:"varying float vA; varying float vH; void main(){ gl_FragColor=vec4(vA*(1.-.8*smoothstep(.0,.15,vH)),0.,0.,1.); }",side:ln,depthTest:!1,depthWrite:!1,transparent:!0,blending:No,blendEquation:104,blendSrc:Fo,blendDst:Fo}))}var blank=()=>new F2;function newActor(av){let[st3,h2,t,b,a2]=avDec(av),S2=RES.st[st3],pv=()=>new F2(0,Math.abs(S2.J[7][0]),Math.abs(S2.J[8][0])-Math.abs(S2.J[7][0])),u={uB:{value:Array.from({length:117},()=>new le)},uP:{value:Array.from({length:21},blank)},uLo:{value:new le(...S2.h.lo,S2.h.sc)},uM:{value:new le},uSw:{value:blank()},uAC:{value:Array.from({length:6},()=>new F2(.4,.4,.4))},uO:{value:0},uMir:{value:0},uGain:{value:1.5},map:{value:S2.tx},uH:{value:[0,0,0].map(blank)},uE:{value:[0,0,0].map(blank)},uS:{value:[0,0,0].map(blank)},uD:{value:new F2(.35,.55,.75)},uRim:{value:new F2(.3,.3,.4)},uFade:{value:1},uPov:{value:pv()},uKL:{value:Array.from({length:8},()=>new le)},uKM:{value:new le},uKn:{value:[1,2,3,4].map(k=>{let H=S2.hands[0],e=sub(H.fg[k].a,S2.J[H.w]);return new F2(dot(e,H.sd),dot(e,H.fw),0)}).concat(new F2(S2.h.edge,0,0))}};if(S2.v2){let d=sub(S2.J[8],S2.J[7]);Object.assign(u,{map2:{value:S2.tx2},uQ:{value:Array.from({length:21},blank)},uG:{value:Array.from({length:21},()=>new le)},uFx:{value:new le},uTn:{value:new le(S2.v3?1.24:1.12,S2.v3?.62:.55,.58,0)},uPa:{value:new F2(...S2.J[7])},uPb:{value:new F2(...d).multiplyScalar(1/dot(d,d))}}),S2.v3&&Object.assign(u,{uMt:{value:S2.mt},uMi:{value:S2.mi},uMw:{value:new Array(S2.nm).fill(0)}})}let mk3=(o,side)=>{let m=new ue({uniforms:o,vertexShader:VS,fragmentShader:S2.v2?FS2:FS,side,defines:S2.v3?{V2:1,V3:1,NM:S2.nm}:S2.v2?{V2:1}:{},toneMapped:!S2.v2});return S2.v2&&disp(m),m.alphaToCoverage=!S2.v2,Object.assign(m,{blending:5,blendSrc:S2.v2?204:201,blendDst:S2.v2?205:200,blendSrcAlpha:201,blendDstAlpha:205}),m},m0=mk3(u,Cn),m1=mk3({...u,uO:{value:S2.v2?.00115:.0016},uPov:{value:pv()}},De),mr2=mk3({...u,uMir:{value:1},uFade:{value:.8},uPov:{value:pv()}},De),P3={av,st:st3,S:S2,u,mesh:new Ce(S2.G[1],m0),line:new Ce(S2.G[1],m1),mir:new Ce(S2.G[2],mr2),Q:Array.from({length:39},()=>[0,0,0,1]),X:Array.from({length:39},()=>[0,0,0]),ph:Math.random()*9,bl:1+Math.random()*3,fg:[0,1].map(()=>FN.map(()=>({p:0,t:null}))),wr:[null,null],sig:0,spin:0,hit:0,smile:0,sw:[0,0,0],sv:[0,0,0],look:null};return u.uM.value.set(0,0,0,0),P3.line.renderOrder=0,dress(P3,av),P3}function dress(P3,av){if(P3.S.v2)return dress2(P3,av);let[st3,h2,t,b,a2]=avDec(av),p=P3.u.uP.value,set=(i19,c)=>p[i19].set(...c),W=lin("#ffffff"),tc3=lin(TOP[t]),bc2=lin(BOT[b]),ac2=lin(ACC[a2][0]),gl2=lin(ACC[a2][1]);P3.av=av,set(0,W),set(1,tc3),set(2,mul(tc3,.8)),set(3,mul(tc3,.7)),set(4,mul(tc3,.78)),set(5,st3===2?W:ac2),set(6,bc2),set(7,mul(bc2,.82)),set(8,mul(bc2,.9)),set(9,mul(bc2,.74)),set(10,mul(W,.95)),set(11,ac2),set(12,mul(W,.93)),set(13,W),set(14,st3===1?lin("#2a2e3d"):ac2),set(15,W),set(16,st3===1?lin("#23262f"):st3===2?ac2:W),set(17,st3===2?W:ac2),set(18,gl2),set(19,lin("#3a2f31"));let hd2=lin(HAIR[h2][0]),hm3=lin(HAIR[h2][1]);set(20,hd2.map((v,i19)=>v*.75+hm3[i19]*.25)),HAIR[h2].forEach((c,i19)=>P3.u.uH.value[i19].copy(srgb(c))),EYE[(st3+(h2>2?h2:0))%3].forEach((c,i19)=>P3.u.uE.value[i19].copy(srgb(c)));let s=srgb(BOT[b]);P3.u.uS.value[0].copy(s).multiplyScalar(.52),P3.u.uS.value[1].copy(s),P3.u.uS.value[2].copy(s).lerp(new F2(1,1,1),.38)}var HAIR2=[["#d3cbf8","#a294e6","#8a78e0","#5b4cc0"],["#7fd0d6","#3f9fb0","#2f8aa0","#175a72"],["#ffb488","#ea7a56","#dd5e3c","#a13a24"],["#ffb9d2","#ec7fa6","#de5b8c","#a2345f"],["#6a6274","#463f52","#3a3346","#221d2c"],["#ffe39a","#e6b252","#d79a34","#96651a"],["#9fdcb6","#5cb287","#3f9a70","#226848"],["#eef1f6","#b9bfcf","#a6aec2","#747c94"]],TOP2=[["#f8f1ea","#c3b3bf"],["#ffd970","#dd9b45"],["#3b4054","#23263a"],["#ffb3cd","#d97a9f"],["#9cc8f5","#5f8fd0"],["#4f9079","#2f5f5a"],["#ee6d64","#ac3a48"],["#c9b6f5","#8f78cc"]],BOT2=[["#3a68d2","#22409a"],["#e2d1b0","#b0946f"],["#7f5f95","#533a6c"],["#3b3e4e","#23253a"],["#7f8f58","#505f3a"],["#a34460","#6b2744"],["#6f94c8","#41639c"],["#adb3c0","#7a8098"]],ACC2=[["#ffbb9f","#e28d77","#4fe9f5"],["#6fe0d0","#33a59f","#8dfff0"],["#ff7fa3","#cc4a78","#ffe071"],["#b49bff","#7a5fd0","#e0d2ff"],["#ffd95e","#dc9e33","#fff3b0"],["#7cbcff","#4680d0","#b0e2ff"],["#f0736a","#b03c4a","#ffae8f"],["#454a5e","#262a3c","#ffffff"]],PAL2={hair:HAIR2.map(h2=>h2[0]),top:TOP2.map(c=>c[0]),bot:BOT2.map(c=>c[0]),acc:ACC2.map(c=>c[0])},MAT={0:[0,1,.55,.012],1:[0,1,.3,.022],2:[0,1,.25,.022],3:[.25,24,.4,.01],4:[.18,18,.4,.014],5:[0,1,.2,.01],6:[.1,10,.5,.02],7:[.35,30,.55,.008],8:[.35,30,.55,.008],9:[.9,46,.7,.006],10:[.45,16,.5,.02],12:[0,1,.34,.012],13:[0,1,.5,.012],14:[0,1,.5,.012],17:[.1,20,.4,.01],18:[.6,40,.4,.01]};function dress2(P3,av){let[,h2,t,b,a2]=avDec(av),p=P3.u.uP.value,q2=P3.u.uQ.value,g=P3.u.uG.value,set=(i19,x,y)=>{p[i19].set(...lin(x)),q2[i19].set(...lin(y))},H=HAIR2[h2],C=ACC2[a2],m2=(x,k)=>"#"+[1,3,5].map(i19=>Math.round(parseInt(x.slice(i19,i19+2),16)*k).toString(16).padStart(2,"0")).join("");P3.av=av;for(let i19=0;i19<21;i19++){let m=MAT[i19]||MAT[1];g[i19].set(...m)}set(0,"#ffeadd","#f2bcab"),set(14,"#ffb8a9","#e8978a"),set(1,...TOP2[t]),set(2,m2(TOP2[t][0],.87),m2(TOP2[t][1],.82)),set(3,C[0],C[1]),set(4,...BOT2[b]),set(5,m2(BOT2[b][1],.82),m2(BOT2[b][1],.55)),set(6,"#66494a","#3d2a33"),set(7,"#fdfcff","#b9b3cc"),set(8,C[0],C[1]),set(9,"#ffffff","#bdb8d0"),set(10,C[0],C[1]),set(18,C[2],C[2]),set(12,H[0],H[1]),set(13,H[2],H[3]),set(17,"#f4f2fa","#aaa4c0"),p[20].set(1.08,1.46,1.62)}var samp=(c,t,j,out)=>{let f=t*c.fps%c.n,i19=f|0,k=(i19+1)%c.n,u=f-i19,a2=(i19*19+j)*4,b=(k*19+j)*4,q2=c.q;return ql2([q2[a2],q2[a2+1],q2[a2+2],q2[a2+3]],[q2[b],q2[b+1],q2[b+2],q2[b+3]],u)},off=(c,t)=>{let f=t*c.fps%c.n,i19=(f|0)*3,k=((f|0)+1)%c.n*3,u=f-(f|0),d=c.d;return[d[i19]+(d[k]-d[i19])*u,d[i19+1]+(d[k+1]-d[i19+1])*u,d[i19+2]+(d[k+2]-d[i19+2])*u]};function pose(P3,o){let{S:S2,Q,X}=P3,J=S2.J,dt=o.dt,cw=RES.mv[P3.st===1?"walkm":"walkf"],ci2=RES.mv[P3.st===1?"idlem":"idlef"],w=o.w,k=1-Math.exp(-dt*12),arm=o.arm||0;P3.hk=1+(HK-1)*arm;for(let j=0;j<19;j++){let a2=w<.999?samp(ci2,o.it,j):null,b=w>.001?samp(cw,o.wt,j):null;if(Q[j]=a2&&b?ql2(a2,b,w):a2||b,o.still){let e=o.still[j];if(Q[j]=[0,0,0,1],e)for(let[k2,x]of[[0,[1,0,0]],[1,[0,1,0]],[2,[0,0,1]]])e[k2]&&(Q[j]=qm2(qa2(...x,e[k2]),Q[j]))}}let d0=off(ci2,o.it),d1=off(cw,o.wt),hs2=S2.hip,sway=P3.beat||0;if(X[0]=[J[0][0]+(d0[0]*(1-w)+d1[0]*w)*hs2+Math.sin(o.it*1.7)*.006*arm,J[0][1]+(d0[1]*(1-w)+d1[1]*w)*hs2-arm*(.012+.01*sway),J[0][2]+(d0[2]*(1-w)+d1[2]*w)*hs2-arm*.02],arm>.01){let B3=S2.body,m=o.play?.side===2?-1:1,sz2=P3.sc?.z||0,L2=[.02,.09,.16,.08,.02],tw2=Math.sin(o.it*1.7)*.012,lg=len(sub(J[14],J[13]))+len(sub(J[15],J[14])),kb=Math.acos(cl2(1-(B3.cr+.006*sway)/lg,.5,1));X[0]=[X[0][0]+(m*B3.bx+Math.sin(o.it*.9)*.004)*arm,X[0][1]-B3.cr*arm,X[0][2]+(B3.bz+.012*sz2)*arm];for(let j=0;j<5;j++)Q[j]=qm2(ql2([0,0,0,1],qa2(1,0,0,L2[j]*B3.ln+.012*sway+(j===1||j===2?.035*sz2:0)),arm),Q[j]);for(let j of[5,9])Q[j]=qm2(qa2(1,0,0,L2[2]*B3.ln*arm),Q[j]);for(let[j,e]of[[13,1],[16,-1]])Q[j]=ql2(Q[j],turn(sub(J[j+1],J[j]),[0,0,1],[e*.19,-Math.cos(kb),Math.sin(kb)],[0,0,1]),arm*.92),Q[j+1]=ql2(Q[j+1],turn(sub(J[j+2],J[j+1]),[0,0,1],[e*.15,-Math.cos(kb),-Math.sin(kb)],[0,0,1]),arm*.92),Q[j+2]=ql2(Q[j+2],qa2(0,1,0,e*.22),arm);Q[0]=qm2(qa2(0,1,0,(tw2-m*(.05-.1*sz2))*arm),Q[0])}if(S2.fix&&!o.still)for(let j in S2.fix)Q[j]=qm2(Q[j],S2.fix[j]);if(fk(P3,0,5),o.look){let h2=X[4],d=sub(o.look,[h2[0],h2[1]+.07,h2[2]]),yaw=cl2(Math.atan2(d[0],d[2]),-1.05,1.05),pit=cl2(Math.atan2(-d[1],Math.hypot(d[0],d[2])),-.45,.55),q2=qm2(qa2(0,1,0,yaw),qa2(1,0,0,pit));P3.hq=P3.hq?ql2(P3.hq,q2,1-Math.exp(-dt*7)):q2;let m=.82;Q[3]=ql2(Q[3],ql2([0,0,0,1],P3.hq,.45),m*.8),Q[4]=ql2(Q[4],P3.hq,m),fk(P3,3,5)}else P3.hq=null;if(!o.still)for(let[u,s]of[[6,1],[10,-1]]){let q2=qa2(0,0,1,s*(S2.v2?.16:.085));for(let i19=0;i19<3;i19++)Q[u+i19]=qm2(q2,Q[u+i19])}fk(P3,5,19);for(let h2=0;h2<2;h2++){let H=S2.hands[h2],qh2=Q[H.w];for(let f=0;f<5;f++){let c=f?.3+f*.05+.05*Math.sin(o.it*.8+f):.1,ax=nz(cross(H.fw,H.up)),s=-1;Q[H.f+f*2]=qm2(qh2,qa2(...ax,s*c)),Q[H.f+f*2+1]=qm2(qh2,qa2(...ax,s*c*2.1))}}if(arm>.01&&o.play&&hands(P3,o,arm),o.wave>.01){let H=S2.hands[1],t=o.wt*9;reach(P3,1,add(X[10],[-.2,.27+Math.sin(t)*.012,.16]),nz([Math.sin(t)*.42-.1,1,.05]),[0,.05,-1],o.wave,[-.8,-.6,.1]);for(let f=0;f<5;f++){let q2=Q[H.w];Q[H.f+f*2]=ql2(Q[H.f+f*2],q2,o.wave),Q[H.f+f*2+1]=ql2(Q[H.f+f*2+1],q2,o.wave)}}fk(P3,19,39),P3.bl-=dt,P3.bl<0&&(P3.bl=2+Math.random()*3.6);let bk=P3.bl<.14?Math.sin(P3.bl/.14*Math.PI):0;if(P3.smile+=((o.smile||0)-P3.smile)*Math.min(1,dt*6),P3.u.uM.value.set(S2.h.ms[0]*bk*(1-P3.smile),S2.h.ms[1]*P3.smile,0,0),S2.v2&&face2(P3,o,arm),o.vel){for(let i19=0;i19<3;i19+=2){let tg=cl2(-o.vel[i19]*.055,-.12,.12);P3.sv[i19]+=((tg-P3.sw[i19])*60-P3.sv[i19]*9)*dt,P3.sw[i19]+=P3.sv[i19]*dt}P3.u.uSw.value.set(P3.sw[0]+Math.sin(o.it*1.1)*.004,0,P3.sw[2]+Math.sin(o.it*.9+1)*.004)}let B2=P3.u.uB.value;for(let j=0;j<39;j++){let[x,y,z,s]=Q[j],p=J[j],q2=X[j],a2=1-2*(y*y+z*z),b=2*(x*y-z*s),c=2*(x*z+y*s),d=2*(x*y+z*s),e=1-2*(x*x+z*z),f=2*(y*z-x*s),g=2*(x*z-y*s),h2=2*(y*z+x*s),i19=1-2*(x*x+y*y),v=isArm(j)?S2.ad[j]:null,r=v?S2.al[j]-1:0,u0=v?(a2*v[0]+b*v[1]+c*v[2])*r:0,u1=v?(d*v[0]+e*v[1]+f*v[2])*r:0,u2=v?(g*v[0]+h2*v[1]+i19*v[2])*r:0,V0=v?v[0]:0,V1=v?v[1]:0,V2=v?v[2]:0,hs3=isHand(j)?P3.hk:1,m=[a2+u0*V0,b+u0*V1,c+u0*V2,d+u1*V0,e+u1*V1,f+u1*V2,g+u2*V0,h2+u2*V1,i19+u2*V2].map(v2=>v2*hs3);for(let k2=0;k2<3;k2++)B2[j*3+k2].set(m[k2*3],m[k2*3+1],m[k2*3+2],q2[k2]-m[k2*3]*p[0]-m[k2*3+1]*p[1]-m[k2*3+2]*p[2])}}var FACE3=[[{},{}],[{EYE_Close:.24,BRW_Joy:.22},{MTH_Fun:.62}],[{EYE_Angry:.95,BRW_Angry:.85},{MTH_Neutral:.6}],[{EYE_Surprised:.55,BRW_Surprised:.5},{MTH_O:.24}],[{EYE_Close:1},{MTH_Angry:.5}],[{EYE_Angry:.8,EYE_Close:.2,BRW_Angry:1.05}],[{EYE_Close:.55}]];function face3(P3,o,arm){let M=P3.u.uMw.value,mk3=P3.S.mk,dt=Math.min(o.dt||.016,.1),e=0,m=0;o.face?[e,m]=o.face:P3.smile>.5?(e=1,m=1):arm>.5&&o.play&&(e=2,m=2);let T_=P3.f3||={w:new Float32Array(M.length),t:new Float32Array(M.length)};if(T_.t.fill(0),e)for(let k2 in FACE3[e][0])T_.t[mk3[k2]]=Math.max(T_.t[mk3[k2]],FACE3[e][0][k2]);for(let k2 in FACE3[m][1])T_.t[mk3[k2]]=Math.max(T_.t[mk3[k2]],FACE3[m][1][k2]);if(o.mw){T_.t.fill(0);for(let k2 in o.mw)T_.t[mk3[k2]]=o.mw[k2]}let k=1-Math.exp(-dt*14);for(let i19=0;i19<M.length;i19++)T_.w[i19]+=(T_.t[i19]-T_.w[i19])*k,M[i19]=T_.w[i19];P3.bl<.16&&e!==4&&e!==1&&(M[mk3.EYE_Close]=Math.max(M[mk3.EYE_Close],Math.sin(P3.bl/.16*Math.PI)))}function face2(P3,o,arm){if(P3.S.v3)return face3(P3,o,arm);let h2=P3.S.h,e=0,m=0;o.face?[e,m]=o.face:P3.smile>.5?(e=1,m=1):arm>.5&&o.play&&(e=2,m=2),P3.bl<.15&&e!==4&&(e=P3.bl>.115||P3.bl<.035?6:4);let a2=h2.fe[e],b=h2.fm[m];P3.u.uFx.value.set(a2[0],a2[1],b[0],b[1])}var HK=1.27,isHand=j=>j===8||j===12||j>18,isArm=j=>j===6||j===7||j===10||j===11;function fk(P3,a2,b){let{Q,X}=P3,J=P3.S.J,L2=P3.S.al;for(let j=Math.max(1,a2);j<b;j++){let p=PAR[j];X[j]=add(X[p],qr2(Q[p],sub(J[j],J[p])),isHand(p)?P3.hk:L2[p])}}function reach(P3,h2,W,fw,up2,mix,pole){let{Q,X,S:S2}=P3,H=S2.hands[h2],u=H.w-2,A2=X[u],a2=len(H.ua)*S2.al[u],b=len(H.fa)*S2.al[u+1],w0=X[H.w];mix<1&&(W=lerp(w0,W,mix));let d=sub(W,A2),L2=len(d),mx=(a2+b)*.995;L2>mx&&(d=d.map(v=>v*mx/L2),L2=mx,W=add(A2,d));let D3=d.map(v=>v/L2),pp2=nz(add(pole,D3,-dot(pole,D3))),c=cl2((a2*a2+L2*L2-b*b)/(2*a2*L2),-1,1),s=Math.sqrt(1-c*c),E=add(add(A2,D3,a2*c),pp2,a2*s),hx=nz(cross(pp2,D3)),ud2=nz(H.ua),fd2=nz(H.fa),h0=nz(cross(ud2,[0,0,1])),qu2=turn(ud2,h0,sub(E,A2),hx),qf2=turn(fd2,nz(cross(fd2,[0,0,1])),sub(W,E),hx),qh2=turn(H.fw,H.up,fw,up2);Q[u]=mix<1?ql2(Q[u],qu2,mix):qu2;let rel2=qm2(qc2(qf2),qh2),ax=fd2,tw2=2*Math.atan2(rel2[0]*ax[0]+rel2[1]*ax[1]+rel2[2]*ax[2],rel2[3]),t2=Math.atan2(Math.sin(tw2),Math.cos(tw2)),qf22=qm2(qf2,qa2(...ax,t2*.55));Q[u+1]=mix<1?ql2(Q[u+1],qf22,mix):qf22,Q[H.w]=mix<1?ql2(Q[H.w],qh2,mix):qh2,fk(P3,u+1,u+3)}function finger(P3,h2,f,tgt,m){let{Q,X,S:S2}=P3,H=S2.hands[h2],F3=H.fg[f],qh2=Q[H.w],J=S2.J,t=add(J[H.w],qr2(qc2(qh2),sub(tgt,X[H.w])),1/P3.hk),d=sub(t,F3.a),L2=len(d),mn2=Math.abs(F3.la-F3.lb)+.006,mx=F3.la+F3.lb-8e-4,l2=cl2(L2,mn2,mx),D3=d.map(v=>v/(L2||1)),p0=f?H.up:nz(add(add([0,0,0],H.up,.1),H.sd,1)),pp2=nz(add(p0,D3,-dot(p0,D3))),c=cl2((F3.la*F3.la+l2*l2-F3.lb*F3.lb)/(2*F3.la*l2),-1,1),s=Math.sqrt(1-c*c),E=add(add(F3.a,D3,F3.la*c),pp2,F3.la*s),T_=add(F3.a,D3,l2),a2=qm2(qh2,turn(F3.da,H.up,sub(E,F3.a),H.up)),b=qm2(qh2,turn(F3.db,H.up,sub(T_,E),H.up)),i19=H.f+f*2;Q[i19]=m<1?ql2(Q[i19],a2,m):a2,Q[i19+1]=m<1?ql2(Q[i19+1],b,m):b}var sm2=x=>(x=cl2(x,0,1),x*x*(3-2*x)),HV=.01,HI=.021,PR=.0036,TIP=[{0:[-.003,.316,-.02],1:[.003,.289,-.018],2:[.01,.245,-.012]},{0:[0,.304,0],1:[.003,.2445,0],2:[-.004,.233,0],3:[-.004,.266,0]}],FREE=[{3:[-.019,.015,.209,2,.8],4:[-.046,.028,.17,2,.5]},{4:[.1,.014,.279,3,.75]}];function sweep(P3,g,t,nx0,kt0){let c=P3.sc||={z:0,a:0,b:0,w:0,t0:-1e9,d:100,n:-1e9,k:kt0,ret:0,mv:0};t<c.t0-400&&(c.t0=c.n=-1e9,c.k=kt0);let fire=(w,q2)=>{let gap=w-c.n,f=cl2(gap/240,.5,1);c.n=w,c.a=c.z,c.w=0,c.q=q2||0,c.b=q2?q2>0?.5+.5*f:.5-.5*f:c.z>.5?.5-.5*f:.5+.5*f,q2&&Math.abs(c.b-c.z)<.3&&(c.a=cl2(c.z-q2*.22,0,1)),c.t0=w-14,c.d=gap<170?Math.max(55,gap*.72):108,c.ret=0};g.on!==!1&&(nx0<20&&Math.abs(t+nx0-c.n)>70&&fire(t+nx0,g.nd),kt0!==c.k&&(c.k=kt0,kt0>-1e8&&t-kt0<300&&(Math.abs(kt0-c.n)>110||g.dir&&c.q&&g.dir!==c.q)&&fire(kt0,g.dir))),(c.q?!c.ret&&nx0>260&&t-c.n>150:c.b>.5&&nx0>330&&t-c.n>118)&&(c.a=c.z,c.b=c.q?.5:0,c.t0=t,c.d=c.q?220:150,c.ret=1),c.w=nx0<100&&nx0>=20&&t-c.n>110?(c.b>.5?.15:-.13)*sm2((100-nx0)/75):c.w*.8;let z=c.a+(c.b-c.a)*sm2((t-c.t0)/c.d)+c.w;return c.lift=c.ret?Math.sin(cl2((t-c.t0)/c.d,0,1)*Math.PI):0,c.ret||(c.mv+=z-c.z),c.z=z,c}var env=(hold,a2,u,lo2,mid,hi2,k=1)=>{if(hold)return lo2;let y=lo2+(hi2-lo2)*sm2(a2/(74*k))-(hi2-mid)*sm2((a2-95)/190);return u<200&&(y=Math.max(y,mid+(hi2-mid)*sm2((200-u)/95)*sm2(a2/60))),u<62?Math.min(y,lo2+(hi2-lo2)*(1-((62-u)/62)**2)):y};function hands(P3,o,arm){let g=o.play,m=g.side===2?-1:1,c=o.step,dt=o.dt,t=g.t,{X,S:S2}=P3,lane=s=>m>0||!s?s:8-s,kt2=s=>g.kt[lane(s)],dn2=s=>!!g.down[lane(s)],nx=s=>{let n2=g.next?g.next[lane(s)]:1e9;return n2===void 0||n2<-20?1e9:Math.max(0,n2)},near=o.near!==!1,tf2=q2=>[c[0]+c[3]*q2[0]+c[4]*q2[2],c[1]+q2[1],c[2]-c[4]*q2[0]+c[3]*q2[2]],td2=q2=>[c[3]*q2[0]+c[4]*q2[2],q2[1],c[3]*q2[2]-c[4]*q2[0]],mx=q2=>[m*q2[0],q2[1],q2[2]],sc2=sweep(P3,g,t,nx(0),kt2(0)),sz2=sc2.z,live2=g.on!==!1,it=o.it,busy2=0;for(let s=0;s<8;s++)(dn2(s)||t-kt2(s)>=0&&t-kt2(s)<900||nx(s)<900)&&(busy2=1);P3.bz=(P3.bz??0)+((live2&&busy2?1:0)-(P3.bz??0))*(1-Math.exp(-dt*(busy2?9:2.6)));let bz=P3.bz,hit2=0;for(let q2=0;q2<2;q2++){let h2=q2===0==m>0?0:1,M=MAP[q2],F3=P3.fg[h2],hd2=(P3.hd||=[0,1].map(()=>({r:0,d:0,x:0,f:0})))[h2],mid=bz?HV:HV*.8,hi2=HV+(HI-HV)*bz,rl2=0,sx=0,sw=0,fz=0,fw_=0,au2=1e9,uu2=1e9,hh2=0,fl2=0;for(let s in M){let f=F3[M[s]],on2=dn2(+s),r=t-kt2(+s),hold=on2||r>=0&&r<38,u=nx(+s);hold&&(f.up=t),f.up>t+5&&(f.up=-1e9);let a2=t-(f.up??-1e9),y=env(hold,a2,u,-PR,mid,hi2);f.h=f.h===void 0?y:f.h+(y-f.h)*(1-Math.exp(-dt*(y<f.h?130:70))),f.p=cl2(1-(f.h+PR)/.008,0,1),f.fs=(f.fs||0)+(sm2((u-70)/110)*sm2((a2-30)/90)-(f.fs||0))*(1-Math.exp(-dt*24)),fl2+=f.fs/3,hh2||=hold,au2=Math.min(au2,a2),uu2=Math.min(uu2,u),hit2=Math.max(hit2,f.p);let w=Math.max(hold?1:0,u<90?1-u/90:0,a2<60?.8*(1-a2/60):0),k=[-1,-.45,.35,.95,1][M[s]];rl2+=k*w;let W=w+.12;sx+=KEY[s].x*W,fz+=(KEY[s].z>.26?1:-1)*w,fw_+=w,sw+=W}let e=1-Math.exp(-dt*38),cx=q2?.0505:-.0253,by=env(hh2,au2,uu2,0,.35,1,1.05)*bz;hd2.r+=(cl2(rl2,-1.1,1.1)*bz-hd2.r)*e,hd2.d+=(by-hd2.d)*(1-Math.exp(-dt*60)),hd2.x+=((sx/sw-cx)*bz-hd2.x)*(1-Math.exp(-dt*24)),hd2.f+=((fw_?fz/fw_:0)*bz-hd2.f)*(1-Math.exp(-dt*24));let jx=Math.sin(it*1.3+q2*2)*.0014,jz=Math.sin(it*1.05+q2*4+1)*.0016,lf2=q2?0:sc2.lift*.012,Wn2,yn2,E0,dy,W0;q2?(yn2=.15,Wn2=[.042,1.05,.42],dy=hd2.r*.085+Math.sin(it*.8)*.014,W0=[Wn2[0]+hd2.x*.3+jx,Wn2[1]+.0085*hd2.d,Wn2[2]+jz+.006*hd2.f+.003*hd2.d],E0=[W0[0]-.05,W0[1]+.05,W0[2]+.222]):(yn2=Math.PI/2-(.27-(.3-.24*fl2)*sz2),Wn2=[-.168,1.044,.293-.058*sz2],dy=hd2.r*-.05+Math.sin(it*.7)*.012,W0=[Wn2[0]+hd2.x*.3+jx-.003*hd2.d,Wn2[1]+.006*hd2.d+lf2,Wn2[2]+jz+.0045*hd2.f],E0=[W0[0]-.226,W0[1]+.034,W0[2]+.046-.03*sz2]);let yaw=yn2+dy,ro2=hd2.r*(q2?.13:.16);if(bz<.999){let R=q2?[.04,1.052,.396]:[-.144,1.05,.33],ry=q2?.13:.8;W0=lerp(R,W0,bz),yaw=ry+(yaw-ry)*bz,E0=lerp(q2?[-.01,1.1,.618]:[-.31,1.105,.47],E0,bz)}let wr2=P3.wr[h2]=P3.wr[h2]?lerp(P3.wr[h2],W0,1-Math.exp(-dt*70)):W0,sg=q2?1:-1,fwn=[Math.sin(yaw),0,-Math.cos(yaw)],sd2=[Math.cos(yaw),0,Math.sin(yaw)],cr2=Math.cos(ro2),sr2=Math.sin(ro2),upv=[sd2[0]*sr2*sg,cr2,sd2[2]*sr2*sg],fw=nz([fwn[0],-.04+.035*hd2.d,fwn[2]]);if(reach(P3,h2,tf2(mx(wr2)),td2(mx(fw)),td2(mx(upv)),arm,sub(tf2(mx(E0)),X[S2.hands[h2].w-2])),!near)continue;let cy=Math.cos(yaw-yn2),sy=Math.sin(yaw-yn2),ride=p=>{let d=sub(p,Wn2),x=d[0]*cy-d[2]*sy,z=d[0]*sy+d[2]*cy,l=x*sd2[0]+z*sd2[2];return[wr2[0]+x+sd2[0]*l*(cr2-1),wr2[1]+d[1]-l*sr2*sg,wr2[2]+z+sd2[2]*l*(cr2-1)]};for(let f=0;f<5;f++){let s=0;for(let z in M)M[z]===f&&(s=+z);let st3=F3[f],p,k=0;if(s){let K=KEY[s],[px,pz,pk]=TIP[q2][f];p=[K.x+px,K.y+.0075+(q2?0:.005*sz2*st3.fs),pz+pk*sz2-(q2?0:.034*sz2*st3.fs)],k=cl2(1.35-(st3.h+PR)/(HV*1.1),0,1)}else{let[x,y,z,n2,a2]=FREE[q2][f];if(p=[x,1.0065+y+((F3[n2].h??HV)-HV)*a2,z],!q2){let w=yn2-Math.PI/2+.27,cw=Math.cos(w),sw_=Math.sin(w),d0=x+.168,d2=z-.293,b2=f===4?1:.8;p[0]+=(Wn2[0]+d0*cw-d2*sw_-x)*b2,p[2]+=(Wn2[2]+d0*sw_+d2*cw-z)*b2}}let r=ride(p),b=s?st3.h:0,cu2=Math.max(0,(s?st3.h:F3[FREE[q2][f][3]].h??HV)-HV)*.55;r[1]+=b-hd2.d*(q2?.0085:.006)*.55,r[0]-=fwn[0]*cu2,r[2]-=fwn[2]*cu2,k?(p[1]+=b,p=lerp(r,p,k)):p=r,p[1]=Math.max(p[1],1.0065+.0075-PR),st3.t=st3.t?lerp(st3.t,p,1-Math.exp(-dt*140)):p,finger(P3,h2,f,tf2(mx(st3.t)),arm)}}P3.beat=Math.max(hit2,(P3.beat||0)*Math.exp(-dt*7))*.8}var D=["M13.7 25.6V61.9H2.5V75.2H13.7V97.6H28.1V75.2H71.9V82.2C71.9 83.8 71.2 84.3 69.4 84.3C67.7 84.3 61.1 84.4 56.2 84.1C58.2 87.6 60.5 93.8 61.2 97.7C69.6 97.7 75.7 97.5 80.3 95.3C84.9 93.1 86.4 89.3 86.4 82.4V75.2H97.5V61.9H86.4V25.6H56.9V20.8H93.3V7.5H6.8V20.8H42.3V25.6ZM71.9 61.9H56.9V56.2H71.9ZM28.1 61.9V56.2H42.3V61.9ZM71.9 44H56.9V38.6H71.9ZM28.1 44V38.6H42.3V44Z","M252.2 51.4H274V55.2H252.2ZM252.2 64.2H274V68H252.2ZM252.2 38.7H274V42.5H252.2ZM205.9 9.1C210.6 14.1 216.5 21.1 219.3 25.4L230.3 17.3C227.2 13.3 221.5 7.1 216.6 2.4ZM238.6 28.7V78H288.3V28.7H267.4L269.3 25.3H295.7V13.7H281L286.3 6.2L272.4 2.4C271.1 5.8 268.7 10.2 266.6 13.7H253.2L256.5 12.3C255.1 9.8 252.4 5.7 250.5 2.7L239 7.2L242.7 13.7H231.3V25.3H254L253.3 28.7ZM206.1 62.6C207 61.7 210.1 61 212.4 61H219.4C216.2 73.5 210 82.7 201.1 87.9C203.8 89.8 208.5 94.8 210.3 97.5C215.1 94.4 219.3 90.1 222.8 84.7C230.3 94 241.3 95.8 258.4 95.8C270.5 95.8 283.4 95.5 294.4 94.8C295.1 90.9 297 84.4 299 81.5C287 82.7 269.5 83.4 258.7 83.4C244.2 83.3 234 82.2 228.3 73.5C230.7 67.3 232.5 60.2 233.7 52.1L226.8 49.6L224.6 49.9H219.6C224.6 43.3 230.4 34.7 234 29.3L225.4 25.5L224.2 26H204V37.4H215.2C212 42 208.6 46.4 207.1 47.9C205.1 50 203.4 50.8 201.7 51.2C202.9 53.7 205.4 59.7 206.1 62.6Z","M320.3 40.6H333.9V47H320.3ZM334.8 62.7C337.8 68.4 340.7 76.1 341.6 81.1L352.1 76.1C351 71.2 347.9 63.8 344.7 58.2ZM309.7 59.4C308.2 68.2 305.5 77.4 301.6 83.3C304.3 84.8 309.1 88.3 311.3 90.2C312.1 88.9 312.9 87.4 313.7 85.7C315.2 89 316.7 93.6 317.2 96.9C322.7 96.9 326.9 96.7 330.4 94.8C333.9 92.8 334.7 89.5 334.7 84V58H347.1V29.5H307.9V58H321.9V83.7C321.9 84.7 321.6 85 320.5 85L314.1 84.9C317.1 78.3 319.7 69.9 321.3 61.9ZM318.6 5.1C319.6 7.6 320.6 10.6 321.4 13.4H304.2V26H350.2V13.4H336.1C335.2 10 333.5 5.7 331.9 2.3ZM363.8 2.7C363.7 11 363.8 19.4 363.5 27.8H351.5V40.7H362.7C360.9 59.2 356.2 76.4 343.2 88.7C346.9 90.9 351 94.7 353.2 97.9C361.8 89.3 367.4 78.6 370.9 66.9V81.5C370.9 88.9 371.8 91.3 373.7 93.2C375.5 95 378.6 95.9 381.1 95.9C382.9 95.9 385.4 95.9 387.4 95.9C389.3 95.9 391.8 95.6 393.5 94.6C395.5 93.6 396.8 92 397.7 89.4C398.5 87 399 81.6 399.2 76.7C395.6 75.5 390.6 73 388.1 70.6C388.1 75.8 388 80.1 387.8 81.9C387.6 83.8 387.4 84.6 387 84.8C386.8 85.1 386.4 85.2 386 85.2C385.5 85.2 384.9 85.2 384.5 85.2C384 85.2 383.7 85 383.5 84.7C383.3 84.3 383.3 83.3 383.3 81.8V44.1H375.5L375.9 40.7H397V27.8H376.8C377.1 22.6 377.2 17.4 377.3 12.3C380.9 17.2 384.7 23.2 386.3 27.2L396.2 21.1C394.2 16.6 389.4 10 385.4 5.3L377.3 10L377.4 2.7Z","M463.5 34.7V43H443.4V56.8H463.5V82C463.5 83.5 462.9 83.9 461.2 83.9C459.6 83.9 453.5 83.9 449 83.7C451 87.5 453.1 93.5 453.8 97.6C461.7 97.6 467.8 97.3 472.5 95.2C477.2 93 478.6 89.4 478.6 82.3V56.8H497.5V43H478.6V36.8C485.7 30 492 21.5 496.8 14.2L487.1 7.2L483.7 7.9H447.1V21H474.4C471.3 26 467.4 31.1 463.5 34.7ZM402.2 23.5 403.5 37.2 407.9 36.9C406.7 44.4 405.2 51.3 403.8 56.9L418.1 70.7C414.3 76.8 409.2 82.6 402.1 87.5C405.3 89.8 410.2 94.7 412.3 97.8C419.1 92.8 424.4 87.1 428.4 81C432.2 85 435.6 88.7 438 91.8L447.6 79.7C444.7 76.2 440.3 72 435.5 67.5C440 56.1 441.4 44.4 441.7 34.7L446.8 34.3L446.9 21.3L441.8 21.6V16.6H428.3V22.3L424 22.5C424.8 16 425.5 9.5 426 3.4L411.6 2.7C411.3 9.2 410.7 16.2 409.8 23.2ZM418.9 52.6C420 47.4 421 41.8 422 36L428.1 35.6C427.8 42.2 426.8 49.8 424.3 57.4Z"],P2=null;var LW2=498.5,BAR=[104.5,41,92.2,16];function logo(g,x,y,h2,fill="#f5f2ff",bar="#ff4d74"){P2||=D.map(d=>new Path2D(d));let k=h2/100;g.save(),g.translate(x,y),g.scale(k,k),g.fillStyle=fill;for(let p of P2)g.fill(p);g.fillStyle=bar,g.beginPath(),g.roundRect(...BAR,5),g.fill(),g.restore()}var END=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,NOISE=`float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }`,FOG="vec3 haze(vec3 c,float d,float x){ float f=(1.-exp(-max(0.,d-7.)*.026))*smoothstep(5.6,9.8,x); return mix(c,vec3(.040,.050,.092),f*.42); }",ENV=`float sq(float x){ return x*x; }
float boxl(vec2 d,vec2 h,float s){ vec2 q=1.-smoothstep(h-s*.7,h+s,abs(d)); return q.x*q.y; }
vec3 envc(vec3 w,vec3 r,float s){ float u=r.y; vec3 c=mix(vec3(.040,.034,.050),vec3(.215,.188,.200),smoothstep(-.75,.35,u)); if(w.x>9.5) c=mix(vec3(.026,.032,.056),vec3(.020,.028,.062),smoothstep(-.2,.7,u))+vec3(.20,.15,.17)*exp(-sq((u-.14)*5.))*smoothstep(-.1,.4,r.x)+vec3(.95,.92,1.05)*exp(-sq((u-.80)*9.))*(.55+.45*smoothstep(-.4,.4,-r.x))+vec3(.55,.60,.85)*exp(-sq((u-.42)*14.))*.35;
 if(u>.03&&w.x<9.5){ float t=(2.90-w.y)/u; vec2 q=w.xz+r.xz*t; s+=t*.03; float a=q.x<5.6?boxl(vec2(mod(q.x+7.55,2.7)-1.35,abs(q.y)-1.45),vec2(.14,.75),s)*step(-7.6,q.x):boxl(vec2(q.x-7.45,mod(q.y,2.655)-1.3275),vec2(.14,.62),s)*step(q.x,9.); c+=vec3(1.,.84,.66)*a*min(9.,1.15/(s+.05)); }
 return c; }`,LANES=`uniform vec4 uCA[10]; uniform vec4 uCB[10]; uniform vec4 uCH[10]; uniform vec4 uCS[10]; uniform float uT;
vec3 lcol(int l){ return l==0?vec3(1.,.13,.10):(l==1||l==3||l==5||l==7)?vec3(1.,.97,.92):vec3(.12,.42,1.); }
float llv(int c,int l){ vec4 a=uCA[c],b=uCB[c]; return l==0?a.x:l==1?a.y:l==2?a.z:l==3?a.w:l==4?b.x:l==5?b.y:l==6?b.z:b.w; }
vec3 ringc(float u,int c,float seg){ float a=(fract(.75-u)-.155)/.69; vec3 g=vec3(1.,.335,.125)*(1.02+.10*sin(uT*1.3+uCS[c].y)); g*=mix(1.,.72,step(.001,uCH[c].w)); if(a>0.&&a<1.){ int s=int(a*8.); int l=uCS[c].x>1.5?(s==7?0:s+1):s; float k=1.-smoothstep(.34,.52,abs(fract(a*8.)-.5)); g+=lcol(l)*llv(c,l)*k*2.6; } return g*(.80+.20*seg); }`,MREF=`vec3 mref(vec3 w,vec3 r){ vec3 c=vec3(0.); if(abs(r.z)>.02){ float t=(sign(r.z)*4.25-w.z)/r.z; vec3 h=w+r*t; float dx=mod(h.x+7.55,2.7)-1.35, m=step(-7.6,h.x)*step(h.x,5.6)*step(0.,t), b=.10+.05*t; c+=m*(vec3(1.,.36,.13)*exp(-sq(dx/(.60+b)))*(exp(-sq((h.y-.16)/(.10+b)))*1.0+exp(-sq((h.y-2.1)/(.22+b)))*.55)+vec3(.40,.17,1.)*exp(-sq(dx/(.42+b)))*exp(-sq((h.y-1.58)/(.30+b)))*.95); }
 if(r.x<-.02){ float t=(-9.47-w.x)/r.x; vec3 h=w+r*t; c+=vec3(.10,.34,1.)*exp(-sq(h.z/(1.6+.1*t)))*exp(-sq((h.y-1.8)/(.8+.08*t)))*.42*exp(-t*.10)*step(0.,t); } return c; }`;var CABS=[];for(let r=0;r<2;r++)for(let i19=0;i19<5;i19++)CABS.push({x:-6.2+i19*2.7,z:r?4.55:-4.55,ry:r?Math.PI:0});var CABY=.05,standAt=(i19,dx=0,dz=.62)=>{let c=CABS[i19],s=c.ry?-1:1;return{x:c.x+s*dx,z:c.z+s*dz,yaw:c.ry}},ROOM={x0:-9.5,x1:14.6,z:10.9},SPAWN={x:13.9,z:5.2,yaw:.72,pitch:.02},SLIM=matchMedia("(pointer:coarse)").matches;var CURB=9.42,ROAD=-.12,cv=(w,h2,f,o)=>{let c=document.createElement("canvas");return c.width=w,c.height=h2,f(c.getContext("2d",o),w,h2),c},tex=c=>{let t=new Fr(c);return t.colorSpace=ze,t.anisotropy=8,t},made={},asset=n2=>{let e=window.KH_ASSETS?.[n2];return e?made[n2]||=URL.createObjectURL(new Blob([Uint8Array.from(atob(e),c=>c.charCodeAt(0))],{type:{json:"application/json"}[n2.split(".").pop()]||"image/"+n2.split(".").pop()})):"assets/"+(window.KH_MAP?.[n2]||n2)},json=async n2=>{let r=await fetch(asset(n2));if(!r.ok)throw Error(n2+" "+r.status);let o=await r.json();if(!o.gz)return o;if(!window.DecompressionStream)throw Error("瀏覽器版本太舊，更新後再開一次");return new Response(new Blob([un64(o.gz)]).stream().pipeThrough(new DecompressionStream("gzip"))).json()},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,unz=({h:h2,n:n2,z})=>{let s=new Uint8Array(un64(z)),b=new ArrayBuffer(n2),o=0,w16=(T2,at,nv,c,step3)=>{let a2=new T2(b,at,nv*step3);for(let k=0;k<c;k++){let v=0;for(let i19=0;i19<nv;i19++){let d=s[o+i19]|s[o+nv+i19]<<8;v=v+(d>>1^-(d&1))&65535,a2[i19*step3+k]=v}o+=nv*2}},w8=(at,nv,c)=>{let a2=new Uint8Array(b,at,nv*4);for(let k=0;k<c;k++){let v=0;for(let i19=0;i19<nv;i19++)v=v+s[o+i19]&255,a2[i19*4+k]=v;o+=nv}};for(let e of h2.g){let N=e.ni,a2=new(e.w===4?Uint32Array:Uint16Array)(b,e.i,N),hi2=0;for(let i19=0;i19<N;i19++){let v=hi2-(s[o+i19]|s[o+N+i19]<<8|s[o+2*N+i19]<<16);a2[i19]=v,v===hi2&&hi2++}o+=N*3,w16(Uint16Array,e.p,e.nv,3,4),e.nw!==void 0&&w8(e.nw,e.nv,4),e.c!==void 0&&w8(e.c,e.nv,3),e.u!==void 0&&w16(Int16Array,e.u,e.nv,2,2),e.l!==void 0&&w16(Uint16Array,e.l,e.nv,2,2)}return{h:h2,b}},img=(n2,o={})=>new Promise((ok,no2)=>{let i19=new Image;i19.onload=()=>{let t=new we(i19);t.flipY=!1,t.colorSpace=o.lin?gn:ze,o.rep&&(t.wrapS=t.wrapT=as),o.lin&&!o.mip?(t.generateMipmaps=!1,t.minFilter=_e):t.anisotropy=8,t.needsUpdate=!0,ok(t)},i19.onerror=()=>no2(Error(n2)),i19.src=asset(n2)}),TILES=["dter","bter","asp","red","con","foam","wood","sofa"],Hall=class{constructor(canvas,hi2){this.hi=hi2,hi2&&hiOn();let r=this.r=new fl({canvas,antialias:!hi2,alpha:!0,powerPreference:"high-performance"});this.hc=-1,this.hm=new ue({vertexShader:"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(0.); }",blending:0}),r.toneMapping=Hi,r.toneMappingExposure=EXPO,this.sc=new Pr,this.sc.background=new Nt("#141a2c"),this.cam=new Oe(66,1,.05,130),this.cam.rotation.order="YXZ",this.cam.position.set(13.6,1.5,5),this.look={yaw:1.2,pitch:.06},this.people=new Map,this.clock=0,this.scr=[],this.tm={value:0},this.lit={value:1},this.px={value:.0011}}build(){}async load(prog){let all=10+TILES.length,done2=0,st3=p=>p.then(v=>(prog(++done2/all),v)),[G2,C,PR3,lm2,at,fs2,bd0,bd1,bd2,bd3,,...tl2]=await Promise.all([st3(json("h_geo.json")),st3(json("h_cab.json")),json("h_probe.json"),st3(img("h_lm.webp",{lin:1})),st3(img("h_at.webp")),st3(img("h_fs.webp",{lin:1,mip:1})),img("h_bd0.webp",{lin:1,mip:1}),img("h_bd1.webp",{lin:1,mip:1}),img("h_bd2.webp",{lin:1,mip:1}),img("h_bd3.webp",{lin:1,mip:1}),loadActors(json,()=>prog(++done2/all)),...TILES.map(n2=>st3(img(`h_${n2}.webp`,{rep:1})))]),X={lm:lm2,at,fs:fs2};TILES.forEach((n2,i19)=>X["T_"+n2]=tl2[i19]),this.probe={...PR3,d:new Uint8Array(un64(PR3.b))},this.scene(G2.z?unz(G2):G2,X,[bd0,bd1,bd2,bd3]),this.cabinets(C),this.rain(),this.misc(),prog(1)}scene({h:h2,b},X,bd2){let B2=typeof b=="string"?un64(b):b,S2=this.sc,mul2=h2.mul.toFixed(2),base2={uBL:{value:new F2(...h2.lo)},uBS:{value:h2.sc},lm:{value:X.lm},uT:this.tm,uPx:this.px},VS2=`uniform vec3 uBL; uniform float uBS; uniform float uUS; uniform float uPx; attribute vec4 nw; attribute vec3 cl; attribute vec2 tu; attribute vec2 lu; varying vec4 vN; varying vec3 vC; varying vec2 vU; varying vec2 vL; varying vec3 vW;
void main(){ vec3 p=position*uBS+uBL; vW=p; vC=cl; vU=tu*uUS; vL=lu; vN=nw;
#ifdef OL
 float d=distance(cameraPosition,p); p+=nw.xyz*clamp(d*uPx,.0010,.0085)*nw.w; if(d>16.){ gl_Position=vec4(3.,3.,3.,1.); return; }
#endif
#ifdef MIR
 p.y=(p.x>9.45?-.24:0.)-p.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,FS3=(body,fn2="")=>`uniform sampler2D lm; uniform sampler2D map; uniform float uT; uniform float uST; varying vec4 vN; varying vec3 vC; varying vec2 vU; varying vec2 vL; varying vec3 vW;
${FOG}
${ENV}
${NOISE}
vec3 dec(vec3 c,float m){ return pow(clamp(c,0.,1.),vec3(2.2))*m; }
${fn2}
void main(){ vec3 c; float al=1.; float dist=length(cameraPosition-vW);
#ifdef MIR
 if(vW.y<(vW.x>9.45?-.11:.006)) discard;
#endif
${body}
#ifdef MIR
 c*=.86;
#endif
#ifdef LOW
 al=1.;
#endif
 c=haze(c,dist,vW.x); gl_FragColor=vec4(c,al);${END}}`,SHINE="vec3 shine(vec3 a,float g){ if(g<.02) return a; vec3 n=normalize(vN.xyz+1e-5), v=normalize(cameraPosition-vW), r=reflect(-v,n); float f=pow(1.-clamp(dot(n,v),0.,1.),4.)*(1.-.85*smoothstep(4.,11.,distance(cameraPosition,vW))), l=dot(a,vec3(.3,.5,.2)), k=clamp(l*5.,.18,1.), w=2.6*length(fwidth(n)); /* 細管子上的反光比一個像素還細，會變成一點一點：依法線變化把反光糊開 */ if(g>.9) return a*.66+envc(vW,r,.10+w)*((a/(l+.012))*.52*(.45+.55*f)+f*.20)*k; return a+envc(vW,r,.16+w)*g*((g>.5?.17:.055)+.75*f)*k; }",L2=`dec(texture2D(lm,vL).rgb,${mul2})`,V=`dec(vC,${mul2})`,KIND={lm:`c=texture2D(map,vU).rgb*${L2};`,sx:`c=shine(texture2D(map,vU).rgb*${V},vN.w);`,at:`c=shine(texture2D(map,vU).rgb*${V}*1.25,vN.w);`,sm:`c=shine(${V},vN.w);`,em:"c=dec(vC,EM);",sg:"c=texture2D(map,vU).rgb*uST;",fs:`vec3 k=clamp(vC,0.,1.); c=dec(texture2D(map,vU).rgb,${mul2})*k*k;`,ol:"c=vec3(.0062,.0048,.0105);",T_red:`vec3 a=texture2D(map,vU).rgb,l=${L2}; vec3 n=normalize(cross(dFdx(vW),dFdy(vW))), v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; n=normalize(n+vec3(ns(vW.zy*9.)-.5,ns(vW.xz*9.+3.)-.5,ns(vW.xy*9.+7.)-.5)*.022); float f=pow(1.-clamp(dot(n,v),0.,1.),4.); c=a*l+envc(vW,reflect(-v,n),.30)*(.040+.34*f)*clamp(dot(l,vec3(1.2)),.1,1.);`},JT=this.JT="float jt(vec2 q,float s,float w){ vec2 e=abs(fract(q/s+.5)-.5)*s; float f=fwidth(q.x)+fwidth(q.y); return (1.-smoothstep(w,w+f,min(e.x,e.y)))*(1.-smoothstep(.03,.12,f)); }",WET={T_dter:[`vec3 a=texture2D(map,vU).rgb; vec3 v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),3.); c=a*${L2}*(1.-.42*jt(vW.xz+vec2(.6,0.),1.2,.0035)); al=(.12+.50*f)*(.80+.20*ns(vW.xz*1.7)); c*=1.-al*.30; vec3 r=reflect(-v,vec3(0.,1.,0.)); c+=(mref(vW,r)*(.045+.75*f)+envc(vW,r,.55)*(.02+.42*f))*(.70+.60*ns(vW.xz*vec2(3.,2.1)+5.));`,JT+`
`+MREF],T_bter:[`vec3 a=texture2D(map,vU).rgb; vec3 v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),3.2), w=smoothstep(.30,.75,ns(vW.xz*vec2(.9,.55)+3.)); w=max(w,smoothstep(8.4,9.3,vW.x)*.8); c=a*${L2}*mix(1.,.74,w)*(1.-.40*jt(vW.xz+vec2(-.25,0.),1.2,.0035)); al=mix(.06,.15,w)+f*mix(.34,.58,w); c*=1.-al*.2; vec3 r=reflect(-v,vec3(0.,1.,0.)); c+=envc(vW,r,.50)*(.025+.50*f)*mix(.7,1.2,w);`,JT],T_asp:[`vec2 q=vW.xz; vec3 a=texture2D(map,vU).rgb, v=normalize(cameraPosition-vW); float f=pow(1.-clamp(v.y,0.,1.),2.6), g=dot(a,vec3(3.2)), w=smoothstep(.40,.62,ns(q*vec2(.55,.32)+11.)*.62+ns(q*1.6+4.)*.30+.10*(1.-smoothstep(0.,1.6,vW.x-9.5))); float r=dist<9.?rip(q)*(1.-smoothstep(4.,9.,dist)):0.; c=a*${L2}*mix(1.20,.60,w); c+=vec3(.35,.40,.55)*max(0.,r)*.06*(.4+w)*${L2}; al=clamp(mix(.10+.36*f,.34+.60*f,w)*(1.+r*.8)*mix(.72+.35*min(1.6,g),1.,w),0.,.96);`,"float rip(vec2 p){ float o=0.; for(int k=0;k<2;k++){ vec2 q=p*(k==0?3.1:4.7)+float(k)*7.3, c=floor(q), f=fract(q)-.5; float h=h1(c+float(k)*3.1), t=fract(uT*(.7+.5*h)+h*9.); vec2 e=f-(vec2(h1(c+5.2),h1(c+8.7))-.5)*.5; float r=length(e)-t*.42; o+=sin(r*70.)*(1.-smoothstep(0.,.055,abs(r)))*(1.-t)*step(.35,h); } return o; }"]},geo=e=>{let g=new ye,ib=(o,A2,n2,s,nn2)=>new ii(new Oi(new A2(B2,o,e.nv*n2),n2),s,0,nn2);return g.setAttribute("position",ib(e.p,Uint16Array,4,3,!0)),e.nw!==void 0&&g.setAttribute("nw",ib(e.nw,Int8Array,4,4,!0)),e.c!==void 0&&g.setAttribute("cl",ib(e.c,Uint8Array,4,3,!0)),e.u!==void 0&&g.setAttribute("tu",ib(e.u,Int16Array,2,2,!0)),e.l!==void 0&&g.setAttribute("lu",ib(e.l,Uint16Array,2,2,!0)),g.setIndex(new Ee(new(e.w===4?Uint32Array:Uint16Array)(B2,e.i,e.ni),1)),g.boundingSphere=new wn(new F2(4,4,0),30),g};this.cul=[],this.flo=[],this.mir=[],this.lines=[],this.tiny=[];for(let e of h2.g){let g=geo(e),wet=WET[e.n],u={...base2,map:{value:e.k==="sg"?X.at:X[e.n]||null},uUS:{value:e.us||1},uST:{value:e.st||1}},df2={EM:(e.em||1).toFixed(2)},body=KIND[e.n]&&e.k==="lm"?KIND[e.n]:KIND[e.k],fn2=e.k==="sm"||e.k==="at"||e.k==="sx"?SHINE:"",mk3=o=>new ue({uniforms:u,defines:df2,vertexShader:VS2,...o}),add3=(m,o={})=>{let q2=new Ce(g,m);return q2.matrixAutoUpdate=!1,q2.frustumCulled=!1,Object.assign(q2,o),S2.add(q2),e.bb&&(q2.bb=q2.renderOrder===2?[e.bb[0],-e.bb[4]-.24,e.bb[2],e.bb[3],-e.bb[1],e.bb[5]]:e.bb,this.cul.push(q2)),q2};if(wet){this.flo.push(add3(mk3({fragmentShader:FS3(wet[0],wet[1]),transparent:!0,blending:No,blendSrc:Fo,blendDst:ea,blendSrcAlpha:200,blendDstAlpha:201}),{renderOrder:-5,frustumCulled:!1}));continue}if(e.k==="ol"){this.lines.push(add3(mk3({fragmentShader:FS3(KIND.ol),defines:{...df2,OL:1},side:De}),{near:11}));continue}let q0=add3(mk3({fragmentShader:FS3(body,fn2)}));e.nm===2&&(this.tiny.push(q0),q0.near=6),e.nm||this.mir.push(add3(mk3({fragmentShader:FS3(body,fn2),defines:{...df2,MIR:1},side:De}),{renderOrder:2}))}this.ends(bd2,mul2,X);let sky=new Ce(new Br(38,38,120,24,1,!1),new ue({side:De,depthWrite:!1,vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`${NOISE}
varying vec3 w; void main(){ vec3 d=normalize(w-cameraPosition); float k=abs(d.y); vec3 c=mix(vec3(.040,.050,.092),vec3(.0095,.0140,.0360),smoothstep(0.,.62,k)); c*=1.+(h1(gl_FragCoord.xy)-.5)*.10; gl_FragColor=vec4(c,1.);${END}}`}));sky.position.set(10,0,0),sky.renderOrder=-9,sky.frustumCulled=!1,S2.add(sky),this.waveM=disp(new ue({uniforms:{uT:this.tm},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT; varying vec2 v; void main(){ float x=v.x, y=v.y; vec3 c=mix(vec3(.010,.018,.085),vec3(.050,.016,.105),x)*(.6+.8*y); vec3 q=mix(vec3(.05,.55,1.),vec3(1.,.36,.14),smoothstep(.25,.80,x)), z=mix(vec3(.10,.22,1.),vec3(1.,.20,.36),smoothstep(.30,.85,x)); for(int i=0;i<13;i++){ float k=float(i)/12.; float a=.5+.27*sin(x*4.6+1.0+k*.75+uT*.22)*(.35+.65*sin(x*3.1416+k*.4)), b=.5-.25*sin(x*4.1+.4+k*.62-uT*.17)*(.45+.55*cos(x*2.6+k*.5)); c+=q*.0016/(abs(y-a)+.0022)*(.35+.65*k)+z*.0013/(abs(y-b)+.0022)*(1.-.6*k); } gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),this.big=new Ce(new zi(4.1,2.306),disp(new kn({toneMapped:!1,color:"#222"}))),this.big.position.set(-9.47,1.84,0),this.big.rotation.y=Math.PI/2,S2.add(this.big),this.bigM=new Ce(this.big.geometry,this.big.material),this.bigM.position.set(-9.47,-1.84,0),this.bigM.rotation.y=Math.PI/2,this.bigM.scale.y=-1,S2.add(this.bigM)}ends(bd2,mul2,X_){let JT=this.JT,S2=this.sc,L2=72,Z=15,PIC=[{x:[9.3,18.66],y:[-.14,12.2],c:[13.4,1.62,9]},{x:[5.86,9.46],y:[-.02,3.46],c:[7.6,1.62,10]}],FN2=`uniform sampler2D map; uniform vec4 uR; uniform vec4 uC; varying vec3 vP; varying vec3 vW;
${FOG}
${ENV}
${NOISE}
vec3 pic(){ float t=uC.z/(max(abs(vP.z),uC.z>9.5?15.42:15.)-(15.-uC.z)); /* 騎樓照片最邊緣拍到牆的切面，跳過 */ vec2 q=uC.xy+(vP.xy-uC.xy)*t, u=vec2((q.x-uR.x)*uR.y,(uR.z-q.y)*uR.w); if(uC.w>0.) u.x=1.-u.x; return pow(texture2D(map,clamp(u,.001,.999)).rgb,vec3(2.2))*${mul2}; }
float deep(){ return 1.-exp(-max(0.,abs(vP.z)-15.)*.022); }`,VS2=`uniform float uM; varying vec3 vP; varying vec3 vW; void main(){ vP=position; vW=position;
#ifdef MIR
 vW.y=uM-vW.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,HZ=["vec3(.043,.050,.088)","vec3(.049,.052,.083)"],AM=[".50",".46"],FT=[[X_.T_asp,5,"0.0346,0.0428,0.0614"],[X_.T_bter,1.7,"0.3158,0.2727,0.2603"]];bd2.forEach((t,k)=>{let s=k%2?1:-1,w=k>>1,q2=PIC[w],M=w?0:-.24,z0=s*Z,z1=s*(Z+L2),u={map:{value:t},uR:{value:new le(q2.x[0],1/(q2.x[1]-q2.x[0]),q2.y[1],1/(q2.y[1]-q2.y[0]))},uC:{value:new le(...q2.c,s)},uM:{value:M},uT:this.tm,ft:{value:FT[w][0]}},X=(x,a2,b,n2)=>[[x,a2,z0],[x,a2,z1],[x,b,z1],[x,b,z0],[n2,0,0]],Y=(y,a2,b,n2)=>[[a2,y,z0],[b,y,z0],[b,y,z1],[a2,y,z1],[0,n2,0]],C=(a2,b,c,d,z=Z+L2)=>[[a2,c,s*z],[b,c,s*z],[b,d,s*z],[a2,d,s*z],[0,0,-s]],PIL=[19.4,24.68,35.32,40.6,49.4,54.68,65.32,70.6,79.4],side=(x,n2)=>PIL.map(z=>[[x,0,s*(z-.29)],[x,0,s*(z+.29)],[x,3.06,s*(z+.29)],[x,3.06,s*(z-.29)],[n2,0,0]]),geo=L3=>{let p=[],ix=[],A2=new F2,B2=new F2;for(let f of L3){let o=p.length/3,v=f.slice(0,4).map(a2=>new F2(...a2));v.forEach(a2=>p.push(a2.x,a2.y,a2.z));let d=A2.subVectors(v[1],v[0]).cross(B2.subVectors(v[2],v[0])).dot(new F2(...f[4]));ix.push(...(d>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]).map(i19=>i19+o))}let g=new ye;return g.setAttribute("position",new Ee(new Float32Array(p),3)),g.setIndex(ix),g},wall=geo(w?[X(5.9,0,3.42,1),Y(3.42,5.9,8.8,-1),X(8.8,3.06,3.42,-1),Y(3.06,8.8,9.42,-1),C(5.9,9.42,0,3.42),...side(8.8,-1)]:[X(18.61,.02,8.24,-1),Y(.022,17,18.61,1),X(17,-.12,.022,-1),X(9.42,3.06,12.1,1),X(9.42,-.12,0,1),C(9.42,18.61,-.12,8.24),...side(9.38,1),...PIL.map(z=>C(8.8,9.38,0,3.06,z-.29))]),floor=geo([w?Y(0,5.9,9.42,1):Y(-.12,9.42,17,1)]),add3=(g,o,x)=>{let m=new Ce(g,new ue({uniforms:u,vertexShader:VS2,...o}));m.frustumCulled=!1,m.matrixAutoUpdate=!1,Object.assign(m,x);let a2=Math.min(z0,z1),b=Math.max(z0,z1),y=m.renderOrder===2?[M-12.1,M]:[-.13,12.1];return m.bb=[w?5.9:9.42,y[0],a2,w?9.42:18.62,y[1],b],this.cul.push(m),S2.add(m),m},FW=`${FN2}
void main(){ vec3 c=pic(); float d=distance(cameraPosition,vW), f=deep(); c=mix(haze(c,d,vW.x),${HZ[w]},f*${AM[w]}); c*=1.+(h1(gl_FragCoord.xy)-.5)*.05;
#ifdef MIR
 c*=.86;
#endif
 gl_FragColor=vec4(c,1.);${END}}`;add3(wall,{fragmentShader:FW}),add3(wall,{fragmentShader:FW,defines:{MIR:1},side:De},{renderOrder:2}),this.flo.push(add3(floor,{transparent:!0,blending:No,blendSrc:Fo,blendDst:ea,blendSrcAlpha:200,blendDstAlpha:201,fragmentShader:`${FN2}
${JT}
uniform sampler2D ft;
void main(){ vec3 a=texture2D(ft,vec2(-vW.z,vW.x)/${FT[w][1].toFixed(1)}).rgb, c=pic()*a/vec3(${FT[w][2]}), v=normalize(cameraPosition-vW); float d=distance(cameraPosition,vW), F=deep()*${AM[w]}, al; vec2 q=vW.xz;
${w?"float f=pow(1.-clamp(v.y,0.,1.),3.2), w=smoothstep(.30,.75,ns(q*vec2(.9,.55)+3.)); w=max(w,smoothstep(8.4,9.3,vW.x)*.8); al=mix(.06,.15,w)+f*mix(.34,.58,w); c*=.60*mix(1.,.74,w)*(1.-al*.2)*(1.-.40*jt(q+vec2(-.25,0.),1.2,.0035)); c+=envc(vW,reflect(-v,vec3(0.,1.,0.)),.50)*(.025+.50*f)*mix(.7,1.2,w);":"float f=pow(1.-clamp(v.y,0.,1.),2.6), w=smoothstep(.40,.62,ns(q*vec2(.55,.32)+11.)*.62+ns(q*1.6+4.)*.30+.10*(1.-smoothstep(0.,1.6,vW.x-9.5))); c*=.42*mix(1.20,.60,w); al=clamp(mix(.10+.36*f,.34+.60*f,w)*mix(.72+.35*min(1.6,dot(a,vec3(3.2))),1.,w),0.,.96);"}
#ifdef LOW
 al=0.;
#endif
 c=mix(haze(c,d,vW.x),${HZ[w]}*(1.-al),F);
#ifdef LOW
 al=1.;
#endif
 gl_FragColor=vec4(c,al);${END}}`},{renderOrder:-5}))})}cabinets({h:h2,b}){let B2=un64(b),S2=this.sc,PI=Math.PI,V4=()=>Array.from({length:10},()=>new le),U=this.cu={uCA:{value:V4()},uCB:{value:V4()},uCH:{value:V4()},uCS:{value:V4()},uT:this.tm,uPx:this.px};this.side=Array(10).fill(1);let mats=CABS.map(c=>new se().makeRotationY(c.ry).setPosition(c.x,CABY,c.z));this.mats=mats,CABS.forEach((c,i19)=>U.uCS.value[i19].set(1,i19*.7,0,0));let attr=(e2,flip)=>{let g=new ye,p=new Uint16Array(B2.slice(e2.p,e2.p+e2.nv*8)),n2=new Int8Array(B2.slice(e2.n,e2.n+e2.nv*4));if(flip){let w=Math.round(-2*e2.lo[0]/e2.sc*65535);for(let i19=0;i19<e2.nv;i19++)p[i19*4]=Math.max(0,Math.min(65535,w-p[i19*4])),n2[i19*4]=-n2[i19*4]}return g.setAttribute("position",new ii(new Oi(p,4),3,0,!0)),g.setAttribute("nw",new Ee(n2,4,!0)),g.setAttribute("cl",new Ee(new Uint8Array(B2,e2.c,e2.nv*4),4)),g},index=(e2,l,flip)=>{let[o,n2]=e2.l[l],x=new Uint16Array(B2,o,n2).slice();if(flip)for(let i19=0;i19<n2;i19+=3)[x[i19],x[i19+1]]=[x[i19+1],x[i19]];return new Ee(x,1)},VS2=`uniform vec3 uBL; uniform float uBS; uniform float uPx; attribute vec4 nw; attribute vec4 cl; attribute float ci; varying vec3 vC; varying vec3 vN; varying vec3 vW; varying vec3 vP; varying float vG; flat varying int vI; varying float vF;
void main(){ vP=position*uBS+uBL; vec4 w=instanceMatrix*vec4(vP,1.); vN=mat3(instanceMatrix)*nw.xyz;
#ifdef OL
 w.xyz+=vN*clamp(distance(cameraPosition,w.xyz)*uPx,.0008,.0080);
#endif
 vW=w.xyz; vC=cl.rgb/255.; vF=cl.a; vG=nw.w; vI=int(ci+.5);
#ifdef MIR
 w.y=-w.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,FS3=`${LANES}
uniform float uK; varying vec3 vC; varying vec3 vN; varying vec3 vW; varying vec3 vP; varying float vG; flat varying int vI; varying float vF;
${ENV}
${NOISE}
float tread(vec2 p){ p/=.062; float fw=fwidth(p.x)+fwidth(p.y); vec2 q=vec2(p.x-p.y*.57735,p.y*1.1547), f=fract(q); vec3 b=f.x+f.y<1.?vec3(1.-f.x-f.y,f.x,f.y):vec3(f.x+f.y-1.,1.-f.x,1.-f.y); float m=min(b.x,min(b.y,b.z)), k=b.x==m?.72:b.y==m?1.0:1.34; if(f.x+f.y>=1.) k=2.06-k; k*=mix(.42,1.,smoothstep(.015,.06,m)); return mix(k,1.,smoothstep(.35,1.1,fw)); }
void main(){ vec3 c; if(vF>.5&&vF<2.5){ vec3 e=pow(clamp(vC,0.,1.),vec3(2.2)); vec4 H=uCH[vI]; if(vF<1.5){ e=vec3(1.,.335,.125); e=mix(e,H.rgb,step(.001,H.w)*.28)*(.95+H.w*1.1); } c=e*uK; }
 else if(vF>3.5&&vF<4.5){ vec2 p=vec2(vP.x,vP.y-.15); float g=exp(-sq(p.x/.24)-sq((p.y+.03)/.10)); vec2 q=p/.017; q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q)-.5; float fw=fwidth(q.x)+fwidth(q.y), d=length(f*vec2(1.,.92)+(vec2(h1(floor(q)),h1(floor(q)+7.))-.5)*.22), w=mix(1.-smoothstep(.30,.30+fw,d),.42,smoothstep(.5,1.4,fw)); c=mix(vec3(.30,.105,.045)*(.35+1.1*g),vec3(1.,.42,.16)*(.55+3.6*g),w)*(1.+uCH[vI].w*.6); }
 else { c=pow(clamp(vC,0.,1.),vec3(2.2))*5.; if(vF>2.5&&vF<3.5) c*=tread(vP.xz)*1.15; if(vF>4.5){ vec2 d=vec2(abs(vP.x)-.772,abs(vP.y-1.576)-.115), q=d/.0085; q.x+=.5*mod(floor(q.y),2.); float fw=fwidth(q.x)+fwidth(q.y); c*=mix(mix(.38,1.25,smoothstep(.26,.26+fw,length(fract(q)-.5))),1.,smoothstep(.5,1.4,fw)); }
  vec3 n=normalize(vN+vec3(1e-5)), v=normalize(cameraPosition-vW); if(vG>.75){ float y=(vP.y+vP.z*.7)*520., x=vP.x*9.; float fw=fwidth(y); n=normalize(n+vec3(0.,(ns(vec2(x,y))-.5)*.10*(1.-smoothstep(.5,2.,fw)),0.)); c*=1.+(ns(vec2(x*1.7,y*.8))-.5)*.22*(1.-smoothstep(.5,2.,fw)); }
  vec3 r=reflect(-v,n); float f=pow(1.-clamp(dot(n,v),0.,1.),4.), l=dot(c,vec3(.3,.5,.2)), k=clamp(l*6.,.22,1.); float sw=2.6*length(fwidth(n)); if(vG>.75) c=c*.66+envc(vW,r,.08+sw)*((c/(l+.012))*.50*(.45+.55*f)+f*.26)*k; else if(vG>.02) c+=envc(vW,r,.12+sw)*(vG*.115+f*vG*1.1)*k; }
#ifdef MIR
 if(vW.y<.004) discard; c*=.85;
#endif
 gl_FragColor=vec4(clamp(c,0.,12.),1.);${END}}`,mat=(e2,mir,side,ol2)=>new ue({uniforms:{...U,uBL:{value:new F2(...e2.lo)},uBS:{value:e2.sc},uK:{value:5.2}},defines:ol2?{OL:1}:mir?{MIR:1}:{},vertexShader:VS2,fragmentShader:ol2?`void main(){ gl_FragColor=vec4(.0062,.0048,.0105,1.);${END}}`:FS3,side:side||(mir||ol2?De:Cn)}),inst=(g,m,n2)=>{let o=new Nr(g,m,n2);o.frustumCulled=!1;let c=new si(new Float32Array(n2),1);return c.setUsage(wc),g.setAttribute("ci",c),o.ci=c,S2.add(o),o},e=h2.body,hu2=h2.hull;this.cab=[1,2].map(s=>{let f=s===2,one=(l,mir)=>{let g=attr(e,f);return g.setIndex(index(e,l,f)),inst(g,mat(e,mir),10)},hl2=l=>{let g=attr(hu2,f);return g.setIndex(index(hu2,l,f)),inst(g,mat(hu2,0,0,1),10)};return{near:one(0,0),far:one(1,0),mir:one(2,1),hn:hl2(0),hf:hl2(1)}}),this.cab.forEach(q2=>q2.mir.renderOrder=2);{let d=h2.disc,mk3=l=>{let g=attr(d);return g.setIndex(index(d,l)),inst(g,mat(d),10)},R=DISC.r,Z0=.9835,vinyl=()=>{let pos=[],nor=[],ix=[],lathe=pr2=>{let o=pos.length/3;pr2.forEach(([r,y,nr2,ny])=>{for(let i19=0;i19<=112;i19++){let a2=i19/112*Math.PI*2;pos.push(r*Math.cos(a2),Z0+y,r*Math.sin(a2)),nor.push(nr2*Math.cos(a2),ny,nr2*Math.sin(a2))}});for(let k=0;k<pr2.length-1;k++)for(let i19=0;i19<112;i19++){let a2=o+k*113+i19,b2=a2+112+1;ix.push(a2,a2+1,b2,a2+1,b2+1,b2)}};lathe([[R+.0132,.0074,.6,.8],[R+.0126,.0084,.3,.95],[R+.0064,.0084,0,1]].reverse()),lathe([[4e-4,.0212,0,1],[R*.986,.0212,0,1],[R*.9975,.0195,.7,.7],[R*1.0005,.0165,1,0],[R*1.0005,.005,1,0]]);let g=new ye;return g.setAttribute("position",new Ee(new Float32Array(pos),3)),g.setAttribute("normal",new Ee(new Float32Array(nor),3)),g.setIndex(new Ee(new Uint16Array(ix),1)),inst(g,new ue({uniforms:U,side:ln,vertexShader:"attribute float ci; varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec2 vO; flat varying int vI; void main(){ vP=position; vI=int(ci+.5); vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vO=vec2(instanceMatrix[3][0],instanceMatrix[3][2]); vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${LANES}
#define R ${R.toFixed(4)}
varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec2 vO; flat varying int vI;
${ENV}
void main(){ float r=length(vP.xz)/R, fw=max(fwidth(r),1e-4), k0=llv(vI,0); vec3 n=normalize(vN), v=normalize(cameraPosition-vW), rd=normalize(vec3(vW.x-vO.x,1e-5,vW.z-vO.y)), c; vec4 H=uCH[vI]; vec3 led=mix(vec3(1.,.36,.14),H.rgb*1.2+.10,step(.001,H.w)*.4)*(.9+.7*H.w)+lcol(0)*k0*2.8;
 if(vP.y<${(Z0+.0095).toFixed(4)}&&r>1.002){ float a=abs((r-1.)*R*1000.-9.7), w=fw*R*1000.; vec3 e=envc(vW,reflect(-v,n),.08); c=vec3(.050,.046,.060)+e*.10; c+=led*exp(-a*.55)*.8; c=mix(led*2.3,c,smoothstep(1.25-w,1.25+w,a)); } /* 外圈燈環 */
 else { float g=smoothstep(.305,.315,r)*(1.-smoothstep(.912,.920,r)), f=r*R*1000./1.9, aa=1.-smoothstep(.18,.5,fw*R*1000./1.9), s=sin(f*6.2832)*aa; float gap=0.; for(int i=0;i<3;i++){ float q=i==0?.47:i==1?.63:.80; gap=max(gap,1.-smoothstep(.0035,.0035+fw*1.5,abs(r-q))); } g*=1.-gap;
  vec3 e=mix(envc(vW,reflect(-v,normalize(n+rd*.36*g)),.12),envc(vW,reflect(-v,normalize(n-rd*.36*g)),.12),.5+.5*s); float fr=pow(1.-clamp(dot(n,v),0.,1.),4.); c=vec3(.0135,.0125,.020)*(1.+.55*s*g)+e*(.040+.038*g+.5*fr)*(1.+.4*s*g);
  float lb=1.-smoothstep(.300-fw,.300+fw,r); vec3 lc=vec3(.50,.43,.37)*(.86+.14*smoothstep(.0,.3,r)); lc*=1.-.5*(1.-smoothstep(.004,.004+fw*1.5,abs(r-.262))); lc=mix(vec3(.05,.045,.06),lc,smoothstep(.090-fw,.090+fw,r)); lc=mix(vec3(.55,.53,.62)+e*.3,lc,smoothstep(.046-fw,.046+fw,r)); c=mix(c,lc,lb);
  vec2 q=vP.xz/R; float d=max(abs(q.x)-.019,abs(q.y+.62)-.145), m=1.-smoothstep(-fw,fw,d); c+=vec3(.10,.75,1.)*(m*3.2+exp(-max(d,0.)*26.)*.42*(1.-m)*g); c+=led*exp(-(1.-r)*R*170.)*.16*step(r,1.); }
 gl_FragColor=vec4(clamp(c,0.,60.),1.);${END}}`}),10)};this.discs=[vinyl(),mk3(1)],this.spin=Array(10).fill(0),this.on1=Array(10).fill(null)}let cap=(k,n2)=>{let q2=h2[k],g=attr(q2);g.setIndex(index(q2,0));let m=new ue({uniforms:{...U,uBL:{value:new F2(...q2.lo)},uBS:{value:q2.sc}},vertexShader:`${LANES}
uniform vec3 uBL; uniform float uBS; attribute vec4 nw; attribute vec4 cl; attribute float ci; attribute float ln; varying vec3 vC; void main(){ int c=int(ci+.5),l=int(ln+.5); float k=llv(c,l), d=smoothstep(.55,1.,k); vec4 w=instanceMatrix*vec4(position*uBS+uBL,1.); w.y-=.0045*d; vec3 b=pow(cl.rgb/255.,vec3(2.2))*5.; vC=b*(1.-.4*k)+lcol(l)*k*(l==1||l==3||l==5||l==7?mix(.16,1.15,pow(max(0.,nw.y),3.)):mix(.7,1.75,max(0.,nw.y))); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.);${END}}`}),o=inst(g,m,n2);return o.ln=new si(new Float32Array(n2),1),g.setAttribute("ln",o.ln),o};this.kw=cap("kw",40),this.kb=cap("kb",30);let quad=new zi(2,2),pl2=(q2,n2,vs2,fs2,o={})=>{let g=quad.clone(),m=new ue({uniforms:{...U,...o.u||{}},vertexShader:`attribute float ci; attribute float ln; varying vec2 vU; flat varying int vI; flat varying int vL; void main(){ vU=position.xy; vI=int(ci+.5); vL=int(ln+.5); ${vs2} }`,fragmentShader:`${LANES}
varying vec2 vU; flat varying int vI; flat varying int vL; ${o.fn||""} void main(){ ${fs2} }`,...o.add?{transparent:!0,depthWrite:!1,blending:ki,side:ln}:{}}),r=inst(g,m,n2);return r.ln=new si(new Float32Array(n2),1),g.setAttribute("ln",r.ln),r},GP="gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);";this.kg=pl2(0,80,GP,"float k=llv(vI,vL); if(k<.02) discard; float d=length(vU*vec2(1.,.92)); float a=exp(-d*d*3.4)*.95*(1.-smoothstep(.62,1.,d)); gl_FragColor=vec4(lcol(vL)*a*k*(vL==0?.26:vL==1||vL==3||vL==5||vL==7?.30:.95),1.);",{add:1}),this.kg.renderOrder=6;let lab=tex(cv(256,64,(g,w,hh2)=>{g.fillStyle="#000",g.fillRect(0,0,w,hh2),g.fillStyle="#fff",g.textAlign="center",g.textBaseline="middle",g.font=`700 54px ${F}`,g.fillText("1P",64,34),g.fillText("2P",192,34)})),fr3=q2=>new se().makeBasis(new F2(...q2.x),new F2(...q2.y),new F2(...q2.x).cross(new F2(...q2.y)).normalize()).setPosition(...q2.c);this.sub=pl2(0,10,GP,`vec2 p=vec2(vU.x*3.33,vU.y); float s=uCS[vI].x>1.5?-1.:1.; vec2 q=vec2(p.x*s,p.y); vec3 c=vec3(.006,.010,.020); float on=step(.001,uCH[vI].w), d=length(q-vec2(-2.28,0.))-.74; vec3 z=lcol(0)*(.05+llv(vI,0)*1.25); c=mix(c,z,(1.-smoothstep(-.03,.03,abs(d+.10)-.10))); c+=lcol(0)*llv(vI,0)*.5*step(d,-.2);
 for(int i=0;i<7;i++){ int l=s>0.?i+1:7-i; bool b=i==1||i==3||i==5; vec2 m=vec2(-.98+float(i)*.415,b?.42:-.42), e=abs(q-m)-vec2(.345,.36); float k=llv(vI,l), a=(1.-smoothstep(-.03,.03,max(e.x,e.y))); c=mix(c,lcol(l)*(b?.10:.085)+lcol(l)*k*1.3,a); }
 vec2 t=vec2((p.x*s-2.62)*s*.62+.5,.5+p.y*.95); if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){ float g=texture2D(uLab,vec2((t.x+(s>0.?0.:1.))*.5,t.y)).r; c+=vec3(.55,.9,1.)*g*mix(.35,1.,on); } gl_FragColor=vec4(c*mix(.55,1.,on),1.);
#include <colorspace_fragment>
`,{u:{uLab:{value:lab}},fn:"uniform sampler2D uLab;"}),disp(this.sub.material);let M=new se,subM=fr3(h2.halo_sub),pho=fr3(h2.phone_halo);mats.forEach((m,i19)=>{this.sub.setMatrixAt(i19,M.multiplyMatrices(m,subM)),this.sub.ci.setX(i19,i19)}),this.phoM=pho;{let r=h2.ring,g=new ye;g.setAttribute("position",new ii(new Oi(new Uint16Array(B2,r.p,r.nv*4),4),3,0,!0)),g.setAttribute("tu",new Ee(new Uint16Array(B2,r.u,r.nv*2),2,!0)),g.setIndex(new Ee(new Uint16Array(B2,r.i,r.ni),1)),(mir=>{let m=new ue({uniforms:{...U,uBL:{value:new F2(...r.lo)},uBS:{value:r.sc}},defines:mir?{MIR:1}:{},side:mir?De:Cn,vertexShader:`uniform vec3 uBL; uniform float uBS; attribute vec2 tu; attribute float ci; varying vec2 vU; flat varying int vI; void main(){ vU=tu; vI=int(ci+.5); vec4 w=instanceMatrix*vec4(position*uBS+uBL,1.);
#ifdef MIR
 w.y=-w.y;
#endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${LANES}
varying vec2 vU; flat varying int vI; void main(){ vec3 c=ringc(vU.x,vI,1.)*(1.+.7*vU.y)*2.0; gl_FragColor=vec4(c,1.);${END}}`}),o=inst(mir?g.clone():g,m,10);return mats.forEach((x,i19)=>{o.setMatrixAt(i19,x),o.ci.setX(i19,i19)}),o})(0);let gl2=mir=>{let o=pl2(0,10,GP,`float r=length(vU)*1.25, u=fract(atan(vU.y,vU.x)/6.2832), d=abs(r-.68); if(r>1.24) discard; float g=exp(-d*11.)*.20+exp(-d*6.5)*.060; vec3 c=(ringc(u-.03,vI,.6)+ringc(u+.03,vI,.6)+ringc(u,vI,.6))*.33; gl_FragColor=vec4(c*g*(1.-smoothstep(.80,1.24,r))*uM,1.);
#include <colorspace_fragment>
`,{add:1,u:{uM:{value:mir?.55:1}},fn:"uniform float uM;"});return mats.forEach((x,i19)=>{let q2=new se().makeScale(1.25,1.25*(mir?-1:1),1).setPosition(0,1.49*(mir?-1:1)-(mir?2*CABY:0),-.262);o.setMatrixAt(i19,M.multiplyMatrices(x,q2)),o.ci.setX(i19,i19)}),o};this.rg=gl2(0),this.rg.renderOrder=5,gl2(1).renderOrder=3}let mq=h2.halo_main,nq=h2.halo_name,plane=(q2,w)=>{let g=new zi(2,2);return g.applyMatrix4(fr3(q2)),g},mg=plane(mq),ng=plane(nq);CABS.forEach((c,i19)=>{let can=cv(640,360,(q2,w,hh2)=>{q2.fillStyle="#000",q2.fillRect(0,0,w,hh2)},SLIM?{willReadFrequently:!0}:void 0),tx2=tex(can);tx2.generateMipmaps=!1,tx2.minFilter=_e;let sm3=disp(new kn({map:tx2,toneMapped:!1})),G2=new zn;G2.position.set(c.x,CABY,c.z),G2.rotation.y=c.ry,S2.add(G2);let bz=new Ce(mg,new kn({color:"#000"}));G2.add(bz);let sp2=new Ce(new zi(2,2),sm3);sp2.matrixAutoUpdate=!1;let f0=fr3(mq);sp2.matrix.copy(f0);let lift=new F2().setFromMatrixColumn(f0,2).multiplyScalar(.0012);sp2.matrix.setPosition(new F2(...mq.c).add(lift)),G2.add(sp2),this.scr.push({can,g2:can.getContext("2d"),tx:tx2,sm:sm3,next:0,hue:new Nt("#59666e"),vt:null,src:null,sp:sp2,f0,lv:new Float32Array(8),pu:0})}),this.signs=CABS.map(c=>{let can=cv(1024,128,()=>{}),t=tex(can);t.generateMipmaps=!1,t.minFilter=_e;let p=new Ce(ng,disp(new kn({map:t,color:"#dcdcdc",toneMapped:!1}))),G2=new zn;return G2.position.set(c.x,CABY,c.z),G2.rotation.y=c.ry,G2.add(p),S2.add(G2),{g:can.getContext("2d"),t,k:""}}),CABS.forEach((_,i19)=>this.sign(i19,null)),this.place(),this.big.material.map=this.scr[0].tx}place(){let M=new se,E=new se;CABS.forEach((c,i19)=>{let m=this.side[i19]===2?-1:1,w=this.mats[i19];for(let l=0;l<8;l++){let k=l&&m<0?8-l:l,p=l?KEY[k]:null,g=i19*8+l;if(l){let up2=k%2===0,o=up2?this.kb:this.kw,n2=i19*(up2?3:4)+(up2?k/2-1:(k-1)/2);o.setMatrixAt(n2,M.multiplyMatrices(w,E.makeTranslation(m*p.x,0,p.z))),o.ci.setX(n2,i19),o.ln.setX(n2,l)}E.makeRotationX(-Math.PI/2+(l?.55:0)),E.scale(new F2(l?.053:.17,l?.075:.17,1)),E.setPosition(l?m*p.x:m*DISC.x,l?1.03:1.024,l?p.z-.01:DISC.z),this.kg.setMatrixAt(g,M.multiplyMatrices(w,E)),this.kg.ci.setX(g,i19),this.kg.ln.setX(g,l)}this.cu.uCS.value[i19].x=this.side[i19]});for(let o of[this.kw,this.kb,this.kg])o.instanceMatrix.needsUpdate=o.ci.needsUpdate=o.ln.needsUpdate=!0;this.cabK=""}lod(){let C=this.cam.position,d=CABS.map((c,i19)=>[Math.hypot(c.x-C.x,c.z-C.z),i19]).sort((a2,b)=>a2[0]-b[0]),nr2=new Set(d.filter(([v],k2)=>v<(SLIM?4.2:6.5)&&k2<(SLIM?2:5)).map(q2=>q2[1])),V=this.vis||CABS.map(()=>3),k=[...nr2].join()+this.side.join("")+V.join("");k!==this.cabK&&(this.cabK=k,this.cab.forEach((q2,s)=>{let n2={near:0,far:0,mir:0,hn:0,hf:0},put3=(k2,i19)=>{q2[k2].setMatrixAt(n2[k2],this.mats[i19]),q2[k2].ci.setX(n2[k2]++,i19)};for(let i19=0;i19<10;i19++)if(this.side[i19]===s+1){let c=nr2.has(i19);V[i19]&1&&(put3(c?"near":"far",i19),put3(c?"hn":"hf",i19)),V[i19]&2&&put3("mir",i19)}for(let k2 in n2){let o=q2[k2];o.count=n2[k2],o.visible=n2[k2]>0&&!(this.low&&k2==="hf"),o.instanceMatrix.needsUpdate=o.ci.needsUpdate=!0}}))}cull(){let c=this.cam;c.updateMatrixWorld();let e=(this.m6||=new se).multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).elements,P3=this.pl||=[[],[],[],[],[]],C=c.position;for(let k=0;k<4;k++){let w=e[k*4+3],x=e[k*4],y=e[k*4+1],z=e[k*4+2];P3[0][k]=w+x,P3[1][k]=w-x,P3[2][k]=w+y,P3[3][k]=w-y,P3[4][k]=w+z}let see=b=>{for(let p of P3)if(p[0]*(p[0]>0?b[3]:b[0])+p[1]*(p[1]>0?b[4]:b[1])+p[2]*(p[2]>0?b[5]:b[2])+p[3]<0)return!1;return!0},far=b=>Math.hypot(Math.max(0,b[0]-C.x,C.x-b[3]),Math.max(0,b[2]-C.z,C.z-b[5]));for(let q2 of this.cul)q2.visible=!(this.low&&(q2.renderOrder===2||this.lines.includes(q2)))&&see(q2.bb)&&(q2.near===void 0||far(q2.bb)<q2.near);this.vis=CABS.map(o=>{let s=o.ry?-1:1,z0=o.z-s*.6,z1=o.z+s*1.1,b=[o.x-.98,0,Math.min(z0,z1),o.x+.98,2.5,Math.max(z0,z1)];return(see(b)?1:0)+(see([b[0],-2.6,b[2],b[3],0,b[5]])?2:0)}),this.lod()}rain(){let N=this.hi?1100:620,g=new Qr,S2=this.sc;g.setAttribute("position",new Ee(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),g.setIndex([0,1,2,2,1,3]);let a2=new Float32Array(N*4);for(let i19=0;i19<N*4;i19++)a2[i19]=Math.random();g.setAttribute("rd",new si(a2,4)),g.instanceCount=N;let o=this.rn=new Ce(g,new ue({uniforms:{uT:this.tm},transparent:!0,depthWrite:!1,blending:ki,side:ln,vertexShader:"attribute vec4 rd; uniform float uT; varying float vA; void main(){ float z=(fract(rd.y-cameraPosition.z/22.)-.5)*22.; float x=9.60+rd.x*8.6; float sp=7.5+rd.w*2.5, y=(1.-fract(rd.z+uT*sp/10.))*10.; vec3 b=vec3(x,y-.12,cameraPosition.z+z); vec3 d=normalize(vec3(cameraPosition.x-b.x,0.,cameraPosition.z-b.z)); vec3 s=vec3(-d.z,0.,d.x); float D=distance(cameraPosition.xz,b.xz); b+=s*position.x*(.0016+.0010*D*.35)+vec3(.05,1.,.02)*position.y*(.30+.22*rd.w); vA=(1.-position.y)*smoothstep(.35,1.2,D)*(1.-smoothstep(9.,13.,D)); gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }",fragmentShader:"varying float vA; void main(){ gl_FragColor=vec4(vec3(.50,.56,.72)*vA*.34,1.); }"}));o.frustumCulled=!1,o.renderOrder=8,S2.add(o);let L2=[],add3=(x,y,z,s,c,k)=>L2.push([x,y,z,s,new Nt(c).multiplyScalar(k)]);for(let i19=0;i19<5;i19++)for(let s of[-1,1])add3(-7.55+i19*2.7,2.23,s*5.2,.62,"#ff9a4a",.42);for(let s of[-1,1])add3(6.3,2.31,s*5.12,.66,"#ff9a4a",.46);add3(16.2,5.55,3.4,1.5,"#ffc583",.5),add3(16.2,5.55,-9.6,1.5,"#ffc583",.5),add3(9.95,4.46,1.9,1.7,"#fff0dc",.16),add3(9.95,4.46,-1.9,1.7,"#fff0dc",.16),add3(-9.35,2.58,4.28,1.5,"#ffd9a8",.14),add3(-8.7,1.2,-3.35,1.25,"#7fb6ff",.2);for(let[z,c,k]of[[-11.2,"#ffb060",.045],[-6.6,"#ff9a4a",.06],[-2,"#8f5cff",.07],[2.6,"#ffa050",.07],[7.3,"#5fd0ff",.07]])add3(18,1.7,z,3.6,c,k);let q2=new Qr;q2.setAttribute("position",new Ee(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),q2.setIndex([0,1,2,2,1,3]),q2.setAttribute("gp",new si(new Float32Array(L2.flatMap(l=>l.slice(0,4))),4)),q2.setAttribute("gc",new si(new Float32Array(L2.flatMap(l=>[l[4].r,l[4].g,l[4].b])),3)),q2.instanceCount=L2.length;let w=new Ce(q2,new ue({transparent:!0,depthWrite:!1,blending:ki,vertexShader:"attribute vec4 gp; attribute vec3 gc; varying vec2 v; varying vec3 c; void main(){ v=position.xy; c=gc; vec4 p=viewMatrix*vec4(gp.xyz,1.); p.xy+=v*gp.w; p.z+=min(.25,gp.w*.3); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 v; varying vec3 c; void main(){ float d=length(v), a=max(0.,1.-d); gl_FragColor=vec4(c*(pow(a,2.6)+.35*pow(a,9.)),1.); }"}));w.frustumCulled=!1,w.renderOrder=7,S2.add(w)}misc(){let S2=this.sc,sh2=tex(cv(128,128,g=>{let k=g.createRadialGradient(64,64,6,64,64,64);k.addColorStop(0,"#000b"),k.addColorStop(.5,"#0006"),k.addColorStop(1,"#0000"),g.fillStyle=k,g.fillRect(0,0,128,128)}));if(this.shM=new kn({map:sh2,transparent:!0,depthWrite:!1,toneMapped:!1}),this.ring=new Ce(new zr(.24,.016,6,44).rotateX(-Math.PI/2).scale(1,.35,1),disp(new kn({color:"#5fe6ff",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}))),this.ring.renderOrder=9,this.ring.visible=!1,S2.add(this.ring),this.hi){let c=this.comp=new ml(this.r,new fe(4,4,{type:Ae,samples:4}));c.addPass(new gl(S2,this.cam)),c.addPass(this.bloom=new Hs(new wt(4,4),.044,.45,2)),c.addPass(new _l);let b=this.bloom.blendMaterial;b&&Object.assign(b,{blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201})}}light(x,z,out){let p=this.probe,n2=p.nx,fx=Math.max(0,Math.min(n2-1.001,x-p.x0)),fz=Math.max(0,Math.min(p.nz-1.001,z-p.z0)),i19=fx|0,j=fz|0,u=fx-i19,v=fz-j,d=p.d,g=k=>{let q2=d[k]/255;return q2*q2*p.mul};for(let a2=0;a2<6;a2++){let o=(k,c2)=>(k*6+a2)*3+c2,k0=j*n2+i19,k1=k0+n2,c=[0,1,2].map(c2=>(g(o(k0,c2))*(1-u)+g(o(k0+1,c2))*u)*(1-v)+(g(o(k1,c2))*(1-u)+g(o(k1+1,c2))*u)*v);out[a2].set(...c)}}sign(i19,r){let q2=this.signs[i19],k=r?r.l+r.t+r.v:"-";if(q2.k===k)return;q2.k=k;let g=q2.g,w=1024,h2=128;if(g.textBaseline="middle",g.textAlign="left",r){let hot=r.k>1;g.fillStyle=hot?"#2a1a02":r.k?"#062338":"#0c0f16",g.fillRect(0,0,w,h2),g.fillStyle=hot?"#ffcf3a":"#7fe9ff",g.font=`700 58px ${F}`,g.fillText(r.l,26,h2/2+4);let lw=r.l?g.measureText(r.l).width+48:26;g.font=`700 58px ${F}`;let vw=Math.min(430,g.measureText(r.v).width);g.fillStyle="#ffffff",g.font=`600 46px ${F}`;let t=r.t;for(;t.length>1&&g.measureText(t).width>w-lw-vw-60;)t=t.slice(0,-1);g.fillText(t===r.t?t:t+"…",lw,h2/2+4),g.textAlign="right",g.fillStyle=hot?"#ffcf3a":"#bfe6ff",g.font=`700 58px ${F}`,g.fillText(r.v,w-26,h2/2+4,430)}else{let d=g.createLinearGradient(0,0,w,0);d.addColorStop(0,"#0d1230"),d.addColorStop(.5,"#1d1f52"),d.addColorStop(1,"#0d1230"),g.fillStyle=d,g.fillRect(0,0,w,h2);let x0=(w-72-LW2*.92)/2;g.strokeStyle="#ffa884",g.lineWidth=8,g.beginPath(),g.arc(x0+32,h2/2,32,0,7),g.stroke(),g.fillStyle="#ffa884",g.beginPath(),g.arc(x0+32,h2/2,8,0,7),g.fill(),logo(g,x0+84,h2/2-45,92,"#fff4ea")}q2.t.needsUpdate=!0}warm(av){[0,1,2].forEach(i19=>setTimeout(()=>prep(i19),1200+i19*600));let P3=this.person("warm",av),all=[];this.label(P3,"暖機","暖機"),P3.root.position.set(this.cam.position.x-2,0,this.cam.position.z),P3.mir.visible=P3.line.visible=!0,this.mark(0,0),this.lod(),this.cab.forEach(q2=>{for(let o of[q2.near,q2.far,q2.mir,q2.hn,q2.hf])o.visible=!0,o.count=Math.max(1,o.count)}),this.sc.traverse(o=>{(o.isMesh||o.isSprite)&&(all.push([o,o.frustumCulled]),o.frustumCulled=!1)}),P3.mesh.updateMatrixWorld(!0),this.shade(P3,0),this.shK=P3.shm;try{this.render()}finally{this.shade(null);for(let[o,f]of all)o.frustumCulled=f;this.mark(),this.remove("warm"),this.cabK=""}}person(id2,av){let P3=newActor(av),root=new zn;root.add(P3.mesh,P3.line,P3.mir),P3.mir.frustumCulled=!1,P3.mir.renderOrder=2,Object.assign(P3,{id:id2,root,w:0,wt:Math.random()*3,it:Math.random()*20,arm:0,wave:0,smileT:0,x:null,tag:null,lt:-1,st:0,vx:0,vz:0});let s=new Ce(this.shG||=new zi(.92,.78).rotateX(-Math.PI/2),this.shM);return s.position.y=.012,s.renderOrder=-4,root.add(s),this.sc.add(root),this.people.set(id2,P3),P3}label(P3,name2,say4){let k=name2+"|"+(say4||"");if(P3.lk===k||(P3.lk=k,P3.tag&&(P3.tag.material.map.dispose(),P3.tag.material.dispose(),P3.root.remove(P3.tag),P3.tag=null),!name2&&!say4))return;let c=cv(512,200,g=>{g.textAlign="center",g.font=`600 30px ${F}`;let n2=name2.slice(0,16),w=g.measureText(n2).width+28;if(n2&&(g.fillStyle="#1a1230d8",g.beginPath(),g.roundRect(256-w/2,152,w,44,10),g.fill(),g.strokeStyle="#7fe9ffb0",g.lineWidth=2,g.stroke(),g.fillStyle="#fff",g.fillText(n2,256,185)),say4){let L2=[],C=[...say4];g.font=`600 ${C.length>13?32:36}px ${F}`;let cur2="";for(let c2 of C){if(g.measureText(cur2+c2).width>460&&(L2.push(cur2),cur2="",L2.length===2))break;cur2+=c2}L2.length<2&&cur2?L2.push(cur2):(cur2||C.length>L2.join("").length)&&(L2[1]=L2[1].slice(0,-1)+"…");let W=Math.min(504,Math.max(...L2.map(s2=>g.measureText(s2).width))+40),h2=L2.length*42+20,y=122-h2;g.fillStyle="#f6f4ff",g.beginPath(),g.roundRect(256-W/2,y,W,h2,16),g.fill(),g.beginPath(),g.moveTo(244,120),g.lineTo(256,138),g.lineTo(268,120),g.fill(),g.fillStyle="#1a1230",L2.forEach((s2,i19)=>g.fillText(s2,256,y+44+i19*42))}}),s=P3.tag=new Lr(disp(new _s({map:tex(c),depthWrite:!1,toneMapped:!1})));s.scale.set(1.15,.45,1),s.position.y=P3.S.h.h+.3,s.renderOrder=10,P3.root.add(s)}remove(id2){let P3=this.people.get(id2);if(P3){this.sc.remove(P3.root);for(let m of[P3.mesh,P3.line,P3.mir,P3.shm!==this.shK?P3.shm:null])m?.material.dispose();this.shP===P3&&this.shade(null),this.people.delete(id2)}}sync(actors,dt){let ids=new Set;this.clock+=dt,this.tm.value=this.clock%1e3,this.ring.visible&&this.ring.scale.setScalar(1+(this.ring.scale.x-1)*Math.exp(-dt*9)),this.ring.material.opacity=.55+.35*Math.sin(this.clock*7);let C=this.cam.position,near=[],pov=null,povC=-1;for(let a2 of actors){ids.add(a2.id);let P3=this.people.get(a2.id);P3&&P3.av!==a2.av&&(P3.st0===a2.av%3?dress(P3,a2.av):(this.remove(a2.id),P3=null)),P3||(P3=this.person(a2.id,a2.av),P3.st0=a2.av%3),P3.x===null&&(P3.x=a2.x,P3.z=a2.z,P3.ry=a2.ry);let k=1-Math.exp(-dt*9),ox=P3.x,oz=P3.z;Math.hypot(a2.x-P3.x,a2.z-P3.z)>4&&(P3.x=a2.x,P3.z=a2.z),a2.snap?(P3.x=a2.x,P3.z=a2.z):(P3.x+=(a2.x-P3.x)*k,P3.z+=(a2.z-P3.z)*k);let dr2=(a2.ry-P3.ry)%(2*Math.PI);dr2>Math.PI&&(dr2-=2*Math.PI),dr2<-Math.PI&&(dr2+=2*Math.PI),P3.ry+=dr2*(a2.snap?1-Math.exp(-dt*13):k);let sp2=a2.push?.9:dt?Math.hypot(P3.x-ox,P3.z-oz)/dt:0;P3.w+=((sp2>.25?1:0)-P3.w)*k,P3.wt+=dt*Math.max(.6,Math.min(1.9,sp2/1.3)),P3.it+=dt;let fy=this.lvl(P3.x,P3.z);P3.fl=(P3.fl??fy)+(fy-(P3.fl??fy))*Math.min(1,dt*14),P3.root.position.set(P3.x,P3.fl,P3.z),P3.root.rotation.y=P3.ry;let far=Math.hypot(P3.x-C.x,P3.z-C.z),hide=a2.hide||a2.id!=="me"&&far<.5&&!a2.pov;if(P3.root.visible=!hide,hide)continue;if(this.label(P3,a2.name,a2.say),P3.tag){let q2=Math.min(1,Math.max(.34,far/3));P3.tag.visible=far>.9&&!a2.pov,P3.tag.scale.set(1.15*q2,.45*q2,1),P3.tag.position.y=P3.S.h.h+.075+.225*q2}P3.mesh.material.uniforms.uPov.value.x=P3.line.material.uniforms.uPov.value.x=a2.pov?1:0,P3.pov=!!a2.pov,a2.pov&&(pov=P3,povC=a2.cab),P3.far=far,near.push(P3);let c=a2.cab>=0?CABS[a2.cab]:null,at=!!c&&sp2<.3;P3.arm+=((at&&(a2.sess||a2.tap||a2.arms)?1:0)-P3.arm)*Math.min(1,dt*5);let on2=P3.arm>.02&&!!c;P3.on=on2,P3.cb=a2.cab;let cy=Math.cos(P3.ry),sy=Math.sin(P3.ry),loc=(x,y,z)=>{let dx=x-P3.x,dz=z-P3.z;return[dx*cy-dz*sy,y-P3.fl,dx*sy+dz*cy]},see=null;if(on2)see=loc(c.x,1.5,c.z-.19*(c.ry?-1:1));else if(a2.see>=0&&P3.w<.4){let q2=CABS[a2.see];see=loc(q2.x,1.52,q2.z)}else a2.look&&(see=loc(...a2.look));let play=null;if(on2){let cc2=Math.cos(c.ry-P3.ry),ss2=Math.sin(c.ry-P3.ry),o=loc(c.x,CABY,c.z),S2=a2.sess,t=a2.time||0;P3.stp=[o[0],o[1],o[2],cc2,ss2],S2?play={side:this.side[a2.cab],kt:S2.kt,down:S2.down,next:S2.next||this.ahead(S2,t),t,on:S2.on,dir:S2.dir||0,nd:S2.nd||0}:a2.tap?play=this.fake(P3,a2.cab):play=P3.rest||={side:1,kt:Array(8).fill(-1e9),down:Array(8).fill(!1),t:0,on:!1},play.side=this.side[a2.cab];let H=this.on1[a2.cab]||={};H.P!==P3&&(H.P=P3,H.mv=void 0),H.at=this.clock}a2.say&&a2.say!==P3.said&&(P3.wave=2.2),P3.said=a2.say,P3.wave=Math.max(0,P3.wave-dt);let wv=!on2&&P3.w<.5&&P3.wave>0?Math.min(1,P3.wave*4,(2.2-P3.wave)*5):0;P3.wv=(P3.wv||0)+(wv-(P3.wv||0))*Math.min(1,dt*12);let vx=dt?(P3.x-ox)/dt:0,vz=dt?(P3.z-oz)/dt:0;if((far<16||(this.clock*20|0)%2)&&pose(P3,{dt,w:P3.w,wt:P3.wt,it:P3.it,look:see,arm:on2?P3.arm:0,play,step:P3.stp,near:far<(SLIM?5.5:8),wave:P3.wv,smile:a2.say||a2.joy?1:0,vel:[vx*cy-vz*sy,0,vx*sy+vz*cy]}),this.clock-P3.lt>.12||a2.snap){P3.lt=this.clock;let A2=P3.u.uAC.value;this.light(P3.x,P3.z,A2);let r=P3.u.uRim.value,q2=A2.reduce((m,v2)=>v2.x+v2.y+v2.z>m.x+m.y+m.z?v2:m,A2[0]);if(r.copy(q2).multiplyScalar(1.5),on2){let h2=this.cu.uCH.value[a2.cab];r.x+=h2.x*.25,r.y+=h2.y*.25,r.z+=h2.z*.25}P3.u.uGain.value=P3.x>CURB?1.25:1.3;let w=Math.cos(-P3.ry),v=Math.sin(-P3.ry),fx=this.look;P3.u.uD.value.set(-Math.sin(fx.yaw+.7)*-1,.75,-Math.cos(fx.yaw+.7)*-1).normalize()}}near.sort((p,q2)=>p.far-q2.far),near.forEach((P3,i19)=>{let l=P3.pov?9:P3.far<3.6&&i19<2?0:P3.far<8&&i19<8?1:2;P3.lodN!==l&&(P3.lodN=l,P3.mesh.geometry=P3.line.geometry=l===9?fine(P3.S):P3.S.G[l]),this.keyLight(P3,P3.on?P3.cb:-1),P3.line.visible=P3.far<7&&i19<6,P3.mir.visible=P3.far<9&&i19<8});for(let id2 of[...this.people.keys()])ids.has(id2)||this.remove(id2);this.lod(),this.shade(pov,povC)}keyLight(P3,i19){let u=P3.u,on2=i19>=0&&P3.far<4.5;if(u.uKM.value.w=on2?1:0,!on2)return;let m=this.side[i19]===2?-1:1,v=this.v3||=new F2,lv2=this.scr[i19].lv;for(let l=0;l<8;l++){let p=l?KEY[m<0?8-l:l]:DISC;v.set(m*p.x,p.y+.003,p.z).applyMatrix4(this.mats[i19]),u.uKL.value[l].set(v.x,v.y,v.z,lv2[l])}}shade(P3,i19){if(this.shP=P3,!P3){this.shQ&&(this.shQ.visible=!1);return}if(!this.shQ){this.shT=new fe(512,256,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.shS=new Pr,this.shB=new le(0,.27,.56,.22),this.shL=new F2(0,.42,1.0065);let g=new zi(2,2);this.shQ=new Ce(g,new ue({uniforms:{uM:{value:this.shT.texture},uSB:{value:this.shB}},transparent:!0,depthWrite:!1,vertexShader:"uniform vec4 uSB; varying vec2 vU; varying float vZ; void main(){ vU=position.xy*.5+.5; vec3 p=vec3(uSB.x+position.x*uSB.z,1.0094,uSB.y-position.y*uSB.w); vZ=p.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform sampler2D uM; uniform vec4 uSB; varying vec2 vU; varying float vZ; void main(){ float a=0.,b=0.; vec2 k=.5/uSB.zw; for(int i=0;i<14;i++){ float f=float(i), r=sqrt((f+.5)/14.); vec2 d=vec2(cos(f*2.39996),sin(f*2.39996))*r*k; a+=texture2D(uM,vU+d*.0045).r; b+=texture2D(uM,vU+d*.017).r; } float s=(a*.55+b*.45)/14.*(1.-smoothstep(.415,.44,vZ)); if(s<.004) discard; gl_FragColor=vec4(.012,.0,.035,s*.66); }"})),this.shQ.matrixAutoUpdate=!1,this.shQ.frustumCulled=!1,this.shQ.renderOrder=4,this.sc.add(this.shQ)}let m=this.side[i19]===2?-1:1;this.shB.x=m*-.13,this.shB.z=.42;let M=this.mats[i19],o=shadowOf(P3,this.shB,this.shL);this.shS.children[0]!==o&&(this.shS.clear(),this.shS.add(o),o.frustumCulled=!1,o.matrixAutoUpdate=!1),P3.root.updateMatrixWorld(!0),o.matrix.copy(P3.mesh.matrixWorld),o.matrixWorld.copy(o.matrix),o.material.uniforms.uInv.value.copy(M).invert(),this.shQ.matrix.copy(M),this.shQ.matrixWorld.copy(M),this.shQ.visible=!0}ahead(S2,t){let c=S2.c||S2.chart,N=c?.notes;if(!N)return null;let o=S2.ah||={n:Array(8).fill(1e9),i:0};for(o.t!==void 0&&t<o.t-500&&(o.i=0),o.t=t;o.i<N.length&&N[o.i].t<t-20;)o.i++;o.n.fill(1e9);for(let i19=o.i;i19<N.length&&N[i19].t<t+500;i19++){let l=N[i19].lane;l>=0&&l<8&&N[i19].t-t<o.n[l]&&(o.n[l]=Math.max(0,N[i19].t-t))}return o.n}fake(P3,cab){let f=P3.fk||={side:1,kt:Array(8).fill(-1e9),down:Array(8).fill(!1),next:Array(8).fill(1e9),t:0,on:!0,q:[]};for(f.t=this.clock*1e3;f.q.length<14;){let last2=f.q.length?f.q[f.q.length-1][0]:f.t+200;f.q.push([last2+[95,95,190,95,380][Math.random()*5|0],Math.random()<.08?0:1+(Math.random()*7|0)])}for(f.next.fill(1e9);f.q.length&&f.q[0][0]<=f.t;){let[t,l]=f.q.shift();f.kt[l]=t}for(let[t,l]of f.q)f.next[l]=Math.min(f.next[l],t-f.t);return f}screens(views,focus){let cam=this.cam.position,order=CABS.map((c,i19)=>[Math.hypot(c.x-cam.x,c.z-cam.z),i19]).sort((a2,b)=>a2[0]-b[0]),budget=this.hi?5:SLIM?1:2,moved=!1,L2=this.look,fx=-Math.sin(L2.yaw),fz=-Math.cos(L2.yaw),U=this.cu,dt=Math.min(.1,Math.max(0,this.clock-(this.sT||0)));this.sT=this.clock;for(let[d,i19]of order){let q2=this.scr[i19],v=views[i19],video=v.video&&v.video.videoWidth?v.video:null,sd2=v.side===2?2:1;if(this.side[i19]!==sd2&&(this.side[i19]=sd2,moved=!0),video){q2.src!==video&&(q2.vt?.dispose(),q2.vt=new Ur(video),q2.vt.colorSpace=ze,q2.src=video,q2.sm.needsUpdate=!0);let r=video.videoWidth/video.videoHeight/(.98/.551);if(q2.ar!==r){q2.ar=r,q2.sp.matrix.copy(q2.f0).scale(new F2(Math.min(1,r),Math.min(1,1/r),1));let e=q2.f0.elements;q2.sp.matrix.setPosition(e[12]+e[8]*.0012,e[13]+e[9]*.0012,e[14]+e[10]*.0012),q2.sp.matrixWorldNeedsUpdate=!0}q2.sm.map=q2.vt}else{if(q2.src){q2.vt.dispose(),q2.vt=q2.src=null,q2.sm.needsUpdate=!0,q2.ar=1,q2.sp.matrix.copy(q2.f0);let e=q2.f0.elements;q2.sp.matrix.setPosition(e[12]+e[8]*.0012,e[13]+e[9]*.0012,e[14]+e[10]*.0012),q2.sp.matrixWorldNeedsUpdate=!0}q2.sm.map=q2.tx,this.clock>=q2.next&&budget>0&&(d<34||i19===focus)&&(!SLIM||i19===focus||(CABS[i19].x-cam.x)*fx+(CABS[i19].z-cam.z)*fz>-1)&&(budget--,v.draw(q2.g2,640,360),q2.tx.needsUpdate=!0,q2.next=this.clock+(d>14?1.5:v.s?SLIM?i19===focus||d<3.5?.03:d<7?.06:.2:i19===focus?0:d<3.5?.025:d<7?.06:.12:.5))}let s=v.k||(v.eye||v.kp?null:v.s),A2=U.uCA.value[i19],B2=U.uCB.value[i19],lv2=q2.lv,dc2=Math.exp(-dt*36),hit2=0;for(let l=0;l<8;l++){let on2=!!s?.down[l];on2&&(hit2=1),lv2[l]=on2?1:lv2[l]*dc2<.01?0:lv2[l]*dc2}A2.set(lv2[0],lv2[1],lv2[2],lv2[3]),B2.set(lv2[4],lv2[5],lv2[6],lv2[7]),q2.pu=Math.max(hit2,q2.pu*Math.exp(-dt*9)),q2.hue.set(v.hue||"#59666e");let act2=s||v.s||video?.25+.75*q2.pu:0;U.uCH.value[i19].set(q2.hue.r,q2.hue.g,q2.hue.b,act2),U.uCS.value[i19].y+=dt*(act2?1.1:.35);let H=this.on1[i19];if(H&&this.clock-H.at<.25){let mv=H.P.sc?.mv||0;H.mv!==void 0&&(this.spin[i19]+=(mv-H.mv)*.62*(sd2===2?1:-1)),H.mv=mv}else lv2[0]>.3&&(this.spin[i19]+=dt*6*(sd2===2?1:-1))}moved&&this.place();let M=this.m4||=new se,E=this.m5||=new se,dn2=[0,0];CABS.forEach((c,i19)=>{E.makeRotationY(-this.spin[i19]).setPosition((this.side[i19]===2?-1:1)*DISC.x,0,DISC.z);let f2=Math.hypot(c.x-cam.x,c.z-cam.z)<3.4?0:1,o=this.discs[f2],k=dn2[f2]++;o.setMatrixAt(k,M.multiplyMatrices(this.mats[i19],E)),o.ci.setX(k,i19)}),this.discs.forEach((o,f2)=>{o.count=dn2[f2],o.visible=dn2[f2]>0,o.instanceMatrix.needsUpdate=o.ci.needsUpdate=!0});let f=focus>=0?focus:0,bm2=this.bigP||=this.big.material,nm2=this.scr[f].sm.map;bm2.map!==nm2&&(!!bm2.map?.isVideoTexture!=!!nm2?.isVideoTexture&&(bm2.needsUpdate=!0),bm2.map=nm2),bm2.color.set("#e4e4e4");{let v=views[f],on2=v&&(v.s||v.k||v.video&&v.video.videoWidth),w=on2?bm2:this.waveM;this.big.material!==w&&(this.big.material=this.bigM.material=w)}}hole(i19){if(this.hc===i19)return;let set=(k,m)=>{let q2=this.scr[k];q2&&(q2.sp.material=m)};this.hc>=0&&set(this.hc,this.scr[this.hc].sm),this.hc=i19,i19>=0&&set(i19,this.hm)}quad(i19){let q2=this.scr[i19];if(!q2)return null;let w=innerWidth,h2=innerHeight,v=this.v4||=new le,o=[];q2.sp.updateWorldMatrix(!0,!1);for(let[x,y]of[[-1,1],[1,1],[1,-1],[-1,-1]]){if(v.set(x,y,0,1).applyMatrix4(q2.sp.matrixWorld).applyMatrix4(this.cam.matrixWorldInverse).applyMatrix4(this.cam.projectionMatrix),v.w<.12)return null;o.push([(v.x/v.w*.5+.5)*w,(.5-v.y/v.w*.5)*h2])}let s=0;for(let k=0;k<4;k++){let a2=o[k],b=o[(k+1)%4];s+=a2[0]*b[1]-b[0]*a2[1]}if(s<60)return null;let X=o.map(p=>p[0]),Y=o.map(p=>p[1]);return Math.max(...X)<0||Math.min(...X)>w||Math.max(...Y)<0||Math.min(...Y)>h2?null:o}lvl(x,z){return x>CURB?ROAD:Math.abs(z)<3.45||Math.abs(z)>5.1||x>5.5?0:CABS.find(c2=>{let u=Math.abs(x-c2.x),v=(z-c2.z)*(c2.ry?-1:1);return u<.81&&v<1.01&&(u-.53)*.34+(v-1.01)*.28<0})?.11:0}solids(){if(this.sol)return this.sol;let N=5.6,W=5.98,Z=ROOM.z+.4;return this.sol=[[-7.2,5.45,-N,-4.22,2.4],[-7.2,5.45,4.22,N,2.4],[-9.6,-7.78,-2.84,2.84,3.4],[-9.6,-7.1,3.1,N,3.4],[-9.6,-8.7,-N,-2.84,3.4],[-8.92,-7.1,-N,-5.06,3.4],[-6.08,-2.28,-.8,.8,.86],[-.36,2.56,-.94,.94,1.05],[-9.6,W,-Z,-N,9],[-9.6,W,N,Z,9],[5.45,6.18,-5.66,-4.99,3.4],[5.45,6.18,4.99,5.66,3.4],[5.6,6.18,-Z,-10.18,3.4],[5.6,6.18,10.18,Z,3.4],[8.76,9.42,-5.64,-5,3.4],[8.76,9.42,5,5.64,3.4],[8.76,9.42,-Z,-10.26,3.4],[8.76,9.42,10.26,Z,3.4],[6.52,7.2,4.42,5.04,1.15],[6.34,6.76,-4.82,-4.38,.92],[6.22,6.7,5.18,5.66,1.3],[6.22,7.16,-6.28,-5.7,1.18],[8.4,8.86,-4.99,-4.5,1.2],[8.42,8.9,4.52,4.99,.9],[8.4,8.84,5.76,6.22,1.2],[8.12,8.74,-8.86,-7.04,1.1],[6.02,6.7,-9.78,-9.06,.64],[6.16,6.58,-10.2,-9.78,1.2],[6.16,6.56,9.75,10.18,.66],[9.6,11.56,-4.66,-3.04,1.15],[9.6,11.56,2.98,3.72,1.15],[9.6,11.56,7.16,8.8,1.15],[9.6,11.56,-9.12,-8.38,1.15],[9.78,10.18,10,10.4,.7]]}push(x,z,r){for(let k=0;k<3;k++){x=Math.max(ROOM.x0+r,Math.min(ROOM.x1-r,x)),z=Math.max(-ROOM.z+r,Math.min(ROOM.z-r,z));let ok=!0;for(let b of this.solids()){let cx=Math.max(b[0],Math.min(b[1],x)),cz=Math.max(b[2],Math.min(b[3],z)),dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz);if(!(d>=r))if(ok=!1,d>1e-6)x=cx+dx/d*r,z=cz+dz/d*r;else{let e=[x-b[0],b[1]-x,z-b[2],b[3]-z],i19=e.indexOf(Math.min(...e));i19===0?x=b[0]-r:i19===1?x=b[1]+r:i19===2?z=b[2]-r:z=b[3]+r}}if(ok)break}return[x,z]}move(x,z,vx,vz,r=.28){let L2=Math.hypot(vx,vz);if(L2<1e-6)return[x,z];let n2=Math.max(1,Math.ceil(L2/.12)),X=x,Z=z;for(let i19=0;i19<n2;i19++)[X,Z]=this.push(X+vx/n2,Z+vz/n2,r);if(((X-x)*vx+(Z-z)*vz)/L2>L2*.5)return[X,Z];let tx2=X+vx/L2*.1,tz=Z+vz/L2*.1,b=this.solids().find(b2=>{let cx=Math.max(b2[0],Math.min(b2[1],tx2)),cz=Math.max(b2[2],Math.min(b2[3],tz));return Math.hypot(tx2-cx,tz-cz)<r});if(!b)return[X,Z];let side=Z>b[2]&&Z<b[3]?1:X>b[0]&&X<b[1]?0:Math.abs(vx)>Math.abs(vz)?1:0,[p,lo2,hi2,l0,l1,vt]=side?[Z,b[2]-r,b[3]+r,-ROOM.z+r,ROOM.z-r,vz]:[X,b[0]-r,b[1]+r,ROOM.x0+r,ROOM.x1-r,vx],a2=lo2<l0||!this.open(side?X:lo2-.02,side?lo2-.02:Z,r-.01)?99:p-lo2,c=hi2>l1||!this.open(side?X:hi2+.02,side?hi2+.02:Z,r-.01)?99:hi2-p,go3=Math.abs(vt)>L2*.12&&(vt<0?a2:c)<99?Math.sign(vt):a2<c?-1:1;if(Math.abs(vt)>L2*.35&&(vt<0?a2:c)>=99)return[X,Z];if((go3<0?a2:c)>(Math.abs(vt)>L2*.12?3:1.3))return[X,Z];let s=go3*L2*.9;return this.push(X+(side?0:s),Z+(side?s:0),r)}open(x,z,r=.275){return x>=ROOM.x0+r&&x<=ROOM.x1-r&&Math.abs(z)<=ROOM.z-r&&!this.solids().some(b=>Math.hypot(x-Math.max(b[0],Math.min(b[1],x)),z-Math.max(b[2],Math.min(b[3],z)))<r)}line(x0,z0,x1,z1){let n2=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/.06));for(let i19=1;i19<=n2;i19++)if(!this.open(x0+(x1-x0)*i19/n2,z0+(z1-z0)*i19/n2))return!1;return!0}spot(x,z){if(this.open(x,z,.3))return[x,z];let b=1e9,o=[SPAWN.x,SPAWN.z];for(let X=ROOM.x0;X<=ROOM.x1;X+=.15)for(let Z=-ROOM.z;Z<=ROOM.z;Z+=.15){let d=(X-x)**2+(Z-z)**2;d<b&&this.open(X,Z,.3)&&(b=d,o=[X,Z])}return o}route(x0,z0,x1,z1){if([x1,z1]=this.spot(x1,z1),this.line(x0,z0,x1,z1))return[[x1,z1]];let g=.33,N=this.nodes||=this.solids().flatMap(b=>[[b[0]-g,b[2]-g],[b[1]+g,b[2]-g],[b[0]-g,b[3]+g],[b[1]+g,b[3]+g]]).filter(p=>this.open(p[0],p[1],.3)),P3=[[x0,z0],...N,[x1,z1]],L2=P3.length-1,D3=P3.map((_,i19)=>i19?1e9:0),from2=[],done2=new Set;for(;;){let u=-1;for(let i19=0;i19<=L2;i19++)!done2.has(i19)&&(u<0||D3[i19]<D3[u])&&(u=i19);if(u<0||D3[u]>=1e9||u===L2)break;done2.add(u);for(let v=1;v<=L2;v++){if(done2.has(v))continue;let d=D3[u]+Math.hypot(P3[u][0]-P3[v][0],P3[u][1]-P3[v][1]);d<D3[v]&&this.line(...P3[u],...P3[v])&&(D3[v]=d,from2[v]=u)}}if(D3[L2]>=1e9)return[[x1,z1]];let out=[];for(let v=L2;v;v=from2[v])out.unshift(P3[v]);return out}tap(px,py){let o=this.cam.position,d=new F2(px/innerWidth*2-1,1-py/innerHeight*2,.5).unproject(this.cam).sub(o).normalize(),best2=60,hit2=null,box2=(x0,x1,y0,y1,z0,z1,h2)=>{let a2=0,b=best2;for(let[p,v,lo2,hi2]of[[o.x,d.x,x0,x1],[o.y,d.y,y0,y1],[o.z,d.z,z0,z1]]){if(Math.abs(v)<1e-7){if(p<lo2||p>hi2)return;continue}let t02=(lo2-p)/v,t1=(hi2-p)/v;if(t02>t1&&([t02,t1]=[t1,t02]),a2=Math.max(a2,t02),b=Math.min(b,t1),a2>b)return}a2>.05&&(best2=a2,hit2=h2||{x:o.x+d.x*a2,z:o.z+d.z*a2})};CABS.forEach((c,i19)=>box2(c.x-.92,c.x+.92,0,2.42,c.ry?c.z-1:c.z-.5,c.ry?c.z+.5:c.z+1,{cab:i19}));for(let[id2,P3]of this.people)id2!=="me"&&P3.root.visible&&box2(P3.x-.32,P3.x+.32,0,1.85,P3.z-.32,P3.z+.32,{id:id2});for(let b of this.solids().slice(2))box2(b[0],b[1],-.2,b[4],b[2],b[3]);if(d.y<-1e-4){let t=-o.y/d.y;t<best2&&(best2=t,hit2={x:o.x+d.x*t,z:o.z+d.z*t})}if(!hit2){let t=Math.min(d.x?((d.x>0?ROOM.x1:ROOM.x0)-o.x)/d.x:99,d.z?((d.z>0?ROOM.z:-ROOM.z)-o.z)/d.z:99);hit2={x:o.x+d.x*t,z:o.z+d.z*t}}return hit2.x!==void 0&&(hit2.x=Math.max(ROOM.x0,Math.min(ROOM.x1,hit2.x)),hit2.z=Math.max(-ROOM.z,Math.min(ROOM.z,hit2.z))),hit2}mark(x,z){let m=this.ring;m.visible=x!==void 0,m.visible&&(m.position.set(x,this.lvl(x,z)+.016,z),m.scale.setScalar(1.7))}free(x,y,z,dx,dy,dz,D3,r=.2){let n2=Math.ceil(D3/.08);for(let i19=1;i19<=n2;i19++){let t=D3*i19/n2,X=x+dx*t,Y=y+dy*t,Z=z+dz*t;if(X<ROOM.x0+r||X>16.4||Math.abs(Z)>14||Y>(X<5.8?2.66:X<9.6?2.96:7)||Y<.22||this.solids().some(b=>Y<b[4]+.1&&X>b[0]-r&&X<b[1]+r&&Z>b[2]-r&&Z<b[3]+r))return D3*(i19-1)/n2}return D3}size(w,h2,dpr2){this.r.setPixelRatio(dpr2),this.r.setSize(w,h2,!1),this.comp?.setPixelRatio(dpr2),this.comp?.setSize(w,h2),this.cam.aspect=w/h2,this.lens(this.tp)}lens(tp3,sh2=0,fov=0,sx=0){this.tp=tp3;let w=innerWidth,hh2=innerHeight,k=[sh2,sx,w,hh2].join();this.lk!==k&&(this.lk=k,sh2||sx?this.cam.setViewOffset(w,hh2,sx*w,-sh2*hh2,w,hh2):this.cam.clearViewOffset());let f=fov||(this.cam.aspect<1?tp3?66:76:tp3?56:60);(this.cam.fov!==f||this.asp!==this.cam.aspect)&&(this.cam.fov=f,this.asp=this.cam.aspect,this.cam.updateProjectionMatrix())}lite(){if(this.hi)return this.hi=!1,hiOff(),this.comp?.dispose?.(),this.comp=null,!0;if(this.low)return!1;this.low=!0,this.cabK="";for(let o of this.lines)o.visible=!1;this.sc.traverse(o=>{(o.renderOrder===2||o.renderOrder===3)&&(o.visible=!1)}),this.rn.geometry.instanceCount>>=1;for(let o of this.flo){let m=o.material;m.blending=oi,m.transparent=!1,m.defines={...m.defines,LOW:1},m.needsUpdate=!0}return!0}render(){if(this.cam.rotation.set(this.look.pitch,this.look.yaw,0),this.shP&&this.shQ.visible){let r=this.r,c=r.getClearColor(this.cc||=new Nt),k=r.getClearAlpha(),ac2=r.autoClear;r.setRenderTarget(this.shT),r.setClearColor(0,0),r.clear(!0,!1,!1),r.autoClear=!1,r.render(this.shS,this.cam),r.autoClear=ac2,r.setRenderTarget(null),r.setClearColor(c,k)}this.cull(),this.comp?this.comp.render():this.r.render(this.sc,this.cam)}};var mk2=(w,h2)=>{let c=document.createElement("canvas");return c.width=w,c.height=h2,c.getContext("2d",{willReadFrequently:!0,alpha:!1})},hue=(r,g,b)=>{let mx=Math.max(r,g,b),mn2=Math.min(r,g,b),d=mx-mn2;if(mx<1||d/mx<.28)return"W";let h2=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return h2>2.6&&h2<4.75?"B":h2<.55||h2>5.2?"R":"X"},cap2=e=>e.beams>.45,pop=v=>{let n2=0;for(;v;)v&=v-1,n2++;return n2},HTW=[.1,.1,.28,.55,.8,1],Eye=class _Eye{constructor(win=[0,1]){this.win=win,this.reset()}reset(){Object.assign(this,{side:0,sure:!1,lanes:null,on:!1,down:Array(8).fill(!1),kt:Array(8).fill(-1e9),next:Array(8).fill(1e9),jy:0,v:0,t:0,seen:-1e9,conf:0,beams:0,bp:.7,raw:!0,got:0,kids:null,pick:null,ver:(this.ver||0)+1}),this.vote=new Float32Array(400*52),this.col=new Float32Array(400*52*3),this.yb=new Uint16Array(400*52),this.yo=new Uint16Array(400*52),this.ev=new Float32Array(400*52),this.bg=null,this.nScan=0,this.lastScan=-1e9,this.lastFit=-1e9,this.R=null}get where(){return this.sure||this.lanes&&this.t-this.t0>3200?this.side:0}get ok(){return this.got<6||!this.lanes||this.conf<6?0:this.conf+(this.sure?1.5:0)}get ready(){return!!this.lanes&&this.jy>0}feed(src,w,h2,t,scan){if(!w||!h2)return;if(h2>w*1.15&&this.win[1]===1&&!this.win[0])return this.tall(src,w,h2,t);(t<this.t-500||t-this.t>4e3)&&this.soft(t),this.t=this.rt=t;let gap=this.ready?t-this.seen>2500?90:350:60;t-this.lastScan>=gap&&(this.lastScan=t,this.scan(src,w,h2),t-this.lastFit>(this.ready?1500:400)&&(this.lastFit=t,this.fit())),this.lanes&&!scan&&this.read(src,w,h2,t)}tall(src,w,h2,t){let K=this.kids||=[0,.16666666666666666,.3333333333333333,.5].map(y=>new _Eye([y,y+.5])),e=this.pick;if(e&&t-Math.max(e.seen,this.pt)>2e4){this.pick=e=null;for(let k of K)k.got=0}if(e)e.feed(src,w,h2,t);else{if(this.fo&&(t-this.ft>3e3||t<this.ft)&&(this.fo.cool=t+4e3,this.fo=null),!this.fo){this.ki=((this.ki??-1)+1)%4,K[this.ki].feed(src,w,h2,t,!0);let q2=k=>k.lanes&&k.conf>5&&!(t<k.cool&&t>k.cool-4e3)?k.conf+(k.sure?1.5:0):0,c=K.reduce((a2,b)=>q2(b)>q2(a2)?b:a2);if(!q2(c))return void(this.t=t);this.fo=c,this.ft=t,c.R=null,c.jy=c.got=0}if(e=this.fo,e.feed(src,w,h2,t),!e.ok)return void(this.t=t);this.pick=e,this.fo=null,this.pt=t}for(let k of["side","sure","lanes","on","down","kt","next","jy","v","t","t0","seen","conf","beams","bp","raw"])this[k]=e[k];this.win0=e.win[0]}soft(t=this.t){for(let k of this.kids||[])k.soft(t);let known=!!this.where,S2=this.R;if(S2){for(let T2 of S2.tr)T2.length=0;S2.pt=0,S2.lb=null,S2.pl.fill(-1e9),S2.hb.fill(-1e9),S2.hold.fill(0),S2.ar=S2.chk=S2.ck=null;for(let b of S2.beam)b.on=!1,b.t=-1e9,b.h=null}this.down.fill(!1),this.next.fill(1e9),this.kt.fill(-1e9),this.seen=this.lanes?t:-1e9,this.lastScan=this.lastFit=this.ct=-1e9,this.pt=t,known&&(this.t0=t-4e3)}scan(src,w,h2){let[v0,v1]=this.win,sy=v0*h2,sh2=(v1-v0)*h2,H=Math.max(60,Math.min(420,Math.round(400*sh2/w)));(!this.sc||this.sh!==H)&&(this.sc=mk2(400,H),this.sh=H,this.bg=null),this.sc.drawImage(src,0,sy,w,sh2,0,0,400,H);let d=this.sc.getImageData(0,0,400,H).data,n2=400*H;if(!this.bg){this.bg=new Float32Array(n2);for(let i19=0;i19<n2;i19++)this.bg[i19]=Math.max(d[i19*4],d[i19*4+1],d[i19*4+2]);return}if(!this.lanes||this.conf<7&&!this.sure){let pv=this.pv?.length===n2?this.pv:this.pv=new Uint8Array(n2),q2=0;for(let i19=0,p=0;i19<n2;i19++,p+=4){let v=d[p+1];q2+=v>pv[i19]?v-pv[i19]:pv[i19]-v,pv[i19]=v}if(q2>n2*26&&this.t-(this.ct??-1e9)>1800){this.ct=this.t;for(let a2 of[this.vote,this.col,this.yb,this.yo])a2.fill(0);this.nScan=0,this.lanes=this.R=null,this.jy=this.conf=this.got=0;for(let i19=0;i19<n2;i19++)this.bg[i19]=Math.max(d[i19*4],d[i19*4+1],d[i19*4+2]);return}}let bg=this.bg,vt=this.vote,cl3=this.col;if(this.nScan%72===71){let q2=this.yo;this.yo=this.yb,this.yb=q2,q2.fill(0)}let yb=this.yb;if(++this.nScan%24===0)for(let i19=0;i19<vt.length;i19++)vt[i19]&&(vt[i19]*=.82,cl3[i19*3]*=.82,cl3[i19*3+1]*=.82,cl3[i19*3+2]*=.82);for(let y=1;y<H-1;y++){let bit=1<<(y*16/H|0),x0=-1,r=0,g=0,b=0,pr2=0,pg2=0,pb=0,end=x1=>{let L2=x1-x0;if(L2>=4&&L2<52){let k=x0*52+L2;vt[k]++,yb[k]|=bit,cl3[k*3]+=r/L2,cl3[k*3+1]+=g/L2,cl3[k*3+2]+=b/L2}x0=-1};for(let x=0,i19=y*400,p=i19*4;x<400;x++,i19++,p+=4){let R=d[p],G2=d[p+1],B2=d[p+2],v=R>G2?R>B2?R:B2:G2>B2?G2:B2,q2=bg[i19],e=v-q2;bg[i19]=q2+e*(e<0?.5:.015);let lit2=e>42;x0>=0&&(!lit2||Math.abs(R-pr2)+Math.abs(G2-pg2)+Math.abs(B2-pb)>105)&&end(x),lit2&&(x0<0&&(x0=x,r=g=b=0),r+=R,g+=G2,b+=B2),pr2=R,pg2=G2,pb=B2}x0>=0&&end(400)}}fit(){let v0=this.vote,vt=this.ev,C=[],tot=0;for(let i19=0;i19<v0.length;i19++)vt[i19]=v0[i19]<1.5?0:v0[i19]*HTW[Math.min(5,pop(this.yb[i19]|this.yo[i19]))];for(let x=1;x<399;x++)for(let L2=5;L2<50;L2++){let k=x*52+L2,c=vt[k];if(c<2)continue;let s=0,mx=1;for(let a2=-1;a2<2;a2++)for(let b=-1;b<2;b++){let L22=L2-a2+b;if(L22<4||L22>=52)continue;let q2=vt[(x+a2)*52+L22];s+=q2,(q2>c||q2===c&&(a2<0||!a2&&b<0))&&(mx=0)}if(!mx)continue;let i19=k*3,c0=v0[k];C.push({a:x,b:x+L2,s,h:hue(this.col[i19]/c0,this.col[i19+1]/c0,this.col[i19+2]/c0)}),tot+=s}if(C.length<4)return;C.sort((p,q2)=>q2.s-p.s);let pk=C[0].s,P3=C.slice(0,44).filter(c=>c.s>Math.max(5,pk*.03)).sort((p,q2)=>p.a-q2.a);if(P3.length<4)return;let best2=null,Q=P3.map(c=>({...c,w:c.b-c.a,k:Math.sqrt(c.s)})),T2=[];for(let s of Q)for(let at=0;at<4;at++)for(let side2 of[1,2]){let u2=s.w,lane2=Array(8).fill(null);lane2[1+at*2]=s;let sc2=s.k*(s.h==="W"?1.15:s.h==="R"?.3:.9),near=(edge,dir,kind)=>{let m=null,mv=0;for(let c of Q){let e=dir>0?c.a:c.b,gp2=(e-edge)*dir;if(gp2<-1.6||gp2>Math.max(2.2,u2*.24))continue;let r=c.w/u2;if(!(kind==="W"?r>.84&&r<1.2:kind==="B"?r>.58&&r<1.12:r>1.22&&r<2.6))continue;let f=c.h===kind?1.15:c.h==="X"?.9:kind==="S"?c.h==="R"?1.35:.75:.55,v=c.k*f/(1+Math.abs(gp2)*.12);v>mv&&(mv=v,m=c)}return[m,mv]},X2=Array(8).fill(null);X2[1+at*2]=[s.a,s.b];for(let dir of[1,-1]){let edge=dir>0?s.b:s.a,miss=0;for(let l=1+at*2+dir;l>=1&&l<=7;l+=dir){let kind=l%2?"W":"B",[m2,v2]=near(edge,dir,kind);if(m2)lane2[l]=m2,X2[l]=[m2.a,m2.b],sc2+=v2,edge=dir>0?m2.b:m2.a,miss=0;else{++miss>1&&(sc2-=s.k*.3);let w=kind==="W"?u2:u2*.82;X2[l]=dir>0?[edge,edge+w]:[edge-w,edge],edge+=dir*w}}let[m,v]=near(edge,dir,"S");side2===1==dir<0?m?(lane2[0]=m,X2[0]=[m.a,m.b],sc2+=v*1.1):X2[0]=dir>0?[edge,edge+u2*1.7]:[edge-u2*1.7,edge]:m&&m.h==="R"&&(sc2-=v*.8)}let n2=lane2.filter(Boolean).length;n2>=4&&T2.push({sc:sc2*(.4+n2*.075),side:side2,lane:lane2,X:X2,u:u2,n:n2})}T2.sort((p,q2)=>q2.sc-p.sc);for(let t of T2.slice(0,60)){let e=0,lo2=Math.min(...t.X.map(q2=>q2[0])),hi2=Math.max(...t.X.map(q2=>q2[1]));for(let c of Q){if(c.b<=lo2+2||c.a>=hi2-2)continue;let f=1;for(let q2 of t.X)if(c.a>=q2[0]-1.7&&c.b<=q2[1]+1.7){f=c.w>(q2[1]-q2[0])*.82?0:.22;break}e+=c.k*f}t.sc-=e*.75,(!best2||t.sc>best2.sc)&&(best2=t)}if(!best2||best2.n<5||!this.lanes&&this.nScan<60&&(best2.n<7||this.nScan<18))return;let{lane,u,side}=best2,wB=(()=>{let q2=[2,4,6].map(l=>lane[l]).filter(Boolean).map(c=>c.w).sort((a2,b)=>a2-b);return q2.length?q2[q2.length>>1]:u*.82})(),X=Array(8).fill(null);for(let l=1;l<8;l++)lane[l]&&(X[l]=[lane[l].a,lane[l].b]);for(let k=0;k<7;k++)for(let l=1;l<8;l++)if(!X[l]){let w=l%2?u:wB;l>1&&X[l-1]?X[l]=[X[l-1][1],X[l-1][1]+w]:l<7&&X[l+1]&&(X[l]=[X[l+1][0]-w,X[l+1][0]])}let sd2=side,sure=!!lane[0]&&lane[0].h==="R";if(!lane[0]||!sure){let g=this.strip(X,u);lane[0]?sure=side===g&&lane[0].s>pk*.08:sd2=g}if(X[0]=lane[0]&&sd2===side?[lane[0].a,lane[0].b]:sd2===1?[X[1][0]-u*1.7,X[1][0]]:[X[7][1],X[7][1]+u*1.7],X[0][0]<-3||X[0][1]>403){if(lane[0])return;sd2=3-sd2,X[0]=sd2===1?[X[1][0]-u*1.7,X[1][0]]:[X[7][1],X[7][1]+u*1.7]}let nl2=X.map(q2=>[q2[0]/400,q2[1]/400]),old=this.lanes;if(!(!old||nl2.some((q2,i19)=>Math.abs((q2[0]+q2[1])/2-(old[i19][0]+old[i19][1])/2)>u/400*.5))){this.pend=0,sure&&!this.sure&&(this.sure=!0),best2.n>=this.conf&&(this.lanes=nl2,this.conf=best2.n);return}let hold=L2=>{let s=0;for(let q2 of L2){let a2=Math.round(q2[0]*400),n2=Math.round((q2[1]-q2[0])*400);for(let i19=-2;i19<=2;i19++)for(let j=-2;j<=2;j++){let L22=n2+j;a2+i19>=0&&a2+i19<400&&L22>3&&L22<52&&(s+=Math.min(pk,vt[(a2+i19)*52+L22]))}}return s};if(old&&sd2===this.side&&nl2.filter((q2,i19)=>Math.abs((q2[0]+q2[1])/2-(old[i19][0]+old[i19][1])/2)>u/400*.5).length<=3&&hold(nl2)>hold(old)*1.05){this.lanes=nl2,this.conf=best2.n,sure&&(this.sure=!0);let R=this.R,jy=this.jy;R&&(this.R=null,this.jy=jy);return}if(old&&this.sure&&this.conf>=7&&(best2.n<this.conf||!sure)&&this.t-this.seen<2e4){this.pend=0;return}if(this.ready&&this.t-this.seen<2500){if(hold(nl2)<hold(old)*1.6){this.pend=0;return}if((this.pend=(this.pend||0)+1)<(sure?2:4))return}this.pend=0,(!old||sd2!==this.side)&&(this.t0=this.t),this.lanes=nl2,this.side=sd2,this.sure=sure,this.conf=best2.n,this.R=null,this.ver++,(!old||this.seen<this.t-2500)&&(this.jy=0),this.down.fill(!1),this.beams=0,this.bp=.7,this.raw=!0}strip(X,u){let H=this.sh,bg=this.bg,st3=(a3,b2)=>{if(a3=Math.max(0,Math.round(a3)),b2=Math.min(399,Math.round(b2)),b2-a3<3)return null;let m2=[];for(let y=H*.15|0;y<H*.6;y+=3){let s=0;for(let x=a3;x<b2;x++)s+=bg[y*400+x];m2.push(s/(b2-a3))}let q2=m2.reduce((p,c)=>p+c,0)/m2.length;return[q2,Math.sqrt(m2.reduce((p,c)=>p+(c-q2)**2,0)/m2.length)]},k=[1,3,5,7].map(l=>st3(X[l][0]+1,X[l][1]-1)).filter(Boolean),m=k.reduce((a3,c)=>a3+c[0],0)/(k.length||1),L2=st3(X[1][0]-u*1.5,X[1][0]-1),Rr2=st3(X[7][1]+1,X[7][1]+u*1.5),f=q2=>q2?Math.abs(q2[0]-m)+q2[1]*1.5:99,a2=f(L2),b=f(Rr2);return Math.abs(a2-b)>7?a2<b?1:2:(X[1][0]+X[7][1])/2<400/2?1:2}read(src,w,h2,t){let Ls2=this.lanes,x0=Math.max(0,Math.min(...Ls2.map(q2=>q2[0]))),x1=Math.min(1,Math.max(...Ls2.map(q2=>q2[1]))),A82=f=>Array.from({length:8},f),fa3=()=>new Float32Array(180);this.fc||=mk2(96,180),this.fc.drawImage(src,x0*w,this.win[0]*h2,(x1-x0)*w,(this.win[1]-this.win[0])*h2,0,0,96,180);let d=this.fc.getImageData(0,0,96,180).data,S2=this.R;S2||(S2=this.R={bg:null,raw:A82(fa3),old:A82(fa3),tr:A82(()=>[]),pt:0,ends:fa3(),rows:fa3(),sp:new Float32Array(400),beam:A82(()=>({top:0,on:!1,t:-1e9})),pl:Array(8).fill(-1e9),n:0,nb:120,na:0,fd:33,dm:9,hold:Array(8).fill(0),hb:Array(8).fill(-1e9)},S2.px=Ls2.map(q2=>{let a2=(q2[0]-x0)/(x1-x0)*96,b=(q2[1]-x0)/(x1-x0)*96,m=(b-a2)*.24;return[Math.max(0,Math.round(a2+m)),Math.min(96,Math.max(Math.round(a2+m)+1,Math.round(b-m)))]}));let df2=0,raw=S2.old;for(let l=0;l<8;l++){let[a2,b]=S2.px[l],q2=raw[l],z=S2.raw[l],n2=b-a2;for(let y=0;y<180;y++){let s=0;for(let x=a2,p=(y*96+a2)*4;x<b;x++,p+=4){let R=d[p],G2=d[p+1],B2=d[p+2];s+=R>G2?R>B2?R:B2:G2>B2?G2:B2}q2[y]=s/=n2,df2+=s>z[y]?s-z[y]:z[y]-s}}if(S2.n&&df2<1440*.2){if(t-S2.pt>260)for(let T2 of S2.tr)T2.length=0;return this.out(t)}if(df2/=1440,S2.n>40&&df2>Math.max(22,S2.dm*3.4))return this.R=null,this.read(src,w,h2,t);S2.dm+=(df2-S2.dm)*.03,S2.old=S2.raw,S2.raw=raw;let M=S2.M||=A82(fa3),first=!S2.bg;first&&(S2.bg=A82(fa3));let dt=S2.pt?t-S2.pt:0;if(S2.pt&&dt<=0)return;if(dt>260){for(let T2 of S2.tr)T2.length=0;dt=0,S2.lb=null}S2.pt=t,dt&&(S2.fd+=(dt-S2.fd)*.05);for(let l=0;l<8;l++){let m=M[l],bg=S2.bg[l],q2=raw[l];for(let y=0;y<180;y++){let s=q2[y];first&&(bg[y]=s);let e=s-bg[y];bg[y]+=e*(e<0?.4:Math.min(.05,dt*4e-5+(S2.n<40?.01:0))),m[y]=Math.max(0,e)}}S2.n++;let bars=[],amp=[],HW=5;for(let l=0;l<8;l++){let m=M[l],o=S2.o||=new Float32Array(180),q2=S2.q||=new Float32Array(180);for(let y=0;y<180;y++){let v2=1e9;for(let k=Math.max(0,y-HW);k<=Math.min(179,y+HW);k++)m[k]<v2&&(v2=m[k]);o[y]=v2}for(let y=0;y<180;y++){let v2=0;for(let k=Math.max(0,y-HW);k<=Math.min(179,y+HW);k++)o[k]>v2&&(v2=o[k]);q2[y]=v2}let B2=[],Z=[],s=-1,sm3=0,sy=0;for(let y=0;y<=180;y++){let e=y<180?m[y]-q2[y]:0;e>26?(s<0&&(s=y,sm3=sy=0),sm3+=e,sy+=e*y):s>=0&&(y-s<=14&&(B2.push(sy/sm3),Z.push(sm3)),s=-1)}bars.push(B2),amp.push(Z)}let bars0=bars.map(b=>b.slice()),fx=S2.fx||=new Float32Array(182);if(S2.n%30===0)for(let i19=0;i19<180;i19++)fx[i19]*=.85;for(let l=0;l<8;l++){let B2=bars[l];if(S2.lb)for(let y of B2)S2.lb[l].some(z=>Math.abs(z-y)<.45)&&(fx[Math.round(y)]+=1);let Z=amp[l],ok=B2.map(y=>{let i19=Math.round(y);return fx[i19]+(fx[i19-1]||0)*.6+(fx[i19+1]||0)*.6<4});bars[l]=B2.filter((y,i19)=>ok[i19]),amp[l]=Z.filter((y,i19)=>ok[i19])}if(dt>0&&S2.lb){let sp2=S2.sp,any=0;for(let i19=0;i19<400;i19++)sp2[i19]*=.97;for(let l=0;l<8;l++)for(let y of bars[l])for(let z of S2.lb[l]){let v2=(y-z)/dt*1e3;if(v2>18&&v2<1500){let i19=v2/4|0;sp2[i19]+=1,i19>0&&(sp2[i19-1]+=.6),i19<399&&(sp2[i19+1]+=.6),any=1}}if(any){let bi2=0,bv=0;for(let i19=0;i19<400;i19++){let v2=sp2[i19]/(1+i19*8e-4);v2>bv&&(bv=v2,bi2=i19)}if(bv>3){let a2=0,c=0;for(let i19=Math.max(0,bi2-3);i19<Math.min(400,bi2+4);i19++)a2+=sp2[i19]*(i19*4+2),c+=sp2[i19];this.v=a2/c}}}S2.lb=bars0,S2.vq>18&&t-S2.vt<6e3&&(this.v=S2.vq);for(let l=0;l<8;l++){let Z=amp[l];bars[l]=bars[l].filter((y,i19)=>{if(Z[i19]>S2.na*.62)return S2.na+=(Z[i19]-S2.na)*(S2.na?.01:1),!0;let n2=0;for(let k=0;k<8;k++)bars0[k].some(z=>Math.abs(z-y)<1.3)&&n2++;return n2<4})}let v=this.v,J0=this.jy*180,lim=this.jy?J0+180*.13:180,nc2=S2.nc=S2.fd>75?2:3,live2=0;for(let l=0;l<8;l++){let T2=S2.tr[l],used=new Set,out=[];T2.sort((a2,b)=>b.n-a2.n);for(let n2 of T2){let py=n2.y+v*(t-n2.t)/1e3,tol=Math.max(3.2,v*dt/1e3*.34,Math.min(8,v*.017+.6)),bi2=-1,bd2=tol;if(bars[l].forEach((y,i19)=>{if(used.has(i19))return;let e=Math.abs(y-py);e<bd2&&(bd2=e,bi2=i19)}),bi2>=0){used.add(bi2);let y=bars[l][bi2];n2.n++;let yi2=Math.min(179,Math.round(y)),pk=M[l][yi2],ab=M[l][Math.max(0,yi2-8)],be=M[l][Math.min(179,yi2+8)];for(n2.a=Math.max(n2.a||0,pk),ab>pk*.2&&be<ab*.4?n2.hd=(n2.hd||0)+1:be>pk*.2&&ab<be*.4&&(n2.tl=(n2.tl||0)+1),n2.y=y,n2.t=t,n2.miss=0,n2.q.push([t,y]);n2.q.length>2&&t-n2.q[0][0]>230;)n2.q.shift();n2.n>=nc2&&(live2++,n2.n===nc2+1&&(S2.y0=S2.y0===void 0?n2.y0:S2.y0+(n2.y0-S2.y0)*(n2.y0<S2.y0?.2:.02)),y-n2.y0>180*.14&&(S2.rows[Math.min(179,y|0)]+=1),S2.nb+=(n2.a-S2.nb)*.02),out.push(n2)}else n2.miss++,n2.n>=nc2&&n2.miss===1&&n2.y-n2.y0>180*.14&&(S2.ends[Math.max(0,Math.min(179,Math.round(py-v*dt/2e3)))]+=1,S2.ne=(S2.ne||0)+1),py<lim&&(n2.n>=nc2?t-n2.t<420:n2.miss<3)&&out.push(n2)}bars[l].forEach((y,i19)=>{!used.has(i19)&&(!this.jy||y<J0-2)&&out.push({y,y0:y,t,n:1,miss:0,q:[[t,y]]})}),S2.tr[l]=out}{let Z=[];for(let T2 of S2.tr)for(let n2 of T2){let[a2,y]=n2.q[0],d2=n2.t-a2;n2.n>=4&&d2>=100&&t-n2.t<60&&Z.push([(n2.y-y)/d2*1e3,d2])}if(Z.length){Z.sort((p,q2)=>p[0]-q2[0]);let w3=0,c=0,m=0;for(let z of Z)w3+=z[1];for(let z of Z)if(c+=z[1],c*2>=w3){m=z[0];break}let k=Z.filter(z=>Math.abs(z[0]-m)<m*.1).length,near=S2.vq&&Math.abs(m-S2.vq)<S2.vq*.15;m>18&&m<1500&&(near||k>1||!S2.vq||t-S2.vt>3e3)&&(S2.vq=near?S2.vq+(m-S2.vq)*Math.min(.5,.12*Z.length):m,S2.vt=t)}S2.vq>18&&t-S2.vt<6e3&&(this.v=S2.vq)}if(live2&&(this.seen=t),S2.ne>10&&S2.n%12===0){let Q=S2.rows,sm3=y=>{let s=0;for(let k=-6;k<=6;k++)s+=Q[y+k]||0;return s},vs2=[];for(let y=6;y<174;y+=3){let v2=sm3(y);v2>0&&vs2.push(v2)}vs2.sort((p,q2)=>p-q2);let md3=vs2[vs2.length*.6|0]||1,end=179;for(;end>180*.25&&sm3(end)<md3*.3;)end--;let bi2=0,bv=0;for(let y=Math.max(180*.25|0,end-180*.09|0);y<Math.min(180,end+180*.05);y++){let s=0;for(let k=-3;k<=3;k++)s+=(S2.ends[y+k]||0)*(1-Math.abs(k)/5);s>bv&&(bv=s,bi2=y)}if(bv>3){let a2=0,c=0;for(let k=-4;k<=4;k++){let q2=S2.ends[bi2+k]||0;a2+=q2*(bi2+k),c+=q2}let j=(a2/c+.5)/180;if(S2.bj?.length>=14&&cap2(this)){let q2=S2.bj.slice().sort((a3,b)=>a3-b),md4=q2[q2.length>>1]/180;Math.abs(md4-j)<.1?this.jy+=(md4-this.jy)*.5:this.jy=j}else this.jy=!this.jy||Math.abs(j-this.jy)>.03?j:this.jy+(j-this.jy)*.3}if(S2.ne>240){for(let i19=0;i19<180;i19++)S2.ends[i19]*=.5,S2.rows[i19]*=.5;S2.ne*=.5}}if(this.jy&&S2.n>60&&S2.n%45===0){let by=-1,bs2=22,j0=this.jy*180;for(let y=Math.max(8,Math.round(j0-180*.075));y<=Math.min(174,j0+180*.075);y++){let q2=[];for(let l=0;l<8;l++){let g=S2.bg[l];q2.push(g[y]-Math.max(g[y-5],g[y-6],g[y-7]))}q2.sort((a2,b)=>a2-b);let s=q2[1]-Math.abs(y-j0)*.6;s>bs2&&(bs2=s,by=y)}by>=0?(S2.lm=0,(S2.ln===void 0||Math.abs(S2.ln-by)>=2)&&(S2.ln=by)):(S2.lm=(S2.lm||0)+1)>8&&(S2.ln=void 0)}if(S2.ln!==void 0&&this.jy&&Math.abs(S2.ln/180-this.jy)<.085&&(this.jy=S2.ln/180),!this.jy)return;let J=this.jy*180,LH=Math.max(36,Math.min(J,J-(S2.y0??J*.2)));S2.bj||=[];for(let l=0;l<8;l++){let m=M[l],B2=S2.beam[l],y0=Math.max(0,Math.round(J-LH*.36)),y1=Math.max(y0+6,Math.round(J-LH*.09)),a2=S2.a||=[];a2.length=0;for(let y=y0;y<y1;y++)a2.push(m[y]);a2.sort((p,q2)=>p-q2);let b=a2[a2.length*.3|0],bm2=a2[a2.length*.2|0];a2.length=0;for(let y=Math.round(J-LH*.085);y<J-2;y++)a2.push(m[y]);a2.sort((p,q2)=>p-q2);let nr2=a2[a2.length>>1]||0,lv2=B2.lv??48,th2=Math.max(B2.on?8:11,lv2*(B2.on?.24:.34)),was3=B2.on;if(B2.on=b>th2&&nr2>th2*.9,B2.body=bm2>Math.max(60,S2.nb*.45),B2.on?B2.pk=Math.max(was3?B2.pk:0,b):was3&&(B2.lv=lv2+(Math.min(B2.pk,lv2*2.2)-lv2)*.2),B2.on&&!was3){B2.t=t,(B2.h||=[]).push(t),B2.h.length>6&&B2.h.shift(),(S2.ck||=[]).push([l,t]);let q2=null,qd2=LH*.18;for(let n2 of S2.tr[l])if(n2.n>=nc2){let y=n2.y+v*(t-n2.t)/1e3,e=Math.abs(y-J);e<qd2&&(qd2=e,q2=y)}q2!==null&&(S2.bj.push(q2),S2.bj.length>60&&S2.bj.shift())}}this.out(t)}tick(t){if(this.pick){this.pick.tick(t),this.on=this.pick.on,this.rt=this.pick.rt;return}this.R&&this.ready&&t>(this.rt??0)&&(this.rt=t,this.out(t))}out(t){let S2=this.R;if(!this.jy||!S2.bj)return;let J=this.jy*180,v=Math.max(20,this.v),cap=this.beams;(this.raw?cap>.8&&this.bp>.93:cap<.68||this.bp<.86)&&(this.raw=!this.raw);let mode=this.raw?0:2;for(let l=0;l<8;l++){let nx=1e9;for(let n2 of S2.tr[l])if(n2.n>=(S2.nc||3)&&!n2.hit){let ta2=n2.t+(J-n2.y)/v*1e3;t>=ta2?(n2.hit=1,this.arrive(l,ta2,n2)):ta2-t<nx&&!(n2.tl>n2.n*.35)&&(nx=ta2-t)}this.next[l]=nx;let B2=S2.beam[l],pulse=t-S2.pl[l]<75&&!(nx<26&&t-S2.pl[l]>30);B2.body?S2.hb[l]=t:S2.hold[l]&&t-S2.hb[l]>190&&(S2.hold[l]=0);let dn2=mode===2?B2.on:pulse||S2.hold[l];dn2&&(!this.down[l]||mode===0&&S2.pl[l]>this.kt[l]+60)&&(this.kt[l]=mode===2||!pulse?t:Math.min(t,Math.max(this.kt[l]+1,S2.pl[l]))),this.down[l]=!!dn2}for(;S2.chk?.length&&t-S2.chk[0][1]>130;){let[k,q2]=S2.chk.shift(),ok=S2.beam[k].h?.some(b=>b-q2>-48&&b-q2<48+S2.fd);this.beams+=((ok?1:0)-this.beams)*.07}for(;S2.ck?.length&&t-S2.ck[0][1]>130;){let[k,q2]=S2.ck.shift(),ok=S2.ar?.[k].some(b=>q2-b>-48&&q2-b<48+S2.fd);this.bp+=((ok?1:0)-this.bp)*.05}this.on=t-this.seen<3500||t-Math.max(...this.kt)<1500,this.on||(this.down.fill(!1),this.next.fill(1e9))}arrive(l,t,n2){let S2=this.R,a2=(S2.ar||=Array.from({length:8},()=>[]))[l],q2=Math.min(Math.max(this.t,this.rt??0),t);S2.hold[l]=0,!(n2.tl>n2.n*.35)&&(this.got++,a2.push(q2),a2.length>6&&a2.shift(),S2.pl[l]=Math.max(S2.pl[l],q2),!this.raw&&S2.beam[l].on&&q2-S2.beam[l].t>70&&q2-this.kt[l]>70&&(this.kt[l]=q2),n2.hd>n2.n*.35&&(S2.hold[l]=1,S2.hb[l]=this.t),(S2.chk||=[]).push([l,S2.pl[l]]))}};var canTube=()=>!!navigator.mediaDevices?.getDisplayMedia&&!/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);async function tubeAsk(fps=30){let h2="kh"+Math.random().toString(36).slice(2,10);try{navigator.mediaDevices.setCaptureHandleConfig?.({handle:h2,permittedOrigins:[location.origin]})}catch{}let s=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"browser",frameRate:{ideal:fps,max:fps},width:{max:1920}},audio:!1,preferCurrentTab:!0,selfBrowserSurface:"include",surfaceSwitching:"exclude",monitorTypeSurfaces:"exclude"}),tr2=s.getVideoTracks()[0];if(!tr2)return null;let c=tr2.getCaptureHandle?.(),f=tr2.getSettings?.().displaySurface;return(c?c.handle!==h2:f&&f!=="browser")?(tr2.stop(),null):tr2}function tubeWatch(tr2,box2,on2,gone){let run2=!0,lag2=1/0,at=0,cv2=null,g=null,stop=()=>{run2&&(run2=!1,tr2.stop())};return tr2.addEventListener("ended",()=>{run2&&(run2=!1,gone?.())}),frames(tr2,(src,w,h2,t)=>{if(!run2)return!1;let n2=performance.now(),L2=n2-t,r=box2.getBoundingClientRect();if((L2<lag2||n2-at>2e4)&&(lag2=L2,at=n2),r.width<100)return!0;let kx=w/innerWidth,ky=h2/innerHeight,W=640,H=Math.max(2,Math.round(640*r.height/r.width));return cv2||(cv2=document.createElement("canvas"),g=cv2.getContext("2d",{willReadFrequently:!0,alpha:!1})),(cv2.width!==W||cv2.height!==H)&&(cv2.width=W,cv2.height=H),g.drawImage(src,r.left*kx,r.top*ky,r.width*kx,r.height*ky,0,0,W,H),on2(cv2,W,H,t,t+lag2-15),run2}),stop}var A8=f=>Array.from({length:8},f),now2=()=>performance.now(),KEEP="kh_pad",load=()=>{try{return JSON.parse(localStorage.getItem(KEEP)||"{}")||{}}catch{return{}}},keep=()=>{try{localStorage.setItem(KEEP,JSON.stringify(mem))}catch{}},mem=load(),DEF2=()=>[[{auto:1}],...Array.from({length:7},(_,i19)=>[{b:i19}])],SMOOTH=95,pad={on:!1,id:"",n:0,side:1,down:A8(()=>!1),kt:A8(()=>-1e9),up:A8(()=>-1e9),next:A8(()=>1e9),dir:0,spin:0,fwd:0,bwd:0,rv:1,t:0,last:-1e9,hz:0,b0:0,b1:0,bn:0,bms:0,nb:0,na:0,found:0,learn:null,onkey:null,onstate:null,ontick:null,total:0,peak:0,rel:[],relK:A8(()=>[]),chat:A8(()=>0),many:0,map:null,w:null,get live(){return this.on&&this.found&&now2()-this.last<2e4},get dens(){let t=now2(),k=0;for(let i19=hits.length-1;i19>=0&&t-hits[i19]<1e3;i19--)k++;return k},get avg(){return this.rel.length?this.rel.reduce((a2,b)=>a2+b,0)/this.rel.length:0},avgK(l){let R=this.relK[l];return R.length?R.reduce((a2,b)=>a2+b,0)/R.length:0},get seen(){return!!mem.m?.[this.id]}},hits=[],st2={},tm2=0,tw=null,cnt=0,cntT=0,today=()=>{let d=new Date(Date.now()-18e6);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};function padZero(){pad.total=0,pad.peak=0,pad.fwd=pad.bwd=0,pad.rel=[],pad.relK=A8(()=>[]),pad.chat.fill(0),mem.n=0,mem.d=today(),keep()}function put2(l,d,t){if(pad.down[l]!==d){if(pad.down[l]=d,pad.last=t,d&&!l&&(pad.dir>0?pad.fwd++:pad.bwd++),d)l&&t-pad.up[l]<12&&pad.chat[l]++,pad.kt[l]=t,pad.total++,hits.push(t),hits.length>400&&hits.splice(0,200),pad.peak=Math.max(pad.peak,pad.dens);else{pad.up[l]=t;let h2=t-pad.kt[l];if(l&&h2<250){pad.rel.push(h2),pad.rel.length>2e3&&pad.rel.shift();let R=pad.relK[l];R.push(h2),R.length>300&&R.shift()}}pad.onkey?.(l,d,t,l?0:pad.dir)}}var wrap=d=>d>1?d-2:d<-1?d+2:d;function pick2(L2){let G2=[...L2].filter(Boolean);if(pad.many=G2.length,!G2.length)return null;let cur2=G2.find(g=>g.index===st2.ix&&g.id===pad.id),act2=G2.find(g=>g!==cur2&&g.buttons.some(b=>b.pressed));return cur2&&!(act2&&now2()-pad.last>3e3)?cur2:act2||G2.find(g=>mem.m?.[g.id])||G2[0]}var ticks=t=>{t-(st2.tk||0)>33&&(st2.tk=t,pad.ontick?.(t))};function poll(nav=navigator){let L2;try{L2=nav.getGamepads?.()||[]}catch{return}let t=now2(),g=pick2(L2);if(cnt++,t-cntT>1e3&&(pad.hz=Math.round(cnt*1e3/(t-cntT)),cnt=0,cntT=t),pad.t=t,!g){if(pad.found){pad.found=0;for(let l=0;l<8;l++)put2(l,!1,t);pad.onstate?.()}return}if(!pad.found||g.id!==pad.id||g.index!==st2.ix){pad.found=1,pad.id=g.id,st2={ix:g.index,ax:[],tt:-1};let Q=mem.m?.[g.id];pad.map=Q?.k||DEF2(),pad.map[0].some(q2=>q2.b!==void 0&&q2.f===void 0&&!q2.auto)&&pad.map[0].forEach((q2,i19)=>{q2.f??=i19?1:-1}),Q?.s&&(pad.side=Q.s),pad.rv=Q?.r===-1?-1:1,pad.def=!Q?.k,pad.nb=g.buttons.length,pad.na=g.axes.length,pad.onstate?.()}let cw=pad.side===2?1:-1,ks2=pad.rv*(pad.map[0].find(q2=>q2.s&&q2.f)?.f||cw)*cw;if(g.axes.forEach((v,i19)=>{let a2=st2.ax[i19]||={v,r:v>1.1?v:i19===9?1.2857:Math.abs(v)>.98?0:v,ch:0,mt:-1e9,dir:0,at:-1e9,vals:new Set,acc:0,smooth:!1},dv=wrap(v-a2.v);if(Math.abs(dv)>.0015){if(a2.ch++,a2.smooth||(a2.vals.add(Math.round(v*200)),a2.smooth=a2.vals.size>=5),Math.abs(dv)<.5){if(a2.mt=t,a2.acc=Math.sign(dv)===Math.sign(a2.acc||0)?a2.acc+dv:dv,Math.abs(a2.acc)>.012){let s=Math.sign(a2.acc);s!==a2.dir&&(a2.dir=s),a2.at=t}pad.spin+=dv*Math.PI*ks2}a2.v=v}a2.dir&&t-a2.at>SMOOTH&&(a2.dir=a2.acc=0),a2.acc&&t-a2.mt>160&&(a2.acc=0)}),pad.learn)return teach(g,t);for(let l=1;l<8;l++){let d=!1;for(let q2 of pad.map[l])(q2.b!==void 0?g.buttons[q2.b]?.pressed:Math.abs((st2.ax[q2.a]?.v??9)-q2.v)<.13)&&(d=!0);put2(l,d,t)}let dir=disc(g,cw)*pad.rv;dir&&pad.down[0]&&dir!==pad.dir&&put2(0,!1,t),dir&&(pad.dir=dir,st2.ax.some(a2=>a2?.dir)||(pad.spin+=dir*cw*.02)),put2(0,!!dir,t),ticks(t)}var mapped=b=>pad.map.some((K,l)=>l&&K.some(q2=>q2.b===b)),hat=v=>Math.abs(v+1)<.1||Math.abs(v-.714)<.1?1:Math.abs(v-.143)<.1||Math.abs(v+.428)<.1?-1:0;function disc(g,cw){let M=pad.map[0],r=0,one=0,src=null,au2=!1;for(let q2 of M){if(q2.auto){au2=!0;continue}if(q2.s){let a2=st2.ax[q2.a];a2?.dir&&(r=a2.dir*(q2.f||cw)),one=9;continue}let on2=q2.b!==void 0?g.buttons[q2.b]?.pressed:Math.abs((st2.ax[q2.a]?.v??9)-q2.v)<.13,f=q2.f||1;on2&&(r=f),one=one&&one!==f?9:one||f,src=q2}if(r)return r;if(au2){for(let i19=0;i19<st2.ax.length;i19++){let a2=st2.ax[i19];if(!(!a2||pad.map.some((K,l)=>l&&K.some(q2=>q2.a===i19)))){if(a2.smooth){if(a2.dir)return a2.dir*cw}else if(a2.ch){if(a2.r>1.1){let k=hat(a2.v);if(k)return k}else if(Math.abs(a2.r)<.3&&Math.abs(a2.v)>.8)return a2.v<0?1:-1}}}for(let b=11;b<g.buttons.length;b++)if(g.buttons[b].pressed&&!mapped(b))return b%2?-1:1;return 0}if(src&&one!==9)if(src.b!==void 0){for(let b=7;b<g.buttons.length;b++)if(g.buttons[b].pressed&&b!==src.b&&!mapped(b)&&(Math.abs(b-src.b)===1||b>10))return-one}else{let a2=st2.ax[src.a];if(a2&&Math.abs(a2.v-a2.r)>.3&&Math.abs(a2.v-src.v)>.3)return-one}return 0}var padLearn=()=>{pad.learn={step:1,k:A8(()=>[]),wait:1,t0:now2()}},padSkip=()=>{let L2=pad.learn;L2&&(L2.step<8?(L2.step++,L2.wait=1):padDone())};function padDone(){let L2=pad.learn;if(L2){for(let l=0;l<8;l++)L2.k[l].length||(L2.k[l]=DEF2()[l]);pad.map=L2.k,pad.rv=1,(mem.m||={})[pad.id]={k:L2.k,s:pad.side,r:1},keep(),pad.learn=null,pad.onstate?.()}}function padSide(s){pad.side=s,(mem.m||={})[pad.id]={k:mem.m[pad.id]?.k,s,r:pad.rv},mem.m[pad.id].k||(mem.m[pad.id].k=pad.map||DEF2()),keep()}function padFlip(){pad.rv=-pad.rv,(mem.m||={})[pad.id]={k:mem.m[pad.id]?.k||pad.map||DEF2(),s:pad.side,r:pad.rv},keep()}function teach(g,t){let L2=pad.learn,used=q3=>L2.k.some(K=>K.some(p=>p.b===q3.b&&p.a===q3.a&&p.v===q3.v&&p.s===q3.s)),any=g.buttons.some(b2=>b2.pressed)||st2.ax.some(a2=>a2&&!a2.smooth&&Math.abs(a2.v-a2.r)>.3);if(L2.wait){!any&&!st2.ax.some(a2=>a2?.dir)&&(L2.wait=0);return}if(L2.step===8&&L2.k[0][0]?.s)return st2.ax[L2.k[0][0].a]?.dir===-L2.k[0][0].f?padDone():void 0;let q2=null,b=g.buttons.findIndex((x,i19)=>x.pressed&&!used({b:i19}));if(b>=0)q2={b};else{let sm3=L2.step===8?st2.ax.findIndex(a2=>a2?.smooth&&a2.dir):-1;if(sm3>=0)q2={a:sm3,s:1,f:st2.ax[sm3].dir};else{let j=st2.ax.findIndex(a2=>a2&&Math.abs(a2.v-a2.r)>.3&&t-(a2.jt||=t)>60);for(let a2 of st2.ax)a2&&Math.abs(a2.v-a2.r)<=.3&&(a2.jt=0);if(j>=0&&!st2.ax[j].smooth){let p={a:j,v:Math.round(st2.ax[j].v*1e3)/1e3};used(p)||(q2=p)}}}if(q2){if(L2.step<8){L2.k[L2.step]=[q2],L2.step++,L2.wait=1,pad.onstate?.();return}if(q2.s||(q2.f=L2.k[0].length?-1:1),L2.k[0].push(q2),L2.k[0].length>1)return padDone();L2.wait=1,L2.other=1,pad.onstate?.()}}var padWord=()=>{let L2=pad.learn;return L2?L2.step<8?`按一下第 ${L2.step} 鍵`:L2.other?"再把皿往後拉一下":"把皿往前推一下":""};function padStart(){pad.on||(pad.on=!0,mem.d===today()?pad.total=mem.n|0:(mem.n=0,mem.d=today()),loop(window))}function loop(w){try{tw?.clearInterval(tm2)}catch{}tw=w,tm2=w.setInterval(()=>{if(w!==window&&w.closed)return loop(window);let n2=now2(),m=document.hidden?w.document.hidden?null:w:window;if(!m){pad.b0||=n2;return}pad.b0&&(pad.bn++,pad.bms+=n2-pad.b0,pad.b0=0,pad.b1=n2),poll(m.navigator)},4)}var padFrom=w=>{pad.on&&loop(w||window)};function padStop(){if(pad.on){pad.on=!1;try{tw?.clearInterval(tm2)}catch{}for(let l=0;l<8;l++)pad.down[l]=!1;pad.found=0,st2={},mem.n=pad.total,mem.d=today(),keep()}}setInterval(()=>{pad.on&&(mem.n!==pad.total||mem.d!==today())&&(mem.d!==today()&&(pad.total=0,mem.d=today()),mem.n=pad.total,keep())},1e4);addEventListener("gamepadconnected",()=>pad.onstate?.());addEventListener("gamepaddisconnected",()=>pad.onstate?.());var lit=(k,l,t)=>k.down[l]?1:Math.max(0,1-(t-(k.up?.[l]??k.kt[l]+60))/130);function padBoard(g,w,h2,k,o={}){let F3=o.F||"sans-serif",t=k.t,u=Math.min(w/16,h2/9),X=(w-u*16)/2,Y=(h2-u*9)/2,two=(o.side||k.side)===2,W=["#ff7a3c","#fff3e6","#4f8dff"];if(o.clear)g.clearRect(0,0,w,h2);else{let q2=g.createLinearGradient(0,0,0,h2);q2.addColorStop(0,"#0b0f26"),q2.addColorStop(1,"#150f2e"),g.fillStyle=q2,g.fillRect(0,0,w,h2)}g.save(),g.translate(X,Y),g.scale(u,u);let cx=two?13.2:2.8,cy=3.5,R=2.15,a0=lit(k,0,t),ang=k.spin??(k.sp=(k.sp||0)+(k.down[0]?.12*(k.dir?k.dir*(two?1:-1):1):0));g.lineWidth=.17,g.strokeStyle=`rgba(255,122,60,${.28+.72*a0})`,g.shadowColor=W[0],g.shadowBlur=a0*u*.9,g.beginPath(),g.arc(cx,cy,R,0,7),g.stroke(),g.shadowBlur=0,g.fillStyle="#0a0a12",g.beginPath(),g.arc(cx,cy,R-.22,0,7),g.fill(),g.strokeStyle="#ffffff14",g.lineWidth=.04;for(let r of[.55,.68,.8,.92])g.beginPath(),g.arc(cx,cy,(R-.22)*r,0,7),g.stroke();g.strokeStyle=`rgba(127,233,255,${.45+.55*a0})`,g.lineWidth=.12,g.lineCap="round",g.beginPath(),g.moveTo(cx+Math.cos(ang)*.95,cy+Math.sin(ang)*.95),g.lineTo(cx+Math.cos(ang)*1.7,cy+Math.sin(ang)*1.7),g.stroke(),g.fillStyle=`rgba(255,122,60,${.35+.65*a0})`,g.beginPath(),g.arc(cx,cy,.62,0,7),g.fill(),g.fillStyle="#0a0a12",g.beginPath(),g.arc(cx,cy,.13,0,7),g.fill();for(let s of[1,-1]){let on2=(k.dir||0)===s?a0:0,y=cy-s*1.52;g.shadowColor=W[0],g.shadowBlur=on2*u*.8,g.fillStyle=on2>.02?`rgba(255,170,96,${.35+.65*on2})`:"#ffffff30",g.beginPath(),g.moveTo(cx,y-s*.3),g.lineTo(cx+.38,y+s*.16),g.lineTo(cx-.38,y+s*.16),g.closePath(),g.fill(),g.shadowBlur=0}let x0=two?.5:5.5,kw=1.86;for(let l=1;l<8;l++){let up2=l%2===0,x=x0+(l-1)*1.36,y=up2?1.35:3.75,a2=lit(k,l,t),c=up2?W[2]:W[1],tgt=o.want===l;if(g.shadowColor=c,g.shadowBlur=a2*u*1.1,g.fillStyle=a2>.02?c:up2?"#1b2a55":"#3a3750",g.globalAlpha=a2>.02?.35+.65*a2:1,g.beginPath(),g.roundRect(x,y,kw,2.15,.16),g.fill(),g.globalAlpha=1,g.shadowBlur=0,g.strokeStyle=tgt?"#ff5c9e":"#ffffff26",g.lineWidth=tgt?.16:.05,g.stroke(),o.num){g.fillStyle=a2>.5&&!up2?"#22202e":"#ffffff90",g.font=`600 .62px ${F3}`,g.textAlign="center",g.fillText(l,x+kw/2,y+1.85);let ms2=o.per?.(l);ms2&&(g.font=`500 .5px ${F3}`,g.fillText(Math.round(ms2)+" ms",x+kw/2,y+.72))}}o.want===0&&(g.strokeStyle="#ff5c9e",g.lineWidth=.16,g.beginPath(),g.arc(cx,cy,R+.25,0,7),g.stroke());let N=[["打鍵",String(o.n??0),""],["每秒",String(o.d??0),"下"],["放開",o.r?String(Math.round(o.r)):"—",o.r?"ms":""]];g.textAlign="left",N.forEach(([a2,b,c],i19)=>{let x=[.75,6.1,11.1][i19];g.fillStyle="#a9a3c8",g.font=`500 .62px ${F3}`,g.fillText(a2,x,7.95),g.fillStyle=i19===1&&o.d>=15?"#ffb45c":"#fff",g.font=`700 1.25px ${F3}`,g.fillText(b,x+1.55,8.05,3.6);let m=Math.min(3.6,g.measureText(b).width);c&&(g.fillStyle="#a9a3c8",g.font=`500 .6px ${F3}`,g.fillText(c,x+1.7+m,8.05))}),o.name&&(g.fillStyle="#ffffffb0",g.font=`600 .58px ${F3}`,g.textAlign=two?"left":"right",g.fillText(o.name,two?.75:15.3,.95,9)),g.restore()}var sim={yt:"HUKjRDmRwvA",on:!1,t0:0,api:null},SAY=["這段好猛","手好快","今天狀況不錯耶","這首我也在練","等等換我打一首","加油！","好準！","剛剛那邊超難"],BACK=["哈哈收到","好啊！","真的","等你打完再聊","我也覺得"],B=[],h=0,next=0,n=0,send=b=>net.seen(b.id,b.p),say2=(b,t)=>{b.p.say={i:Date.now()+n++,k:-1,t},send(b)};function add2(id2,name2,av,x,z,o={}){let b={id:"sim:"+id2,path:[],goal:null,p:{n:"模擬"+name2,av,x,z,ry:-Math.PI/2,cab:-1,ct:1,...o}};return B.push(b),send(b),b}function goto(b,cab,side){let a2=sim.api,q2=a2.standAt(cab,side,1.5),H=a2.hall();delete b.p.w,b.goal={cab,x:q2.x,z:q2.z,side},b.path=H?H.route(b.p.x,b.p.z,q2.x,q2.z):[[q2.x,q2.z]]}function step(){let a2=sim.api,now3=performance.now(),t=(now3-sim.t0)/1e3,me=a2.mine();if(me<0)return;for(let b of B)if(b.path.length){let left=.24;for(;b.path.length&&left>0;){let[x,z]=b.path[0],dx=x-b.p.x,dz=z-b.p.z,d=Math.hypot(dx,dz);d<=left?(b.p.x=x,b.p.z=z,b.path.shift(),left-=d):(b.p.x+=dx/d*left,b.p.z+=dz/d*left,b.p.ry=Math.atan2(dx,dz),left=0)}if(!b.path.length&&b.goal){let c=a2.standAt(b.goal.cab,0,0);b.p.ry=Math.atan2(c.x-b.p.x,c.z-b.p.z),b.p.w=b.goal.cab}send(b)}else b.home&&b.goal?.cab!==me&&goto(b,me,b.side);let[C,M,L2]=B,at=(k,s,f)=>{t>s&&!sim[k]&&(sim[k]=1,f())};if(at("a",1.5,()=>{M.home=1,M.side=.74,goto(M,me,.74)}),at("b",9,()=>say2(M,"這段好猛")),at("c",7,()=>{L2.home=1,L2.side=-.74,goto(L2,me,-.74)}),at("d",14,()=>say2(L2,"加油！")),at("e",19,()=>a2.result({i:"sim"+Date.now(),l:"st6",t:"新 疫病打令",v:"HARD 點燈",s:"模擬的成績",k:3,at:Math.floor(Date.now()/1e3)})),at("f",21,()=>say2(M,"太神了！")),at("g",22.5,()=>say2(L2,"恭喜！HARD 過了")),at("h",32,()=>{L2.home=0,say2(L2,"我去看隔壁阿哲"),goto(L2,C.p.cab,.74)}),t>40&&now3>next){next=now3+9e3+Math.random()*7e3;let b=B[Math.floor(Math.random()*3)];say2(b,SAY[Math.floor(Math.random()*SAY.length)])}}function startSim(api){stopSim(),sim.api=api,sim.on=!0,sim.t0=performance.now(),next=0;for(let k of"abcdefgh")sim[k]=0;let me=api.mine(),c=me===7?6:7,q2=api.standAt(c);add2("c","阿哲",avEnc(1,5,5,3,4),q2.x,q2.z,{cab:c,yt:sim.yt,pk:c,ry:q2.yaw+Math.PI,tk:{s:"PLAY",at:Date.now(),n:5,c:1}}),add2("m","小明",avEnc(1,4,6,6,6),11.6,1.2),add2("l","小美",avEnc(2,3,7,3,3),12.2,-.6),h=setInterval(step,100)}function heard(){if(!sim.on)return;let b=B[1+Math.floor(Math.random()*2)];setTimeout(()=>sim.on&&say2(b,BACK[Math.floor(Math.random()*BACK.length)]),1500+Math.random()*900)}function stopSim(){clearInterval(h),sim.on=!1;for(let b of B)net.peers.delete(b.id),net.gone?.(b.id);B=[]}function streamPic(g,w,h2,ch2,nm2,side=1){let s=ch2.s,c=ch2.chart,t=ch2.t,H=h2*.9,R=(x2,y,a2,b,r)=>{g.beginPath(),g.roundRect(x2,y,a2,b,r),g.fill()},P3=l=>s.down[l]?1:Math.max(0,1-(t-s.kt[l])/110);g.textAlign="left",g.fillStyle="#07090b",g.fillRect(0,0,w,h2);let fw=w*.3,R2=side===2;drawField(g,R2?w-fw:0,0,fw,H,s,t,{vis:480,jy:.86,side});let gw=w*.13,gx=R2?w-fw-gw-w*.014:fw+w*.014;g.fillStyle="#10151a",g.fillRect(gx,H*.02,gw,H*.96),g.fillStyle="#9db0ba",g.font=`600 ${h2*.04}px ${F}`,g.fillText("SCORE",gx+gw*.08,H*.09),g.fillStyle="#fff",g.font=`700 ${h2*.066}px ${F}`,g.fillText(String(s.ex).padStart(4,"0"),gx+gw*.08,H*.17);let full=Math.max(1,s.n*2),pr2=Math.min(1,s.done/Math.max(1,s.n));[[s.ex/full,"#3fb6ff"],[.86*pr2,"#9be03a"],[.889*pr2,"#ff3d7f"]].forEach(([v,k],i19)=>{let bh2=H*.72*v;g.fillStyle="#ffffff12",g.fillRect(gx+gw*(.08+i19*.3),H*.24,gw*.24,H*.72),g.fillStyle=k,g.fillRect(gx+gw*(.08+i19*.3),H*.96-bh2,gw*.24,bh2)});let x=R2?w*.014:gx+gw+w*.018,W=w-fw-gw-w*.046;g.fillStyle="#10151a",g.fillRect(x,H*.02,W,H*.2),g.fillStyle=c.hue,g.font=`700 ${h2*.078}px ${F}`,fit(g,c.title,x+W*.03,H*.12,W*.94),g.fillStyle="#c9d4da",g.font=`500 ${h2*.044}px ${F}`,fit(g,`${c.dn||""} ${c.level||""}　BPM ${Math.round(c.bpm)}　${DJ(s.rate)} ${(s.rate*100).toFixed(1)}%`,x+W*.03,H*.195,W*.94);let cx=x,cy=H*.25,cw=W*.76,chh=H*.73,spin=t*.0011+(s.cnt[0]+s.cnt[1])*.02+P3(0)*.9,bt=t*c.bpm/12e4,fl2=Math.max(0,1-bt*2%1*2),vx=cx+cw*(.5+Math.sin(bt*.23)*.05),vy=cy+chh*.4,dep=z=>1/(.42+z*.2),at=z=>vy+chh*(.62*dep(z)-.2);g.save(),g.beginPath(),g.rect(cx,cy,cw,chh),g.clip();let bg=g.createLinearGradient(cx,cy,cx,cy+chh);bg.addColorStop(0,"#0b1230"),bg.addColorStop(.55,"#16294a"),bg.addColorStop(1,"#070a16"),g.fillStyle=bg,g.fillRect(cx,cy,cw,chh);let gl2=g.createRadialGradient(vx,at(13),0,vx,at(13),chh*(.5+.1*fl2));gl2.addColorStop(0,"#eaf6ff"),gl2.addColorStop(.12,c.hue),gl2.addColorStop(1,"#0b123000"),g.globalAlpha=.55+.25*fl2,g.fillStyle=gl2,g.fillRect(cx,cy,cw,chh);for(let i19=13;i19>=0;i19--){let z=i19+1-bt%1,n2=Math.floor(bt)+i19,a2=dep(z),b=dep(z+.72),y0=at(z),y1=at(z+.72),wd2=cw*.125,k=P3((n2*3%7+7)%7+1),sway=Math.sin(n2*.7)*cw*.012,al2=Math.min(1,(14-z)/5)*Math.min(1,z+.3);g.globalAlpha=al2*(.16+.55*k),g.fillStyle=k>.3?"#dff4ff":c.hue,g.beginPath(),g.moveTo(vx+(sway-wd2)*a2,y0),g.lineTo(vx+(sway+wd2)*a2,y0),g.lineTo(vx+(sway+wd2)*b,y1),g.lineTo(vx+(sway-wd2)*b,y1),g.fill(),g.globalAlpha=al2*.3,g.fillRect(vx+(sway-wd2)*a2,y0,wd2*2*a2,chh*.03*a2),g.globalAlpha=al2*(.55+.45*k),g.strokeStyle="#cfeaff",g.lineWidth=Math.max(1,h2*.0028*a2),g.beginPath(),g.moveTo(vx+(sway-wd2)*a2,y0),g.lineTo(vx+(sway+wd2)*a2,y0),g.stroke()}g.globalAlpha=1,g.restore();let dx=cx+cw+W*.02,dw=W*.22,u=dw/4.4;g.fillStyle="#10151a",g.fillRect(dx,cy,dw,chh),g.strokeStyle="#c9d4da",g.lineWidth=2,g.beginPath(),g.arc(dx+dw/2,cy+chh*.24,dw*.32,0,7),g.stroke(),g.beginPath(),g.moveTo(dx+dw/2,cy+chh*.24),g.lineTo(dx+dw/2+Math.cos(spin)*dw*.3,cy+chh*.24+Math.sin(spin)*dw*.3),g.stroke();for(let l=1;l<8;l++){let b=l%2,i19=b?(l-1)/2:l/2-1;g.fillStyle=P3(l)>.4?b?"#fff":"#3fa9ff":"#39424a",R(dx+u*(.25+(b?0:.5)+i19),cy+chh*(b?.66:.53),u*.86,chh*.11,2)}let kps=s.log.filter(q2=>q2[2]>t-1e3&&q2[1]<4).length;g.textAlign="center",g.fillStyle="#9db0ba",g.font=`600 ${h2*.042}px ${F}`,g.fillText(`${kps} 鍵/秒`,dx+dw/2,cy+chh*.93),g.fillStyle="#0b0d0f",g.fillRect(0,H,w,h2-H),g.textAlign="left",g.font=`700 ${h2*.056}px ${F}`;let tg="模擬直播",tw2=g.measureText(tg).width;g.fillStyle=Math.floor(t/600)%2?"#e02a12":"#b3200d",g.fillRect(w*.014,H+h2*.018,tw2+w*.026,h2*.068),g.fillStyle="#fff",g.fillText(tg,w*.027,h2*.972),fit(g,nm2,w*.05+tw2,h2*.972,w*.5)}function playerPic(g,w,h2,nm2,a2){if(!(a2>.01))return;let u=h2/100,y=90.5*u,red="#ff3340";g.save(),g.globalAlpha=Math.min(1,a2);let q2=g.createLinearGradient(0,0,0,h2*.4);q2.addColorStop(0,"#000000f4"),q2.addColorStop(.52,"#000000dc"),q2.addColorStop(1,"#00000000"),g.fillStyle=q2,g.fillRect(0,0,w,h2*.4),q2=g.createLinearGradient(0,h2*.62,0,h2),q2.addColorStop(0,"#00000000"),q2.addColorStop(.6,"#000000d0"),q2.addColorStop(1,"#000000f0"),g.fillStyle=q2,g.fillRect(0,h2*.62,w,h2*.38),g.fillStyle="#ff5c9e",g.beginPath(),g.arc(10*u,11*u,5.8*u,0,7),g.fill(),g.fillStyle="#fff",g.textAlign="center",g.font=`700 ${6.6*u}px ${F}`,g.fillText([...nm2.replace("模擬","")][0]||"你",10*u,13.4*u),g.textAlign="left",g.font=`700 ${6.6*u}px ${F}`,fit(g,"【預覽】發狂 ★19，打到過為止",19*u,10.4*u,w-25*u),g.font=`500 ${5*u}px ${F}`,g.fillStyle="#ffffffd0",fit(g,nm2,19*u,17.2*u,w*.5),g.fillStyle="#fff",g.fillRect(6*u,y-3.4*u,2.1*u,6.8*u),g.fillRect(10*u,y-3.4*u,2.1*u,6.8*u),g.beginPath(),g.moveTo(18*u,y-1.5*u),g.lineTo(20.2*u,y-1.5*u),g.lineTo(23*u,y-3.9*u),g.lineTo(23*u,y+3.9*u),g.lineTo(20.2*u,y+1.5*u),g.lineTo(18*u,y+1.5*u),g.fill(),g.strokeStyle="#fff",g.lineWidth=.9*u;for(let r of[2.6,4.6])g.beginPath(),g.arc(23.4*u,y,r*u,-.8,.8),g.stroke();g.fillStyle=red,g.beginPath(),g.arc(34*u,y,1.7*u,0,7),g.fill(),g.fillStyle="#fff",g.font=`600 ${5.4*u}px ${F}`,g.fillText("直播",37.4*u,y+1.95*u);{let x0=w-13*u,x1=w-5.5*u,y0=y-3.2*u,y1=y+3.2*u,k=2.2*u;g.lineWidth=1.05*u,g.beginPath();for(let[x,yy,sx,sy]of[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]])g.moveTo(x+sx*k,yy),g.lineTo(x,yy),g.lineTo(x,yy+sy*k);g.stroke()}g.fillStyle=red,g.fillRect(4*u,97*u,w-8*u,1*u),g.beginPath(),g.arc(w-4*u,97.5*u,1.7*u,0,7),g.fill(),g.restore()}var VER="12/28 00:09".startsWith("__")?"開發中":"12/28 00:09",was2="";try{was2=localStorage.getItem("kh_open")||"",localStorage.setItem("kh_open","")}catch{}var t0=performance.now(),sec=()=>+((performance.now()-t0)/1e3).toFixed(1),D2={n:{},err:[],gap:[],tr:[],fps:0,note:[]},hit=(k,v=1)=>{D2.n[k]=+((D2.n[k]||0)+v).toFixed(2)},note=(...a2)=>{D2.note.push([sec(),...a2]),D2.note.length>40&&D2.note.shift(),D2.dirty=1};function bug(w,e){let m=w+"："+(e?.message||e)+" "+String(e?.stack||"").split(`
`).slice(0,3).join(" ").slice(0,220);D2.err.some(x=>x[1]===m)||(D2.err.length<12&&D2.err.push([sec(),m]),D2.dirty=1,console.error(w,e))}addEventListener("error",e=>bug("error",e.error||e.message));addEventListener("unhandledrejection",e=>bug("promise",e.reason));var fr2=0,fa2=0;function beat(raw,x,z){let n2=performance.now();if(!fa2){fa2=n2;return}fr2++,raw>.35&&!document.hidden&&(D2.gap.push([sec(),Math.round(raw*1e3),+x.toFixed(1),+z.toFixed(1)]),D2.gap.length>30&&D2.gap.shift(),D2.dirty=1),n2-fa2>2e3&&(D2.fps=Math.round(fr2*1e3/(n2-fa2)),fr2=0,fa2=n2,D2.lo=Math.min(D2.lo??999,D2.fps),D2.tr.push([sec(),D2.fps,+x.toFixed(1),+z.toFixed(1)]),D2.tr.length>60&&D2.tr.shift())}var line=()=>`版本 ${VER}，每秒 ${D2.fps} 張，最長停頓 ${Math.max(0,...D2.gap.map(g=>g[1]))/1e3} 秒，手勢被中斷 ${D2.n.cancel||0} 次，錯誤 ${D2.err.length}`,db=null,slot="",last=0,base={},busy=!1;async function report(info){if(base=info||base,!(!window.claude?.use||busy)){busy=!0;try{if(db||(db=await window.claude.use("db"),db||(db=!1)),!db)return;if(!slot){let c=0;try{c=(+localStorage.getItem("kh_run")||0)+1,localStorage.setItem("kh_run",c),D2.crash=was2}catch{}slot="r"+c%12,D2.run=c}D2.dirty=0,last=performance.now(),await db.doc("diag/"+slot).set(JSON.parse(JSON.stringify({at:Date.now(),ver:VER,t:sec(),...D2,...typeof base=="function"?base():base})))}catch(e){D2.n.dbfail=(D2.n.dbfail||0)+1,D2.dberr=String(e?.code||e?.message||e).slice(0,80)}finally{busy=!1}}}var tickReport=()=>{let g=performance.now()-last;last&&(D2.dirty&&g>8e3||g>45e3)&&report()};var $=i19=>document.getElementById(i19),esc2=esc,num2=(v,d=0)=>Number.isFinite(v)?v:d,touch2=matchMedia("(pointer:coarse)").matches,q=new URLSearchParams(location.search),inClaude=!!window.claude?.use,okTrack=()=>canTrack()&&!inClaude&&!touch2,KEYS={0:["ShiftLeft","ControlLeft"],1:["KeyZ"],2:["KeyS"],3:["KeyX"],4:["KeyD"],5:["KeyC"],6:["KeyF"],7:["KeyV"]},KEYS2={0:["ShiftLeft","KeyA"],1:["KeyS"],2:["KeyD"],3:["KeyF"],4:["Space"],5:["KeyJ"],6:["KeyK"],7:["KeyL"]},mkCode=()=>{let a2="ABCDEFGHJKMNPQRSTUVWXYZ23456789";return[...crypto.getRandomValues(new Uint8Array(8))].map(x=>a2[x%a2.length]).join("")},cfg={name:"",av:0,vis:560,sud:0,rand:"OFF",gauge:"GROOVE",off:0,fs:1,song:"neon",diff:"H",keys:KEYS,hi:touch2?0:1,vol:80,room:"",pub:0,share:1,tts:1,lq:"mid",lmax:3,view:3,selfv:1,yt:"",ytAt:0,dly:12,pnow:1,pair:"",role:"",paired:0,pcyt:"",cal:null,kadj:0,look:-1,side:1};try{Object.assign(cfg,JSON.parse(localStorage.getItem("keyhall")||"{}"))}catch{}var save2=()=>{try{localStorage.setItem("keyhall",JSON.stringify(cfg))}catch{}};cfg.look>=0&&cfg.look<=AVMAX||(cfg.look=avDef(Math.floor(Math.random()*3)));cfg.av=cfg.look;cfg.side!==2&&(cfg.side=1);cfg.room||(cfg.room=mkCode(),save2());live.q=QUALITY[cfg.lq]?cfg.lq:"mid";live.max=cfg.lmax;var invited=/[#&]r=([A-Za-z0-9-]{3,12})/.exec(location.hash)?.[1]?.toUpperCase()||"",S={mode:"title",flat:!1,x:SPAWN.x,z:SPAWN.z,yaw:SPAWN.yaw,pitch:SPAWN.pitch,face:SPAWN.yaw+Math.PI,by:0,cd:1,cab:-1,ct:0,watch:-1,wid:"",full:!1,near:-1,play:null,prev:null,feed:[],queue:[],say:null,sayAt:0,rs:[],recents:[],panel:"",yt:"",park:-1,log:[],ext:null};S.kadj=num2(cfg.kadj);var keys=new Set,bank=new Bank,chans=new Map,hall=null,hallOK=!1,hallBad=!1,toastT,toast=(s,ms2=4200)=>{$("toast").textContent=s,$("toast").hidden=!1,clearTimeout(toastT),toastT=setTimeout(()=>$("toast").hidden=!0,ms2)},PHR=["加油！","好準！","太神了！","差一點！","再來一把！"];function sfx(kind){if(!A.ctx)return;let x=A.ctx,t=x.currentTime+.03,hit2=(k,at,g,r=1)=>{let s=x.createBufferSource(),v=x.createGain();s.buffer=bank.get(k),s.playbackRate.value=r,v.gain.value=g,s.connect(v).connect(A.master),s.start(at)};if(kind==="clap")for(let i19=0;i19<90;i19++){let u=Math.random()**.8*2.2;hit2("clap|60|0.1",t+u,.22*(1-u/2.6),.8+Math.random()*.6)}else kind==="ding"?(hit2("bell|79|0.4",t,.3),hit2("bell|84|0.4",t+.09,.25)):kind==="step"?hit2("bell|67|0.3",t,.22):kind==="up"&&[72,76,79,84].forEach((m,i19)=>hit2(`bell|${m}|0.4`,t+i19*.07,.3))}var withName=(c,d)=>(c.dn=DIFFS.find(x=>x.id===d)?.name||"",c),perfect=c=>c.notes.map(n2=>[n2,0,0,n2.t]);function mkChan(chart2,ev,name2){let s=new Session(chart2);return{chart:chart2,s,rep:new Replay(s,ev),name:name2,pl:null,t:0}}var DEMO={cab:1,name:"示範演奏",skill:34,list:[["neon","A"],["glass","A"],["token","X"],["delirium","A"],["glass","X"]]};function demoStep(){let b=DEMO,tot=0,seg=b.list.map(([s,d])=>{let c=withName(builtin(s,d),d),L2=c.dur/1e3+9;return tot+=L2,[c,L2]}),T2=Date.now()/1e3,cyc=Math.floor(T2/tot),r=T2%tot,i19=0;for(;r>seg[i19][1];)r-=seg[i19++][1];let id2=cyc+"_"+i19;return b.id!==id2&&(b.ch?.pl?.stop(),b.id=id2,b.ch=mkChan(seg[i19][0],simulate(seg[i19][0],b.skill,cyc*31+i19),b.name)),b.ch.t=r*1e3-5e3,b.ch}var b36=v=>parseInt(v,36),oops=(p,e)=>{p.bad||(p.bad=1,console.warn("略過一個人的資料",e))};function peerChan(p){let m=p.p.pl,ch2=chans.get(p.id);if(!m||typeof m!="object")return ch2&&(ch2.pl?.stop(),chans.delete(p.id)),null;let key=JSON.stringify([m.k,m.s,m.d,m.r,m.sd]);if(!ch2||ch2.key!==key){ch2?.pl?.stop();let c=SONGS.some(s=>s.id===m.s)&&DIFFS.some(d=>d.id===m.d)?builtin(m.s,m.d):null;if(!c)return null;c=withName(shuffle(c,RANDS.includes(m.r)?m.r:"OFF",num2(m.sd)),m.d),ch2=mkChan(c,[],""),Object.assign(ch2,{key,o:1/0,sn:-1,seen:new Set}),chans.set(p.id,ch2),Object.hasOwn(GAUGES,m.gn)&&(ch2.s.G=GAUGES[m.gn],ch2.s.gn=m.gn)}if(ch2.sn!==p.n){ch2.sn=p.n;let pos=num2(m.p),o=p.at-pos;if((Math.abs(o-ch2.o)>2500||o<ch2.o)&&(ch2.o=o),ch2.rep.snap.push({p:pos,x:num2(m.x),c:num2(m.c),g:num2(m.g),m:num2(m.m)}),ch2.rep.snap.length>80&&ch2.rep.snap.shift(),typeof m.h=="string")for(let e of m.h.split(",").slice(0,200)){let[i19,j,d]=e.split(".").map(b36),n2=ch2.chart.notes[i19];if(!n2||ch2.seen.has(i19)||!(j>=0&&j<5))continue;ch2.seen.add(i19);let dt=num2(d)-250;ch2.rep.push([n2,j,dt,j===4?n2.t+200:n2.t+dt])}}return ch2.t=performance.now()-ch2.o-900,ch2}var everyone=()=>[...net.peers.values()].filter(p=>typeof p.p.x=="number"),others=()=>everyone().filter(p=>!live.hide.has(p.id)),cleanName=s=>String(s||"").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,12),pname=p=>cleanName(typeof p.p.n=="string"?p.p.n:"")||"訪客"+p.id.slice(0,3),pcab=p=>Number.isInteger(p.p.cab)&&p.p.cab>=0&&p.p.cab<CABS.length?p.p.cab:-1,pyt=p=>p.p.yt?p.p.pk:-1,mine=()=>S.cab>=0?S.cab:S.yt?S.park:-1,here=()=>others().filter(p=>!p.ghost),watchers=()=>{let m=mine();return m<0?[]:here().filter(p=>p.p.w===m)};function occupant(i19){if(mine()===i19)return{me:1,id:"me",name:cfg.name};for(let p of everyone())if(pcab(p)===i19||pyt(p)===i19)return{id:p.id,p,name:live.hide.has(p.id)?"已隱藏的人":pname(p)};return i19===DEMO.cab?{id:"demo",demo:1,name:DEMO.name}:null}var real=i19=>{let o=occupant(i19);return o&&!o.demo?o:null};function results(p){let a2=p.p.rs;if(!Array.isArray(a2))return[];let k=a2[0]?.i;return p.rk!==k&&(p.rk=k,p.rc=a2.slice(0,4).map(clean).filter(Boolean)),p.rc||[]}var phase=(s,sec2)=>s==="LR2"?s:s==="PLAY"?sec2>900?"READY":s:s==="DONE"&&sec2<40?s:"READY",stat=p=>{let t=p.p.tk;if(!t||typeof t!="object")return null;let sec2=Math.max(0,(Date.now()-num2(t.at,Date.now()))/1e3);return{s:phase(t.s,sec2),sec:sec2,n:num2(t.n)|0,c:num2(t.c)|0}},doing=p=>p.ghost?`${ytWord(p.p.yt)}，人暫時離線`:p.p.yt?ytWord(p.p.yt)+(pcab(p)<0?"，人在館內走動":""):p.p.live?"直播中":p.p.pl?"打內建曲":stat(p)?{PLAY:"打歌中",DONE:"剛打完",READY:"選曲中",LR2:"用 LR2 打"}[stat(p).s]:pcab(p)>=0?"坐在機台前":"在館內",freeCab=()=>{for(let i19 of[2,5,7,3,6,8,0,4,9,1])if(!real(i19))return i19;return-1},recKey=()=>"kh_rec_"+net.room;function loadRecents(){S.recents=[];try{S.recents=JSON.parse(localStorage.getItem(recKey())||"[]").map(clean).filter(r=>r&&r.i)}catch{}}function addRecent(r){if(!r?.i||!r.n2||r.at>Date.now()/1e3+600)return;let L2=S.recents.filter(x=>!(x.i===r.i&&x.n2===r.n2));L2.push(r),L2.sort((a2,b)=>b.at-a2.at),S.recents=L2.slice(0,12);let k=recKey();clearTimeout(S.recT),S.recT=setTimeout(()=>{try{k===recKey()&&localStorage.setItem(k,JSON.stringify(S.recents))}catch{}},800)}slow.thumb=snap;slow.onthumb=gotThumb;net.came=id2=>{S.recents.length&&net.cast({k:"rc",d:S.recents.slice(0,8)},id2)};net.msg=(id2,d)=>{if(!(!d||typeof d!="object"||live.hide.has(id2))){if(d.k==="th")gotThumb(id2,d.d);else if(d.k==="rc"&&Array.isArray(d.d))for(let x of d.d.slice(0,8))addRecent(clean(x));else if(d.k==="kq"&&ytId(d.id)&&d.id===S.yt){let p=net.peers.get(id2),n2=performance.now();p&&n2-(p.kqT||-1e9)>5e3&&(p.kqT=n2,trkSend(d.id,d.a,c=>net.cast(c,id2)))}else if(d.k==="kt"){let c=cleanTrack(d),T2=c&&net.peers.get(id2)?.p.yt===c.id?trk(c.id):null;T2&&!T2.own&&T2.ev.length<6e4&&T2.put(c.a,c.b,c.ev,c.s)}}};net.swap=(a2,b)=>{S.wid===a2&&(S.wid=b),forgetPeer(a2),chans.delete(a2)};net.gone=id2=>{forgetPeer(id2),chans.get(id2)?.pl?.stop(),chans.delete(id2),S.wid===id2&&S.mode==="watch"&&(toast("他離開了"),leave())};var ago=t=>{let m=Math.max(0,Math.round((Date.now()/1e3-t)/60));return m<1?"剛剛":m<60?m+" 分鐘前":m<1440?Math.round(m/60)+" 小時前":Math.round(m/1440)+" 天前"};function pubTrack(){let src=(S.ext&&S.extOld?{tk:null,rs:S.ext.rs}:S.ext)||(track.on?{tk:{s:track.state,at:track.since,n:S.tn||0,c:S.tc||0},rs:S.tn?S.rs:[]}:null),on2=src&&cfg.share,tk=on2?src.tk:null,rs2=on2&&src.rs.length?src.rs:null;pair.role==="pc"&&pair.send({k:"st",tk:track.on?{s:track.state,at:track.since,n:S.tn||0,c:S.tc||0}:null,rs:track.on?S.rs:[],y:cfg.pcyt,kn:cfg.pcyt?Math.round(trk(cfg.pcyt).sum):0});let id2=rs2?.[0]?.i||"";clearTimeout(S.relT),S.yt&&rs2&&S.relI!==void 0&&S.relI!==id2?(net.set({tk}),S.relT=setTimeout(()=>{S.relI=id2,net.set({rs:rs2})},cfg.dly*1e3)):(S.relI=id2,net.set({tk,rs:rs2}))}function tally(){let T2=tonight();return S.tn=T2.length,S.tc=T2.filter(a2=>a2.clear>1).length,T2}var recent=()=>{tally(),S.rs=session().T.slice(-4).reverse().map(a2=>{let r=share(a2,judge(a2)),d=new Date(a2.date*1e3);return S.tn||(r.s=`${d.getMonth()+1}/${d.getDate()}　${r.s}`),r}),pubTrack()};track.onready=()=>{if(recent(),S.mode==="title")return home2();toast(`已接上 ${track.kind==="lr2"?"LR2":"beatoraja 系列"}（${track.player}），照常打就好`),ui2(1)};track.onfix=()=>{recent(),S.panel==="rec"&&!$("sheet").hidden&&recPanel(),ui2(1)};track.onstatus=()=>{home2(),ui2(1),!track.on&&track.msg&&!track.msg.endsWith("…")&&S.mode!=="title"&&toast(track.msg,9e3)};track.onstate=s=>{s==="PLAY"&&window.speechSynthesis?.cancel(),pubTrack(),s!=="PLAY"&&setTimeout(flushQueue,2500),ui2(1)};track.onplay=(a2,v)=>{let W=watchers().map(pname).slice(0,4);W.length&&(a2.w=W,save(a2)),tally();let r=share(a2,v);W.length&&(r.w=W),S.rs=[r,...S.rs].slice(0,4),pubTrack(),cfg.share&&addRecent({...clean(r),n2:cfg.name}),say3({n:cfg.name,r,me:1}),v.tone>=2&&W.length?sfx("clap"):v.tone===3?sfx("up"):v.tone===1&&sfx("ding"),flushQueue(),S.panel==="rec"&&!$("sheet").hidden&&recPanel(),ui2(1)};function flushQueue(){if(track.state==="PLAY")return;let Q=S.queue.splice(0);if(Q.length){for(let f of Q.slice(-3))say3(f);if(sfx("ding"),cfg.tts&&window.speechSynthesis)for(let f of Q.slice(-2)){let u=new SpeechSynthesisUtterance(`${f.n}說，${f.t}`);u.lang="zh-TW",u.rate=1.1,u.volume=Math.min(1,cfg.vol/90),speechSynthesis.speak(u)}}}function say3(f){S.feed.push({...f,at:performance.now()}),S.feed=S.feed.slice(-4),S.log.push({...f,when:Date.now()}),S.log.length>80&&S.log.shift(),S.logN=(S.logN||0)+1,drawFeed()}var cleanText=t=>String(t||"").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]+/g," ").replace(/\s+/g," ").trim().slice(0,60),canType=()=>!net.room.startsWith("PUBLIC");function drawFeed(){let L2=S.feed.filter(f=>performance.now()-f.at<(f.r?14e3:6e3));S.feed=L2;let h2=S.mode==="play"||S.mode==="title"||!$("chat").hidden?"":L2.filter(f=>!(f.r&&(f.id&&f.id===S.wid||f.me&&S.mode==="seat"))).map(f=>f.r?`<div><b>${esc2(f.n)}</b>　<em>${esc2(f.r.l)}</em> ${esc2(f.r.t)}<br><b>${esc2(f.r.v)}</b>　${esc2(f.r.s)}${f.r.b?`<span class="rb" style="background:${barCSS(f.r.b)}"></span>`:""}</div>`:`<div><b>${esc2(f.n)}</b>　${esc2(f.t)}</div>`).join("");h2!==S.fh&&(S.fh=h2,$("feed").innerHTML=h2)}var tp2=()=>cfg.view!==1,hv=()=>(S.mode==="watch"||S.mode==="seat")&&!!(cfg.hv??(tp2()?0:1));function setView(){if(S.mode==="watch"||S.mode==="seat"){cfg.hv=hv()?0:1,save2(),S.yaw=S.by,S.pitch=0,toast(hv()?"手元":S.mode==="watch"&&!tp2()?"站在旁邊":"看全身",1200),ui2(1);return}cfg.view=tp2()?1:3,save2(),S.mode==="hall"?(S.pitch=tp2()?-.1:-.02,tp2()||(S.yaw=S.face-Math.PI)):(S.yaw=S.by,S.pitch=0),toast(tp2()?"第三人稱":"第一人稱",1200),ui2(1)}function sit(i19){if(i19<0)return toast("機台都有人了，等一下再試");S.yt&&S.park===i19||(S.ct=Date.now()),S.cab=i19,S.yt&&(S.park=i19),S.watch=-1,S.full=!1;let p=standAt(i19);S.x=p.x,S.z=p.z,S.yaw=S.by=p.yaw,S.face=p.yaw+Math.PI,S.pitch=0,S.mode="seat",closeSheet(),pub()}function putYt(id2){S.yt=id2,!sim.on&&!S.sim&&(cfg.yt=id2,cfg.ytAt=Date.now(),save2()),S.park=S.cab,S.relI=void 0,pubTrack(),pub(),awake(),toast(canEmbed()?ytLive(id2)===0?"機台開始放這支影片，播完會自動重播":"機台開始放你的 YouTube 直播，手機放旁邊就好":"機台會顯示你在直播。這個頁面播不了 YouTube，朋友按「在 YouTube 觀看」就會開",5e3),ui2(1)}function offYt(){S.yt&&(tb&&tubeEnd(),rd2?.out==="me"&&readStop(),S.yt="",S.park=-1,pub(),ui2(1))}function roam(){if(!S.yt||S.cab<0)return;let p=standAt(S.cab,0,1.9);S.cab=-1,S.mode="hall",S.x=p.x,S.z=p.z,S.pitch=tp2()?-.1:-.02,closeSheet(),pub(),toast(`${ytLive(S.yt)===0?"影片":"直播"}會留在你的機台上，去跟大家聊天吧`,4e3),S.flat&&people()}var lock=null;async function awake(){try{S.yt&&touch2&&!document.hidden&&!lock&&(lock=await navigator.wakeLock?.request("screen"),lock?.addEventListener("release",()=>lock=null))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||awake()});function leave(){if(stopPrev(),dropFile(),readStop(),S.mode==="watch"&&S.cab>=0){let p=standAt(S.cab);return S.wid&&drop(S.wid),S.wid="",S.watch=-1,S.full=!1,S.x=p.x,S.z=p.z,S.yaw=S.by=p.yaw,S.face=p.yaw+Math.PI,S.pitch=0,S.mode="seat",closeSheet(),pub()}if(S.cab>=0&&S.yt&&(S.yt="",S.park=-1),live.stream&&stopLive(),S.cab>=0||S.watch>=0){let p=standAt(S.cab>=0?S.cab:S.watch,S.cab>=0?0:-.6,1.8);S.x=p.x,S.z=p.z}S.wid&&drop(S.wid),S.wid="",S.cab=S.watch=-1,S.full=!1,S.mode="hall",S.pitch=tp2()?-.1:-.02,net.set({pl:null}),closeSheet(),pub(),S.flat&&people()}function watch(i19){let o=occupant(i19);if(!o||o.me)return;S.cab>=0&&S.yt&&(S.cab=-1);let n2=others().filter(p2=>p2.p.w===i19).length;S.wid&&S.wid!==o.id&&drop(S.wid),S.mode="watch",S.watch=i19,S.wid=o.p?o.id:"";let p=standAt(i19,[-.72,.8,-1.1,1.15][n2%4],1.42+(n2>3?.5:0)),c=CABS[i19],s=c.ry?-1:1;S.x=p.x,S.z=p.z;let dx=c.x-S.x,dz=c.z-s*.25-S.z;S.yaw=S.by=Math.atan2(-dx,-dz),S.face=S.yaw+Math.PI,S.pitch=0,S.full=S.flat,o.p?.p.live&&pyt(o.p)!==i19&&want(o.id),closeSheet(),pub()}var lastPub="";function pub(){let p={n:cfg.name,av:cfg.av,x:+S.x.toFixed(2),z:+S.z.toFixed(2),ry:+S.face.toFixed(2),cab:S.cab,ct:S.ct,w:S.watch>=0?S.watch:null,say:S.say,yt:S.yt||null,pk:S.yt?S.park:null,kn:S.yt&&Math.round(trk(S.yt).sum/1e3)||null,sd:cfg.side===2?2:null},k=JSON.stringify(p);k!==lastPub&&(lastPub=k,net.set(p))}function speak(k,t){t=k>=0?PHR[k]:cleanText(t),t&&(S.say=k>=0?{i:Date.now(),k}:{i:Date.now(),k:-1,t},S.sayTx=t,S.sayAt=performance.now(),pub(),say3({n:cfg.name,t,me:2}),heard())}function clash(){let m=mine();if(!(m<0)){for(let p of everyone())if((pcab(p)===m||pyt(p)===m)&&!(p.ghost&&p.p.yt===S.yt)&&(num2(p.p.ct)<S.ct||p.p.ct===S.ct&&p.id<net.me)){let f=freeCab();if(toast(`${pname(p)} 先到這台了，幫你換到旁邊`),f<0)return leave();if(S.yt&&(S.park=f),S.cab<0)return pub();S.cab=f;let a2=standAt(f);return S.x=a2.x,S.z=a2.z,S.yaw=S.by=a2.yaw,S.face=a2.yaw+Math.PI,pub()}}}var saved=null,granted=!1;remembered().then(async d=>{saved=d;try{granted=!!d&&await d.queryPermission({mode:"read"})==="granted"}catch{}home2()});function home2(){if(S.mode!=="title")return;let T2=okTrack(),pr2=!cfg.pub;$("rooms").hidden=inClaude,$("rpriv").className=pr2?"sel":"",$("rpub").className=pr2?"":"sel",$("rcode").hidden=!pr2,$("rnote").textContent=pr2?"同一個房號就在同一館，去找朋友就改成他的房號。同房的人技術上能得知彼此的 IP，只給認識的人。":"誰都能進來。你會跟陌生人直接連線，對方技術上能得知你的 IP。";let busy2=!!track.msg?.endsWith("…");$("main").disabled=busy2,$("main").hidden=!T2,$("main").innerHTML=track.on&&feeder()?`已接上播放器<small>打完的成績會傳到你的手機${pair.alive()?"，手機已連上":""}</small>`:track.on?"直播我的播放器<small>只傳你選的那個視窗</small>":busy2?"接上播放器中<small>第一次要讀整個曲庫，通常幾秒</small>":saved?`接續上次的播放器<small>${esc2(saved.name)}，${granted?"按一下就好":"瀏覽器詢問時選「允許」"}</small>`:"接上我的播放器<small>選一次資料夾，打完自動報成績，沒過的也算</small>",$("enter").className=T2?"":"go",$("ystart").innerHTML=touch2?"放 YouTube<small>自己的直播、上傳的影片、別人的影片都可以</small>":"放 YouTube<small>配對手機，讓手照真的打</small>",$("enter").innerHTML=hallBad?"看誰在打<small>這台裝置不支援 3D，用名單看人、打內建曲</small>":`走進遊戲廳<small>${touch2&&pr2?"逛逛、打內建曲；朋友進同一房就看得到他":"看別人打，或打內建曲"}</small>`,$("flat").hidden=hallBad,$("tpad").hidden=!canPad(),$("tpad").innerHTML=kd2?`控制器已接上<small>今天 ${pad.total} 下，按這裡看按鍵、設定</small>`:"接上控制器<small>你按哪顆鍵，角色的手就按哪顆</small>",$("skip").hidden=!canCapture()||inClaude||touch2,$("tstat").innerHTML=track.msg?esc2(track.msg):T2?saved&&!track.on?'<button class="link" id="other" style="min-height:0">換另一個資料夾</button>':"選放執行檔的那個資料夾，瀏覽器再問一次時選「允許」。也可以直接拖進來。支援 beatoraja、LR2oraja，LR2 只知道過沒過。":inClaude?"這裡是試玩版：可以逛、打內建曲、看朋友打、預覽直播。真的 YouTube 要等遊戲放上網址才播得出來。":touch2?"":"接上播放器需要電腦的 Chrome 或 Edge。";let o=$("other");o&&(o.onclick=async()=>{audioInit(),await pick()&&(saved=await remembered(),enterPC())})}async function go2(then){audioInit(),A.err&&bug("audioInit",A.err),A.master&&(A.master.gain.value=cfg.vol/160),cleanName(cfg.name)||(cfg.name="訪客"+Math.floor(100+Math.random()*900)),cfg.name=cleanName(cfg.name),save2();let code=cfg.pub?"PUBLIC-1":cfg.room;if(S.mode==="title"){if(S.x===SPAWN.x){let o=Math.random()*.7;S.x+=.75*o,S.z-=.66*o}S.mode="hall",prev=performance.now(),$("title").hidden=!0,S.flat&&document.body.classList.remove("poster"),document.activeElement?.blur(),S.t0=performance.now(),S.sim?(net.room="模擬",net.state="on"):(connect(code).then(()=>{loadRecents(),pubTrack()}),net.room=code),loadRecents()}!S.flat&&!hallOK&&($("pz1").textContent="場館準備中",$("pz2").textContent="",$("pause").hidden=!1,await loadHall(),$("pause").hidden=!0,hallOK?touch2&&!then&&toast("點地板或機台，就會自己走過去。右半邊滑動轉視角，左半邊拖曳也能走",6500):S.flat=!0,prev=performance.now()),then?.(),S.flat&&S.mode==="hall"&&people(),ui2(1),inClaude&&setTimeout(()=>report(facts),6e3)}function facts(){let gpu="";try{let g=hall?.r.getContext(),x=g?.getExtension("WEBGL_debug_renderer_info");gpu=x?String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)).slice(0,60):""}catch{}return{sr:A.ctx?.sampleRate||0,ua:navigator.userAgent.slice(0,180),scr:[innerWidth,innerHeight,devicePixelRatio,+dpr.toFixed(2)],touch:touch2,hi:hall?.hi?1:0,view:cfg.view,mode:S.mode,flat:S.flat,gpu,au:A.ctx?.state||"",net:net.kind+" "+net.state,open:performance.now()|0}}addEventListener("pagehide",()=>{try{localStorage.setItem("kh_open","")}catch{}});setInterval(()=>{if(S.mode!=="title"){tickReport();try{localStorage.setItem("kh_open",document.hidden?"":`${VER} ${S.mode} ${S.x.toFixed(1)},${S.z.toFixed(1)} ${D2.fps}張 ${performance.now()/1e3|0}秒`)}catch{}}},2e3);var feeder=()=>cfg.role==="pc"&&!!cfg.paired,enterPC=()=>{feeder()?S.mode==="title"&&(home2(),obsPanel()):S.mode==="title"?go2(()=>sit(freeCab())):S.cab<0&&sit(freeCab())},inviteText=()=>(/^https?:$/.test(location.protocol)?location.href.replace(/[#?].*$/,"")+"#r="+net.room:"")||`再一道就好 房號：${net.room}`;async function invite(){let t=S.mode==="title"?/^https?:$/.test(location.protocol)?location.href.replace(/[#?].*$/,"")+"#r="+cfg.room:`再一道就好 房號：${cfg.room}`:inviteText();try{await navigator.clipboard.writeText(t),toast(t.startsWith("http")?"邀請連結已複製，貼給朋友就好":`已複製「${t}」。朋友開同一個檔案，輸入房號就會同館`)}catch{toast(t,12e3)}}function simStart(){audioInit(),S.sim=!0,S.flat=hallBad,go2(()=>{sit(freeCab()),!(S.cab<0)&&(putYt(sim.yt),startSim({hall:()=>hallOK?hall:null,standAt,mine,result:r=>{S.ext={tk:{s:"DONE",at:Date.now(),n:1,c:1},rs:[r]},S.rs=S.ext.rs,say3({n:cfg.name,r,me:1}),pubTrack(),sfx("clap"),ui2(1)}}),toast(canEmbed()?"這是預覽。名字有「模擬」的都是假人，等一下會走過來看你":"這是預覽，影片用模擬的。名字有「模擬」的都是假人，等一下會走過來看你",6e3))})}var SC=[];function simCh(i19){if(!S.sim||canEmbed())return null;let k=i19===S.park?0:1,[id2,d]=[["delirium","A"],["glass","X"]][k],c=SC[k];if(!c){let m=withName(builtin(id2,d),d);c=SC[k]=mkChan(m,simulate(m,60,7+k),""),c.at=performance.now()-7e3-k*5e3}let t=performance.now()-c.at;return t>c.chart.dur+3e3?(c.pl?.stop(),SC[k]=null,simCh(i19)):(c.t=t,c)}var simSide=i19=>i19===S.park?cfg.side:3-cfg.side;function simEye(i19,near){let sc2=simCh(i19);if(!sc2)return null;let e=eyeFor("sim"+(i19===S.park?0:1));return e.sc!==sc2&&(e.sc=sc2,e.eye.soft()),near&&performance.now()-(e.lt||0)>30&&(e.cv||=Object.assign(document.createElement("canvas"),{width:480,height:270}),streamPic(e.g||=e.cv.getContext("2d",{willReadFrequently:!0}),480,270,sc2,"",simSide(i19)),look(e,e.cv,480,270,sc2.t)),e.eye}function simEnd(){stopSim();for(let c of SC)c?.pl?.stop();SC.length=0,S.sim=!1,S.ext=null,S.rs=[],S.log=[],S.feed=[],S.recents=[],S.yt="",S.park=S.cab=S.watch=-1,S.wid="",S.full=!1,S.say=null,S.sayAt=0,path=null,hall?.mark(),stopPrev(),$("sheet").hidden=!0,S.panel="",net.room="",net.state="off",net.set({tk:null,rs:null,yt:null,pk:null,w:null}),lastPub="",eyes.clear(),Object.assign(S,{x:SPAWN.x,z:SPAWN.z,yaw:SPAWN.yaw,face:SPAWN.yaw+Math.PI,pitch:SPAWN.pitch}),S.mode="title",$("title").hidden=!1,home2(),drawFeed(),ui2(1)}var uiK="";function ui2(force){$("bwear").hidden=S.flat||!hallOK;let open=!$("sheet").hidden||!!S.wear,T2=S.mode==="title",P3=S.mode==="play";$("top").hidden=T2||P3||S.full&&!S.flat||open,$("joy").hidden=!(touch2&&S.mode==="hall")||open||S.flat,$("pbtn").hidden=!P3,$("brec").hidden=!track.on&&!track.plays.length,$("binv").hidden=inClaude||!!S.sim,$("bsim").hidden=!S.sim,inClaude&&(document.querySelector("claude-share").hidden=!!S.sim),document.body.classList.toggle("sw",S.mode==="seat"||S.mode==="watch"),document.body.classList.toggle("pov",hv()),$("bview").hidden=S.flat||!hallOK||T2||P3||S.full||open||!1,$("bview").textContent=S.mode==="hall"?"切換視角":hv()?S.mode==="watch"&&!tp2()?"站旁邊看":"看全身":"看手元",$("btalk").hidden=T2||P3||open||S.mode!=="hall";let wy=S.mode==="watch"?ytAt(S.watch):"";if($("btalk").classList.toggle("up",!$("bview").hidden),open||T2||P3){$("act").hidden=!0,uiK="";return}$("act").hidden=!1;let h2="",cap="",E=touch2?"":"（E）",b=(a2,t,c="")=>`<button class="${c}" data-a="${a2}">${t}</button>`;if(S.mode==="hall"){let i19=S.near,o=i19>=0?occupant(i19):null;if(o?.me)cap=`你的機台，放著 ${ytWord(S.yt)}${watchers().length?`，${watchers().length} 人在看`:""}`,h2=b("home","回到機台"+E,"go");else if(o?.demo)cap="示範機台，電腦自動演奏",h2=b("watch","站旁邊看"+E,"go")+b("sit","使用這台");else if(o){let r=o.p?results(o.p)[0]:null;cap=`${o.name}　${o.p?doing(o.p):""}${r?`　剛才 ${r.l} ${r.t} ${r.v}`:""}`,h2=b("watch","站旁邊看"+E,"go")}else if(i19>=0){let r=recentAt(i19);cap=r?`空機台　${ago(r.at)} ${r.n2} 在打 ${r.l} ${r.t}，${r.v}`:"空機台",h2=b("sit","使用這台"+E,"go")}else if(S.yt){let n2=watchers().length;cap=`${ytWord(S.yt)}留在 ${S.park+1} 號機台${n2?`，${n2} 人在看`:""}`,S.flat&&(h2=b("home","回到機台","go"))}else touch2||(cap="點地板或機台就會走過去，也可以用 WASD。拖曳轉視角，V 切換第一／第三人稱")}else if(S.mode==="seat"){let w=watchers().length,wt2=w?`，${w} 人在看`:"",busy2=track.msg&&track.msg.endsWith("…"),px=S.ext?S.extOld?"　電腦沒有回應，成績暫停":`　今晚 ${S.ext.tk?.n||0} 把`:"";cap=busy2?track.msg:S.sim&&S.yt?`直播的人看到的${wt2}`:S.vid?`影片：${S.vid.name}${sideWord(S.cab)}`:S.yt?`你的 ${ytWord(S.yt)}${px}${wt2}${canEmbed()?handWord():""}`:live.on?`直播中${wt2}。去打你的播放器吧，這個分頁不要關${sideWord(S.cab)}`:track.on?`已接上播放器，照常打就好。今晚 ${S.tn||0} 把${wt2}`:`${S.cab+1} 號機台`,tb?(cap=`${tb.mode==="learn"?"記下按鍵":"和 YouTube 對時"}：${tubeWord()}`,h2=b("tstop","停止")):S.vid?h2=b("full",S.full?"回到現場":"放大看","go")+b("mute",S.vid.el.muted?"開聲音":"靜音")+b("file","換影片")+b("fileoff","收掉影片"):S.sim&&S.yt?h2=b("simw","換成觀眾看","go")+b("talk","說話")+b("roam","去走走")+b("selfv",cfg.selfv?"收起畫面":"看畫面"):S.yt?h2=b("talk","說話","go")+b("roam","去走走")+(canEmbed()?b("selfv",cfg.selfv?"收畫面":"看畫面"):"")+((canCapture()||canPad())&&canEmbed()&&!touch2?b("eye","讓手照真的打"):"")+b("yt","換連結")+(track.on?b("rec","我的成績"):"")+b("ytoff",ytLive(S.yt)===0?"收影片":"收直播"):(live.on?h2+=b("stop","結束直播","go"):canLive()&&(h2+=b("live","直播我的播放器",track.on?"go":"")),!track.on&&okTrack()&&!busy2&&(h2=b("track",saved?"接續上次的播放器":"接上我的播放器","go")+h2),track.on&&(h2+=b("rec","我的成績")),live.on||(h2+=b("yt","放 YouTube",touch2?"go":"")+b("file","放打歌影片")+b("song","打內建曲",!okTrack()&&!touch2?"go":"")),canPad()&&(h2+=b("pad",kd2?"控制器設定":"接上控制器",kd2?"":"go")),h2+=b("leave","離開機台"))}else if(S.mode==="watch"){let w=occupant(S.watch);cap=(S.wid?live.inn.get(S.wid):null)?.err||(w?`${w.name}${w.p?"　"+doing(w.p)+(w.p.p.live||w.p.p.pl||!stat(w.p)?"":"（沒開直播，只看得到成績）"):""}`:"這台沒人了"),wy&&(cap=w.name),w?.p&&(cap+=sideWord(S.watch));let sw=!!S.sim&&!!S.yt;sw&&(cap="觀眾看到的");let k2=wy&&w.p?.p.kf&&!w.p.p.kf.v;h2=(w?.p?`<div class="row rx">${PHR.slice(0,4).map((t,i19)=>b("s:"+i19,t.replace("！",""))).join("")+b("talk","說話")}</div>`:"")+`<div class="row w2">${b("leave","離開")+(S.flat||wy?"":b("full",S.full?"回到現場":"放大看"))}<span class="cap">${esc2(cap)}</span>${sw?b("simh","換回直播的人","go"):w?.p?b("hide","隱藏"):""}</div>`+(k2?`<div class="row">${b("kd-","手早一點")+b("kd+","手晚一點")}</div>`:""),(h2!==uiK||force)&&(uiK=h2,$("act").innerHTML=h2,actH());return}let k=cap+h2;k===uiK&&!force||(uiK=k,$("act").innerHTML=(cap?`<span class="cap">${esc2(cap)}</span>`:"")+(h2?`<div class="row${S.mode==="seat"&&S.yt?" r5":""}">${h2}</div>`:""),actH())}var actH=()=>document.body.style.setProperty("--act",$("act").offsetHeight+"px");async function act(a2){if(audioInit(),a2==="sit")S.near>=0&&!real(S.near)&&sit(S.near);else if(a2==="watch")watch(S.near);else if(a2==="leave")leave();else if(a2==="yt")ytPanel();else if(a2==="eye")eyePanel();else if(a2==="pad")padPanel();else if(a2==="tstop")tubeEnd();else if(a2==="ytoff")offYt(),toast("已從機台收掉。OBS 和 YouTube 不受影響");else if(a2==="selfv")cfg.selfv=cfg.selfv?0:1,save2(),ui2(1);else if(a2==="talk")talk();else if(a2==="roam")roam();else if(a2==="home")sit(S.park);else if(a2==="simw"){let p=others().find(q2=>q2.p.yt);p&&watch(pyt(p))}else if(a2==="simh")leave(),sit(S.park);else if(a2==="full")S.full=!S.full,ui2(1);else if(a2==="kd+"||a2==="kd-")S.kadj=Math.max(-20,Math.min(30,num2(S.kadj)+(a2==="kd+"?.5:-.5))),toast(`角色的手${S.kadj<0?"提早":"延後"} ${Math.abs(S.kadj)} 秒，對到影片就好`,1800);else if(a2==="file")$("vf").click();else if(a2==="fileoff")dropFile();else if(a2==="mute"&&S.vid)S.vid.el.muted=!S.vid.el.muted,ui2(1);else if(a2==="track")saved?await resume():await pick(),saved=await remembered(),ui2(1);else if(a2==="live")goLive();else if(a2==="stop")stopLive(),readStop(),toast("直播結束"),ui2(1);else if(a2==="rec")recPanel();else if(a2==="song")songMenu();else if(a2==="hide"&&S.wid){let p=net.peers.get(S.wid);live.hide.add(S.wid),toast(`已隱藏 ${p?pname(p):"這個人"}，你看不到他，他也不能看你直播`),live.out.get(S.wid)?.pc.close(),leave()}else a2?.startsWith("s:")&&speak(+a2.slice(2))}$("act").addEventListener("click",e=>{let a2=e.target.closest("[data-a]");a2&&act(a2.dataset.a)});var sheet=(h2,name2="")=>{S.panel=name2,$("panel").innerHTML=h2,$("panel").scrollTop=0,$("sheet").hidden=!1,ui2()},closeSheet=()=>{stopPrev(),S.panel="",$("sheet").hidden=!0,clearInterval(S.pvT),ui2(1)},back=()=>S.flat&&S.mode==="hall"?people():closeSheet();function recPanel(tab){tab&&(S.tab=tab);let y=S.panel==="rec"?$("panel").scrollTop:0;sheet(home(S.tab||"now")+"","rec"),$("panel").scrollTop=y,$("panel").querySelector(".foot").insertAdjacentHTML("beforeend",`<button id="rsh">${cfg.share?"同房的人看得到：開":"同房的人看得到：關"}</button>`),$("panel").querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>recPanel(b.dataset.tab)),$("panel").querySelectorAll("[data-sha]").forEach(b=>b.onclick=()=>chartPanel(b.dataset.sha)),$("rclose").onclick=back,$("rcard").onclick=cardPanel,$("rsh").onclick=()=>{cfg.share=cfg.share?0:1,save2(),pubTrack(),recPanel()},$("rforget").onclick=async e=>{if(!e.target.dataset.ok){e.target.dataset.ok=1,e.target.textContent="確定清除？再按一次";return}await forget(),saved=null,S.rs=[],pubTrack(),back(),toast("已中斷連接，這台瀏覽器裡的紀錄也清掉了。你播放器的檔案沒有動過")}}function chartPanel(sha){let h2=chart(sha);h2&&(sheet(h2,"chart"),$("rback").onclick=()=>recPanel(),$("rcopy").onclick=async()=>{let L2=ofChart(sha),t=name(L2[L2.length-1]);try{await navigator.clipboard.writeText(t),toast("曲名已複製，貼到播放器的搜尋欄就找得到")}catch{toast(t,8e3)}})}function cardPanel(){let c=card(cfg.name),u=c.toDataURL("image/png");sheet(`<h2>今晚結算</h2><p>${touch2?"長按圖片就能儲存。":"可以直接複製圖片，貼到 X、Discord 或 LINE。"}</p><img id="cardv" alt="今晚結算圖" src="${u}"><div class="row foot"><button class="go" id="cc">複製圖片</button><a id="cd" download="今晚結算.png" href="${u}"><button>下載 PNG</button></a><button id="cb">返回</button></div>`,"card"),$("cb").onclick=()=>recPanel(),$("cc").onclick=()=>c.toBlob(async b=>{try{await navigator.clipboard.write([new ClipboardItem({"image/png":b})]),toast("圖片已複製，直接貼上就好")}catch{toast("這個瀏覽器不能複製圖片，請改用下載")}})}var ytAt=i19=>{let o=occupant(i19);return o?.p&&pyt(o.p)===i19?o.p.p.yt:""},logHTML=n2=>S.log.slice(-n2).map(f=>{let t=new Date(f.when),hm3=String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0");return`<div class="${f.me?"me":""}"><time>${hm3}</time><b>${esc2(f.n)}</b> ${f.r?`<em>${esc2(f.r.l)}</em> ${esc2(f.r.t)} <b>${esc2(f.r.v)}</b> ${esc2(f.r.s)}`:esc2(f.t)}</div>`}).join("");function talk(){let w=canType();sheet(`<h2>說話</h2>${w?'<div class="row nw"><input id="tx" type="text" maxlength="60" enterkeyhint="send" autocomplete="off" placeholder="說點什麼，最多 60 字"><button id="ts" class="go">送出</button></div>':"<p>公開大廳有陌生人，只能用固定短句。私人房可以打字。</p>"}<div class="row" style="margin:12px 0">${PHR.map((t,i19)=>`<button data-p="${i19}">${t}</button>`).join("")}</div><div class="log" id="tlog">${logHTML(40)||'<p class="hint">還沒有人說話。</p>'}</div><div class="row foot"><button id="tc">關閉</button></div>`,"talk");let L2=$("tlog");if(L2.scrollTop=1e6,$("tc").onclick=back,$("panel").querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{speak(+b.dataset.p),back()}),w){let x=$("tx"),go3=()=>{let t=cleanText(x.value);if(!t)return x.focus();speak(-1,t),x.value="",L2.innerHTML=logHTML(40),L2.scrollTop=1e6,touch2?back():x.focus()};$("ts").onclick=go3,x.onkeydown=e=>{e.key==="Enter"&&!e.isComposing&&(e.preventDefault(),go3()),e.key==="Escape"&&back()},x.focus()}}function ytPanel(){let recent12=S.pairY||(cfg.yt&&Date.now()-cfg.ytAt<432e5?cfg.yt:""),emb=canEmbed();sheet(`<h2>放 YouTube</h2>${emb?"<p>把連結貼在這裡，你的機台就會播。自己正在打的直播、上傳的影片、別人的影片都可以，看的人數不限。</p>":`<p>這個頁面播不了 YouTube，遊戲放上網址後才會真的播。想先看擺起來的樣子，${S.mode==="title"?'按「預覽」，影片用模擬的。</p><button id="ypv" class="go" style="width:100%">預覽直播的樣子</button>':"重新打開這個頁面，按最下面的「預覽 YouTube 直播」。</p>"}<h3>先貼連結也可以</h3><p>機台會顯示你在直播，朋友按「在 YouTube 觀看」就會開 YouTube。</p>`}<div class="row nw"><input id="yl" type="url" inputmode="url" autocomplete="off" placeholder="貼上 YouTube 連結" value="${recent12?esc2(ytURL(recent12)):""}"><button id="yp">貼上</button></div><div class="note" id="ym" style="margin:8px 0"></div><div id="yv"></div>
    <details><summary class="hint">連結在哪裡？</summary><p class="hint">手機的 YouTube App 打開那支影片或直播，按「分享」再按「複製連結」。公開和「不公開」的都可以，「私人」的別人看不到。</p></details>
    ${S.yt&&emb&&(S.pk||trk(S.yt).sum)?'<h3>手和畫面差一點？</h3><div class="row"><button id="ka">手早一點</button><button id="kb">手晚一點</button><span class="note" id="kc"></span></div>':""}${inClaude?"":`<h3>讓手照真的打、自動報成績</h3><p id="ypair"></p><label class="dly" for="yd">YouTube 會慢幾秒，成績也晚一點公布，才不會先爆雷<select id="yd">${[[0,"馬上公布"],[5,"晚 5 秒"],[12,"晚 12 秒"],[20,"晚 20 秒"],[30,"晚 30 秒"]].map(([v,t])=>`<option value="${v}" ${v===cfg.dly?"selected":""}>${t}</option>`).join("")}</select></label>`}
    <div class="row foot"><button id="yo" class="${emb?"go":""}" disabled>放到機台上</button><button id="yx">取消</button></div>`,"yt");let chk=()=>{let v=$("yl").value,id2=ytId(v);$("yo").disabled=!id2,$("ym").textContent=id2?"":v.trim()?"這不是單一影片或直播的連結。要的是像 youtu.be/… 或 youtube.com/live/… 的連結，不是頻道首頁。":"",$("yv").dataset.id!==id2&&($("yv").dataset.id=id2,$("yv").innerHTML=id2?`<img alt="" src="https://i.ytimg.com/vi/${id2}/hqdefault.jpg" onerror="this.remove()">`:"");let say4=n2=>{if(!$("yl")||ytId($("yl").value)!==id2||!id2)return;ytThumb(id2);let l=ytLive(id2);$("ym").textContent=l===1?"正在直播，可以放。":l===0?"這是已上傳的影片，也可以放，播完會自動重播。":"",l===void 0&&n2&&setTimeout(()=>say4(n2-1),400)};say4(12)};if($("yl").oninput=chk,chk(),$("yp").onclick=async()=>{try{$("yl").value=await navigator.clipboard.readText(),chk()}catch{$("yl").focus(),$("ym").textContent="瀏覽器不讓我直接讀剪貼簿，請長按輸入欄再選「貼上」。"}},$("yx").onclick=back,$("ka")){let f=d=>{S.kadj=Math.round(Math.max(-20,Math.min(30,num2(S.kadj)+d))*10)/10,$("kc").textContent=S.kadj?`${S.kadj<0?"提早":"延後"} ${Math.abs(S.kadj).toFixed(1)} 秒`:"沒有調整",cfg.kadj=Math.abs(S.kadj)<=1?S.kadj:0,save2()};$("ka").onclick=()=>f(-.1),$("kb").onclick=()=>f(.1),f(0)}$("ypv")&&($("ypv").onclick=()=>{closeSheet(),simStart()}),$("yd")&&($("yd").onchange=e=>{cfg.dly=+e.target.value,save2()}),pairRow(),$("yo").onclick=()=>{let id2=ytId($("yl").value);if(!id2)return;let f=()=>{S.cab<0&&sit(S.yt&&S.park>=0?S.park:freeCab()),S.cab>=0&&putYt(id2),closeSheet()};S.mode==="title"?(closeSheet(),S.flat=hallBad,go2(f)):f()}}function pairRow(){let e=$("ypair");if(e){if(cfg.pair&&cfg.role==="phone"){e.innerHTML=`${pair.alive()?'<b style="color:#8fe08a">電腦已連上</b>。電腦那頁選好播放器視窗，手就照你真的按的動；接上播放器，打完會自動報成績。':"等電腦那邊打開這個頁面…"}　<button class="link" id="yu">解除配對</button>`,$("yu").onclick=()=>{unpair(),pairRow()};return}e.innerHTML='要電腦幫忙看才做得到，沒開電腦的話手就亂按。電腦用 Chrome 或 Edge 打開這個網頁，按「放 YouTube」，會顯示配對碼。<span class="row nw" style="margin-top:8px"><input id="yc" type="text" autocapitalize="characters" autocomplete="off" placeholder="輸入配對碼"><button id="yk">配對</button></span>',$("yk").onclick=()=>{let c=cleanCode($("yc").value);if(!c)return toast("配對碼是 10 個英文數字");cfg.pair=c,cfg.role="phone",save2(),startPair(c,"phone"),pairRow()}}}function unpair(){cfg.pair=cfg.role=cfg.pcyt="",cfg.paired=0,save2(),stopPair(),S.ext=null,S.pairY=void 0,pubTrack(),home2()}setInterval(()=>{if(cfg.role!=="phone"||!S.ext)return;let o=!pair.alive();o!==!!S.extOld&&(S.extOld=o,pubTrack(),ui2(1))},3e3);async function obsPanel(){(cfg.role!=="pc"||!cfg.pair)&&(cfg.pair=newCode(),cfg.role="pc",cfg.paired=0,save2()),pair.role!=="pc"&&startPair(cfg.pair,"pc");let web=/^https?:$/.test(location.protocol)&&!inClaude,url=()=>location.href.replace(/[#?].*$/,"")+`#r=${cfg.room}&p=${cfg.pair}${cfg.pcyt?"&y="+cfg.pcyt:""}`;sheet(`<h2>電腦開著這一頁</h2><div class="obs"><div><ol><li><b>貼上 YouTube 連結</b>：正在直播的、已經上傳的都可以。OBS 和播放器照常用，不用改設定。<div class="row nw" style="margin-top:6px"><input id="ol" type="url" autocomplete="off" placeholder="YouTube 連結" value="${cfg.pcyt?esc2(ytURL(cfg.pcyt)):""}"></div><span class="note" id="om"></span></li><li><b>手機</b>：${web?"用相機掃右邊的 QR code":"打開這個頁面，按「放 YouTube」，輸入下面的配對碼"}，按「放到機台上」。之後用手機走動、聊天。</li><li><b>讓手照真的打</b>：${eyeHTML()}</li><li><b>自動報成績（選用）</b>：接上播放器，打完的成績會出現在你的機台。<div style="margin-top:6px"><button id="oc"></button></div><span class="note" id="ors"></span></li></ol></div>${web?'<div id="qr"></div>':""}</div><p>配對碼 <b class="code">${showCode(cfg.pair)}</b>　<span id="pst"></span></p><div class="row foot"><button id="oy">不用手機，在這台電腦看</button><button id="ou" class="link">換一組配對碼</button><button id="ox">關閉</button></div>`,"obs");let mod=null,qr3=()=>{mod&&$("qr")&&($("qr").innerHTML=mod.qr(url()))};web&&import("./c-FWIMWE5K.js").then(m=>{mod=m,qr3()}).catch(()=>{}),cfg.pcyt&&ytThumb(cfg.pcyt),$("ol").oninput=()=>{let v=$("ol").value.trim(),id2=ytId(v);$("om").textContent=v&&!id2?"這不是單一影片或直播的連結。在 YouTube 按「分享」就能複製。":"",S.omK="",!(id2===cfg.pcyt||v&&!id2)&&(tb&&tubeEnd(),cfg.pcyt=id2,id2&&ytThumb(id2),save2(),qr3(),pubTrack())};let st3=()=>{if(S.panel!=="obs")return;$("pst").innerHTML=pair.alive()?'<b style="color:#8fe08a">手機已連上</b>':cfg.paired?"等手機打開這個頁面…":"等手機掃描…";let r=track.on&&S.tn?S.rs[0]:null;$("ors").textContent=r?`最近一把：${r.l} ${r.t}　${r.v}`:"",$("oc").textContent=track.on?"已接上播放器，成績會傳到手機":track.msg?.endsWith("…")?track.msg:saved?`接續上次的播放器（${saved.name}）`:"接上我的播放器",$("oc").hidden=!okTrack(),$("oc").disabled=track.on,eyeTick();{let id2=cfg.pcyt,l=id2?ytLive(id2):null,k=id2+l;k!==S.omK&&ytId($("ol").value)===id2&&(S.omK=k,$("om").innerHTML=id2?l===void 0?"看看是直播還是影片…":`${l?"正在直播。":"已經上傳的影片。"}<button class="link" id="omx">不對，${l?"是已經上傳的影片":"現在正在直播"}</button>`:"",$("omx")&&($("omx").onclick=()=>{tb&&tubeEnd(),ytForce(id2,l?0:1)}))}setTimeout(st3,500)};S.omK="",eyeBind(),st3(),$("oc").onclick=async()=>{saved?await resume():await pick(),saved=await remembered(),track.msg&&!track.on&&toast(track.msg,8e3)},$("oy").onclick=()=>{tb&&tubeEnd(),rd2?.out==="pair"&&(rd2.out="me"),unpair(),ytPanel()},$("ou").onclick=()=>{unpair(),obsPanel()},$("ox").onclick=()=>{tb&&tubeEnd(),back()}}var eyeId=()=>S.mode==="title"?cfg.pcyt:S.yt,isVod=id2=>ytLive(id2)===0&&!(yp.id===id2&&yp.live),calOf=id2=>cfg.cal&&cfg.cal.id===id2?cfg.cal:null,mmss=ms2=>`${Math.floor(ms2/6e4)}:${String(Math.floor(ms2/1e3)%60).padStart(2,"0")}`,eyeHTML=()=>'<div class="eye" id="e0"><button id="opd"></button><span class="note" id="opn"></span></div><div class="eye" id="e1"><button id="okr"></button><span class="note" id="oks"></span></div><div class="eye" id="e3"><div class="seg" style="width:auto;flex:none;min-width:232px"><button id="on1">按下去就動</button><button id="on0">等 YouTube 畫面</button></div><span class="note" id="onw"></span></div><div class="eye" id="e2"><button id="oty"></button><span class="note" id="ots"></span></div>';function eyeTick(){let id2=eyeId(),vod=isVod(id2),E=rd2?.e.eye,T2=id2?trk(id2):null,cal=calOf(id2),n2=performance.now();if(!$("okr"))return;$("e1").hidden=vod,$("okr").hidden=!canCapture(),$("okr").textContent=rd2?"停止看視窗":"選我的播放器視窗",$("okr").className=rd2?"":"go",$("oks").textContent=canCapture()?rd2?rd2.dark?"視窗畫面是黑的。把播放器改成「視窗」或「無邊框視窗」；一定要全螢幕的話，改選 OBS 的視窗。":n2-rd2.lt2>8e3?"沒有新的畫面。播放器視窗如果縮到最小了，把它打開。":E.where?`看懂了：${E.where}P，皿在${E.where===2?"右":"左"}邊。${E.on?"正在照你按的動。":"等你開始打。"}`:"正在看，打幾秒就會知道是 1P 還 2P。":kd2?"已經用控制器了，這個可以不用選。用鍵盤打的話才要選。":"用鍵盤打、或控制器抓不到時用這個：看你的播放器畫面判斷按鍵。畫面只在這台電腦上看。":"這個瀏覽器不能看視窗畫面，請用電腦的 Chrome 或 Edge。";let can=canTube()&&canEmbed()&&!!id2;if($("e3")&&($("e3").hidden=vod||!rd2&&!kd2,$("on1").className=nowOn()?"sel":"",$("on0").className=nowOn()?"":"sel",$("onw").textContent=nowOn()?"YouTube 的畫面會比手慢幾秒。":"手會慢到跟 YouTube 畫面一樣。"),$("oty").hidden=$("ots").hidden=!can||!vod&&(nowOn()||!rd2&&!kd2),$("opd")&&($("e0").hidden=vod||!canPad(),$("opd").textContent=kd2?"看按鍵":"接上控制器",$("opd").className=kd2||rd2?"":"go",kd2&&($("okr").className=""),$("opn").textContent=kd2?pad.found?`已接上，今天 ${pad.total} 下。${padHot()?"手正在照你按的動。":"開始打，手就會照著動。"}`:"等你按一下控制器。":"最準：直接讀你按了哪顆鍵。"),vod&&!can&&($("ots").hidden=!1),$("oty").disabled=!!tb,vod){let all=T2.sum>3e3&&T2.sum>(T2.len||T2.end)*.9;$("oty").className=all?"":"go",$("oty").textContent=all?"重看一遍":T2.sum>3e3?"接著看完":"在這裡看一遍，記下按鍵",$("ots").textContent=can?all?"這支影片記好了，手機上的手會照著打。":T2.sum>3e3?`記到 ${mmss(T2.end)}，剩下的部分手會亂按。`:"按下後瀏覽器會問能不能看這個分頁，選「允許」。影片播完一遍就記好了，之後手機放這支影片，手就照著打。":canEmbed()?"這個瀏覽器不能看分頁畫面，請用電腦的 Chrome 或 Edge。":""}else $("oty").className=cal?"":"go",$("oty").textContent=cal?"重新對時":"和 YouTube 對時",$("ots").textContent=cal?"對好了，手和 YouTube 畫面同步。換一場直播再對一次就好。":`${S.tbm?S.tbm+"　":""}還沒對時，手可能比畫面早或晚幾秒。按下後選「允許」，照常打一分鐘，會自己對好。`}function tubeWord(){let B2=tb;if(!B2)return"";if(yp.id!==B2.id||!yp.on||yp.st<0)return"等 YouTube 開始播…";if(yp.st===2)return"影片暫停了，按一下播放。";let E=B2.e.eye;return B2.mode==="learn"?`看到 ${mmss(ytTime()*1e3)}${yp.dur?"／"+mmss(yp.dur*1e3):""}，記了 ${trk(B2.id).ev.filter(x=>x[2]).length} 個音符。${E.where?"":"還在找譜面在哪裡。"}`:E.where?B2.m.A.length?`已經對到 ${B2.m.n} 個音符。`:"等播放器視窗那邊讀到音符。":"在找 YouTube 畫面上的譜面。有在打的時候才找得到。"}function tubePanel(){let L2=tb?.mode==="learn";sheet(`<h2>${L2?"把影片看一遍，記下按鍵":"和 YouTube 對時"}</h2><p>${L2?"播完就記好了。這段時間讓影片留在畫面上，不要切到別的分頁，也不用動它。":"照常打歌就好，打滿一分鐘通常就會自己對好。這個分頁留著，播放器蓋在上面沒關係。"}</p><p class="big" id="tws"></p><div class="row foot"><button id="twx">停止</button></div>`,"tube"),$("twx").onclick=()=>tubeEnd();let st3=()=>{S.panel==="tube"&&($("tws").textContent=tubeWord(),setTimeout(st3,300))};st3()}function eyeBind(){$("on1")&&($("on1").onclick=()=>{cfg.pnow=1,save2(),eyeTick()},$("on0").onclick=()=>{cfg.pnow=0,save2(),eyeTick()}),$("opd")&&($("opd").onclick=()=>padPanel(S.panel==="obs"?"obs":"")),$("okr").onclick=async()=>{if(rd2){readStop(),eyeTick();return}try{let s=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"window",frameRate:{ideal:30,max:30}},audio:!1,monitorTypeSurfaces:"include",selfBrowserSurface:"exclude"});readStart(s,S.mode==="title"?"pair":"me"),eyeTick()}catch(e){e.name!=="NotAllowedError"&&toast("選不到視窗："+e.message)}},$("oty").onclick=()=>tubeGo(isVod(eyeId())?"learn":"sync")}function eyePanel(){sheet(`<h2>讓手照真的打</h2>${eyeHTML()}<div class="row foot"><button id="ex">關閉</button></div>`,"eye"),eyeBind();let st3=()=>{S.panel==="eye"&&(eyeTick(),setTimeout(st3,500))};st3(),$("ex").onclick=back}var tb=null;async function tubeGo(mode){let id2=eyeId();if(!id2||tb)return;let tr2=null;try{tr2=await tubeAsk(mode==="learn"?60:30)}catch(e2){e2.name!=="NotAllowedError"&&toast("這個瀏覽器不能看分頁畫面："+e2.message,7e3);return}if(!tr2)return toast("要選「這個分頁」才行，再按一次",6e3);if(tb)return tr2.stop();let T2=trk(id2),e=eyeFor("tube");e.eye.reset(),mode==="learn"&&T2.sum>(T2.len||T2.end)*.9&&(T2.seg=[],T2.ev=[]),S.tbm="";let from2=mode==="learn"?T2.gap()/1e3:0;tb={id:id2,mode,e,m:kd2?.m||rd2?.m||new Match,was:Array(8).fill(!1),log:[],a:null,v:0,from:from2>6?from2-4:0,t0:performance.now(),at:0,same:0,idle:!0,back:0},tb.stop=tubeWatch(tr2,$("yt"),tubeFrame,()=>{S.tbm="中斷了。",tubeEnd()}),S.mode==="title"?tubePanel():closeSheet(),ui2(1)}setInterval(()=>{let B2=tb;B2?.mode==="learn"&&yp.id===B2.id&&yp.on&&yp.st===0&&performance.now()-B2.t0>6e3&&tubeEnd("影片記好了，手機放這支影片時手會照著打")},1e3);function tubeEnd(done2){let B2=tb;B2&&(tb=null,B2.stop(),S.mode==="title"&&ytShow("",null),eyes.delete("tube"),B2.mode==="learn"&&(tubeKeep(B2,B2.v),trkSave(B2.id)),done2&&(toast(done2,6e3),sfx("ding")),pubTrack(),S.panel==="tube"&&obsPanel(),S.mode!=="title"&&pub(),ui2(1))}function tubeKeep(B2,v){if(B2.a===null||v-B2.a<60)return;let T2=trk(B2.id),a2=B2.a;T2.put(a2,v,B2.log.filter(x=>x[0]>=a2&&x[0]<v),B2.e.eye.where),T2.own=1,yp.dur>0&&(T2.len=yp.dur*1e3);let c=T2.pack(a2,v);pair.role==="pc"&&pair.send(c),B2.a=v,B2.log=[],B2.at=performance.now(),S.mode!=="title"&&pub()}function tubeFrame(src,w,h2,t,p){let B2=tb;if(!B2)return;if(yp.id!==B2.id||!yp.on||yp.st!==1){B2.idle||(B2.idle=!0,B2.mode==="learn"&&(tubeKeep(B2,B2.v),B2.a=null)),B2.mode==="learn"&&yp.st===0&&yp.id===B2.id&&tubeEnd("影片記好了，手機放這支影片時手會照著打");return}if(B2.mode==="sync"&&!yp.live&&yp.dur>0&&isVod(B2.id)){tubeEnd(),toast("這是已經上傳的影片，按「在這裡看一遍，記下按鍵」",7e3);return}let E=B2.e.eye,v=Math.max(0,ytTime(p)*1e3),n2=performance.now();if(B2.idle||Math.abs(v-B2.v)>1500){if(!B2.idle&&B2.mode==="learn"&&(tubeKeep(B2,B2.v),v<B2.v-5e3&&!B2.jump))return tubeEnd("影片記好了，手機放這支影片時手會照著打");B2.idle=!1,B2.jump=!1,B2.a=null,B2.log=[],B2.was.fill(!1),E.soft(t)}if(B2.v=v,B2.e.at=n2,look(B2.e,src,w,h2,t),B2.mode==="learn"&&!E.ready&&n2-B2.t0>6e4&&!B2.no&&(B2.no=1,toast("看了一分鐘還找不到譜面。要有直的軌道、音符往下掉的畫面才看得懂",9e3)),!E.ready||!E.where)return;if(B2.mode==="learn"&&!B2.back){B2.back=1;let a0=Math.max(B2.from*1e3,trk(B2.id).gap()),z=Math.max(B2.from*1e3,v-9e3);if(z>a0+50&&trk(B2.id).put(a0,z,[],E.where),v-z>800){B2.jump=!0,ytCmd("seekTo",z/1e3,!0);return}}B2.a===null&&(B2.a=v);for(let l=0;l<8;l++)!!E.down[l]!==B2.was[l]&&(B2.was[l]=!!E.down[l],B2.mode==="learn"?B2.log.push([v,l,B2.was[l]?1:0]):B2.was[l]&&B2.m.b(v,l));if(B2.mode==="learn"){v-B2.a>2500&&tubeKeep(B2,v);return}if(n2-B2.at<500)return;B2.at=n2;{let m=kd2&&kd2.m.A.length>16?kd2.m:rd2?.m;m&&m!==B2.m&&(m.B=B2.m.B,B2.m=m)}let r=B2.m.solve(v,Date.now());r?.ok?(B2.same=B2.r&&Math.abs(B2.r.d-r.d)<35?B2.same+1:0,B2.r=r,B2.same>=4&&r.n>=32&&(cfg.cal={id:B2.id,c:Math.round(r.d),r:yp.rd>1e8?Math.round(r.d+yp.rd*1e3):0,d:+((Date.now()-(v-r.d))/1e3).toFixed(1)},save2(),tubeEnd("對好了，手和 YouTube 畫面同步"))):n2-B2.t0>24e4&&(S.tbm=rd2||kd2?"這次沒有對上。":"要先接控制器，或選播放器視窗。",tubeEnd(),toast("對了四分鐘還沒對上。確認連結是你現在這場直播，再試一次",9e3))}pair.on=(d,first,fast)=>{if(pair.role==="pc"){cfg.paired||(cfg.paired=1,save2()),d.k==="kq"&&ytId(d.id)&&trkSend(d.id,d.a,c=>pair.send(c)),(first||d.k==="hi")&&(pubTrack(),home2());return}if(first&&S.panel==="yt"&&pairRow(),d.k==="st"&&ytId(d.y)&&d.y!==S.pairY){let old=S.pairY;S.pairY=d.y,S.panel==="yt"&&$("yl")&&(!$("yl").value||ytId($("yl").value)===old)?($("yl").value=ytURL(d.y),$("yl").oninput()):S.yt&&old!==void 0&&S.yt!==d.y&&(putYt(d.y),toast("電腦換了新的直播連結，機台已更新"))}if(d.k==="kt"){let c=cleanTrack(d);c&&(trk(c.id).put(c.a,c.b,c.ev,c.s),trkSave(c.id));return}if(d.k==="st"&&ytId(d.y)&&num2(d.kn)&&needTrk(d.y,d.kn,a2=>pair.send({k:"kq",id:d.y,a:a2})),d.k==="ky"){let k2=cleanKeys(d.d);k2&&(S.pk=k2,S.pkT=performance.now(),S.pkF=!!fast,k2.n&&(k2.n=fast?1:2),S.pd=cleanPd(d.pd),(S.yt||S.cab>=0)&&(S.kfOn=1,net.set({kf:k2,pd:S.yt?null:S.pd})));return}if(d.k!=="st")return;let k=d.tk&&typeof d.tk=="object"?d.tk:null,rs2=(Array.isArray(d.rs)?d.rs:[]).slice(0,4).map(clean).filter(Boolean),had=S.ext?.rs[0]?.i,now3=rs2[0]?.i;S.ext=k?{tk:{s:String(k.s).slice(0,10),at:num2(k.at),n:num2(k.n)|0,c:num2(k.c)|0},rs:k.n?rs2:[]}:null,S.rs=S.ext?.rs||[],S.mode!=="title"&&now3&&had!==void 0&&had!==now3&&(say3({n:cfg.name,r:rs2[0],me:1}),addRecent({...rs2[0],n2:cfg.name}),rs2[0].k>=2&&watchers().length&&sfx("clap")),pubTrack(),ui2(1)};cfg.pair&&cfg.role&&startPair(cfg.pair,cfg.role);function alone(){if(inClaude)return"現在只有你。把這個頁面分享給朋友，他打開就會出現在這裡。";let el2=performance.now()-(S.t0||0),rl2=net.relays?.()??1;return net.state==="full"?"這間房滿了，換一個房號。":net.state==="off"?"沒有連上網路，現在是單機模式。":net.kind==="p2p"&&!rl2?el2>12e3?"連不上配對網路，所以看不到別人。檢查網路，或換一個網路再試（公司和學校的網路可能會擋）。":"連線中…":el2<15e3?"正在找同房的人…":net.room.startsWith("PUBLIC")?"公開大廳現在只有你。":`這個房號現在只有你。在等朋友，就把邀請傳給他；來找朋友的話，確認房號 ${net.room} 有沒有打錯。`}function people(){let L2=others(),rows=L2.map(p=>{let i19=p.p.yt?pyt(p):pcab(p),r=results(p)[0],im2=live.thumbs.get(p.id);return`<div>${p.p.yt?`<img alt="" src="https://i.ytimg.com/vi/${p.p.yt}/mqdefault.jpg" onerror="this.style.visibility='hidden'">`:im2?`<img alt="" src="${im2.src}">`:`<span class="ph">${doing(p)}</span>`}<span><b>${esc2(pname(p))}</b>　${doing(p)}${r?`<br><span class="hint"><em style="color:#ffc21a;font-style:normal">${esc2(r.l)}</em> ${esc2(r.t)}　${esc2(r.v)}</span>`:""}</span>${i19>=0?`<button class="go" data-w="${i19}">去看他</button>`:"<span></span>"}</div>`}).join("");sheet(`<h2>館內 ${here().length+1} 人</h2><p>${S.sim?"預覽中，名字有「模擬」的都是假人。":inClaude?"拿到這個頁面的人都在同一館。":net.room.startsWith("PUBLIC")?"公開大廳":`私人房　房號 <b style="color:#fff">${esc2(net.room)}</b>`}</p><div class="ppl">${rows||`<p class="none">${esc2(alone())}</p>`}<div><span class="ph">示範</span><span><b>示範機台</b><br><span class="hint">電腦自動演奏內建曲</span></span>${real(DEMO.cab)?"<span></span>":`<button data-w="${DEMO.cab}">去看</button>`}</div></div><div class="row foot">${S.flat?(S.yt?'<button id="ph" class="go">回到我的機台</button>':'<button id="py" class="go">放 YouTube</button>')+'<button id="pp">打內建曲</button><button id="pt">說話</button>'+(hallBad?"":'<button id="p3">走進 3D 遊戲廳</button>'):'<button id="px" class="go">關閉</button>'}${inClaude||S.sim?"":'<button id="pi">邀請朋友</button>'}${live.hide.size?'<button id="pu">取消全部隱藏</button>':""}</div>`,"ppl"),$("panel").querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>watch(+b.dataset.w)),$("ph")&&($("ph").onclick=()=>sit(S.park)),$("py")&&($("py").onclick=ytPanel),$("pt")&&($("pt").onclick=talk),$("px")&&($("px").onclick=closeSheet),$("pi")&&($("pi").onclick=invite),$("pu")&&($("pu").onclick=()=>{live.hide.clear(),people()}),$("pp")&&($("pp").onclick=()=>{sit(freeCab()),songMenu()}),$("p3")&&($("p3").onclick=()=>{S.flat=!1,closeSheet(),go2()})}function help(){sheet(`<h2>怎麼用</h2><ul><li><b>1P／2P、手指和按鍵燈</b>：這裡會自己看打歌畫面，找出皿在左邊還是右邊，機台和角色會跟著換邊；角色的手指、機台的按鍵燈照畫面上的光柱走。</li><li><b>看手元</b>：坐在機台上或看別人打的時候按「看手元」：手機直拿時，上面是打歌畫面、下面是從正上方拍的手元；再按一次回到看全身。</li><li><b>換裝</b>：按上面的「換裝」，選造型、髮色、上衣、下身和耳機的顏色，別人看到的你也會跟著換。</li><li><b>放打歌影片</b>：坐上機台按「放打歌影片」，選自己錄的影片，機台就會照著打。影片只在你自己的裝置上播，不會上傳，別人也看不到。</li><li><b>接上我的播放器</b>：選 beatoraja 或 LR2 的主資料夾一次，之後照常打。每次回到結算畫面，這裡就自動多一筆，沒過的會寫停在音符的第幾 %、比上一把多撐多少。自己按離開和血量歸零，播放器存的紀錄一模一樣，所以一律寫「停在」。</li><li><b>只讀這些檔案</b>：songdata.db、score.db、scorelog.db、scoredatalog.db、table 和 course 資料夾、config_sys.json、beatoraja_log.xml；LR2 是 song.db 和 Score 資料夾。不寫入、不上傳檔案。同房的人只看得到曲名、等級、燈號、分數與進度，可以在「我的成績」關掉。</li><li><b>抓不到的情況</b>：沒打完就快速重開、自動演奏、練習模式，播放器都不存成績，這裡只算次數。LR2 只存最佳成績，所以只知道過沒過，看不到停在哪。</li><li><b>不讓你選那個資料夾</b>：瀏覽器會擋 Program Files、桌面和下載資料夾本身。把播放器放到像 D:\\beatoraja 這樣的資料夾就能選。</li><li><b>直播</b>：畫面由你的電腦直接傳給按下「站旁邊看」的人，最多 ${live.max} 人。沒有人按的時候不傳影片，只有同房的人會看到一張每幾秒更新的小縮圖。</li><li><b>放 YouTube</b>：按「放 YouTube」貼上連結，機台的螢幕就放那個畫面。直播的人電腦照常用 OBS 推流就好；看的人數不限，也不多占你的網路。人可以走開聊天，畫面會留在機台上繼續播。同一時間只播一台，看哪一台就播哪一台，其他台顯示縮圖。</li><li><b>放 YouTube 時，手怎麼動</b>：電腦有開這個網頁幫忙看，手就照真的打；沒開就亂按。YouTube 不准網頁直接讀它的畫面，所以要電腦幫忙：用 Chrome 或 Edge 打開這裡，按「放 YouTube」。正在直播的，按「選我的播放器視窗」，再按「和 YouTube 對時」；已經上傳的影片（自己的、別人的都可以），按「在這裡看一遍」，記過一次以後都會照著打。畫面只在那台電腦上看，傳出去的只有按了哪些鍵。</li><li><b>手機和電腦配對</b>：電腦接上播放器後，成績會加密傳到你的手機，中間轉送的伺服器只看得到亂碼。電腦那個分頁要開著。</li><li><b>說話</b>：私人房可以打字；公開大廳有陌生人，只能用固定短句。</li><li><b>走動</b>：${touch2?"點地板、機台或人，就會自己走過去；站在機台前再點一次就使用。左半邊拖曳也能走，右半邊滑動轉視角，「切換視角」可換第一人稱。":"點地板、機台或人就會走過去，也可以用 WASD。按住滑鼠拖曳轉視角，V 切換第一／第三人稱，E 使用機台或觀看。"}點左上角人數可以直接去看人，不用走路。</li><li>館裡看到的人都是真人。例外只有兩種：標明「示範」的機台是電腦在打；首頁「預覽 YouTube 直播」裡名字有「模擬」的是假人，只出現在你自己的畫面上。</li></ul><details class="note"><summary>使用的開放授權素材</summary>人物改自 VRoid 官方範例角色（CC0，可自由使用）。走路和站立的動作：Microsoft Rocketbox（MIT）。3D 引擎：three.js（MIT）。連線：Trystero（MIT）。四首內建曲與音色為本站原創合成。</details><p class="note" id="dl"></p><div class="row foot"><button class="go" id="hb">知道了</button></div>`,"help");{let f=()=>{S.panel!=="help"||!$("dl")||($("dl").textContent="回報問題時附上這行："+line()+ytLine(),setTimeout(f,1e3))};f()}$("hb").onclick=back}async function goLive(full){if(!canLive())return toast("這裡不能擷取畫面。請用電腦的 Chrome 或 Edge 開單檔版");try{await capture(full,S.noAudio)}catch(e){return e.name==="NotAllowedError"?toast("沒有選視窗，直播沒有開始"):!S.noAudio&&/NotReadable|Abort|Invalid|TypeError/.test(e.name)?(S.noAudio=!0,toast("抓不到聲音，再按一次會改成只傳畫面",7e3)):toast("無法擷取畫面："+e.message,8e3)}if(S.cab<0&&sit(freeCab()),S.cab<0)return stopLive();live.onend=was3=>{readStop(),toast(was3?"直播結束":"已取消"),closeSheet()};let au2=live.stream.getAudioTracks().length;sheet(`<h2>觀眾會看到這個畫面</h2><div id="pv"></div><p id="pvn">${au2?"有聲音。同一個程式的通知聲也可能一起播出去。":"沒有聲音。想連聲音，重選時把視窗選單裡的「分享音訊」打開；沒有這個選項就用「分享整個螢幕」。"}</p><div class="row foot"><button class="go" id="pvg">開始直播（4）</button><button id="pvr">重選視窗</button><button id="pvf">分享整個螢幕</button><button id="pvc">取消</button></div>`,"pv"),$("pv").append(live.video),live.video.play().catch(()=>{});let n2=4,black=0,c=document.createElement("canvas");c.width=32,c.height=18;let g=c.getContext("2d",{willReadFrequently:!0}),start2=()=>{closeSheet(),publish(),readStart(live.stream,"net"),toast(au2?"開始直播，有聲音":"開始直播，沒有聲音"),ui2(1)};$("pvg").onclick=start2,$("pvc").onclick=()=>{stopLive(),closeSheet()},$("pvr").onclick=()=>goLive(!1),$("pvf").onclick=()=>goLive(!0),clearInterval(S.pvT),S.pvT=setInterval(()=>{if(!live.video?.videoWidth)return;g.drawImage(live.video,0,0,32,18);let d=g.getImageData(0,0,32,18).data,m=0;for(let i19=0;i19<d.length;i19+=4)m=Math.max(m,d[i19],d[i19+1],d[i19+2]);if(m<12){black++,$("pvg").textContent="開始直播",black>1&&($("pvn").textContent="畫面是全黑的。把播放器改成「視窗」或「無邊框視窗」模式再試一次。");return}black=0,--n2<=0?(clearInterval(S.pvT),start2()):$("pvg").textContent=`開始直播（${n2}）`},1e3)}live.onwatch=id2=>{let p=net.peers.get(id2);track.on&&track.kind!=="lr2"&&track.state!=="PLAY"&&sfx("step"),p&&say3({n:pname(p),t:"站到你旁邊看"})};function songMenu(){let sel=(id2,l,o,v)=>`<label for="${id2}">${l}<select id="${id2}">${o.map(x=>`<option value="${esc2(x[0])}" ${String(x[0])===String(v)?"selected":""}>${esc2(x[1])}</option>`).join("")}</select></label>`,sp2=[];for(let g=180;g<=600;g+=12)sp2.push([Math.round(g/.6),`綠數字 ${g}`]);sp2.some(x=>x[0]===cfg.vis)||(cfg.vis=sp2.reduce((a2,b)=>Math.abs(b[0]-cfg.vis)<Math.abs(a2-cfg.vis)?b[0]:a2,560)),sheet(`<h2>內建曲</h2><div class="songs">${SONGS.map(s=>`<div class="song" style="--h:${s.hue}"><div><b>${s.title}</b><small>${s.sub}　${s.genre}　BPM ${s.bpm}</small></div><div class="dif">${DIFFS.map(d=>{let c=builtin(s.id,d.id);return`<button data-s="${s.id}" data-d="${d.id}" style="background:${d.c};color:#0b0d0f">${c.level}<small>${c.notes.length} 顆</small></button>`}).join("")}</div></div>`).join("")}</div>
  <div class="opts">${sel("ovis","落下速度，越小越快",sp2,cfg.vis)}${sel("osud","遮板 SUDDEN+",[[0,"關"],[.1,"10%"],[.2,"20%"],[.3,"30%"],[.4,"40%"]],cfg.sud)}${sel("ornd","排列",RANDS.map(x=>[x,x]),cfg.rand)}${sel("ogau","血量表",Object.keys(GAUGES).map(x=>[x,x]),cfg.gauge)}</div>
  <div class="row foot"><button class="go" id="st">開始</button><button id="au">自動演奏</button><button id="ks">鍵位與校正</button><button id="bk">返回</button></div>`,"song");let mark2=()=>$("panel").querySelectorAll(".dif button").forEach(b=>b.classList.toggle("on",b.dataset.s===cfg.song&&b.dataset.d===cfg.diff));mark2(),$("panel").querySelectorAll(".dif button").forEach(b=>b.onclick=()=>{let ch2=cfg.song!==b.dataset.s;cfg.song=b.dataset.s,cfg.diff=b.dataset.d,save2(),mark2(),(ch2||!S.prev)&&preview()});for(let[i19,k,f]of[["ovis","vis",Number],["osud","sud",Number],["ornd","rand",String],["ogau","gauge",String]])$(i19).onchange=e=>{cfg[k]=f(e.target.value),save2()};$("st").onclick=()=>start(!1),$("au").onclick=()=>start(!0),$("bk").onclick=()=>{S.flat?leave():closeSheet()},$("ks").onclick=()=>settings(songMenu),preview()}var prevTok=0;function stopPrev(){prevTok++,S.prev?.pl.stop(),S.prev=null}async function preview(){stopPrev();let tok=prevTok,c=builtin(cfg.song,"N");if(await bank.load([...c.notes,...c.bgm].map(n2=>n2.s)),tok!==prevTok||!A.ctx)return;let g=A.ctx.createGain();g.gain.value=.55,g.connect(A.master);let t=c.dur*.48,ch2=mkChan(c,perfect(c));ch2.pl=new Player(ch2.s,bank,g,now()-t/1e3),ch2.pl.seek(t),ch2.rep.q=c.notes.findIndex(n2=>n2.t>=t),S.prev=ch2}var kn2=c=>c.replace(/^Key|^Digit/,"").replace("Space","空白").replace("ShiftLeft","左Shift").replace("ShiftRight","右Shift").replace("ControlLeft","左Ctrl").replace("Semicolon",";").replace(/^gp(\d+)/,"鈕$1").replace(/^ax(\d+)/,"軸$1"),grab=null;function settings(done2){let opt=(v,L2)=>L2.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?"selected":""}>${t}</option>`).join(""),draw=()=>{sheet(`<h2>設定</h2><p>打內建曲的鍵位：點一格，再按要對應的按鍵。控制器的按鈕和轉盤也可以直接按。</p><div class="keys">${[0,1,2,3,4,5,6,7].map(l=>`<button data-l="${l}" class="${grab===l?"go":""}">${l?l+" 鍵":"轉盤"}<br>${grab===l?"請按鍵":cfg.keys[l].map(kn2).map(esc2).join(" / ")}</button>`).join("")}</div><div class="row" style="margin-bottom:12px"><button id="k1">BMS 標準：Z S X D C F V</button><button id="k2">S D F 空白 J K L</button></div>
  <div class="opts"><label for="oof">判定校正（毫秒）<input id="oof" type="number" min="-200" max="200" value="${cfg.off}"></label><label for="ovol">音量<input id="ovol" type="range" min="0" max="100" value="${cfg.vol}"></label><label for="osd">皿的位置（打內建曲，或看不懂畫面時）<select id="osd">${opt(cfg.side,[[1,"1P，皿在左"],[2,"2P，皿在右"]])}</select></label><label for="ofs">顯示 FAST / SLOW<select id="ofs">${opt(cfg.fs,[[1,"開"],[0,"關"]])}</select></label><label for="ohi">3D 畫質（重新開啟後生效）<select id="ohi">${opt(cfg.hi,[[1,"高：地板倒影、光暈"],[0,"順暢"]])}</select></label>
  <label for="olq">直播畫質（下次開播生效）<select id="olq">${opt(cfg.lq,Object.entries(QUALITY).map(([k,v])=>[k,v.t]))}</select></label><label for="olm">直播最多幾人看<select id="olm">${opt(cfg.lmax,[[1,"1 人"],[2,"2 人"],[3,"3 人"],[5,"5 人"],[8,"8 人"]])}</select></label><label for="ott">收歌後念出朋友的喊話<select id="ott">${opt(cfg.tts,[[1,"開"],[0,"關"]])}</select></label></div><p>判定校正：常打出 SLOW 就調大，常打出 FAST 就調小。觀眾越多，你的電腦要多壓一份畫面，打高難度會掉幀就把人數調小。</p><div class="row foot"><button class="go" id="sb">完成</button></div>`,"set"),$("panel").querySelectorAll(".keys button").forEach(b=>b.onclick=()=>{grab=+b.dataset.l,draw()}),$("k1").onclick=()=>{cfg.keys=KEYS,grab=null,save2(),draw()},$("k2").onclick=()=>{cfg.keys=KEYS2,grab=null,save2(),draw()},$("oof").onchange=e=>{cfg.off=Math.max(-200,Math.min(200,+e.target.value||0)),save2()},$("ovol").oninput=e=>{cfg.vol=+e.target.value,A.master&&(A.master.gain.value=cfg.vol/160),save2()},$("ofs").onchange=e=>{cfg.fs=+e.target.value,save2()},$("osd").onchange=e=>{cfg.side=+e.target.value==2?2:1,save2(),pub()},$("ohi").onchange=e=>{cfg.hi=+e.target.value,save2()},$("olq").onchange=e=>{cfg.lq=live.q=e.target.value,save2()},$("olm").onchange=e=>{cfg.lmax=live.max=+e.target.value,save2()},$("ott").onchange=e=>{cfg.tts=+e.target.value,save2()},$("sb").onclick=()=>{grab=null,(done2||back)()}};settings.draw=draw,draw()}function bind(code){if(grab===null||code==="Escape"){grab=null,settings.draw();return}let k={},pad2=/^gp|^ax/;for(let l=0;l<8;l++)k[l]=cfg.keys[l].filter(c=>c!==code);k[grab]=[code,...k[grab].filter(c=>pad2.test(c)!==pad2.test(code))],cfg.keys=k,grab=null,save2(),settings.draw()}async function start(auto){audioInit(),stopPrev();let seed=Math.floor(Math.random()*1e6),base2=withName(builtin(cfg.song,cfg.diff),cfg.diff),c=shuffle(base2,cfg.rand,seed);if($("st")&&($("st").disabled=!0,$("st").textContent="準備音源"),await bank.load([...c.notes,...c.bgm].map(n2=>n2.s)),S.cab<0)return;closeSheet();let s=new Session(c,{gauge:cfg.gauge}),pl2=new Player(s,bank,A.master,now()+.35);S.play={s,pl:pl2,auto,rep:auto?new Replay(s,perfect(c)):null,k:Date.now().toString(36),seed,song:cfg.song,diff:cfg.diff,rand:cfg.rand,end:0},S.mode="play",$("pc").hidden=!1,$("gl").hidden=!0,drawFeed(),ui2()}var ptime=perf=>S.play.pl.time(perf)-latency()*1e3-cfg.off;function press(l,ts2){let P3=S.play;if(!P3||P3.auto||P3.s.failed||P3.end)return;let pn2=performance.now();ts2>pn2-300&&ts2<=pn2+5||(ts2=pn2);let n2=P3.s.press(l,ptime(ts2));n2&&P3.pl.shot(n2.s,n2.v,0)}function rel(l){let P3=S.play;!P3||P3.auto||P3.s.release(l,ptime(performance.now()))}function finish2(quit){let P3=S.play;if(!P3)return;if(P3.pl.stop(),S.play=null,S.mode="seat",$("pc").hidden=!0,$("gl").hidden=S.flat,net.set({pl:null}),quit)return songMenu();let s=P3.s,r=s.final;sheet(`<h2>${P3.auto?"自動演奏結束":s.clear?s.fc?"FULL COMBO":"過關":"未過關"}</h2><p>${esc2(s.c.title)}　${esc2(s.c.dn)} ${esc2(s.c.level)}　${esc2(P3.rand)}　${esc2(s.gn)}</p><div class="res"><div class="dj">${DJ(r)}</div><dl>${[["EX SCORE",s.ex],["達成率",(r*100).toFixed(1)+"%"],["最大連擊",s.max],...[0,1,2,3].map(j=>[JN[j],s.cnt[j]]),["POOR",s.cnt[4]+s.cnt[5]],["FAST",s.fast],["SLOW",s.slow]].map(([a2,b])=>`<div><dt>${a2}</dt><dd>${b}</dd></div>`).join("")}</dl></div><canvas id="graph" width="680" height="90"></canvas><div class="row foot"><button class="go" id="ra">再打一次</button><button id="rs">選別首</button><button id="rl">${S.flat?"離開":"回機台"}</button></div>`,"res");let g=$("graph").getContext("2d"),H=s.hist;g.fillStyle="#ff5c9e30",s.G.clear&&g.fillRect(0,0,680,90*(1-s.G.clear/100)),g.strokeStyle="#3fb6ff",g.lineWidth=3,g.beginPath(),H.forEach((v,i19)=>g.lineTo(i19/Math.max(1,H.length-1)*680,88-v*.85)),g.stroke(),$("ra").onclick=()=>{$("ra").disabled=!0,start(P3.auto)},$("rs").onclick=songMenu,$("rl").onclick=()=>S.flat?leave():closeSheet()}function sendPlay(){let P3=S.play,s=P3.s,t=ptime(),h2=[];for(let i19=s.log.length-1;i19>=0&&h2.length<110;i19--){let[n2,j,at,dt]=s.log[i19];if(at<t-2e3)break;h2.push(`${n2.toString(36)}.${j}.${Math.max(0,Math.round(dt)+250).toString(36)}`)}net.set({pl:{k:P3.k,s:P3.song,d:P3.diff,r:P3.rand,sd:P3.seed,gn:s.gn,p:Math.round(t),x:s.ex,c:s.combo,m:s.max,g:+s.g.toFixed(1),h:h2.join()}})}var PR2={x:0,w:1},pg=$("pc").getContext("2d",{alpha:!1});function fitCanvas(){let c=$("pc"),d=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;return(c.width!==Math.round(W*d)||c.height!==Math.round(H*d))&&(c.width=Math.round(W*d),c.height=Math.round(H*d)),pg.setTransform(d,0,0,d,0,0),pg.fillStyle="#0b0d0f",pg.fillRect(0,0,W,H),[W,H]}function drawBig(s,t,info){let[W,H0]=fitCanvas(),g=pg,port=W<H0*.95,oy=info.watch&&port?48:0,H=info.watch?H0-oy-(port?124:92):H0;g.save(),g.translate(0,oy);let fw=port?Math.min(W,560):touch2?Math.min(W*.62,H*1.25):Math.min(W*.42,H*.64),x=port?(W-fw)/2:Math.max(18,W*.08),top=port?112:0;PR2={x,w:fw};let ch2=s.c;if(!port){let Y=Math.max(0,t)*ch2.bpm/6e4,p=1-Y%1;g.save(),g.translate(x+fw+(W-x-fw)*.6,H*.42),g.strokeStyle=ch2.hue;for(let i19=0;i19<12;i19++){g.globalAlpha=(.05+.24*p*p)*(1-i19/13),g.lineWidth=2+6*p,g.beginPath();let a2=Y*.1*(i19%2?1:-1)+i19*.5;g.arc(0,0,H*.05+i19*H*.045+p*12,a2,a2+2.2+Math.sin(Y*.2+i19)),g.stroke()}g.restore()}if(drawField(g,x,top,fw,H-top,s,t,{vis:cfg.vis,sud:info.watch?0:cfg.sud,fs:cfg.fs,big:1,jy:touch2&&!info.watch?.72:.88,side:info.side||cfg.side}),!info.watch&&!touch2&&!S.play?.auto){g.textAlign="center",g.font=`600 ${Math.max(12,Math.min(16,fw/30))}px ${F}`;for(let l=0;l<8;l++){let k=cfg.keys[l].find(c=>!/^gp|^ax/.test(c));if(!k)continue;let a2=laneX(l,cfg.side),b=a2+laneW(l),X=x+(a2+b)/2*fw,w=(b-a2)*fw-4;g.fillStyle="#0b0d0fd9",g.fillRect(X-w/2,H-28,w,24),g.fillStyle="#e8eef1",g.fillText(kn2(k),X,H-10,w-2)}}if(g.textAlign="left",port)g.fillStyle=ch2.hue,g.font=`700 20px ${F}`,fit(g,ch2.title,12,34,W*.5),g.fillStyle="#a3b0b7",g.font=`500 14px ${F}`,g.fillText(`${ch2.dn} ${ch2.level}　${DJ(s.rate)} ${(s.rate*100).toFixed(1)}%`,12,56),drawGauge(g,12,68,W-92,20,s),g.fillStyle="#fff",g.font=`700 20px ${F}`,g.textAlign="right",g.fillText(Math.floor(s.g)+"%",W-12,86),g.textAlign="left",g.fillStyle="#fff3",g.fillRect(12,98,W-24,3),g.fillStyle=ch2.hue,g.fillRect(12,98,(W-24)*Math.min(1,Math.max(0,t/ch2.dur)),3);else{let X=x+fw+28,w=W-X-24,u=Math.min(1.25,H/760);g.fillStyle=ch2.hue,g.font=`700 ${34*u}px ${F}`,fit(g,ch2.title,X,92*u,w),g.fillStyle="#c9d4da",g.font=`500 ${17*u}px ${F}`,fit(g,`${ch2.sub}　${ch2.dn} ${ch2.level}　BPM ${ch2.bpm}`,X,122*u,w),g.fillStyle="#fff",g.font=`700 ${58*u}px ${F}`,g.fillText(s.ex,X,200*u),g.font=`700 ${40*u}px ${F}`,g.fillStyle="#ff5c9e",g.fillText(DJ(s.rate),X+190*u,200*u),g.fillStyle="#a3b0b7",g.font=`500 ${15*u}px ${F}`,g.fillText(`EX SCORE　達成率 ${(s.rate*100).toFixed(2)}%　最大連擊 ${s.max}`,X,226*u),g.font=`600 ${18*u}px ${F}`,[...JN.slice(0,4),"POOR","FAST","SLOW"].forEach((n2,i19)=>{let y=(268+i19*26)*u;g.fillStyle=["#dff6ff","#ffd23a","#7fe08a","#c58cff","#ff5a4a","#5db8ff","#ff8a5a"][i19],g.fillText(n2,X,y),g.fillStyle="#fff",g.fillText(i19<4?s.cnt[i19]:i19===4?s.cnt[4]+s.cnt[5]:i19===5?s.fast:s.slow,X+110*u,y)}),drawGauge(g,X,H-96*u,Math.min(w-70,460),26*u,s),g.fillStyle="#fff",g.font=`700 ${24*u}px ${F}`,g.fillText(Math.floor(s.g)+"%",X+Math.min(w-70,460)+10,H-75*u),g.fillStyle="#fff3",g.fillRect(X,H-52*u,Math.min(w,520),4),g.fillStyle=ch2.hue,g.fillRect(X,H-52*u,Math.min(w,520)*Math.min(1,Math.max(0,t/ch2.dur)),4)}info.n&&(g.fillStyle="#ffd23a",g.font=`600 16px ${F}`,g.fillText(`${info.n} 人正在看`,port?12:x+fw+28,port?H*.5:H*.66)),g.restore()}function drawFullBoard(v){let[W,H]=fitCanvas(),w=Math.min(W,(H-150)*1.667),h2=w/1.667;pg.save(),pg.translate((W-w)/2,Math.max(56,(H-h2)/2-40)),v.draw(pg,w,h2),pg.restore()}var laneOf=c=>{for(let l=0;l<8;l++)if(cfg.keys[l]?.includes(c))return l;return-1},speed=d=>{cfg.vis=Math.max(300,Math.min(1e3,cfg.vis+d*20)),save2()};addEventListener("keydown",e=>{if(!(e.target.matches?.("input,select")&&grab===null)){if(grab!==null)return e.preventDefault(),bind(e.code);if(e.repeat){S.mode==="play"&&e.preventDefault();return}if(S.mode==="play"){if(e.code==="Escape")return finish2(!0);if(e.code==="ArrowUp")return speed(-1);if(e.code==="ArrowDown")return speed(1);let l=laneOf(e.code);l>=0&&(e.preventDefault(),press(l,e.timeStamp));return}if(S.wear){(e.code==="Escape"||e.code==="Enter")&&wearEnd();return}if(S.mode!=="title"){if(!$("sheet").hidden){e.code==="Escape"&&!["pv","res"].includes(S.panel)&&back();return}if(!(e.ctrlKey||e.metaKey||e.altKey)){if(keys.add(e.code),e.code==="KeyV"&&!S.flat&&!S.full&&setView(),e.code==="KeyT"||e.code==="Enter")return e.preventDefault(),talk();if(e.code==="KeyE")if(S.mode==="hall"&&S.near>=0){let o=occupant(S.near);act(o?.me?"home":o?"watch":"sit")}else S.mode==="watch"&&act("leave");e.code==="Escape"&&S.mode==="watch"&&act(S.full&&!S.flat?"full":"leave")}}}});addEventListener("keyup",e=>{if(keys.delete(e.code),S.mode==="play"){let l=laneOf(e.code);l>=0&&rel(l)}});var letgo=()=>{keys.clear(),touch2||(drag=null,endJoy())};document.addEventListener("visibilitychange",()=>{document.hidden&&(letgo(),drag=null,endJoy(),path=null)});addEventListener("blur",()=>{if(hit("blur"),letgo(),S.play)for(let l=0;l<8;l++)rel(l)});var fing=new Map;$("pc").addEventListener("pointerdown",e=>{if(S.mode!=="play")return;let u=(e.clientX-PR2.x)/PR2.w;if(u<-.05||u>1.05||e.clientY<innerHeight*.3)return;let l=laneAt(Math.max(0,Math.min(.999,u)),cfg.side);fing.set(e.pointerId,l),press(l,e.timeStamp)});for(let n2 of["pointerup","pointercancel"])addEventListener(n2,e=>{let l=fing.get(e.pointerId);l!==void 0&&(fing.delete(e.pointerId),[...fing.values()].includes(l)||rel(l)),e.pointerType!=="touch"||!viaTouch?upAt("p"+e.pointerId,n2==="pointercancel"):n2==="pointercancel"&&hit("pcancel")});var drag=null,joy=null,path=null,cruise=null,looked=-9e9,RJ=48,TAP=12;function endJoy(){joy=null;let j=$("joy");j.classList.remove("on"),j.firstChild.style.transform=j.style.left=j.style.top=j.style.bottom=""}function downAt(id2,x,y,mouse){if(S.wear){drag={id:id2,x,y,ox:x,oy:y,mv:99,at:performance.now(),wear:1};return}if(S.mode==="title")return;cruise=null;let p={id:id2,x,y,ox:x,oy:y,mv:0,at:performance.now(),dx:0,dy:0};!mouse&&x<innerWidth*.5&&S.mode==="hall"&&!joy?joy=p:drag=p,hit("down")}function moveAt(id2,x,y){if(joy?.id===id2){if(joy.mv=Math.max(joy.mv,Math.hypot(x-joy.ox,y-joy.oy)),joy.mv<=TAP)return;path=null,hall?.mark();let dx=x-joy.x,dy=y-joy.y,m=Math.hypot(dx,dy);m>RJ&&(joy.x+=dx*(1-RJ/m),joy.y+=dy*(1-RJ/m),dx=x-joy.x,dy=y-joy.y),joy.dx=dx/RJ,joy.dy=dy/RJ;let j=$("joy"),c=j.style;j.classList.add("on"),c.left=joy.x-60+"px",c.top=joy.y-60+"px",c.bottom="auto",j.firstChild.style.transform=`translate(${dx*.75}px,${dy*.75}px)`}else if(drag?.id===id2&&drag.wear)S.wry+=(x-drag.x)*.012,drag.x=x;else if(drag?.id===id2){if(drag.mv=Math.max(drag.mv,Math.hypot(x-drag.ox,y-drag.oy)),drag.mv>5){let k=drag.mouse?.0032:.0052;S.yaw-=(x-drag.x)*k,S.pitch=Math.max(-.85,Math.min(.6,S.pitch-(y-drag.y)*k*.8)),looked=performance.now()}drag.x=x,drag.y=y}}function upAt(id2,cancel){let p=joy?.id===id2?joy:drag?.id===id2?drag:null;if(!p)return;let J=p===joy;if(J?endJoy():drag=null,!p.wear){if(cancel){hit("cancel"),note("cancel",J?"joy":"look",[p.ox,p.oy,J?p.x+p.dx*RJ:p.x,J?p.y+p.dy*RJ:p.y].map(Math.round).join(),Math.round(performance.now()-p.at)),J&&p.mv>TAP&&S.mode==="hall"&&(cruise={dx:p.dx,dy:p.dy,till:performance.now()+2500},S.told||(S.told=1,toast("這個 App 會中斷兩指同時操作。一隻拇指就能走：往旁邊推會轉彎，或直接點想去的地方",6500)));return}p.mv<=TAP&&performance.now()-p.at<900&&tapAt(p.ox,p.oy)}}function tapAt(px,py){if(S.mode!=="hall"||S.flat||!hallOK||!$("sheet").hidden)return;let h2=hall.tap(px,py);if(!h2)return;hit("tap");let x=h2.x,z=h2.z,c=h2.cab??-1;if(h2.id){let p=net.peers.get(h2.id);if(!p)return;if(c=pcab(p),c<0){let d=Math.hypot(num2(p.p.x)-S.x,num2(p.p.z)-S.z)||1;x=num2(p.p.x)-(num2(p.p.x)-S.x)/d*.9,z=num2(p.p.z)-(num2(p.p.z)-S.z)/d*.9}}if(c>=0){if(S.near===c&&!path){let o2=occupant(c);return act(o2?.me?"home":o2?"watch":"sit")}let o=occupant(c),b=standAt(c,o&&!o.me?.8:0,o&&!o.me?1.4:1.12);x=b.x,z=b.z}goTo(x,z,c)}function goTo(x,z,cab=-1){let pts=hall.route(S.x,S.z,x,z),e=pts[pts.length-1];path={pts,cab,to:e,best:1e9,at:performance.now(),re:0},cruise=null,hall.mark(e[0],e[1])}function walk(dt,pn2=performance.now()){let f=(keys.has("KeyW")||keys.has("ArrowUp")?1:0)-(keys.has("KeyS")||keys.has("ArrowDown")?1:0),r=(keys.has("KeyD")?1:0)-(keys.has("KeyA")?1:0),x0=S.x,z0=S.z,T3=tp2();S.yaw+=((keys.has("ArrowLeft")?1:0)-(keys.has("ArrowRight")?1:0))*dt*2.1,joy?(f=-joy.dy,r=joy.dx):cruise&&(pn2>cruise.till?cruise=null:(f=-cruise.dy,r=cruise.dx)),touch2&&!T3&&(joy||cruise)&&!drag&&(S.yaw-=Math.sign(r)*Math.max(0,Math.abs(r)-.12)*dt*2,r*=.3);let m=Math.hypot(f,r),want2=0;if(m>.08){path=null,hall.mark();let v=2.5*dt/Math.max(1,m),si2=Math.sin(S.yaw),co2=Math.cos(S.yaw),vx=(-si2*f+co2*r)*v,vz=(-co2*f-si2*r)*v;if(want2=Math.hypot(vx,vz),joy||cruise){let th2=Math.atan2(-vx,-vz),go3=(a2,L2)=>hall.line(S.x,S.z,S.x-Math.sin(a2)*L2,S.z-Math.cos(a2)*L2),cam=!drag&&pn2-looked>700;if(go3(th2,.14))S.edge=Math.max(0,(S.edge||0)-dt*2),S.edge||(S.side=0),T3&&touch2&&cam&&(S.yaw-=Math.sign(r)*Math.max(0,Math.abs(r)-.28)*dt*1.3);else{S.edge=Math.min(.6,(S.edge||0)+dt);let off2=q2=>{for(let k=1;k<18;k++)if(go3(th2+q2*k*.175,.5))return k*.175;return 3.1},far=q2=>{let a2=th2+q2*off2(q2),L2=1;for(;L2<7&&go3(a2,L2);)L2++;return L2};if(!S.side){let L2=off2(1),R=off2(-1);S.side=Math.abs(L2-R)>.3?L2<R?1:-1:Math.abs(r)>.12?-Math.sign(r):far(1)>far(-1)?1:-1}let d=off2(S.side);(!(d>1.2)||S.edge>(S.near>=0?.45:.12))&&(th2+=S.side*d,vx=-Math.sin(th2)*want2,vz=-Math.cos(th2)*want2,cam&&(S.yaw+=S.side*Math.min(d,dt*1.9)))}}[S.x,S.z]=hall.move(S.x,S.z,vx,vz),T3&&(S.face=Math.atan2(vx,vz))}else if(path){let[tx2,tz]=path.pts[0],dx=tx2-S.x,dz=tz-S.z,d=Math.hypot(dx,dz),step3=2.6*dt;for(;d<=step3&&path.pts.length>1;)path.pts.shift(),[tx2,tz]=path.pts[0],dx=tx2-S.x,dz=tz-S.z,d=Math.hypot(dx,dz);let k=d>1e-6?Math.min(1,step3/d):0;[S.x,S.z]=hall.push(S.x+dx*k,S.z+dz*k,.27);let L2=Math.hypot(path.to[0]-S.x,path.to[1]-S.z),yaw=Math.atan2(-dx,-dz);d>.05&&T3&&(S.face=Math.atan2(dx,dz));let turn2=(to,w)=>{let q2=(to-S.yaw)%(2*Math.PI);return q2>Math.PI&&(q2-=2*Math.PI),q2<-Math.PI&&(q2+=2*Math.PI),S.yaw+=Math.sign(q2)*Math.min(Math.abs(q2),dt*w*Math.min(1,.25+Math.abs(q2))),Math.abs(q2)};if(d>.3&&!drag&&pn2-looked>1200&&turn2(yaw,T3?1.9:3.2),L2<path.best-.04&&(path.best=L2,path.at=pn2),L2<.1&&path.pts.length===1){let c=path.cab,a2=c>=0?CABS[c]:null;if(a2){let w=Math.atan2(-(a2.x-S.x),-(a2.z-S.z));T3&&(S.face=w+Math.PI),path.done||=pn2,(drag||pn2-path.done>1400||turn2(w,2.6)<.03)&&(path=null)}else path=null;path||hall.mark()}else pn2-path.at>900&&path.best<90&&(note("reroute",+S.x.toFixed(2),+S.z.toFixed(2)),path.re++<2?(path.pts=hall.route(S.x,S.z,...path.to),path.at=pn2,path.best=1e9):(path=null,hall.mark()))}let got=Math.hypot(S.x-x0,S.z-z0);got>1e-4&&(S.bob=(S.bob||0)+dt*9,S.moved=1,hit("walk",got)),T3||(S.face=S.yaw+Math.PI),S.block=want2>0&&got<want2*.25?(S.block||0)+dt:0,S.block>1.1&&pn2-(S.blockT||-9e9)>15e3&&(S.blockT=pn2,note("block",+S.x.toFixed(2),+S.z.toFixed(2)),S.near<0&&toast("這邊走不過去，換個方向，或直接點想去的地方",3500)),Number.isFinite(S.x+S.z+S.yaw+S.face)||(bug("walk",new Error("NaN")),S.x=SPAWN.x,S.z=SPAWN.z,S.yaw=SPAWN.yaw,S.face=S.yaw+Math.PI,path=null)}var G=$("gl"),viaTouch=!1;for(let t of["touchstart","touchmove","touchend","touchcancel"])G.addEventListener(t,e=>{e.cancelable&&e.preventDefault(),viaTouch||(viaTouch=!0,t==="touchstart"&&(endJoy(),drag=null));for(let q2 of e.changedTouches)t==="touchstart"?downAt(q2.identifier,q2.clientX,q2.clientY):t==="touchmove"?moveAt(q2.identifier,q2.clientX,q2.clientY):upAt(q2.identifier,t==="touchcancel")},{passive:!1});G.addEventListener("pointerdown",e=>{let T2=e.pointerType==="touch";if(!(e.button>0||T2&&viaTouch)){downAt("p"+e.pointerId,e.clientX,e.clientY,!T2),drag&&!T2&&(drag.mouse=1);try{G.setPointerCapture(e.pointerId)}catch{}}});addEventListener("pointermove",e=>{(e.pointerType!=="touch"||!viaTouch)&&moveAt("p"+e.pointerId,e.clientX,e.clientY)});var gpS={b:{},a:{}};function pads(){let L2;try{L2=navigator.getGamepads?.()||[]}catch{return}let pn2=performance.now();for(let p of L2){if(!p)continue;let ev=(c,d)=>{if(d&&grab!==null)return bind(c);let l=laneOf(c);l>=0&&S.mode==="play"&&(d?press(l,pn2):rel(l))};p.buttons.forEach((b,i19)=>{let k=p.index+"_"+i19;b.pressed!==!!gpS.b[k]&&(gpS.b[k]=b.pressed,ev("gp"+i19,b.pressed))}),p.axes.forEach((v,i19)=>{let k=p.index+"_"+i19,a2=gpS.a[k]||={v,d:0,at:0},dv=v-a2.v;if(dv>1&&(dv-=2),dv<-1&&(dv+=2),a2.v=v,Math.abs(dv)>.006){let s=Math.sign(dv);s!==a2.d&&(a2.d&&ev("ax"+i19,!1),a2.d=s,ev("ax"+i19,!0)),a2.at=pn2}else a2.d&&pn2-a2.at>110&&(a2.d=0,ev("ax"+i19,!1))})}}$("pslow").onclick=()=>speed(2);$("pfast").onclick=()=>speed(-2);$("pquit").onclick=()=>finish2(!0);$("bview").onclick=setView;$("btalk").onclick=talk;$("bsim").onclick=simEnd;$("sim").onclick=simStart;$("yt").addEventListener("click",()=>{S.picT=.2});$("bset").onclick=()=>settings();$("bhelp").onclick=help;$("pause").onclick=()=>{S.wake=track.since};$("bppl").onclick=people;$("binv").onclick=invite;$("brec").onclick=()=>recPanel();var eyes=new Map,kplays=new Map;function eyeFor(k){let e=eyes.get(k);return e||eyes.set(k,e={eye:new Eye,ft:-1,ms:0}),e.at=performance.now(),e}function look(e,src,w,h2,t){let a2=performance.now();e.eye.wall=a2,safe("eye",()=>e.eye.feed(src,w,h2,t)),e.lt=performance.now(),e.ms+=(e.lt-a2-e.ms)*.05}function eyeVideo(k,v){let e=eyeFor(k);if(e.v!==v&&(e.v=v,e.eye.reset(),e.ft=-1,e.rv=!!v.requestVideoFrameCallback,e.rv)){let go3=(_,m)=>{e.v===v&&(performance.now()-e.at<800&&look(e,v,v.videoWidth,v.videoHeight,m.mediaTime*1e3),v.requestVideoFrameCallback(go3))};v.requestVideoFrameCallback(go3)}return!e.rv&&v.currentTime!==e.ft&&(e.ft=v.currentTime,look(e,v,v.videoWidth,v.videoHeight,v.currentTime*1e3)),e.eye}var nowWait=(who,n2)=>who!=="me"?n2===2?480:230:S.pkF?75:S.pkF===!1?420:110;function keysOf(p,wait2){let k=kplays.get(p.id);return p.p.kf?(k||kplays.set(p.id,k=new KeyPlay),k.take(p.p.kf,p.at),fresh(k.run(performance.now(),wait2),wait2)):null}var fresh=(k,wait2)=>performance.now()-k.at<8e3+wait2?k:null;function realKeys(who,id2,kf2,at){if(kf2?.n&&performance.now()-at<9e3){let K2=kplays.get(who);return K2||kplays.set(who,K2=new KeyPlay),K2.take(kf2,at),K2.run(performance.now(),nowWait(who,kf2.n)),K2.how=2,fresh(K2,1200)}let pn2=performance.now(),here2=yp.id===id2&&yp.on&&yp.st>0,T2=trk(id2);if(T2.sum){let v=here2?ytTime()*1e3-num2(S.kadj)*1e3:Date.now()%T2.end;if(T2.has(v))return T2.go(v),T2.on=T2.near&&(!here2||ytPlaying()),T2.how=3,T2}if(!kf2)return null;let K=kplays.get(who);K||kplays.set(who,K=new KeyPlay),K.take(kf2,at);let t=here2?pcTime(K):null;return t===null?(K.how=0,K.run(pn2,Math.max(.3,kf2.d+num2(S.kadj))*1e3)):(K.sync(pn2,t),ytPlaying()||(K.on=!1)),fresh(K,K.wait)}var nowOn=()=>cfg.pnow!==0,handWord=()=>{let k=S.real,w=k?k.how>1?"　手照真的打":"　手照真的打，還沒對時":"　手在亂按",n2=performance.now();return(S.hwT===void 0||n2-S.hwT>1500)&&(S.hwT=n2,S.hw=w),S.hw},ytLine=()=>{if(!yp.id)return"";let k=S.mode==="watch"?kplays.get(S.wid)||(S.views?.[S.watch]?.k instanceof KeyTrack?S.views[S.watch].k:null):S.real;return`，YouTube${yp.on?"有回應":"沒回應"}${yp.err?` 錯誤 ${yp.err}`:""} 狀態 ${yp.st} 第 ${ytTime().toFixed(1)} 秒 時鐘${yp.rd>1e8?"有":"無"} 離最新 ${yp.edge.toFixed(1)}，手${k?` ${k.how} 慢 ${(num2(k.wait)/1e3).toFixed(1)} 秒`:"亂按"}`};function pcTime(K){let vt=ytTime()*1e3,ref=yp.rd>1e8?vt+yp.rd*1e3:0,now3=performance.now()-K.off,v=K.v,ok=t=>now3-t>200&&now3-t<2e5,adj=num2(S.kadj)*1e3;if(v){if(K.how=2,ref&&v.r&&ok(ref-v.r))return ref-v.r-adj;if(v.c&&ok(vt-v.c))return vt-v.c-adj}return K.how=1,ref&&ok(ref-1500)?ref-1500-adj:(yp.live||ytLive(yp.id)===1)&&yp.edge>0&&yp.edge<60?now3-yp.edge*1e3-5e3-adj:null}var trks=new Map;function trk(id2){let T2=trks.get(id2);if(!T2){trks.size>30&&trks.delete(trks.keys().next().value),trks.set(id2,T2=new KeyTrack(id2));try{for(let c of JSON.parse(localStorage.getItem("kh_tk_"+id2)||"[]")){let d=cleanTrack(c);d&&(T2.put(d.a,d.b,d.ev,d.s),T2.own=1)}}catch{}}return T2}function trkSave(id2){let T2=trk(id2);T2.own=1,clearTimeout(T2.st),T2.st=setTimeout(()=>{try{let k="kh_tks",L2=JSON.parse(localStorage.getItem(k)||"[]").filter(x=>x!==id2);for(L2.push(id2);L2.length>12;)localStorage.removeItem("kh_tk_"+L2.shift());localStorage.setItem("kh_tk_"+id2,JSON.stringify(T2.chunks())),localStorage.setItem(k,JSON.stringify(L2))}catch{}},2500)}function trkSend(id2,from2,send2){trk(id2).chunks(num2(from2)).forEach((c,n2)=>setTimeout(()=>send2(c),n2*380))}function needTrk(id2,ms2,ask){let T2=trk(id2),n2=performance.now();ms2>T2.sum+2600&&n2-T2.ask>7e3&&(T2.ask=n2,ask(Math.round(T2.gap())))}var mashes=new Map;function mash(k,id2,dt){let m=mashes.get(k);m||mashes.set(k,m=new Mash);let n2=performance.now(),go3=yp.id===id2?ytPlaying():!canEmbed()||!(S.mode==="watch"&&ytAt(S.watch)===id2);return go3&&(m.go=n2),m.on=n2-(m.go||-1e9)<300,m.f!==n2&&(m.run(Math.min(100,dt*1e3),go3),m.f=n2),m}var sideWord=i19=>{let v=S.views?.[i19];return v?.eye?v.eye.where?`　${v.eye.where}P，皿在${v.eye.where===2?"右":"左"}`:"　判斷 1P／2P 中":v?.kp?.side?`　${v.kp.side}P`:""},rd2=null;function readStop(){rd2&&(rd2.out!=="net"&&rd2.tr.stop(),rd2=null,S.pk=null,eyes.delete("mine"),net.set({kf:null}),retune())}var dkc=document.createElement("canvas");function dark(src){dkc.width=16,dkc.height=9;let g=dkc.getContext("2d",{willReadFrequently:!0});try{g.drawImage(src,0,0,16,9);let d=g.getImageData(0,0,16,9).data,m=0;for(let i19=0;i19<d.length;i19+=4)m=Math.max(m,d[i19],d[i19+1],d[i19+2]);return m<10}catch{return!1}}live.need=()=>rd2?.out==="net"&&here().length>0;function readStart(stream,out){readStop();let tr2=stream.getVideoTracks()[0];if(!tr2)return;let e=eyeFor("mine"),my=rd2={tr:tr2,e,rec:new KeyRec(out==="net"?1500:5e3),m:new Match,last:0,out,n:0,lt:-1e9,lt2:performance.now(),lag:1/0,lagT:0},hit2=(t,l)=>my.m.a(t,l);e.eye.reset(),out!=="net"?tr2.addEventListener("ended",()=>{rd2===my&&(readStop(),ui2(1))}):retune(),frames(tr2,(src,w,h2,t)=>{if(rd2!==my)return!1;let pn2=my.lt2=performance.now();if(t-my.lt<(my.out==="net"?24:12)||my.out==="net"&&!here().length)return!0;my.lt=t,my.n++,e.at=pn2,(pn2-t<my.lag||pn2-my.lagT>2e4)&&(my.lag=pn2-t,my.lagT=pn2);let at=Date.now()-(pn2-t-my.lag);look(e,src,w,h2,t);let E=e.eye;if(E.ready&&my.rec.put(E.down,at,hit2,E.kt,t),padHot())return my.last=at,my.n%90===1&&(my.dark=dark(src)),!0;my.n%90===1&&(my.dark=dark(src));let id2=eyeId(),now3=nowOn()||!id2,fast=my.out==="pair"?pair.fast:null,nw=my.rec.ver!==my.sv,cal=my.out==="net"||now3?null:calOf(id2),iv=my.out==="net"?160:now3?nw?fast?60:my.out==="pair"?400:120:1500:my.rec.log.length?cal?Math.max(1e3,Math.min(3e3,cal.d*300)):1500:5e3;if(at-my.last>iv){my.last=at,my.sv=my.rec.ver,my.out!=="net"&&(my.rec.keep=now3?2600:Math.max(5e3,iv*3.4));let d=my.rec.pack(at,E.where,E.on,my.out==="net"||now3?0:cal?.d||cfg.dly,cal&&{c:cal.c,r:cal.r});now3&&(d.n=1),my.out==="pair"?(fast||pair.send)({k:"ky",d}):(my.out==="me"&&(S.pk=cleanKeys(d),S.pkT=pn2),net.set({kf:d}))}return!0})}function playFile(f){if(!f||(S.cab<0&&sit(freeCab()),S.cab<0))return;dropFile();let el2=document.createElement("video");el2.playsInline=!0,el2.loop=!0,el2.preload="auto",el2.setAttribute("playsinline",""),el2.src=URL.createObjectURL(f);let v=S.vid={el:el2,url:el2.src,name:f.name};S.yt&&offYt(),el2.volume=Math.min(1,cfg.vol/100),el2.onerror=()=>{S.vid===v&&(dropFile(),toast("這支影片打不開，換成 MP4 檔再試一次",6e3))},el2.play().catch(()=>{el2.muted=!0,el2.play().catch(()=>{})}),closeSheet(),toast("放上機台了。先看幾秒，找出皿在左邊還右邊，角色就會跟著打",6e3),ui2(1)}function dropFile(){let v=S.vid;v&&(S.vid=null,S.full=!1,v.el.pause(),v.el.removeAttribute("src"),v.el.remove(),URL.revokeObjectURL(v.url),eyes.delete("file"),ui2(1))}var canPad=()=>!touch2&&!inClaude&&typeof navigator.getGamepads=="function",kd2=null,padHot=()=>!!kd2&&pad.live,padSd=()=>rd2?.e.eye.where||pad.side||1,padNum=()=>({n:pad.total,d:pad.dens,r:Math.round(pad.avg)}),padNm=()=>pad.id.replace(/\s*\((?:STANDARD GAMEPAD )?Vendor:.*$/i,"").trim().slice(0,40)||"控制器",cleanPd=v=>v&&typeof v=="object"?{n:Math.max(0,Math.min(9999999,num2(v.n)|0)),d:Math.max(0,Math.min(99,num2(v.d)|0)),r:Math.max(0,Math.min(250,num2(v.r)))}:null,padView=()=>{let P3=S.padV||={down:pad.down,kt:pad.kt,up:pad.up,next:pad.next};return P3.on=padHot(),P3.side=padSd(),P3.t=performance.now(),P3.spin=pad.spin,P3.dir=pad.dir,P3},padDraw=(g,w,h2,o)=>padBoard(g,w,h2,padView(),{F,side:padSd(),...padNum(),...o});function padOn(){kd2||(kd2={rec:new KeyRec(5e3),m:new Match,last:0},pad.onkey=(l,d,t,q2)=>{if(!kd2)return;let at=Date.now()-(performance.now()-t);kd2.rec.ev(at,l,d,q2),d&&kd2.m.a(at,l)},pad.ontick=padSend),padStart()}function padOff(){let w=pad.w;pad.w=null,w?.close?.(),padStop(),kd2=null,pad.onkey=pad.ontick=null,S.pk=null,net.set({kf:null,pd:null}),home2(),ui2(1)}function padSend(){let at=Date.now(),T2=S.mode==="title",yt=T2?cfg.pcyt:S.yt,now3=nowOn()||!yt,cal=yt&&!now3?calOf(yt):null,out=T2?pair.role==="pc"?"pair":"":S.yt?"me":S.cab>=0?"net":"";if(!out&&kd2.out&&(kd2.out="",net.set({kf:null,pd:null})),!out||!padHot()||pad.learn)return;kd2.out=out;let fast=out==="pair"?pair.fast:null,nw=kd2.rec.ver!==kd2.sv,iv=now3?nw?fast?30:out==="pair"?400:100:900:cal?Math.max(1e3,Math.min(3e3,cal.d*300)):1500;if(at-kd2.last<iv)return;kd2.last=at,kd2.sv=kd2.rec.ver,kd2.rec.keep=now3?2600:Math.max(5e3,iv*3.4);let d=kd2.rec.pack(at,padSd(),!0,now3?0:cal?.d||cfg.dly,cal&&{c:cal.c,r:cal.r});now3&&(d.n=1),out==="pair"?(fast||pair.send)({k:"ky",d,pd:padNum()}):(out==="me"&&(S.pk=cleanKeys(d),S.pkT=performance.now()),net.set({kf:d,pd:out==="net"?padNum():null}))}var pkFrom=()=>{if(S.yt||kd2||S.cab<0||!S.pk||performance.now()-S.pkT>9e3)return null;let K=kplays.get("me");return K||kplays.set("me",K=new KeyPlay),K.take(S.pk,S.pkT),fresh(K.run(performance.now(),S.pk.n?nowWait("me"):Math.max(.3,S.pk.d)*1e3),1200)};async function padWin(){if(pad.w&&!pad.w.closed){pad.w.close();return}let w=null;try{w=await window.documentPictureInPicture?.requestWindow({width:480,height:270})}catch{}if(w||=window.open("","kh_pad","popup,width=480,height=300"),!w)return toast("瀏覽器擋住了小視窗。按網址列右邊的圖示，允許彈出式視窗",8e3);let d=w.document,c=d.createElement("canvas"),g=c.getContext("2d"),css=document.querySelector("link[rel=stylesheet]");if(d.title="打鍵顯示",css){let q2=d.createElement("link");q2.rel="stylesheet",q2.href=css.href,d.head.append(q2)}d.body.replaceChildren(c),Object.assign(d.body.style,{margin:0,background:"#0b0f26",overflow:"hidden"}),Object.assign(c.style,{display:"block",width:"100vw",height:"100vh"}),pad.w=w,padFrom(w);let draw=()=>{if(w.closed||!kd2)return;w.requestAnimationFrame(draw);let k=w.devicePixelRatio||1,W=Math.max(2,Math.round(w.innerWidth*k)),H=Math.max(2,Math.round(w.innerHeight*k));(c.width!==W||c.height!==H)&&(c.width=W,c.height=H),padDraw(g,W,H)};w.requestAnimationFrame(draw),w.addEventListener("pagehide",()=>{pad.w===w&&(pad.w=null,padFrom(null))})}function padSay(){let L2=pad.learn,n2=performance.now();if(!pad.found)return"<b>按一下控制器上任何一顆鍵。</b>瀏覽器要先收到一下，才看得到控制器。"+(n2-(S.padT||n2)>15e3?"一直沒反應的話，把控制器拔掉重插再按一次。":"");if(L2)return`<b>${padWord()}</b>　${L2.step<8?`${L2.step-1}／7`:"最後一步"}`;let bad=pad.chat.map((c,l)=>c>2?`第 ${l} 鍵 ${c} 次`:"").filter(Boolean);return`抓到 <b>${esc2(padNm())}</b>。${pad.seen?"":"按按看，亮的位置對不對？不對就按「重新設定按鍵」。皿往前推亮上面的箭頭、往後拉亮下面的，顛倒就按「皿反向」。"}${bad.length?`<br>放開後馬上又觸發：${bad.join("、")}，可能是開關彈跳。`:""}${pad.bn&&n2-pad.b1<6e4?`<br><b>剛剛這一頁被整個蓋住 ${(pad.bms/1e3).toFixed(0)} 秒，那段時間讀不到。</b>按「開小視窗」，它會一直在最上面。`:""}`}function padPanel(from2){padOn(),S.padT=performance.now();let T2=S.mode==="title";sheet(`<h2>接上控制器</h2><canvas id="pdc" width="960" height="540" style="width:100%;border-radius:12px;display:block"></canvas><p id="pds" role="status" style="margin:12px 0;min-height:3em"></p><div class="row"><button id="pdl">重新設定按鍵</button><div class="seg" style="width:auto;flex:none;min-width:132px"><button id="pd1">1P</button><button id="pd2">2P</button></div><button id="pdv">皿反向</button><button id="pdz">打鍵數歸零</button></div><div class="row" style="margin-top:8px"><button id="pdw"></button><button id="pdr">複製測試紀錄</button></div><p class="note" style="margin-top:8px">打歌時瀏覽器要看得到這一頁，或開著小視窗，才讀得到控制器。小視窗也可以用 OBS 放進直播。「放開」是按下到放開平均多久，按超過 0.25 秒的當長條，不算。只讀按鍵，不會動到你的播放器。</p><div class="row foot">${T2?'<button id="pdg" class="go">走進店裡坐下來打</button><button id="pdp">連到手機</button>':""}<button id="pdo" class="link">停止讀控制器</button><button id="pdx">關閉</button></div>`,"pad");let g=$("pdc").getContext("2d"),end=()=>{pad.learn=null},st3=()=>{if(S.panel!=="pad"||!kd2)return;requestAnimationFrame(st3);let L2=pad.learn;padDraw(g,960,540,{num:1,per:l=>pad.avgK(l),want:L2?L2.step%8:void 0});let h2=padSay();h2!==S.padH&&(S.padH=h2,$("pds").innerHTML=h2),$("pdl").textContent=L2?L2.step<8?"沒有這顆，跳過":"完成":"重新設定按鍵",$("pdl").disabled=$("pdv").disabled=!pad.found,$("pd1").className=padSd()===1?"sel":"",$("pd2").className=padSd()===2?"sel":"",$("pdw").textContent=pad.w&&!pad.w.closed?"關掉小視窗":"開小視窗"};S.padH="",st3(),$("pdl").onclick=()=>{pad.learn?padSkip():padLearn()},$("pd1").onclick=()=>padSide(1),$("pd2").onclick=()=>padSide(2),$("pdz").onclick=padZero,$("pdv").onclick=padFlip,$("pdw").onclick=padWin,$("pdx").onclick=()=>{end(),from2==="obs"?obsPanel():back()},$("pdo").onclick=()=>{end(),padOff(),from2==="obs"?obsPanel():back()},$("pdg")&&($("pdg").onclick=()=>{end(),closeSheet(),go2(()=>sit(freeCab()))}),$("pdp")&&($("pdp").onclick=()=>{end(),obsPanel()}),$("pdr").onclick=async()=>{let t=padReport();try{await navigator.clipboard.writeText(t),toast("測試紀錄已複製，直接貼給 Claude",5e3)}catch{sheet(`<h2>測試紀錄</h2><p>按住全選，複製這一段。</p><textarea readonly style="width:100%;height:240px;font:14px monospace">${esc2(t)}</textarea><div class="row foot"><button id="px" class="go">返回</button></div>`,"padr"),$("px").onclick=()=>padPanel(from2)}}}function padReport(){let q2=p=>p.b!==void 0?"b"+p.b:p.auto?"自動":p.s?"a"+p.a+"轉":`a${p.a}=${p.v}`,E=rd2?.e.eye,o=[`再一道就好 測試紀錄　版本 ${VER}　${new Date().toLocaleString("zh-TW")}`];if(o.push(pad.found?`控制器：${pad.id}　按鈕 ${pad.nb} 軸 ${pad.na}　每秒讀 ${pad.hz} 次　${padSd()}P　${pad.seen?"自己設定":"預設"}`:"控制器：沒抓到"),pad.map&&o.push("按鍵："+pad.map.map((K,l)=>(l||"皿")+"="+K.map(q2).join("/")).join(" ")),o.push(`打鍵 ${pad.total}　皿 前 ${pad.fwd} 後 ${pad.bwd}${pad.rv<0?"（反向）":""}　最高每秒 ${pad.peak}　放開平均 ${Math.round(pad.avg)}ms（${[1,2,3,4,5,6,7].map(l=>Math.round(pad.avgK(l))).join(" ")}）　彈跳 ${pad.chat.join(" ")}　接了 ${pad.many} 支`,`被蓋住 ${pad.bn||0} 次共 ${((pad.bms||0)/1e3).toFixed(1)} 秒　小視窗 ${pad.w?"開":"關"}（${window.documentPictureInPicture?"有":"沒有"}置頂功能）`),E){let M=new Match;M.A=kd2?.m.A.slice(-600)||[],M.B=rd2.m.A.slice(-600);let r=M.solve();o.push(`看視窗：${E.where?E.where+"P":"還沒看懂"}　軌 ${E.conf}　每格 ${rd2.e.ms.toFixed(1)}ms　格數 ${rd2.n}${rd2.dark?"　畫面全黑":""}　跟控制器對照：${r?`${r.n}/${r.of} 差 ${Math.round(r.d)}ms${r.ok?"":" 對不上"}`:"按鍵太少"}`)}else o.push("看視窗：沒開");return o.push(`手機：${pair.role==="pc"?pair.alive()?"已連上"+(pair.near?"，直接連線":"，走中繼"):"沒連上":"沒配對"}（傳 ${pair.sent} 收 ${pair.got}）　手：${nowOn()?"馬上動":"等 YouTube"}　YouTube：${eyeId()?(ytLive(eyeId())===0?"影片":"直播")+(calOf(eyeId())?`，對過時 ${calOf(eyeId()).d} 秒`:"，沒對時"):"沒放"}　館內 ${here().length+1} 人`,line(),navigator.userAgent,...D2.err.slice(0,4).map(e=>"錯誤 "+e.join(" "))),o.join(`
`)}var WEAR=[["造型",STYLE],["髮色",HAIR.map(c=>`linear-gradient(135deg,${c[2]} 0 20%,${c[1]} 20% 66%,${c[0]} 66%)`)],["上衣",TOP],["下身",BOT],["配色",ACC.map(c=>`linear-gradient(135deg,${c[0]} 0 58%,${c[1]} 58%)`)]];function wearRows(){let v=avDec(cfg.av);$("wrows").innerHTML=WEAR.map(([t,L2],k)=>`<div class="wr"><b>${t}</b><div>${L2.map((c,i19)=>k?`<button class="sw${v[k]===i19?" sel":""}" data-k="${k}" data-i="${i19}" aria-label="${t} ${i19+1}" aria-pressed="${v[k]===i19}" style="--c:${c}"></button>`:`<button class="${v[0]===i19?"sel":""}" data-k="0" data-i="${i19}" aria-pressed="${v[0]===i19}">${c}</button>`).join("")}</div></div>`).join("")}function wearSet(v,joy2=1){cfg.av=cfg.look=avEnc(...v),save2(),wearRows(),joy2&&(S.joyT=performance.now()),S.mode!=="title"&&pub()}async function wear(){if(audioInit(),!hallOK&&!hallBad&&($("wearb").disabled=!0,$("bar").hidden=!1,await loadHall(),$("wearb").disabled=!1),!hallOK)return toast("這台裝置不支援 3D，沒辦法換裝");closeSheet(),path=null,hall.mark(),S.wear=1,S.wry=.35,$("title").hidden=!0,$("wear").hidden=!1,document.body.classList.add("dress"),wearRows(),ui2(1)}function wearEnd(){S.wear=0,$("wear").hidden=!0,document.body.classList.remove("dress"),S.mode==="title"&&($("title").hidden=!1,home2()),S.mode!=="title"&&pub(),ui2(1)}$("wrows").addEventListener("click",e=>{let b=e.target.closest("[data-k]");if(!b)return;let v=avDec(cfg.av),k=+b.dataset.k,i19=+b.dataset.i;if(!k&&cfg.av===avDef(v[0]))return wearSet(avDec(avDef(i19)));v[k]=i19,wearSet(v)});$("wok").onclick=wearEnd;$("wrnd").onclick=()=>wearSet([3,8,8,8,8].map(n2=>Math.floor(Math.random()*n2)));$("wearb").onclick=wear;$("bwear").onclick=wear;$("vf").onchange=e=>{let f=e.target.files[0];e.target.value="",playFile(f)};function ytBoard(g,w,h2,nm2,id2,sub2){let im2=ytThumb(id2),y=h2*.88;if(g.fillStyle="#000",g.fillRect(0,0,w,h2),im2){let k=Math.min(w/im2.width,y/(im2.height*.75)),W=im2.width*k,H=im2.height*.75*k;g.drawImage(im2,0,im2.height*.125,im2.width,im2.height*.75,(w-W)/2,(y-H)/2,W,H)}g.fillStyle="#0b0d0f",g.fillRect(0,y,w,h2-y);let live2=ytLive(id2)!==0,t=live2?"直播":"影片";g.textAlign="left",g.font=`700 ${h2*.062}px ${F}`;let tw2=g.measureText(t).width;g.fillStyle=live2?Math.floor(performance.now()/500)%2?"#e02a12":"#a81c0a":"#39424a",g.fillRect(w*.02,y+h2*.02,tw2+w*.03,h2*.08),g.fillStyle="#fff",g.fillText(t,w*.035,h2*.963),g.font=`700 ${h2*.068}px ${F}`,fit(g,nm2,w*.05+tw2+w*.02,h2*.964,w*.42),g.textAlign="right",g.fillStyle="#c9d4da",g.font=`500 ${h2*.054}px ${F}`,g.fillText(sub2,w*.97,h2*.96,w*.36),g.textAlign="left",im2||(g.textAlign="center",g.fillStyle="#fff",g.font=`700 ${h2*.12}px ${F}`,fit(g,nm2,w/2,h2*.48,w*.9),g.font=`500 ${h2*.07}px ${F}`,g.fillStyle="#c9d4da",g.fillText("走近就會開始播",w/2,h2*.62),g.textAlign="left")}function note2(g,w,h2,a2,b){g.fillStyle="#0b0d0f",g.fillRect(0,0,w,h2),g.fillStyle="#ff5c9e",g.fillRect(0,h2*.3,w,h2*.4),g.fillStyle="#fff",g.textAlign="center",g.font=`700 ${h2*.115}px ${F}`,fit(g,a2,w/2,h2*.49,w*.9),g.font=`500 ${h2*.062}px ${F}`,fit(g,b,w/2,h2*.61,w*.9),g.textAlign="left"}function image(g,w,h2,im2,cap){g.fillStyle="#000",g.fillRect(0,0,w,h2);let k=Math.min(w/im2.width,h2/im2.height);g.drawImage(im2,(w-im2.width*k)/2,(h2-im2.height*k)/2,im2.width*k,im2.height*k),cap&&(g.fillStyle="#0b0d0fcc",g.fillRect(0,h2*.88,w,h2*.12),g.fillStyle="#fff",g.textAlign="center",g.font=`600 ${h2*.06}px ${F}`,fit(g,cap,w/2,h2*.96,w*.94),g.textAlign="left")}var recentAt=i19=>{let k=0;for(let j of[2,5,7,3,6,8,0,4,9])if(!real(j)){if(j===i19)return S.recents[k]||null;k++}return null},burstC=null,burst=()=>{if(burstC)return burstC;let c=burstC=document.createElement("canvas"),W=c.width=640,H=c.height=360,g=c.getContext("2d"),q2=g.createLinearGradient(0,0,0,H);q2.addColorStop(0,"#080c30"),q2.addColorStop(.5,"#1d0f52"),q2.addColorStop(1,"#4a1678"),g.fillStyle=q2,g.fillRect(0,0,W,H),g.globalCompositeOperation="lighter";let X=W/2,Y=H*.93,C=["#ff3fae","#7a4dff","#25b9ff","#ff7a4d","#a24dff"];for(let k=0;k<46;k++){let s=k*.618%1,a2=-Math.PI*(.04+.92*((k+.5)/46)),L2=H*(.35+1*s),w=.008+.026*(k*.37%1),e=[X+Math.cos(a2)*L2,Y+Math.sin(a2)*L2];q2=g.createLinearGradient(X,Y,...e),q2.addColorStop(0,C[k%5]+"aa"),q2.addColorStop(.35,C[k%5]+"44"),q2.addColorStop(1,C[k%5]+"00"),g.fillStyle=q2,g.beginPath(),g.moveTo(X,Y),g.lineTo(X+Math.cos(a2-w)*L2,Y+Math.sin(a2-w)*L2),g.lineTo(X+Math.cos(a2+w)*L2,Y+Math.sin(a2+w)*L2),g.fill()}return q2=g.createRadialGradient(X,Y,0,X,Y,H*.75),q2.addColorStop(0,"#ffffff"),q2.addColorStop(.07,"#bff0ff"),q2.addColorStop(.2,"#4aa8ff99"),q2.addColorStop(.5,"#7a3dff40"),q2.addColorStop(1,"#7a3dff00"),g.fillStyle=q2,g.fillRect(0,0,W,H),c};function idle(g,w,h2,i19){let r=recentAt(i19),t=performance.now()/1e3;g.drawImage(burst(),0,0,w,h2);for(let l=0;l<9;l++)for(let k=0;k<4;k++){let y=((k*97+l*53+t*46+i19*31)%400-24)/360,a2=(1-Math.max(0,y))*(r?.3:.95)*(.45+.55*((l*7+k*3+i19)%5)/4);y<-.02||a2<=0||(g.fillStyle=l%4===0?"#ff6fbe":l%2?"#eaf6ff":"#3fd0ff",g.globalAlpha=a2*.25,g.fillRect(w*(.05+l*.102),(y-.11)*h2,w*.07,h2*.11),g.globalAlpha=a2,g.fillRect(w*(.05+l*.102),y*h2,w*.07,h2*.03))}if(g.globalAlpha=1,r&&(g.fillStyle="#080a26b8",g.fillRect(0,0,w,h2)),r){let x=w*.05,W=w*.9;g.textAlign="left",g.fillStyle="#a3b0b7",g.font=`500 ${h2*.062}px ${F}`,fit(g,`${ago(r.at)}，${r.n2} 在這裡`,x,h2*.16,W),g.fillStyle="#ffc21a",g.font=`700 ${h2*.08}px ${F}`,g.fillText(r.l,x,h2*.31);let lw=r.l?g.measureText(r.l).width+w*.02:0;g.fillStyle="#fff",fit(g,r.t,x+lw,h2*.31,W-lw),g.fillStyle=r.k>1?"#ffd23a":r.k?"#8fe0ff":"#fff",g.font=`700 ${h2*.15}px ${F}`,fit(g,r.v,x,h2*.5,W),g.fillStyle="#c9d4da",g.font=`500 ${h2*.06}px ${F}`,fit(g,r.s,x,h2*.6,W),drawBar(g,x,h2*.66,W,h2*.05,r.b,r.d?r.p/100:void 0),g.fillStyle="#ff5c9e",g.font=`600 ${h2*.066}px ${F}`,g.fillText("空機台，歡迎使用",x,h2*.88);return}g.textAlign="center";{let u=h2*.13,x0=w/2-u*3.1,y0=h2*.37;g.strokeStyle="#7fe9ff",g.lineWidth=u*.16,g.beginPath(),g.arc(x0,y0,u*.78,0,7),g.stroke(),g.fillStyle="#7fe9ff",g.beginPath(),g.arc(x0,y0,u*.2,0,7),g.fill();for(let k=0;k<7;k++)g.fillStyle=k%2?"#5b8dff":"#f2f7ff",g.beginPath(),g.roundRect(x0+u*1.35+k*u*.66,y0+(k%2?-u*.86:u*.04),u*.56,u*.82,u*.1),g.fill()}Math.floor(t*1.4)%3&&(g.font=`600 ${h2*.078}px ${F}`,g.fillStyle="#080a26a0",g.fillText("空機台，歡迎使用",w/2+2,h2*.62+2),g.fillStyle="#ffffff",g.fillText("空機台，歡迎使用",w/2,h2*.62)),g.textAlign="left"}var idAt=i19=>i19<0?"":S.yt&&i19===S.park?S.yt:ytAt(i19);function pick3(pn2){if(S.mode==="title"||S.flat||!hallOK||!canEmbed())return-1;let cur2=idAt(S.w3??-1)?S.w3:-1,best2=-1,bv=0,cv2=0;for(let i19=0;i19<CABS.length;i19++){if(!idAt(i19))continue;let q2=hall.quad(i19);if(!q2)continue;let a2=0;for(let k=0;k<4;k++){let[x,y]=q2[k],[u,v]=q2[(k+1)%4];a2+=x*v-u*y}a2=a2/2*(i19===S.park?1.5:1)+(i19===S.near?6e3:0),i19===cur2&&(cv2=a2),a2>bv&&(bv=a2,best2=i19)}return cur2<0?(S.w3T=pn2,S.w3=best2>=0?best2:S.yt?S.park:-1):best2<0||best2===cur2||bv<cv2*1.6+600?(S.w3T=pn2,cur2):(pn2-(S.w3T||0)>900&&(S.w3T=pn2,S.w3=best2),S.w3)}var SH={n:0,sum:0,was:0,lock:!1};function sharp(raw){if(raw>.2){SH.n=SH.sum=0;return}if(SH.n++,SH.sum+=raw,SH.n<100)return;let a2=SH.sum/SH.n,cap=Math.min(devicePixelRatio||1,2);SH.n=SH.sum=0,SH.was?(a2>.0192&&(dpr=SH.was,SH.lock=!0),SH.was=0):!SH.lock&&a2<.0176&&dpr<cap-.01?(SH.was=dpr,dpr=Math.min(cap,dpr+.3)):a2>.023&&dpr>1.4&&(dpr=1.4,SH.lock=!0)}var prev=performance.now(),lag=0,dpr=Math.min(devicePixelRatio||1,cfg.hi?1.75:1.4),sz="",tick=0,rafAt=performance.now(),safe=(w,f)=>{try{return f()}catch(e){bug(w,e)}};function frame2(){rafAt=performance.now(),requestAnimationFrame(frame2),safe("step",step2)}setInterval(()=>{!document.hidden&&performance.now()-rafAt>600&&(hit("noraf"),safe("step",step2))},40);function step2(){if((rd2?.out==="me"||kd2)&&S.mode!=="title"&&!document.hasFocus()&&(step2.sk=!step2.sk))return;let pn2=performance.now(),raw=(pn2-prev)/1e3,dt=Math.min(.1,raw);prev=pn2,S.mode!=="title"&&(hallOK||S.flat)&&beat(raw,S.x,S.z),clock(),pads();let run2=A.ctx?.state==="running";pn2-tick>90&&(tick=pn2,S.mode!=="title"&&pub(),S.play&&sendPlay(),ui2(),drawFeed());let busy2=track.state==="PLAY"&&S.wake!==track.since,yieldGPU=(live.on||track.on)&&(busy2||!document.hasFocus())&&(S.mode==="seat"||busy2&&(S.mode==="hall"||S.mode==="watch"));if(yieldGPU!==S.yield&&(S.yield=yieldGPU,yieldGPU&&quiet()),yieldGPU){let w=watchers().length;if(pn2-(step2.pz||0)>400){step2.pz=pn2;let r=track.state!=="PLAY"&&S.rs[0];$("pause").hidden=!$("sheet").hidden,$("pz1").textContent=track.state==="PLAY"?"打歌中，這裡先安靜":r?r.v:live.on?"直播中":"已接上播放器",$("pz2").textContent=[r?`${r.l} ${r.t}`:"3D 繪圖已暫停，不跟你的播放器搶顯示卡",r?r.s:"",[r?ago(r.at):"",track.on?`今晚 ${S.tn||0} 把`:"",w?`${w} 人在旁邊看`:""].filter(Boolean).join("，"),busy2?"沒有在打的話，點一下這裡就能繼續用":""].filter(Boolean).join(`
`)}return}if((hallOK||S.flat)&&($("pause").hidden=!0),S.prev&&(S.prev.pl.pump(),S.prev.rep.sound(S.prev.pl.time(),S.prev.pl),S.prev.pl.time()>S.prev.chart.dur&&preview()),S.mode==="play"&&S.play){let P3=S.play,t=ptime();if(P3.pl.pump(),P3.auto?(P3.rep.sound(P3.pl.time(),P3.pl),P3.rep.update(t)):P3.s.update(t),P3.s.failed&&!P3.end&&(P3.end=pn2+900),P3.end?pn2>P3.end:t>P3.s.c.dur)return finish2(!1);drawBig(P3.s,t,{n:watchers().length}),quiet();return}if(S.mode==="hall"&&$("sheet").hidden&&!S.flat&&!S.wear&&hallOK){walk(dt),S.near=-1;let best2=1.45;CABS.forEach((q2,i19)=>{let a2=standAt(i19,0,1.1),d=Math.hypot(a2.x-S.x,a2.z-S.z);d<best2&&(best2=d,S.near=i19)})}let tq=tb?{from:tb.from}:null;if(document.body.classList.toggle("tub",!!tb&&S.mode==="title"),S.mode==="title"&&(S.panel==="obs"||S.panel==="tube"||S.panel==="pad")){ytShow(tb?tb.id:"",null,tq),ytPlace(null,!1);return}let views=CABS.map((c,i19)=>({hue:"#59666e",draw:(g,w,h2)=>idle(g,w,h2,i19)})),signs=CABS.map(()=>null),actors=[],vol=[],hands2=CABS.map(()=>null),hand=i19=>i19>=0&&hands2[i19]?{sess:hands2[i19],time:hands2[i19].rt??hands2[i19].t}:{},nearCab=i19=>S.watch===i19||S.cab===i19||Math.hypot(CABS[i19].x-S.x,CABS[i19].z-S.z)<9,sees=(i19,id2,e,kp2,sd2=1)=>{let v=views[i19];S.sw||=[],S.sw[i19]!==id2&&(S.sw[i19]=id2,S.sides[i19]=0),e&&(v.eye=e),kp2&&(v.kp=kp2),e?.ready&&e.wall&&e.tick(e.t+Math.min(70,pn2-e.wall));let k2=e?.ready&&e.on?e:kp2?.on?kp2:null;k2&&(v.k=k2,hands2[i19]=k2);let w=e?.where||kp2?.side;w&&(S.sides[i19]=w),v.side=S.sides[i19]||(sd2===2?2:1)};S.sides||=Array(10).fill(0),S.views=views;let focus=-1,fs2=0,pri=(i19,r)=>{r>fs2&&(fs2=r,focus=i19)},show=(i19,ch2,name2,rank,side=1)=>{ch2.rep.update(ch2.t),ch2.s.t=ch2.t,hands2[i19]=ch2.s,S.sides[i19]=side,views[i19]={s:ch2.s,time:ch2.t,hue:ch2.chart.hue,side,draw:(g,w,h2)=>drawCab(g,w,h2,{s:ch2.s,name:name2,side},ch2.t)},vol.push([Math.hypot(CABS[i19].x-S.x,CABS[i19].z-S.z),i19,ch2]),pri(i19,rank)};real(DEMO.cab)?DEMO.ch?.pl&&(DEMO.ch.pl.stop(),DEMO.ch.pl=null):show(DEMO.cab,demoStep(),DEMO.name,1);for(let p of others())try{let pbk=null,i19=pcab(p),a2=i19>=0?standAt(i19):null,nm2=pname(p),ch2=i19>=0?peerChan(p):null,rs2=results(p),st3=stat(p),c=live.inn.get(p.id),im2=live.thumbs.get(p.id),yi2=pyt(p),tap=!1,sc2=yi2>=0?simCh(yi2):null;if(sc2?(signs[yi2]=rs2[0]||null,show(yi2,sc2,nm2,5,simSide(yi2)),hands2[yi2]=null,S.sides[yi2]=0,views[yi2].draw=(g,w,h2)=>streamPic(g,w,h2,sc2,nm2,simSide(yi2)),views[yi2].k=null,sees(yi2,p.id,simEye(yi2,nearCab(yi2))),tap=i19===yi2&&!hands2[yi2]):yi2>=0&&(signs[yi2]=rs2[0]||null,views[yi2]={hue:"#ff5c9e",draw:(g,w,h2)=>ytBoard(g,w,h2,nm2,p.p.yt,p.ghost?"人暫時離線":i19<0?"人在館內走動":"")},pri(yi2,5),sees(yi2,p.id,null,i19===yi2?realKeys(p.id,p.p.yt,p.p.kf,p.at)||mash(p.id,p.p.yt,dt):null,p.p.sd),p.p.kn&&needTrk(p.p.yt,p.p.kn*1e3,a3=>net.cast({k:"kq",id:p.p.yt,a:a3},p.id))),i19>=0&&i19!==yi2)if(signs[i19]=rs2[0]||null,ch2)show(i19,ch2,nm2,4,p.p.sd===2?2:1);else if(p.p.live){tap=!st3||st3.s==="PLAY";let v=c?.video?.videoWidth?c.video:null;views[i19]={video:v,hue:"#ff5c9e",draw:(g,w,h2)=>im2?image(g,w,h2,im2,S.wid===p.id?c?.slow?"每 8 秒更新":c?.err||"正在接收畫面":""):note2(g,w,h2,nm2,S.wid===p.id?c?.err||"正在接收畫面":"直播中")},pri(i19,v?6:5),sees(i19,p.id,v?eyeVideo(p.id,v):null,keysOf(p,280),p.p.sd)}else if(p.p.pd&&p.p.kf&&(pbk=keysOf(p,280+Math.min(3,p.p.kf.d)*1e3))&&(pbk.on||!st3)){let K=pbk;views[i19]={hue:"#5fe6ff",draw:(g,w,h2)=>padBoard(g,w,h2,K,{F,name:nm2,side:K.side,...p.p.pd})},pri(i19,K.on?4.5:3),sees(i19,p.id,null,K,K.side)}else st3?(tap=st3.s==="PLAY",views[i19]={hue:{PLAY:"#ff5c9e",DONE:"#3fa9ff"}[st3.s]||"#59666e",draw:(g,w,h2)=>drawBoard(g,w,h2,{name:nm2,st:st3.s,sec:st3.sec,rs:rs2})},pri(i19,st3.s==="PLAY"?3.5:3)):views[i19]={hue:"#59666e",draw:(g,w,h2)=>note2(g,w,h2,nm2,"準備中")};c?.video&&lvol(c,p.id);let sy=p.sayAt&&pn2-p.sayAt<4500&&p.sayTx||"";p.ghost||actors.push({id:p.id,name:nm2,av:Math.max(0,Math.min(AVMAX,num2(p.p.av)|0)),x:a2?a2.x:Math.max(ROOM.x0+.2,Math.min(ROOM.x1-.2,num2(p.p.x))),z:a2?a2.z:Math.max(.2-ROOM.z,Math.min(ROOM.z-.2,num2(p.p.z))),ry:num2(p.p.ry),cab:i19,...hand(i19),tap:tap&&!hands2[i19],arms:i19>=0,see:Number.isInteger(p.p.w)?p.p.w:-1,joy:p.lastR&&pn2-(p.resT||-9e9)<5e3,say:sy,pov:i19>=0&&S.mode==="watch"&&S.watch===i19&&hv()})}catch(e){oops(p,e)}let joy2=pn2-(S.joyT||-9e9)<1400;S.mode!=="title"&&actors.push({id:"me",snap:1,joy:joy2,see:S.mode==="watch"?S.watch:-1,name:"",av:cfg.av,x:S.x,z:S.z,ry:S.face,cab:S.mode==="watch"?-1:S.cab,arms:S.cab>=0&&S.mode!=="watch",push:S.mode==="hall"&&S.block>.12,tap:S.cab>=0&&track.state==="PLAY",hide:!S.wear&&!(hv()&&S.mode==="seat")&&S.mode!=="seat"&&(!tp2()||S.cd<1.2),pov:hv()&&S.mode==="seat",say:S.mode!=="seat"&&S.sayAt&&pn2-S.sayAt<4500&&S.sayTx||""});let pkh=null;if(S.cab<0&&!S.yt&&S.kfOn&&(S.kfOn=0,net.set({kf:null,pd:null})),S.cab>=0){let i19=S.cab;if(signs[i19]=S.rs[0]||null,S.vid)views[i19]={hue:"#5fe6ff",video:S.vid.el.videoWidth?S.vid.el:null,draw:(g,w,h2)=>note2(g,w,h2,"影片載入中",S.vid?.name||"")},S.vid.el.videoWidth&&sees(i19,S.vid.url,eyeVideo("file",S.vid.el),null,cfg.side),focus=i19,fs2=9;else if(live.video)views[i19]={hue:"#ff5c9e",video:live.video,draw:()=>{}},padHot()?sees(i19,"pad",null,padView(),padSd()):rd2?.out==="net"&&(rd2.e.at=pn2,sees(i19,"live",rd2.e.eye,null,cfg.side));else if(S.prev){let P3=S.prev,t=P3.pl.time();P3.rep.update(t),P3.s.t=t,hands2[i19]=P3.s,S.sides[i19]=cfg.side,views[i19]={s:P3.s,time:t,hue:P3.chart.hue,side:cfg.side,draw:(g,w,h2)=>drawCab(g,w,h2,{s:P3.s,name:"試聽",side:cfg.side},P3.pl.time())}}else if(!S.yt&&kd2&&pad.found&&(!track.on||pn2-pad.last<4e3))views[i19]={hue:"#5fe6ff",draw:(g,w,h2)=>padDraw(g,w,h2,{name:cfg.name})},sees(i19,"pad",null,padView(),padSd());else if(pkh=pkFrom()){let K=pkh;views[i19]={hue:"#5fe6ff",draw:(g,w,h2)=>padBoard(g,w,h2,K,{F,name:cfg.name,side:K.side,...S.pd||{}})},sees(i19,"pair",null,K,K.side)}else track.on?views[i19]={hue:"#3fa9ff",draw:(g,w,h2)=>drawBoard(g,w,h2,{name:cfg.name,st:phase(track.state,(Date.now()-track.since)/1e3),sec:(Date.now()-track.since)/1e3,rs:S.rs})}:views[i19]={hue:"#59666e",draw:(g,w,h2)=>note2(g,w,h2,cfg.name,"選擇要怎麼打")}}let mc2=S.yt&&S.park>=0?simCh(S.park):null;if(mc2){let i19=S.park;signs[i19]=S.rs[0]||null,show(i19,mc2,cfg.name,5.5,simSide(i19)),hands2[i19]=null,S.sides[i19]=0,views[i19].draw=(g,w,h2)=>streamPic(g,w,h2,mc2,cfg.name,simSide(i19)),views[i19].k=null,sees(i19,"me",simEye(i19,nearCab(i19)))}else if(S.yt&&S.park>=0){let i19=S.park;signs[i19]=S.rs[0]||null,views[i19]={hue:"#ff5c9e",draw:(g,w,h2)=>ytBoard(g,w,h2,cfg.name,S.yt,ytLive(S.yt)===0?"你的影片":"你的直播")},pri(i19,5.5);let nw=S.cab===i19&&nowOn()?padHot()?padView():rd2?.out==="me"&&rd2.e.eye.ready&&rd2.e.eye.on?rd2.e.eye:null:null,k2=nw?S.real=Object.assign(S.rn||={},{how:2,on:!0,wait:0}):S.cab===i19?S.real=realKeys("me",S.yt,S.pk,S.pkT):null;nw&&nw===rd2?.e.eye&&(rd2.e.at=pn2),nw?sees(i19,"me",nw===rd2?.e.eye?nw:null,nw===rd2?.e.eye?null:nw,padHot()?padSd():cfg.side):sees(i19,"me",null,S.cab===i19?k2||mash("me",S.yt,dt):null,cfg.side)}if(S.cab>=0){let a2=actors.find(q2=>q2.id==="me"),k2=hands2[S.cab];a2&&k2&&S.mode!=="watch"?(a2.sess=k2,a2.time=k2.t,a2.tap=!1):a2&&S.yt&&S.sim&&S.mode!=="watch"&&(a2.tap=!0)}let fi=S.mode==="watch"?S.watch:S.mode==="seat"?S.cab:-1,fe2=fi>=0?views[fi]?.eye:null;fe2?.where&&S.sdK!==fi+":"+fe2.where?(S.sdK=fi+":"+fe2.where,toast(`看畫面判斷：這是 ${fe2.where}P，皿在${fe2.where===2?"右":"左"}邊`,2600)):fi<0&&(S.sdK=""),S.vid&&fe2&&!fe2.where&&S.vid.el.currentTime>0&&pn2-(S.vid.at||=pn2)>2e4&&!S.vid.no&&(S.vid.no=1,toast(`看不出皿在哪一邊，先照你設定的 ${cfg.side===2?2:1}P 擺。要直接錄螢幕的影片才看得懂，用手機對著螢幕拍的不行`,8e3));let wi2=S.mode==="watch"?S.watch:S.mode==="seat"?S.park:-1,wy=S.mode==="watch"?ytAt(S.watch):S.mode==="seat"&&S.yt&&cfg.selfv&&(canEmbed()||S.sim)?S.yt:"",port=innerWidth<innerHeight,wc2=wy&&S.sim&&!canEmbed()?simCh(wi2):null;if(wc2){let k2=S.pic||=document.createElement("canvas"),W2=Math.round(Math.min(port?innerWidth:1100,innerWidth)*Math.min(2,devicePixelRatio||1));k2.width!==W2&&(k2.width=W2,k2.height=Math.round(W2*9/16));let nm2=wi2===S.park?cfg.name:occupant(wi2)?.name||"",G2=k2.getContext("2d"),e=S.picT=Math.min(9,(S.picT||0)+Math.min(.06,dt));streamPic(G2,k2.width,k2.height,wc2,nm2,simSide(wi2)),playerPic(G2,k2.width,k2.height,nm2,e<4.4?Math.min(1,e/.2):1-(e-4.4)/.5)}let W=S.mode==="watch"?views[S.watch]:S.mode==="seat"&&S.vid?views[S.cab]:null,vt=!!(W?.video&&W.video.videoWidth&&!S.full&&!S.flat&&hallOK&&hv()&&port&&!wy&&$("sheet").hidden),tall=vt&&W.video.videoHeight>W.video.videoWidth*1.15;S.vtK!==tall&&(S.vtK=tall,document.body.style.setProperty("--vt",tall?"74vw":"56.25vw")),yp.err&&S.ypE!==yp.id&&(S.ypE=yp.id,toast([101,150].includes(yp.err)?"這支影片的作者沒有開放在別的網站播":yp.err===100?"這支影片不存在，或是設成私人":`YouTube 播不出來（代碼 ${yp.err}）`,7e3));let w3=wy?-1:pick3(pn2),away=!!wy&&!wc2&&!tb&&!port&&!$("sheet").hidden;wy&&(S.w3=wi2),ytShow(wy||idAt(w3),wc2?S.pic:null,tb&&wy===tb.id?tq:null),tb&&wy!==tb.id&&tubeEnd();let wk3=wy+S.mode+(vt?"v":"");if(S.wyK!==wk3){S.wyK=wk3,S.picT=0,S.chN=-1;let c=document.body.classList;c.toggle("ytw",!!wy||vt),c.toggle("yts",!!wy&&S.mode==="seat"),ui2(1)}let chat=$("sheet").hidden&&(S.mode==="seat"&&!!S.yt||!!wy&&S.flat);$("chat").hidden===chat&&($("chat").hidden=!chat,S.chN=-1,drawFeed()),chat&&S.chN!==S.logN&&(S.chN=S.logN,$("chat").innerHTML=logHTML(40),$("chat").scrollTop=1e6),safe("audio",()=>hallAudio(wy&&!wc2?[]:vol,run2));let box2=$("vbox");if(W&&S.mode==="watch"&&!occupant(S.watch)){leave();return}let showVid=!!(W&&(S.full||vt)&&W.video&&!wy),show2d=!!(W&&S.full&&!W.video&&!wy);if(showVid&&box2.firstChild!==W.video&&(box2.replaceChildren(W.video),W.video.play().catch(()=>{})),!showVid&&box2.firstChild&&box2.replaceChildren(),box2.classList.toggle("vtop",vt)){let v=W.video,r=v.videoHeight/v.videoWidth,e=W.eye;tall&&e?.ready&&(S.vy=(e.win0||0)+.5*e.jy);let y=(S.vy??.45)+.14*.74/r,o=tall?`50% ${(Math.max(0,Math.min(1,(y*r-.37)/(r-.74)))*100).toFixed(0)}%`:"";v.style.objectFit=tall?"cover":"",S.vo!==o&&!(S.vo&&o&&Math.abs(parseFloat(S.vo.slice(4))-parseFloat(o.slice(4)))<4)&&(S.vo=v.style.objectPosition=o)}else showVid&&(W.video.style.objectFit="");if(box2.hidden=!showVid,$("pc").hidden=!show2d,show2d&&(W.s?drawBig(W.s,W.time,{watch:1,side:W.side||1}):drawFullBoard(W)),S.flat||!hallOK||S.full){ytPlace(null,!1);return}let C=hall.cam.position,k=1-Math.exp(-dt*10);if(S.mode==="title"||S.wear)shot(C,actors,pn2,dt);else{let L2=hall.look,T3=tp2(),turn2=(yaw,pitch,q2)=>{let dy=(yaw-L2.yaw)%(2*Math.PI);dy>Math.PI&&(dy-=2*Math.PI),dy<-Math.PI&&(dy+=2*Math.PI),L2.yaw+=dy*Math.min(1,q2),L2.pitch+=(pitch-L2.pitch)*Math.min(1,q2)};if(T3&&S.mode==="hall"){turn2(S.yaw,S.pitch,k*2.2);let port2=innerWidth<innerHeight,D3=port2?3.2:3,cp2=Math.cos(L2.pitch),fx=-Math.sin(L2.yaw)*cp2,fy=Math.sin(L2.pitch),fz=-Math.cos(L2.yaw)*cp2,rx=Math.cos(L2.yaw),rz=-Math.sin(L2.yaw),P3=S.pv||={x:S.x,z:S.z},far=Math.hypot(S.x-P3.x,S.z-P3.z)>3,q2=far?1:1-Math.exp(-dt*14);P3.x+=(S.x-P3.x)*q2,P3.z+=(S.z-P3.z)*q2;let sh2=hall.free(P3.x,1.5,P3.z,rx,0,rz,port2?.24:.45),px=P3.x+rx*sh2,pz=P3.z+rz*sh2,room=hall.free(px,1.5,pz,-fx,-fy,-fz,D3);S.cd=far||room<S.cd?room:S.cd+(room-S.cd)*Math.min(1,dt*4),C.set(px-fx*S.cd,1.5-fy*S.cd,pz-fz*S.cd)}else{S.pv=null,S.cd=9;var cam3=0;let ty=1.62+Math.sin(S.bob||0)*.012,tx2=S.x,tz=S.z,yaw=S.yaw,pitch=S.pitch,i19=S.mode==="watch"?S.watch:S.cab,seat=S.mode!=="watch"&&S.cab>=0,vb2=!!wy||vt;if(hv()&&i19>=0){let m=S.sides?.[i19]===2?-1:1,[dx,y,dz,ax,ay,az,f,s]=S.pvc||(vb2?port?[-.1,2.42,.46,-.1,1,.292,38,tall?.155:.06]:[-.1,1.66,.61,-.125,1.02,.22,59,innerHeight<480?-.12:0]:port?[.05,1.68,.86,-.05,1.2,0,80,0]:[-.02,1.66,.82,-.06,1.21,.01,69,innerHeight<480?-.16:0]),a2=standAt(i19,m*dx,dz),q2=standAt(i19,m*ax,az),gx=q2.x-a2.x,gz=q2.z-a2.z;tx2=a2.x,tz=a2.z,ty=y+CABY,yaw=Math.atan2(-gx,-gz)+S.yaw-S.by,pitch=S.pitch+Math.atan2(ay-y,Math.hypot(gx,gz)),cam3=3,S.pf=[f,s]}else if((T3||seat)&&i19>=0){let c=CABS[i19],z=c.ry?-1:1,m=S.sides?.[i19]===2?-1:1,front=!!wy||seat&&!!S.yt,[dx,y,dz,ax,ay,az]=S.pvs?S.pvs:front?seat?[1.49,1.75,.07,-.21,1.2,.49]:[1.5,1.79,.05,-.15,1.18,.42]:port?[1.5,1.86,.94,-.12,1.2,.14]:[1.38,1.92,1.58,-.04,1.23,.02];tx2=c.x+z*m*dx,tz=c.z+z*dz,ty=y+CABY;let gx=c.x+z*m*ax-tx2,gz=c.z+z*az-tz;yaw=Math.atan2(-gx,-gz)+S.yaw-S.by,pitch=S.pitch+Math.atan2(ay-y,Math.hypot(gx,gz)),cam3=front?1:2}else if(S.mode==="watch"){let q2=standAt(i19,S.sides?.[i19]===2?.06:-.06,vb2?.3:.12),gx=q2.x-tx2,gz=q2.z-tz;yaw=Math.atan2(-gx,-gz)+S.yaw-S.by,ty=1.66,pitch=S.pitch+Math.atan2((vb2?1.06:1.22)-ty,Math.hypot(gx,gz)),cam3=3,S.pf=vb2&&port?[66,.09]:[port?74:58,0]}let j=Math.hypot(tx2-C.x,tz-C.z)>5?1:Math.min(1,k*1.6);C.x+=(tx2-C.x)*j,C.z+=(tz-C.z)*j,C.y+=(ty-C.y)*k,turn2(yaw,pitch,k*2.2)}let vb=!!wy||vt;cam3===3?hall.lens(!0,S.pf[1],S.pf[0],port||!vb?0:.24):cam3?S.pvs?.[6]?hall.lens(!0,S.pvs[7],S.pvs[6],0):hall.lens(!0,port?vb?.1:S.mode==="seat"&&S.yt?-.16:-.04:0,port?cam3===1?vb?74:71:69:vb?52:50,port||!vb?0:S.mode==="seat"?-.12:.24):hall.lens(T3,vb&&port?.23:0,0,port||!vb?0:.24)}safe("people",()=>hall.sync(actors,dt)),safe("screens",()=>{signs.forEach((r,i19)=>hall.sign(i19,r)),hall.screens(views,S.mode==="watch"?S.watch:focus)});let Z=innerWidth+"x"+innerHeight+"@"+dpr;Z!==sz&&(sz=Z,hall.size(innerWidth,innerHeight,dpr)),$("gl").hidden&&($("gl").hidden=!1);let seen=w3>=0&&!S.wear&&ytSeen();if(hall.hole(seen?w3:-1),safe("render",()=>hall.render()),safe("screen",()=>ytPlace(seen?hall.quad(w3):null,w3>=0||away)),w3>=0){let c=CABS[w3],d=Math.hypot(c.x-S.x,c.z-S.z);ytVol(S.wear?.3:Math.min(1,1.5/(1+d*d*.11)))}else ytVol(1);sharp(raw),raw>.038?lag+=Math.min(8,raw/.038):lag=Math.max(0,lag-1),lag>60&&(lag=0,dpr>1.3?dpr*=.8:!hall.lite()&&dpr>.75&&(dpr=Math.max(.7,dpr*.8)))}function shot(C,actors,pn2,dt){let L2=hall.look,port=innerWidth<innerHeight,T1=S.mode==="title",me=actors.find(a2=>a2.id==="me");me||actors.push(me={id:"me",name:"",av:cfg.av,cab:-1,snap:1}),me.joy=pn2-(S.joyT||-9e9)<1400;let p,at,sh2=0,fov=0;if(S.wear){T1?(me.x=11.3,me.z=.9,me.base=1.15):(me.x=S.x,me.z=S.z,me.base=S.wface??=S.face),me.cab=-1,me.sess=null,me.tap=me.arms=!1;let f=me.base,d=port?3:3.1,s=Math.sin(f),c=Math.cos(f);me.ry=f+S.wry,me.look=[me.x+s*d,1.35,me.z+c*d];let y=hall.lvl(me.x,me.z),off2=port?0:-.62;p=[me.x+s*d+c*off2,y+1.12,me.z+c*d-s*off2],at=[me.x+c*off2,y+.84,me.z-s*off2],sh2=port?-.18:0,fov=port?54:38}else{S.wface=void 0;let w=Math.sin(pn2*11e-5)*.22;port?(me.x=12.7,me.z=1.72,p=[16.3,1.38,2.9+w],at=[8,1.42,.3],sh2=-.262,fov=62):(me.x=11.7,me.z=-1.55,p=[16,1.5,1.2+w],at=[7.6,2.15,.55],fov=50),me.ry=Math.atan2(p[0]-me.x,p[2]-me.z)-.25,me.look=p}let j=S.shotK===(S.wear?1:0)+S.mode?1-Math.exp(-dt*7):1;S.shotK=(S.wear?1:0)+S.mode,C.x+=(p[0]-C.x)*j,C.y+=(p[1]-C.y)*j,C.z+=(p[2]-C.z)*j;let dx=at[0]-C.x,dy=at[1]-C.y,dz=at[2]-C.z;L2.yaw=Math.atan2(-dx,-dz),L2.pitch=Math.atan2(dy,Math.hypot(dx,dz)),hall.lens(!0,sh2,fov)}function hallAudio(vol,run2){vol.sort((a2,b)=>a2[0]-b[0]),vol.forEach(([d,i19,ch2],k)=>{if(!(run2&&k<2&&d<7.5&&!live.on&&!S.prev&&!(S.mode==="seat"&&track.on)&&["hall","watch","seat"].includes(S.mode)&&!(S.flat&&S.mode!=="watch"))){ch2.pl&&(ch2.pl.stop(),ch2.pl=null);return}if(!ch2.ready){ch2.loading||(ch2.loading=1,bank.load([...ch2.chart.notes,...ch2.chart.bgm].map(n2=>n2.s)).then(()=>ch2.ready=1));return}if(ch2.mute)return;if(!ch2.pl)try{ch2.g=A.ctx.createGain(),ch2.f=A.ctx.createBiquadFilter(),ch2.f.type="lowpass",ch2.pan=A.ctx.createStereoPanner?.(),ch2.g.gain.value=0,ch2.pan?ch2.g.connect(ch2.f).connect(ch2.pan).connect(A.master):ch2.g.connect(ch2.f).connect(A.master),ch2.f.connect(A.rev),ch2.pl=new Player(ch2.s,bank,ch2.g,now()-ch2.t/1e3),ch2.pl.seek(ch2.t),ch2.rep.q=ch2.rep.ev.findIndex(e=>e[3]>=ch2.t),ch2.rep.q<0&&(ch2.rep.q=ch2.rep.ev.length)}catch(e){return ch2.mute=1,ch2.pl=null,bug("audio",e)}let t02=now()-ch2.t/1e3;Math.abs(t02-ch2.pl.t0)>.06&&(ch2.pl.t0=t02);let w=S.mode==="watch",own=S.watch===i19||S.sim&&S.cab===i19,seat=S.mode==="seat"?.25:1,gv=own?.95:(w?.1:1)*seat/(1+d*d*.22),T2=A.ctx.currentTime;ch2.g.gain.setTargetAtTime(gv,T2,.1),ch2.f.frequency.setTargetAtTime(own?18e3:14e3/(1+d*.8),T2,.1),ch2.pan?.pan.setTargetAtTime(own?0:Math.sin(Math.atan2(CABS[i19].x-S.x,-(CABS[i19].z-S.z))+S.yaw)*.7,T2,.1),ch2.pl.pump(),ch2.rep.sound(ch2.t,ch2.pl)})}var quiet=()=>{DEMO.ch?.pl&&(DEMO.ch.pl.stop(),DEMO.ch.pl=null);for(let c of chans.values())c.pl&&(c.pl.stop(),c.pl=null);for(let c of live.inn.values())c.g&&(c.g.gain.value=0)};function lvol(c,id2){A.ctx&&(!c.g&&c.stream?.getAudioTracks().length&&(c.g=A.ctx.createGain(),c.g.gain.value=0,c.node=c.g,A.ctx.createMediaStreamSource(new MediaStream(c.stream.getAudioTracks())).connect(c.g).connect(A.ctx.destination)),c.g&&c.g.gain.setTargetAtTime(S.wid===id2&&!live.on?cfg.vol/80:0,A.ctx.currentTime,.1))}setInterval(()=>{if(S.mode==="title")return;clash();{let W=watchers(),k=W.map(p=>p.id).join();if(k!==S.wk){let o=new Set((S.wk||"").split(","));if(!live.on)for(let p of W)o.has(p.id)||say3({n:pname(p),t:"站到你旁邊看"});S.wk=k,ui2(1)}}document.hidden&&pub(),S.sayAt&&performance.now()-S.sayAt>4500&&(S.say=null,S.sayAt=0,pub());for(let p of others())try{let y=p.p.say,tx2=y?PHR[y.k]||(canType()?cleanText(y.t):""):"";if(tx2&&p.sayI!==y.i&&performance.now()-(p.sayT||-9e9)>900){p.sayT=performance.now();let old=p.sayI===void 0&&Date.now()-num2(y.i)>6e3;if(p.sayI=y.i,!old){p.sayAt=performance.now(),p.sayTx=tx2;let f={n:pname(p),t:tx2},atMe=mine()>=0&&p.p.w===mine();atMe&&track.on&&(track.state==="PLAY"||track.kind==="lr2")?S.queue.length<20&&S.queue.push(f):(say3(f),atMe&&(track.on||S.yt)&&(sfx("ding"),navigator.vibrate?.(40)))}}let r=results(p)[0];if(r&&p.lastR!==r.i&&performance.now()-(p.resT||-9e9)>2500){p.resT=performance.now();let first=p.lastR===void 0;p.lastR=r.i,addRecent({...r,n2:pname(p)}),first||(say3({n:pname(p),r,id:p.id}),S.watch===pcab(p)&&S.watch>=0&&r.k>=2&&sfx("clap"))}}catch(e){oops(p,e)}if(S.mode==="watch"&&S.wid){let p=net.peers.get(S.wid),c=live.inn.get(S.wid);p?.p.live&&!p.p.yt&&!c&&want(S.wid),!p?.p.live&&c&&drop(S.wid),c&&!c.err&&!c.video&&performance.now()-c.at>9e3&&(c.err="影片連不上，先看縮圖。雙方網路可能不能直接連線"),c?.err&&!c.slow&&!c.video&&performance.now()-c.at>25e3&&drop(S.wid)}let rl2=net.relays?.()??1,n2=here().length+1;if($("stat").textContent=S.sim?"預覽中":net.state==="full"?"房間滿了":n2>1?`館內 ${n2} 人`:net.state==="off"?"單機模式":net.kind==="p2p"&&!rl2?performance.now()-S.t0>12e3?"連不上配對網路":"連線中":"館內 1 人",S.panel==="ppl"&&!$("sheet").hidden){let k=everyone().map(p=>p.id+doing(p)+(results(p)[0]?.i||"")+(live.thumbs.has(p.id)?1:0)).join()||alone();k!==S.pplK&&(S.pplK=k,people())}},350);var hallP=null;function loadHall(){return hallP||=(async()=>{try{await Promise.race([document.fonts.load('700 40px "Chakra Petch"').then(()=>document.fonts.load('700 40px "Noto Sans TC"',"遊戲廳")),new Promise(r=>setTimeout(r,2500))])}catch{}try{hall=new Hall($("gl"),q.has("low")?!1:!!cfg.hi),hall.build(SONGS),await hall.load(v=>$("bar").firstChild.style.width=v*94+"%"),hall.size(innerWidth,innerHeight,dpr),safe("warm",()=>hall.warm(cfg.av)),hallOK=!0,document.body.classList.remove("poster")}catch(e){console.error(e),S.flat=hallBad=!0,toast("這台裝置無法顯示 3D，改用簡易模式",7e3),S.mode==="title"&&home2()}$("bar").hidden=!0})()}$("nick").value=cfg.name;$("nick").oninput=e=>{cfg.name=cleanName(e.target.value),save2()};invited&&(cfg.pub=0,cfg.room=invited);{let c=cleanCode(/[#&]p=([A-Z0-9-]{10,11})/i.exec(location.hash)?.[1]),y=ytId(/[#&]y=([\w-]{11})/.exec(location.hash)?.[1]);y&&touch2&&(S.pairY=y),c&&touch2&&(cfg.pair=c,cfg.role="phone",save2(),startPair(c,"phone"),setTimeout(()=>S.mode==="title"&&ytPanel(),300))}$("code").value=cfg.room;var codeOf=t=>{t=t.toUpperCase();let m=/(?:房號[：:\s]*|[#&]R=)([A-Z0-9-]{3,12})/.exec(t)||t.length>12&&/(?:^|[^A-Z0-9])([A-Z0-9]{8})(?![A-Z0-9])/.exec(t);return m?m[1]:t.replace(/[^A-Z0-9-]/g,"").slice(0,12)};$("code").onfocus=e=>e.target.select();$("code").oninput=e=>{if(e.isComposing)return;let v=codeOf(e.target.value);e.target.value=v,v.length>=3&&(cfg.room=v,save2())};$("code").onblur=e=>{e.target.value.length<3&&(e.target.value=cfg.room)};$("rpriv").onclick=()=>{cfg.pub=0,save2(),home2()};$("rpub").onclick=()=>{cfg.pub=1,save2(),home2()};$("cpy").onclick=invite;$("tpad").onclick=()=>{audioInit(),padPanel()};$("ystart").onclick=()=>{audioInit(),touch2||inClaude?ytPanel():obsPanel()};$("main").onclick=async()=>{if(audioInit(),track.on)return feeder()?obsPanel():go2(()=>{sit(freeCab()),goLive()});let ok=saved?await resume():await pick();saved=await remembered(),ok?enterPC():home2()};$("enter").onclick=()=>{S.flat=!1,go2()};$("flat").onclick=()=>{S.flat=!0,go2()};$("skip").onclick=async()=>{audioInit(),goLiveFromHome()};async function goLiveFromHome(){try{await capture(!1,S.noAudio)}catch(e){e.name!=="NotAllowedError"&&!S.noAudio&&(S.noAudio=!0,toast("抓不到聲音，再按一次會改成只傳畫面",7e3));return}let s=live.stream;go2(()=>{if(sit(freeCab()),S.cab<0)return stopLive();publish(),readStart(live.stream,"net"),toast(s.getAudioTracks().length?"開始直播，有聲音":"開始直播，沒有聲音"),live.onend=()=>{toast("直播結束"),ui2(1)},ui2(1)})}var dragN=0;for(let t of["dragenter","dragover","dragleave","drop"])addEventListener(t,async e=>{!okTrack()||S.mode==="play"||(e.preventDefault(),t==="dragenter"&&dragN++,t==="dragleave"&&dragN--,$("dropv").hidden=t==="drop"||dragN<=0,t==="drop"&&(dragN=0,audioInit(),await fromDrop(e)?(saved=await remembered(),enterPC()):toast("請拖曳「資料夾」，不是檔案或壓縮檔")))});document.addEventListener("visibilitychange",()=>{document.hidden||A.ctx?.resume()});addEventListener("contextmenu",e=>{e.target.closest("img,input")||e.preventDefault()});inClaude&&(document.querySelector("claude-share").hidden=!1);$("ver").textContent="版本 "+VER;home2();frame2();touch2||loadHall();window.__kh={get tb(){return tb},get kd(){return kd2},pad,padPanel,padReport,padOn,padView,tubeGo,trk,eyePanel,yp,ytTime,eyes,kplays,mashes,wear,wearEnd,wearSet,playFile,readStart,get rd(){return rd2},sim,D:D2,line,tapAt,goTo,walk,stick:(dx,dy)=>{joy=dx===null?null:{id:"test",x:0,y:0,ox:0,oy:0,mv:99,at:0,dx,dy}},get path(){return path},get joy(){return joy},pair,putYt,offYt,roam,talk,ytPanel,obsPanel,speak,ytAt,slow,snap,standAt,judge,S,net,live,cfg,A,chans,act,sit,start,watch,others,ptime,track,leave,get hall(){return hall},R:rec_exports,ui:ui2};
