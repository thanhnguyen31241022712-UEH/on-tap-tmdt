const fs=require('node:fs');
const rows=fs.readFileSync('visual-bank.txt','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);
const entries={};const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const row of rows){
 const [id,title,chain,example]=row.split('|');
 const nodes=chain.split(';').map(x=>x.split(/:(.*)/s).slice(0,2));
 const group=entries[id]??=[];const file=id+'-'+(group.length+1)+'.svg';
 group.push({title,nodes,example,file});
 const height=40+nodes.length*78;
 const content=nodes.map(([name,desc],i)=>{
   const y=15+78*i;
   return '<rect x="20" y="'+y+'" width="720" height="64" rx="14" fill="'+(i%2?'#eef2ff':'#f4f2ff')+'"/><circle cx="48" cy="'+(y+32)+'" r="14" fill="#5848be"/><text x="48" y="'+(y+37)+'" text-anchor="middle" fill="white" font-size="13">'+(i+1)+'</text><text x="75" y="'+(y+25)+'" fill="#282052" font-size="18" font-weight="700">'+esc(name)+'</text><text x="75" y="'+(y+48)+'" fill="#434969" font-size="15">'+esc(desc)+'</text>'+(i<nodes.length-1?'<path d="M48 '+(y+64)+'v11m-4-4 4 4 4-4" stroke="#6659ba" stroke-width="2" fill="none"/>':'');
 }).join('');
 fs.writeFileSync('maps/'+file,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 '+height+'" font-family="Arial,sans-serif">'+content+'</svg>');
}
fs.writeFileSync('visual-data.js','window.VISUAL_LESSONS = '+JSON.stringify(entries,null,2));
console.log(rows.length+' visual lessons');
