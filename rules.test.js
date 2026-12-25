const L=require('./rules.js'),A=require('assert');
A.equal(L.RING.length,52);A.equal(new Set(L.RING.map(String)).size,52);
for(let i=0;i<52;i++){const[a,b]=L.RING[i],[c,d]=L.RING[(i+1)%52];A(Math.max(Math.abs(a-c),Math.abs(b-d))===1,'gap '+i)}
for(let s=0;s<4;s++){const[a,b]=L.cell(s,0,50),[c,d]=L.cell(s,0,51);A.equal(Math.abs(a-c)+Math.abs(b-d),1);console.log(s,'start',L.cell(s,0,0),'last',L.cell(s,0,50),'lane',L.cell(s,0,51),'->',L.cell(s,0,55),'yard',L.cell(s,0,-1))}
const g=L.fresh([0,2]);A.equal(L.roll(g,5),'none');A.equal(L.roll(g,6),'move');let r=L.move(g,0);A(r.again&&g.turn===0);
// तीन छक्के
let h=L.fresh([0,1]);L.roll(h,6);L.move(h,0);L.roll(h,6);L.move(h,1);A.equal(L.roll(h,6),'three');
// काटना, जोड़ी, सुरक्षित
h=L.fresh([0,1]);h.t[0]=[14+0,-1,-1,-1];h.t[1]=[4,-1,-1,-1];h.die=3;A.deepEqual(L.hits(h,0,17),[[1,0]]);r=L.move(h,0);A(r.cut.length===1&&h.t[1][0]===-1&&r.again);
h.t[0]=[14,-1,-1,-1];h.t[1]=[4,4,-1,-1];A.deepEqual(L.hits(h,0,17),[]);h.t[1]=[8,-1,-1,-1];A.deepEqual(L.hits(h,0,21),[]);
A.equal(L.target(53,4),null);A.equal(L.target(53,3),56);
// पूरे मैच
const st={};for(const n of[2,3,4]){const W={},T=[];for(let k=0;k<3000;k++){const G=L.fresh(n===2?[0,2]:n===3?[0,1,2]:[0,1,2,3]);let q=0;while(L.left(G).length>1){A(++q<6000,'loop');const x=L.roll(G,L.dice(G));if(x==='move'){const b=JSON.stringify(G.t),m=L.move(G,L.think(G));A(m.to>m.from)}else L.pass(G);for(const s of G.seats)A(G.t[s].every(p=>p>=-1&&p<=56))}W[G.rank[0]]=(W[G.rank[0]]||0)+1;T.push(G.rolls)}T.sort((a,b)=>a-b);st[n]={wins:W,medianRolls:T[1500],p90:T[2700]}}
console.log(JSON.stringify(st));
// सोचने वाला बनाम यूँ ही चलने वाला
let w=0;for(let k=0;k<2000;k++){const G=L.fresh([0,2]);while(!G.rank.length){const x=L.roll(G,L.dice(G));if(x==='move'){const M=L.moves(G);L.move(G,G.turn===0?L.think(G):M[Math.floor(Math.random()*M.length)])}else L.pass(G)}if(G.rank[0]===0)w++}console.log('think beats random',w/2000);

// फँसे हुए को छक्का: 30%, और कभी 8 से ज़्यादा इंतज़ार नहीं; बाक़ी समय बराबर
{let six=0,n=0,mx=0;for(let k=0;k<40000;k++){const g=L.fresh([0,1]);let w=0;for(;;){w++;n++;if(L.dice(g)===6){six++;break}}mx=Math.max(mx,w)}const f=[0,0,0,0,0,0,0],g=L.fresh([0,1]);g.t[0]=[5,-1,-1,-1];for(let k=0;k<600000;k++)f[L.dice(g)]++;console.log('stuck: six per roll',(six/n).toFixed(3),'longest wait',mx,'| normal',f.slice(1).map(x=>(x/6000).toFixed(1)+'%').join(' '));A(mx===8);
 let m=0;for(let k=0;k<4000;k++){const g=L.fresh([0,1]);let w=0;while(1+Math.floor(Math.random()*6)!==6)w++;m=Math.max(m,w)}console.log('old way, longest of 4000 starts',m)}
