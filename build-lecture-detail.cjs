const fs=require('node:fs');
const file='lecture-data.js';
const vm=require('node:vm');
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx);
const lectures=ctx.window.LECTURES;
let chapter, group, section;
for(const line of fs.readFileSync('lecture-detail.txt','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/)){
 if(line.startsWith('@')){
  chapter=lectures[line.slice(1)];
  chapter.units=[];
 }else if(line.startsWith('# ')){
  group={title:line.slice(2),sections:[]};chapter.units.push(group);
 }else if(line.startsWith('## ')){
  section={heading:line.slice(3),text:''};group.sections.push(section);
 }else section.text+=(section.text?'\n':'')+line;
}
for(const lecture of Object.values(lectures))if(!lecture.units?.length||lecture.units.some(u=>u.sections.some(s=>!s.text)))throw Error(lecture.title);
fs.writeFileSync(file,'window.LECTURES='+JSON.stringify(lectures,null,2)+';');
