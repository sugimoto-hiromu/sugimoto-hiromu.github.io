'use strict';
const choices = Array.from(document.querySelectorAll('[data-shot]'));
const devices = Array.from(document.querySelectorAll('[data-device]'));
const shot = document.querySelector('#shot');
const caption = document.querySelector('#caption');
const enlarge = document.querySelector('#enlarge');
const modal = document.querySelector('dialog');
const full = document.querySelector('#large');
const mobile = document.createElement('div');
mobile.className = 'mobilecopy';
mobile.setAttribute('aria-live','polite');
mobile.append(document.createElement('h3'),document.createElement('p'));
document.querySelector('.choices').after(mobile);
let scene = choices[0], device = devices[0];
function update() {
  for (const item of [...choices,...devices]) {
    item.setAttribute('aria-pressed',String(item===scene || item===device));
  }
  mobile.firstChild.textContent = scene.querySelector('b').textContent;
  mobile.lastChild.textContent = scene.querySelector('.desc').textContent;
  const label = scene.querySelector('span').textContent + '・' + device.textContent + '版';
  const path = 'images/' + device.dataset.device + '-' + scene.dataset.shot + '.png';
  caption.textContent = label;
  enlarge.href = path;
  enlarge.setAttribute('aria-label', label + 'を拡大する');
  shot.alt = label + 'の画面例';
  shot.width = device.dataset.device === 'ipad' ? 900 : 510;
  shot.height = device.dataset.device === 'ipad' ? 1200 : 1108;
  shot.src = path.replace('.png', '.webp');
}
choices.forEach(item=>item.addEventListener('click',()=>{scene=item;update()}));
devices.forEach(item=>item.addEventListener('click',()=>{device=item;update()}));
update();
enlarge.addEventListener('click',event=>{
  if(typeof modal.showModal!=='function'|| event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  full.src = enlarge.href;
  full.alt = shot.alt;
  full.classList.toggle('mobile',device.dataset.device==='iphone');
  document.querySelector('#viewname').textContent=caption.textContent;
  modal.showModal();
  modal.querySelector('.full').scrollTop = 0;
});
document.querySelector('#close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
