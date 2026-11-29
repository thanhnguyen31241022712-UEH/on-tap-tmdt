const fs=require('node:fs');
const lectures={};let current;
for(const line of fs.readFileSync('lecture-bank.txt','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/)){
 const [heading,text]=line.split('|');
 if(/^(web|html|css|js|front|mvc|node|php|extra)$/.test(heading)){
   current=lectures[heading]={title:text,sections:[]};
 }else current.sections.push({heading,text});
}
fs.writeFileSync('lecture-data.js','window.LECTURES='+JSON.stringify(lectures,null,2)+';');
