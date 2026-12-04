// Viewport-only enhancement. The existing puzzle, records and save keys remain intact.
document.addEventListener('DOMContentLoaded',()=>{
  const text=(en,tr)=>document.documentElement.lang==='tr'?tr:en;
  const main=document.querySelector('main'),header=document.querySelector('header'),layout=document.querySelector('.layout'),panel=layout.querySelector('section'),board=document.getElementById('board');
  const makeButton=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);return b;};
  const dialog=(title)=>{const d=document.createElement('dialog'),head=document.createElement('div'),h=document.createElement('h2');d.className='viewport-dialog';head.className='dialog-heading';h.textContent=title;head.append(h,makeButton(text('Close','Kapat'),()=>d.close()));d.append(head);document.body.append(d);d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});return d;};
  const help=dialog(text('Rules & personal records','Kurallar ve kişisel rekorlar')),settings=dialog(text('Saved sessions & preferences','Kayıtlı oturumlar ve tercihler'));
  const intro=main.querySelector(':scope>p'),about=main.querySelector(':scope>section'),aside=layout.querySelector('aside'),session=main.querySelector('.katovia-session'),oldHeaderControls=header.lastElementChild;
  if(intro)help.append(intro);if(aside)help.append(aside);if(about)help.append(about);if(session)settings.append(session);if(oldHeaderControls)settings.append(oldHeaderControls);
  main.querySelector('.eyebrow')?.remove();const title=document.createElement('div');title.className='compact-title';title.append(header.querySelector('.brand'),main.querySelector('h1'));header.append(title);
  const buttons=document.createElement('div');buttons.className='header-tools';const helpButton=makeButton(text('Help','Yardım'),()=>help.showModal()),settingsButton=makeButton(text('Settings','Ayarlar'),()=>settings.showModal());buttons.append(helpButton,settingsButton);header.append(buttons);
  const stage=document.createElement('div');stage.className='board-stage';board.before(stage);stage.append(board);
  const resize=()=>{const r=stage.getBoundingClientRect();board.style.width=Math.max(0,Math.floor(Math.min(r.width,r.height)))+'px';};new ResizeObserver(resize).observe(stage);window.addEventListener('resize',resize);document.addEventListener('fullscreenchange',resize);resize();
  new MutationObserver(()=>{helpButton.textContent=text('Help','Yardım');settingsButton.textContent=text('Settings','Ayarlar');}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
});
