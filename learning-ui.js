function visualLesson(c){
  const items=VISUAL_LESSONS[c.id];
  const box=el('section','card visuals');
  box.append(el('h3','','Học chương qua sơ đồ'));
  const tabs=el('div','visual-tabs'), pane=el('div','visual-pane');
  function select(index){
    const item=items[index];
    [...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    pane.replaceChildren(el('h4','',item.title));
    const picture=el('img','visual-picture');
    picture.src='maps/'+item.file;
    picture.alt=item.nodes.map(([name,desc])=>name+' — '+desc).join('. ');
    pane.append(picture);
    const example=el('div','visual-example');
    example.append(el('strong','','Ví dụ và điểm dễ nhầm'),el('p','',item.example));
    pane.append(example);
    const link=el('a','text-btn','Mở ảnh để phóng to');
    link.href=picture.src;link.target='_blank';link.rel='noopener';
    pane.append(link);
    const pool=QUESTIONS.filter(q=>q.chapter===c.id&&q.map===index+1);
    if(pool.length){
      const action=el('div','actions');
      action.append(btn('Luyện ngay sơ đồ này','btn',()=>start([...pool])));
      pane.append(action);
    }
  }
  items.forEach((item,i)=>tabs.append(btn(item.title,'soft',()=>select(i))));
  const practice=btn('Thử một tình huống của chương','btn',()=>start(QUESTIONS.filter(q=>q.chapter===c.id)));box.append(tabs,pane,practice);select(0);return box;
}
function quizKeyboard(event){
  if(!document.querySelector('.quiz-card')||event.altKey||event.ctrlKey||event.metaKey||event.repeat)return;
  if(event.target.closest?.('input,textarea,select'))return;
  const key=event.key.toLowerCase();
  if(/^[a-d]$/.test(key)){const answer=document.querySelectorAll('.option')['abcd'.indexOf(key)];if(answer){event.preventDefault();answer.click()}}
  if(key==='h'){const hint=document.querySelector('#app details');if(hint)hint.open=!hint.open}
}
document.addEventListener('keydown',quizKeyboard);
function chapterLecture(chapter){
 const lecture=LECTURES[chapter.id];
 const box=el('article','card visuals lecture');
 const title=el('h2','',lecture.title);
 title.id='chapter-lecture';
 box.setAttribute('aria-labelledby',title.id);
 box.append(el('div','eyebrow','BÀI GIẢNG THEO CHƯƠNG'),title);
 const objective=el('section','lecture-goal');
 objective.append(el('h3','','Mục tiêu chương'),el('p','',lecture.sections[0].text));
 box.append(objective);
 const contents=el('nav','lecture-toc');
 contents.setAttribute('aria-label','Mục lục bài giảng');
 const blocks=el('div','lecture-units');
 lecture.units.forEach((unit,i)=>{
   const id='lecture-'+chapter.id+'-'+(i+1);
   const group=el('section','lecture-unit');
   group.id=id;
   const header=el('h3','',unit.title);
   header.tabIndex=-1;
   group.append(header);
   const jump=el('a','soft',unit.title);
   jump.href='#'+id;
   jump.addEventListener('click',e=>{e.preventDefault();header.focus({preventScroll:true});group.scrollIntoView({block:'start'})});
   contents.append(jump);
   for(const {heading,text} of unit.sections){
     const part=el('section','lecture-part');
     part.append(el('h4','',heading),el('p','',text));
     group.append(part);
   }
   blocks.append(group);
 });
 box.append(contents,blocks);
 const exercise=el('section','visual-example');
 const pool=QUESTIONS.filter(q=>q.chapter===chapter.id&&q.map).sort((a,b)=>a.map-b.map);
 exercise.append(el('h3','','Thực hành sau bài giảng'),el('p','',pool.length+' câu bám theo các nội dung vừa học. Sau mỗi câu, đọc lời giải và thử tự giải thích lại bằng lời của bạn.'),btn('Làm bài tập của chương','btn',()=>{start([...pool]);window.scrollTo(0,0)}));
 const worked=el('details','lecture-worked');
 worked.append(el('summary','','Xem một ví dụ có lời giải trước khi luyện'));
 const question=pool[0];
 worked.append(el('p','',question.question),el('strong','',question.options['ABCD'.indexOf(question.answer)]),el('p','',question.explain));
 box.append(worked,exercise);
 return box;
}
