import {el,button,t,announce} from './runtime.js';
export function projectControls(session) {
  const d=el('dialog',{class:'scene-preferences'});
  d.append(el('div',{class:'actions'},
    el('h2',{},t('Progress & preferences','İlerleme ve tercihler')),
    button(t('Close','Kapat'),()=>{d.close();d.remove();})
  ));
  const input=el('input',{type:'file',accept:'.json,application/json',onChange:async e=>{
    const f=e.target.files[0];if(!f)return;
    try {
      if(f.size>3_000_000)throw Error('size');
      session.import(JSON.parse(await f.text()));location.reload();
    } catch {
      announce(t('This save cannot be imported. Current progress is retained.','Bu kayıt içe aktarılamıyor. Mevcut ilerleme korunuyor.'));
    }
  }});
  d.append(el('div',{class:'actions'},
    button(t('Save now','Şimdi kaydet'),()=>announce(session.save()?t('Progress saved.','İlerleme kaydedildi.'):t('Storage unavailable; export a backup.','Kayıt kullanılamıyor; yedek dışa aktar.'))),
    button(t('Export progress','İlerlemeyi dışa aktar'),()=>session.export())
  ),el('label',{},t('Import project','Projeyi içe aktar'),input));
  document.body.append(d);d.showModal();return d;
}
