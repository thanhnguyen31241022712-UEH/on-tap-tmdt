const fs=require('node:fs');
const topics={web:'Tổng quan Web',html:'HTML',css:'CSS',js:'JavaScript',front:'Frontend nâng cao',mvc:'ASP.NET MVC',node:'Node.js',php:'PHP',extra:'React'};
const bank=fs.readFileSync('application-bank.txt','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).map((row,i)=>{
 const [chapter,map,question,correct,...rest]=row.split('|');
 const explain=rest.pop();
 const pos=[1,3,0,2,2,0,3,1][i%8];
 rest.splice(pos,0,correct);
 return {id:458+i,chapter,map:Number(map),topic:topics[chapter],question,explain,options:rest,answer:'ABCD'[pos],authored:true,study:true,level:'Vận dụng',hint:'Lần theo từng bước trong tình huống. Xác định dữ liệu đầu vào, quy tắc áp dụng và kết quả trước khi chọn.'};
});
fs.writeFileSync('application-questions.js','window.QUESTIONS.push(...'+JSON.stringify(bank,null,2)+');');
const h=fs.readFileSync('index.html','utf8').replace('<script src="scenarios.js"></script>','<script src="scenarios.js"></script><script src="application-questions.js"></script>');
if(!fs.readFileSync('index.html','utf8').includes('application-questions.js'))fs.writeFileSync('index.html',h);
let ui=fs.readFileSync('learning-ui.js','utf8').replace('pane.append(link);',`pane.append(link);
    const pool=QUESTIONS.filter(q=>q.chapter===c.id&&q.map===index+1);
    if(pool.length){
      const action=el('div','actions');
      action.append(btn('Luyện ngay sơ đồ này','btn',()=>start([...pool])));
      pane.append(action);
    }`);
if(!fs.readFileSync('learning-ui.js','utf8').includes('const pool=QUESTIONS.filter(q=>q.chapter===c.id'))fs.writeFileSync('learning-ui.js',ui);
const p='app.js';
let s=fs.readFileSync(p,'utf8').replace('...qfor(c).filter(q=>q.study),...qfor(c).filter(q=>q.authored&&!q.study)','...qfor(c).filter(q=>q.study&&!q.chapter),...qfor(c).filter(q=>q.authored&&!q.study),...qfor(c).filter(q=>q.chapter)');
fs.writeFileSync(p,s);
console.log(bank.length);

