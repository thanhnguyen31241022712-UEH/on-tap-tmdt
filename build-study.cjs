const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const chapters = fs.readFileSync(path.join(root,'study-bank.txt'),'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).reduce((out,line)=>{
  if(!line.includes('|')) out.push({topic:line, concepts:[]});
  else out.at(-1).concepts.push(line.split('|'));
  return out;
}, []);
let id = 257;
const bank = [];
for (const {topic,concepts} of chapters) {
  for(const level of ['Nhận diện','Hiểu qua ví dụ']) {
    concepts.forEach(([term,definition,example],index)=>{
      const field = level==='Nhận diện'?1:0;
      const distractors=[1,3,5].map(offset=>concepts[(index+offset)%concepts.length][field]);
      const options=[field===1?definition:term,...distractors];
      const answerIndex=(id+Math.floor(index/3))%4;
      options.splice(answerIndex,0,options.shift());
      bank.push({id:id++,topic,question:field===1?'Vai trò của '+term+' là gì?':'Khái niệm nào phù hợp với mô tả sau? '+definition+'.', options,answer:'ABCD'[answerIndex],explain:term+' — '+definition+'. '+example,authored:true,study:true,level,hint:field===1?example:'Hãy xác định vai trò được mô tả, rồi loại các lựa chọn thuộc bước xử lý khác.'});
    });
  }
}
fs.writeFileSync(path.join(root,'guided-questions.js'),'window.QUESTIONS.push(...'+JSON.stringify(bank,null,2)+');\n');
console.log(bank.length);

