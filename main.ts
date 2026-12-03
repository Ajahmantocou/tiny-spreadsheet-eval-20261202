// minified entry v2
import{mkdirSync as A,readdirSync as E,readFileSync as K,writeFileSync as S}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const[D,V,R,N,Q,U,C]='#DIV/0!|#VALUE!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|').map(e=>({e}));
const j=v=>v&&v.e;
const TF={TRUE:true,FALSE:false},J=v=>typeof v=='boolean';
const dy=(y,m,d)=>{y-=m<=2;const e=y/400|0,o=y-e*400;return e*146097+o*365+(o/4|0)-(o/100|0)+((153*(m+(m>2?-3:9))+2)/5|0)+d-1-719468};
const cv=z=>{z+=719468;const e=z/146097|0,d=z-e*146097,o=((d-(d/1460|0)+(d/36524|0)-(d/146096|0))/365|0),y=d-(365*o+(o/4|0)-(o/100|0)),p=(5*y+2)/153|0,m=p+(p<10?3:-9);return[o+e*400+(m<=2),m,y-((153*p+2)/5|0)+1]};
const NT=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
function P(s){const t=[];let m,i=0;for(T.lastIndex=0;T.lastIndex<s.length&&(m=T.exec(s));)t.push(m);
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replace(/""/g,'"')];
if(e[3]){const[a,c]=e[3].replace(/\$/g,'').split(':').map(x=>[x.charCodeAt(0)&31,+x.slice(1)]),q=c||a;return a===q?['r',a[0],a[1]]:['g',Math.min(a[0],q[0]),Math.min(a[1],q[1]),Math.max(a[0],q[0]),Math.max(a[1],q[1])]}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(k());i++;return['f',w,a]}return TF[w]===undefined?['m',w]:['l',TF[w]]}
const r=k();i++;return r};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:p();
let k=()=>{let a=u();for(;o('%');i++)a=['n','%',a];return a};for(const x of['^','*/','+-','&',['=','<>','<','>','<=','>=']])k=b(k,x);
return k()}
function wb(text){const M=new Map(),L=[],G=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)&31,r=+ref.slice(1),x={c,r};
if(s[0]=='='){x.a=P(s.slice(1));x.f=1;L.push(ref);G.push(x)}
else x.v=s[0]=="'"?s.slice(1):TF[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M.set(r*32+c,x)}
const W=(n,S,H)=>{const k=n[0],c=n[2];if(k=='r')S.push(n);else if(k=='g')H.push(n);else if(k=='n')W(c,S,H);else if(k=='b'){W(c,S,H);W(n[3],S,H)}else if(k=='f')for(const a of c)W(a,S,H)};
const d=new Map();
for(const f of G){const S=[],H=[];W(f.a,S,H);const o=new Set();for(const n of S){const x=M.get(n[2]*32+n[1]);if(x&&x.f)o.add(x)}for(const q of H)for(const x of G)if(x.c>=q[1]&&x.c<=q[3]&&x.r>=q[2]&&x.r<=q[4])o.add(x);d.set(f,o)}
const Y=new Set();
for(const f of G){const s=new Set([f]),q=[...d.get(f)];while(q.length){const w=q.pop();if(w===f){Y.add(f);break}s.has(w)||(s.add(w),q.push(...d.get(w)))}}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(x.f){if(Y.has(x))return C;if(!('v' in x))x.v=e(x.a)??0;return x.v}return x.v};
const u=v=>{if(v===+v)return v;if(v==null)return 0;if(j(v))return v;if(J(v))return v?1:0;const m=NT.exec(v.trim());return!m?V:m[2]?+m[1]/100:+m[1]};
const w=v=>{if(v&&v.slice)return v;if(v==null)return'';if(j(v))return v;if(J(v))return v?'TRUE':'FALSE';return!v?'0':''+ +v.toPrecision(15)};
const b=v=>{if(J(v))return v;if(j(v))return v;if(v==null)return false;if(v===+v)return v!==0;return TF[v.toUpperCase()]??V};
const k=v=>v===+v?0:v.slice?1:2;
const o=(a,b)=>{if(a==null)a=b===+b?0:b&&b.slice?'':!1;if(b==null)b=a===+a?0:a&&a.slice?'':!1;const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const f=x=>isFinite(x)?x:U;
const r=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const a=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const l=(v,L,t)=>{let f=-1;for(let i=0;i<L.length;i++){const x=L[i];if(x==null||j(x)||k(x)!==k(v))continue;const z=o(x,v);if(t===0){if(z===0)return i}else if(t===1?z<=0:z>=0)f=i;else break}return f};
const Z=x=>{const v=u(e(x));return j(v)?v:Math.trunc(v)};
const h=(A,l)=>{if(A.length<1||A.length>2)return V;const t=w(e(A[0]));if(j(t))return t;const n=A.length===2?Z(A[1]):1;if(j(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const p=(A,k)=>{if(A.length!==1)return V;let n=Z(A[0]);if(j(n))return n;return n<61||n>2958465?U:cv(n-25569)[k]};
const ag=(A,f)=>{const o=[];for(const x of A){const q=r(x);if(q){for(const v of a(q)){if(j(v))return v;v===+v&&o.push(v)}}else{const v=u(e(x));if(j(v))return v;o.push(v)}}return f(o)};
const F={
SUM:A=>ag(A,x=>f(x.reduce((a,v)=>a+v,0))),
AVERAGE:A=>ag(A,x=>x.length?f(x.reduce((a,v)=>a+v,0)/x.length):D),
MIN:A=>ag(A,x=>x.reduce((a,v)=>v<a?v:a,x[0]??0)),
MAX:A=>ag(A,x=>x.reduce((a,v)=>v>a?v:a,x[0]??0)),
COUNT:A=>{let n=0;for(const x of A){const q=r(x);if(q){for(const v of a(q))n+=v===+v}else{const v=e(x);n+=v===+v||J(v)||v&&v.slice&&!j(u(v))}}return n},
IF:A=>{if(A.length<2||A.length>3)return V;const c=b(e(A[0]));if(j(c))return c;return c?e(A[1]):A.length===3?e(A[2]):false},
VLOOKUP:A=>{if(A.length<3||A.length>4)return V;const v=e(A[0]);if(j(v))return v;if(v==null)return Q;const q=r(A[1]);if(!q)return V;const col=Z(A[2]);if(j(col))return col;const ap=A.length===4?b(e(A[3])):true;if(j(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=l(v,a([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return Q;return g(q[0]+col-1,q[1]+k)},
INDEX:A=>{if(A.length<2||A.length>3)return V;const q=r(A[0]);if(!q)return V;let row=Z(A[1]);if(j(row))return row;let col=1;if(A.length===3){col=Z(A[2]);if(j(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return g(q[0]+col-1,q[1]+row-1)},
MATCH:A=>{if(A.length<2||A.length>3)return V;const v=e(A[0]);if(j(v))return v;if(v==null)return Q;const q=r(A[1]);if(!q)return V;let t=1;if(A.length===3){t=Z(A[2]);if(j(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return Q;const k=l(v,a(q),t);return k<0?Q:k+1},
CONCAT:A=>{let s='';for(const x of A){const q=r(x);for(const v of q?a(q):[e(x)]){const t=w(v);if(j(t))return t;s+=t}}return s},
LEFT:A=>h(A,1),RIGHT:A=>h(A,0),
LEN:A=>{if(A.length!==1)return V;const t=w(e(A[0]));return j(t)?t:t.length},
DATE:A=>{if(A.length!==3)return V;const p=A.map(Z);for(const v of p)if(j(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const mo=y*12+(m-1),yy=mo/12|0;const n=dy(yy,mo-yy*12+1,1)+(d-1)+25569;return n<61||n>2958465?U:n},
YEAR:A=>p(A,0),MONTH:A=>p(A,1),DAY:A=>p(A,2)};
function e(n){const k=n[0];if(k=='n'){const v=e(n[2]),x=n[1]=='+'?v:u(v);if(j(x))return x;return n[1]=='+'?v:n[1]=='%'?x/100:-x||0}
if(k=='f')return F[n[1]]?F[n[1]](n[2]):N;if(k=='b')return B(n[1],e(n[2]),e(n[3]));return k=='l'?n[1]:k=='r'?g(n[1],n[2]):k=='g'?V:N}
function B(op,a,b){if(op=='&'){const s=w(a);if(j(s))return s;const t=w(b);return j(t)?t:s+t}
if('=<>'.includes(op[0])){if(j(a))return a;if(j(b))return b;const z=o(a,b);return op=='='?z===0:op=='<>'?z!==0:op=='<'?z<0:op=='>'?z>0:op=='<='?z<=0:z>=0}
const x=u(a);if(j(x))return x;const y=u(b);if(j(y))return y;
if(op=='/')return y===0?D:f(x/y);if(op!='^')return f(op=='+'?x+y:op=='-'?x-y:x*y);
if(!x&&!y)return U;if(!x&&y<0)return D;const p=x**y;return p!=p?U:f(p)}
const m=v=>j(v)?v.e:v&&v.slice?JSON.stringify(v):v===+v?''+v:v==null?'0':v?'TRUE':'FALSE';
let z='';for(const ref of L){const c=ref.charCodeAt(0)&31,r=+ref.slice(1);z+=ref+'\t'+m(g(c,r))+'\n'}return z}
for(const id of E(I)){const d=O+'/'+id;A(d,{recursive:true});S(d+'/values.txt',wb(K(I+'/'+id+'/workbook.txt','utf8')))}
