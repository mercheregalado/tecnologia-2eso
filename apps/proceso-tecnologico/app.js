const $=s=>document.querySelector(s);
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const opv=o=>Array.isArray(o)?o[0]:o, opt=o=>Array.isArray(o)?o[0]+" · "+o[1]:o;
const lista=x=>Array.isArray(x)?x:[x];
let cur=0,est={};
try{est=JSON.parse(localStorage.getItem("tec2eso:b1:est")||"{}")}catch(e){}
function guardar(){try{localStorage.setItem("tec2eso:b1:est",JSON.stringify(est));
  if(ACTS.every((a,i)=>est[i]==="ok"))localStorage.setItem("tec2eso:bloque1","1");}catch(e){}}

function pasos(){$("#pasos").innerHTML=ACTS.map((a,i)=>`<button class="paso ${est[i]||""} ${i===cur?"sel":""}" data-i="${i}" aria-label="Actividad ${i+1}">${est[i]==="ok"?"✔":i+1}</button>`).join("")}
$("#pasos").onclick=e=>{const b=e.target.closest(".paso");if(b){cur=+b.dataset.i;pintar()}};

function parte(p,j){
  if(p.tipo==="huecos")return `<div class="bloque"><p class="et">${p.et}</p><p class="cloze">${p.texto.replace(/\{(\d)\}/g,(m,i)=>`<input type="text" class="hueco" id="h${j}_${i}" aria-label="Hueco ${+i+1}" autocomplete="off" autocapitalize="off" spellcheck="false">`)}</p><div class="modelo oculto" id="m${j}"></div></div>`;
  if(p.tipo==="texto")return `<div class="bloque"><label for="p${j}">${p.et}</label><textarea id="p${j}" rows="${p.filas||2}"></textarea><div class="modelo oculto" id="m${j}"></div></div>`;
  if(p.tipo==="multi")return `<fieldset class="bloque" id="g${j}"><legend>${p.et}</legend>${p.op.map(o=>`<label class="chk"><input type="checkbox" value="${o}"> ${o}</label>`).join("")}</fieldset>`;
  const radio=p.op.length<=3;
  return `<div class="bloque">${p.et?`<p class="et">${p.et}</p>`:""}${p.filas.map((f,i)=>`<div class="fila" id="f${j}_${i}"><span>${f[0]}</span>`+
   (radio?`<span class="rd">${p.op.map(o=>`<label><input type="radio" name="r${j}_${i}" value="${opv(o)}"> ${opt(o)}</label>`).join("")}</span>`
    :`<select name="r${j}_${i}" aria-label="${f[0]}"><option value="">Elige…</option>${p.op.map(o=>`<option value="${opv(o)}">${opt(o)}</option>`).join("")}</select>`)+
   `<span class="r"></span></div>`).join("")}</div>`;
}

function pintar(){
  const a=ACTS[cur];
  $("#final").classList.add("oculto");$("#act").classList.remove("oculto");
  $("#act").innerHTML=`<h2>Actividad ${cur+1}. ${a.t}</h2><p class="pista">💡 Pista: ${a.pista} · <button class="enlace" id="vi">abrir infografías</button></p><p>${a.enun}</p>`+
   a.partes.map(parte).join("")+
   `<div class="acc"><button class="btn" id="comp">Comprobar</button><button class="btn sec oculto" id="sol">Ver respuestas</button></div><div id="fb" aria-live="polite"></div>
    <div class="acc nav"><button class="btn sec" id="ant" ${cur?"":"disabled"}>⬅ Anterior</button><button class="btn" id="sig">${cur===ACTS.length-1?"Ver resultado 🏁":"Siguiente ➜"}</button></div>`;
  $("#comp").onclick=()=>comprobar(false);$("#sol").onclick=()=>comprobar(true);
  $("#ant").onclick=()=>{cur--;pintar()};
  $("#sig").onclick=()=>{if(cur===ACTS.length-1)final();else{cur++;pintar()}};
  $("#vi").onclick=()=>{$("#info").open=true;$("#info").scrollIntoView({behavior:"smooth"})};
  pasos();
}

