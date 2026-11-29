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
