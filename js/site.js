/* Vídeos: <div class="video" data-id="ID_DE_YOUTUBE" data-titulo="..."> */
document.querySelectorAll('.video').forEach(v=>{
  const id=(v.dataset.id||'').trim();
  if(!id){v.innerHTML='<div class="sin-video">🎬 Vídeo próximamente</div>';return;}
  v.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${v.dataset.titulo||'Vídeo'}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  const p=document.createElement('p');p.className='enlace-video';
  p.innerHTML=`¿No se ve el vídeo? <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Ábrelo en YouTube</a>`;
  v.after(p);
});

/* Infografías con zoom */
const visor=document.getElementById('visor');
document.querySelectorAll('[data-zoom]').forEach(b=>{
  const img=b.querySelector('img');
  img.addEventListener('error',()=>{b.classList.add('vacia');b.disabled=true;b.textContent='🖼️ Infografía próximamente';});
  b.addEventListener('click',()=>{visor.querySelector('img').src=img.src;visor.querySelector('img').alt=img.alt;visor.showModal();});
});
if(visor){visor.querySelector('[data-cerrar]').onclick=()=>visor.close();visor.addEventListener('click',e=>{if(e.target===visor)visor.close();});}

/* Progreso (solo en el navegador del alumno, sin datos personales) */
const K=n=>'tec2eso:bloque'+n;
const chk=document.getElementById('hecho');
if(chk){try{chk.checked=localStorage.getItem(K(chk.dataset.n))==='1';}catch(e){}
  chk.addEventListener('change',()=>{try{localStorage.setItem(K(chk.dataset.n),chk.checked?'1':'0');}catch(e){}});}
document.querySelectorAll('[data-bloque]').forEach(a=>{try{if(localStorage.getItem(K(a.dataset.bloque))==='1')a.classList.add('hecho');}catch(e){}});

/* Altura automática del iframe de la app */
addEventListener('message',e=>{
  if(e.origin!==location.origin||!e.data||e.data.tipo!=='altura')return;
  document.querySelectorAll('iframe.app-marco').forEach(f=>{if(f.contentWindow===e.source)f.style.height=(e.data.h+20)+'px';});
});
