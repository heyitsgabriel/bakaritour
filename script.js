// BakariTour — menu, slider e formulário (JS puro)
"use strict";
const menuToggle=document.querySelector(".menu-toggle");
const siteNav=document.querySelector(".site-nav");
if(menuToggle&&siteNav){menuToggle.addEventListener("click",()=>{const aberto=siteNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(aberto));});}
const track=document.querySelector(".slider-track");
if(track){
  const slides=[...track.children];
  const dotsBox=document.querySelector(".slider-dots");
  let atual=0;let timer=null;
  const semMovimento=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dots=slides.map((_,i)=>{const dot=document.createElement("button");dot.type="button";dot.setAttribute("aria-label",`Ir para o slide ${i+1}`);dot.addEventListener("click",()=>irPara(i));dotsBox.append(dot);return dot;});
  function irPara(indice){atual=(indice+slides.length)%slides.length;track.style.transform=`translateX(-${atual*100}%)`;dots.forEach((dot,i)=>dot.setAttribute("aria-current",i===atual?"true":"false"));reiniciarTimer();}
  function reiniciarTimer(){if(semMovimento)return;clearInterval(timer);timer=setInterval(()=>irPara(atual+1),5000);}
  document.querySelector(".slider-btn.prev").addEventListener("click",()=>irPara(atual-1));
  document.querySelector(".slider-btn.next").addEventListener("click",()=>irPara(atual+1));
  const slider=document.querySelector(".slider");
  slider.addEventListener("mouseenter",()=>clearInterval(timer));
  slider.addEventListener("mouseleave",reiniciarTimer);
  irPara(0);
}
const form=document.querySelector("#form-contato");
if(form){
  const sucesso=document.querySelector(".sucesso");
  const regras={
    nome:(v)=>v.trim().length>=3||"Informe seu nome (mínimo 3 letras).",
    email:(v)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())||"Informe um e-mail válido, ex.: voce@email.com.",
    destino:(v)=>v!==""||"Escolha um destino de interesse.",
    mensagem:(v)=>v.trim().length>=10||"Conte um pouco mais (mínimo 10 caracteres)."
  };
  function validarCampo(campo){const resultado=regras[campo.name](campo.value);const erro=document.querySelector(`#erro-${campo.name}`);const valido=resultado===true;campo.setAttribute("aria-invalid",String(!valido));erro.textContent=valido?"":resultado;erro.hidden=valido;return valido;}
  Object.keys(regras).forEach((nome)=>{const campo=form.elements[nome];campo.addEventListener("blur",()=>validarCampo(campo));});
  form.addEventListener("submit",(evento)=>{
    evento.preventDefault();
    const campos=Object.keys(regras).map((nome)=>form.elements[nome]);
    const primeiroInvalido=campos.find((campo)=>!validarCampo(campo));
    if(primeiroInvalido){sucesso.hidden=true;primeiroInvalido.focus();return;}
    sucesso.textContent=`Obrigado, ${form.elements.nome.value.trim()}! Recebemos sua mensagem e retornaremos em breve. ✈️`;
    sucesso.hidden=false;form.reset();
  });
}
