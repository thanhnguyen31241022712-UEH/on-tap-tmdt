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
 for(const {heading,text} of lecture.sections){
   const part=el('section','lecture-part');
   part.append(el('h3','',heading),el('p','',text));
   box.append(part);
 }
 const exercise=el('section','visual-example');
 const pool=QUESTIONS.filter(q=>q.chapter===chapter.id&&q.map).sort((a,b)=>a.map-b.map);
 exercise.append(el('h3','','Thực hành sau bài giảng'),el('p','',pool.length+' câu bám theo các nội dung vừa học. Sau mỗi câu, đọc lời giải và thử tự giải thích lại bằng lời của bạn.'),btn('Làm bài tập của chương','btn',()=>{start([...pool]);window.scrollTo(0,0)}));
 box.append(exercise);
 return box;
}
