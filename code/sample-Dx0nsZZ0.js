
import{t as e}from"./rolldown-runtime-7wO0g93q.js";import{A as t,E as n,O as r,S as i,T as a,_ as o,b as s,f as c,g as l,m as u,n as d,p as f,r as p,s as m,t as h,v as g,w as _,x as v}from"./places-BT_HeIBS.js";
var seed=()=>globalThis.__seed||0,
OX=40960,
RX=z=>OX+180*Math.sin(z/310+seed())+90*Math.sin(z/127+2*seed()),
base=z=>24+9*Math.sin(z/230+seed())+4*Math.sin(z/71+2*seed()),
H=(x,z)=>{let d=Math.max(0,Math.abs(x-RX(z))-12);return base(z)+d/(d+90)*(14+16*Math.sin(x/97+seed())*Math.sin(z/133)+8*Math.sin((x+z)/61))},
NB=1600,HW=8;
function y(px,pz){let l=new S(u),f={buildings:[0],shops:[0],areas:[0],lines:[0],points:[0]},
area=(kind,surface,pts)=>{l.add(`areas`,{kind,surface,layer:0,ring:l.count(`areaRings`)}),l.add(`areaRings`,{point:l.count(`areaPoints`)});for(let p of pts)l.add(`areaPoints`,{xz:p.map(E)})},
line=(kind,width,pts)=>{l.add(`lines`,{kind,sub:0,width:E(width),a:0,point:l.count(`linePoints`)});for(let p of pts)l.add(`linePoints`,{xz:p.map(E)})},
point=(kind,sub,x,z,yaw,a=0,b=0)=>l.add(`points`,{kind,sub,xz:[E(x),E(z)],yaw:Math.round(yaw/360*65536)&65535,a,b});
for(let bz=0;bz<8;bz++)for(let bx=0;bx<8;bx++){let col=px*8+bx,row=pz*8+bz,x0=col*128,z0=row*128,x1=x0+128,g=[];
for(let i=0;i<17;i++)for(let j=0;j<17;j++)g.push(E(H(x0+j*8,z0+i*8)));l.add(`terrain`,{y:g});
for(let i=0;i<16;i++){let za=z0+i*8,zb=za+8,ra=RX(za),rb=RX(zb),
quad=(kind,surface,l0,l1,r0,r1)=>{let a0=Math.max(x0,Math.min(x1,l0)),a1=Math.max(x0,Math.min(x1,l1)),c0=Math.max(x0,Math.min(x1,r0)),c1=Math.max(x0,Math.min(x1,r1));(c0-a0>.05||c1-a1>.05)&&area(kind,surface,[[a0,za],[a1,zb],[c1,zb],[c0,za]])};
quad(h.Lawn,_.Grass,x0,x0,ra-4.8,rb-4.8),quad(h.Path,_.Gravel,ra-4.8,rb-4.8,ra-3.5,rb-3.5),quad(h.Roadway,_.Asphalt,ra-3.5,rb-3.5,ra+3.5,rb+3.5),quad(h.Path,_.Gravel,ra+3.5,rb+3.5,ra+4.8,rb+4.8),quad(h.Lawn,_.Grass,ra+4.8,rb+4.8,x1,x1);
if(ra>=x0&&ra<x1){line(c.Lane,.12,[[ra,za+1],[(ra+rb)/2,za+4]]);for(let side of[-3.2,3.2])line(c.Edge,.1,[[ra+side,za],[rb+side,zb]]);
Math.sin(za/190+seed())>.55&&line(c.Fence,.1,[[ra-6,za],[rb-6,zb]])}}
let wood=N(col>>1,row>>1,seed()),kinds=wood<.34?[a.Pine,a.Pine,a.Oak]:wood<.67?[a.Maple,a.Oak,a.Elm]:[a.Linden,a.Cherry,a.Maple],count=30+Math.floor(N(col,row,5)*90);
for(let i=0;i<count;i++){let x=x0+N(col*64+i,row,1)*128,z=z0+N(col,row*64+i,2)*128,d=Math.abs(x-RX(z)),k=N(col+i,row-i,3);
if(d<9)continue;point(o.Tree,kinds[Math.floor(k*kinds.length)],x,z,k*360,Math.floor(800+N(i,col,row)*900),Math.floor(20+k*28))}
for(let i=0;i<14;i++){let z=z0+N(row,i,col)*128,x=RX(z)+(i%2?1:-1)*(5.6+N(i,row,7)*14);x>=x0&&x<x1&&point(i%5?o.Shrub:o.Rock,0,x,z,N(i,col,9)*360,Math.floor(60+N(col,i,11)*90),40)}
for(let k in f)f[k].push(l.count(k))}
let t=l.done();return{header:{kind:`pack`,px,pz,strings:l.strings,tables:{}},strings:l.strings,t,tiles:Object.fromEntries(Object.entries(f).map(([k,v])=>[k,Uint32Array.from(v)]))}}
function b(){let e=new S(p),name=`Forest road ${seed()}`,N0=-NB/2,N1=NB/2,at=z=>[E(RX(z)),E(H(RX(z),z)),E(z)];
for(let i=N0;i<=N1;i++){let z=i*128;e.add(`nodes`,{xz:[E(RX(z)),E(z)],y:E(H(RX(z),z)),flags:0,phase:0,axis:0})}
for(let i=0;i<NB;i++){let z=(N0+i)*128;e.add(`edges`,{from:i,to:i+1,name:e.text(`Route ${1+seed()%90}`),cls:g.Residential,flags:0,width:E(7),surface:_.Asphalt,traffic:25,foot:0,strip:e.count(`strips`),point:e.count(`edgePoints`)});
for(let[k,d,w,o]of[[v.Shoulder,0,1.3,-4.15],[v.Travel,-1,3.4,-1.75],[v.Travel,1,3.4,1.75],[v.Shoulder,0,1.3,4.15]])e.add(`strips`,{kind:k,dir:d,width:E(w),at:E(o)});
for(let k=0;k<=8;k++)e.add(`edgePoints`,{xyz:at(z+k*16)})}
e.add(`stations`,{xz:[E(RX(20)+6),E(20)],y:E(H(RX(20)+6,20)),yaw:0,name:e.text(`Trailhead`),capacity:15,docks:15,length:1250,flags:0,edge:0});
let X=HW*128,Z=NB/2*128,d=[[OX-X,-Z],[OX-X,Z],[OX+X,Z],[OX+X,-Z]];
e.add(`hoods`,{name:e.text(name),ring:0}),e.add(`hoodRings`,{point:0}),e.add(`coast`,{point:0});for(let t of d)e.add(`hoodPoints`,{xz:t.map(E)}),e.add(`coastPoints`,{xz:t.map(E)});
e.add(`places`,{xz:[E(OX),0],name:e.text(name),kind:l.Hood});
let cols=2*X/64+1,rows=2*Z/64+1;e.add(`relief`,{origin:[E(OX-X),E(-Z)],step:6400,cols,rows,y:0});for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)e.add(`reliefY`,{y:E(H(OX+j*64-X,i*64-Z))});
let packs={};for(let i=-100;i<100;i++)for(let j=39;j<41;j++)packs[`${j},${i}`]={file:``,bytes:0};
return{city:{strings:e.strings,t:e.done()},manifest:{version:1,origin:{lat:40.7233,lon:-74.0003,e:0,n:0,zone:18},city:{file:``,bytes:0},far:[],shore:[],packs,credits:[]}}}
var x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{t(),x={u8:Uint8Array,i8:Int8Array,u16:Uint16Array,i16:Int16Array,u32:Uint32Array,i32:Int32Array,string:Uint32Array,first:Uint32Array},S=class{strings=[``];rows={};schema;constructor(e){this.schema=e;for(let t in e)this.rows[t]=[]}text(e){let t=this.strings.indexOf(e);return t>=0?t:this.strings.push(e)-1}add(e,t){this.rows[e].push(t)}count(e){return this.rows[e].length}done(){let e={};for(let t in this.schema){let n=this.rows[t],r=e[t]={rows:n.length};for(let e in this.schema[t]){let i=this.schema[t][e];if(i===`tiles`)continue;let a=i.replace(`~`,``).split(/[*:]/)[0],o=n.flatMap(t=>t[e]??(i.includes(`*`)?Array(Number(i.split(`*`)[1])).fill(0):0));a===`first`&&o.push(this.rows[i.split(`:`)[1]].length),r[e]=new x[a](o)}}return e}},C=-32,w=32,T=(e,t)=>10+2.2*Math.sin(e/170+(globalThis.__seed||0))+1.6*Math.cos(t/210+(globalThis.__seed||0))+.002*t,E=e=>Math.round(e*100),D=64,O=[32,96],k=9,A=4.5,j=4,M=3.5,N=(e,t,n)=>{let r=Math.imul(e*73+t*179+n*283+11+(globalThis.__seed||0)*7919,2654435761);return r=Math.imul(r^r>>>15,2246822507),((r^r>>>13)>>>0)/4294967296}})))()}P();export{b as sampleCity,y as samplePack};