function comprobar(ver){
  const a=ACTS[cur];let ok=0,tot=0;
  a.partes.forEach((p,j)=>{
    if(p.tipo==="texto"){
      const v=$("#p"+j).value.trim(),m=$("#m"+j);tot++;
      let bien=v.length>=5;
      if(bien&&p.claves){const n=norm(v);bien=p.claves.every(g=>g.some(w=>n.includes(norm(w))))}
      if(bien)ok++;
      if(!bien&&v.length<5){m.className="modelo mal";m.textContent="Escribe tu respuesta para poder compararla.";return}
      if(p.modelo){m.className="modelo"+(bien?"":" mal");m.innerHTML=(bien?"":"Te falta alguna idea clave. ")+"<strong>Modelo:</strong> "+p.modelo}
    }else if(p.tipo==="huecos"){
      const vistos={};let todos=true;
      p.h.forEach((ac,i)=>{
        const inp=$(`#h${j}_${i}`),v=norm(inp.value.trim()),k=ac.join("|");
        const bien=v.length>0&&ac.some(w=>norm(w)===v)&&!(vistos[k]||[]).includes(v);
        (vistos[k]=vistos[k]||[]).push(v);tot++;if(bien)ok++;else todos=false;
        inp.className="hueco "+(bien?"ok":"mal");
      });
      const m=$("#m"+j);
      if(ver||todos){m.className="modelo";m.innerHTML="<strong>Definición completa:</strong> "+p.modelo}else m.className="modelo oculto";
    }else if(p.tipo==="multi"){
      document.querySelectorAll(`#g${j} .chk`).forEach(l=>{
        const c=l.querySelector("input"),debe=p.ok.includes(c.value);tot++;
        const bien=c.checked===debe;if(bien)ok++;
        l.className="chk "+(bien?"ok":"mal");
        l.querySelector("input").nextSibling.textContent=" "+c.value+(bien?"":(debe?"  ← faltaba marcarlo":"  ← sobra"));
      });
    }else{
      p.filas.forEach((f,i)=>{
        const fila=$(`#f${j}_${i}`),sel=fila.querySelector("select,input:checked"),v=sel?sel.value:"";
        const bien=lista(f[1]).includes(v);tot++;if(bien)ok++;
        fila.className="fila "+(bien?"ok":"mal");
        fila.querySelector(".r").textContent=bien?"✔":"✖";
        fila.querySelector(".sol")?.remove();
        if(ver&&!bien){const o=p.op.find(x=>opv(x)===lista(f[1])[0]);fila.insertAdjacentHTML("beforeend",`<span class="sol">✔ Respuesta: ${opt(o)}</span>`)}
      });
    }
  });
  const fb=$("#fb");
  if(ok===tot){est[cur]="ok";fb.className="ok";fb.textContent="¡Muy bien! 🎉 Actividad completada."}
  else{est[cur]=ok?"par":"";fb.className="mal";fb.textContent=`Llevas ${ok} de ${tot}. Revisa lo marcado con ✖ y vuelve a comprobar.`;$("#sol").classList.remove("oculto")}
  guardar();pasos();
}

function final(){
  const n=ACTS.filter((a,i)=>est[i]==="ok").length;
  $("#act").classList.add("oculto");$("#final").classList.remove("oculto");
  $("#final").innerHTML=`<div class="final"><div style="font-size:3rem">${n===ACTS.length?"🏆":n>=5?"🙂":"💪"}</div><h2>Resultado del bloque</h2><div class="nota">${n} / ${ACTS.length}</div><p>actividades completadas correctamente</p>
   ${n<ACTS.length?"<p>Vuelve a las actividades con borde amarillo o sin ✔ y termínalas a tu ritmo.</p>":"<p>¡Has completado todo el bloque! Marca «He terminado este bloque» en la página.</p>"}
   <div class="acc" style="justify-content:center"><button class="btn" id="rev">Revisar actividades</button><button class="btn sec" id="rei">Empezar de nuevo</button></div></div>`;
  $("#rev").onclick=()=>{cur=0;pintar()};
  $("#rei").onclick=()=>{est={};try{localStorage.removeItem("tec2eso:b1:est")}catch(e){}cur=0;pintar()};
}
pintar();
