import{s as v}from"./pattern-bpyLPwhN.js";const c={width:210,height:297,left:10,top:18,tileWidth:190,tileHeight:250,overlap:10},u=72/25.4,p=t=>String(Number(t.toFixed(6)));function M(t,i){const e=Math.max(1,Math.ceil((t-c.overlap)/(c.tileWidth-c.overlap))),r=Math.max(1,Math.ceil((i-c.overlap)/(c.tileHeight-c.overlap))),s=Array.from({length:r*e},(l,a)=>{const $=Math.floor(a/e),g=a%e,n=g*(c.tileWidth-c.overlap),f=$*(c.tileHeight-c.overlap);return{row:$,col:g,x:n,y:f,width:Math.min(c.tileWidth,t-n),height:Math.min(c.tileHeight,i-f)}});return{rows:r,cols:e,tiles:s}}const h=(t,i)=>`${p(t)} ${p(i)}`,d=(t,i,e,r)=>`${h(t,i)} m ${h(e,r)} l S
`,P=(t,i,e,r)=>`${h(t,i)} ${h(e,r)} re`;function R(t,i,e){const r=e*.5522847498307936;return`${h(t+e,i)} m ${h(t+e,i+r)} ${h(t+r,i+e)} ${h(t,i+e)} c ${h(t-r,i+e)} ${h(t-e,i+r)} ${h(t-e,i)} c ${h(t-e,i-r)} ${h(t-r,i-e)} ${h(t,i-e)} c ${h(t+r,i-e)} ${h(t+e,i-r)} ${h(t+e,i)} c h f
`}function m(t,i,e,r=9){const s=e.replace(/[\\()]/g,l=>"\\"+l);return`BT /F1 ${r} Tf 1 0 0 1 ${h(t*u,(c.height-i)*u)} Tm (${s}) Tj ET
`}function F(t,i,e,r){const{left:s,top:l,overlap:a}=c,$=s+e.width,g=l+e.height;let n=`q ${p(u)} 0 0 ${p(-u)} 0 ${p(c.height*u)} cm
0 G 0 g 0.15 w
q ${P(s,l,e.width,e.height)} W n
`;n+=`0.5 G 0.2 w ${P(s-e.x+.1,l-e.y+.1,t.width-.2,t.length-.2)} S
0 G
`;for(const o of t.holes)o.x+o.r<e.x||o.y+o.r<e.y||o.x-o.r>e.x+e.width||o.y-o.r>e.y+e.height||(n+=R(s+o.x-e.x,l+o.y-e.y,o.r));n+=`Q
0 G 0.15 w
`;for(const o of[s,$])for(const w of[l,g])n+=d(o,w-(w===l?3:0),o,w+(w===g?3:0)),n+=d(o-(o===s?3:0),w,o+(o===$?3:0),w);const f=o=>d(o,l-4,o,l-1)+d(o,g+1,o,g+4),T=o=>d(s-4,o,s-1,o)+d($+1,o,$+4,o);e.col>0&&(n+=f(s+a/2)),e.col+1<i.cols&&(n+=f($-a/2)),e.row>0&&(n+=T(l+a/2)),e.row+1<i.rows&&(n+=T(g-a/2)),n+=d(10,281,110,281);for(let o=0;o<=10;o++)n+=d(10+o*10,281,10+o*10,281-(o%5===0?3:2));return n+=`Q
0 g
`,n+=m(10,9,`PUNCHCARD GUIDE | A4 | page ${r+1}/${i.tiles.length} | row ${e.row+1}/${i.rows}, col ${e.col+1}/${i.cols}`,10),n+=m(10,13,`Card ${p(t.width)} x ${p(t.length)} mm | tile origin ${p(e.x)}, ${p(e.y)} mm | 10 mm overlap`),n+=m(10,286,"0"),n+=m(56,286,"50"),n+=m(103,286,"100 mm"),n+=m(121,281,"Print ACTUAL SIZE / 100% (no Fit)."),n+=m(121,286,"Measure ruler before punching."),n+=m(10,291,"GUIDE ONLY: transport holes, card joining and feed direction NOT defined.",8),n}function b(t,i){const e=v(t,i);if(!e)return null;const r=M(e.width,e.length),s=[],l=r.tiles.map((n,f)=>4+f*2);s.push("<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>"),s.push(`<< /Type /Pages /Count ${l.length} /Kids [${l.map(n=>n+" 0 R").join(" ")}] >>`),s.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"),r.tiles.forEach((n,f)=>{const T=F(e,r,n,f);s.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${h(c.width*u,c.height*u)}] /Resources << /Font << /F1 3 0 R >> >> /Contents ${l[f]+1} 0 R >>`),s.push(`<< /Length ${T.length} >>
stream
${T}endstream`)});let a=`%PDF-1.6
`,$=[0];s.forEach((n,f)=>{$.push(a.length),a+=`${f+1} 0 obj
${n}
endobj
`});const g=a.length;a+=`xref
0 ${$.length}
0000000000 65535 f 
`;for(const n of $.slice(1))a+=`${String(n).padStart(10,"0")} 00000 n 
`;return a+`trailer
<< /Size ${$.length} /Root 1 0 R >>
startxref
${g}
%%EOF
`}export{M as a,b as p};
