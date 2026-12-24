/* Formulários da Eixo: montam a mensagem e abrem o WhatsApp. Nada é gravado no site. */
(function(){
  var FONE='5511992216452';
  var form=document.querySelector('form[data-abre]'); if(!form) return;
  var btn=form.querySelector('.btn');
  // plano vindo do botão da página inicial
  var plano=(location.search.match(/[?&]plano=(\w+)/)||[])[1];
  if(plano){var r=form.querySelector('[data-plano="'+plano+'"]'); if(r) r.checked=true;}
  function valores(b){
    var c=b.querySelectorAll('input[type=checkbox],input[type=radio]');
    if(c.length) return [].filter.call(c,function(i){return i.checked}).map(function(i){return i.value}).join(', ');
    return b.querySelector('.f').value.trim();
  }
  function mensagem(){
    var l=[form.getAttribute('data-abre'),''];
    form.querySelectorAll('[data-campo]').forEach(function(b){var v=valores(b); if(v) l.push(b.getAttribute('data-campo')+': '+v);});
    return l.join('\n');
  }
  function confere(){
    var primeiro=null;
    form.querySelectorAll('[data-obrigatorio]').forEach(function(b){
      var ok=!!valores(b), e=b.querySelector('.err'), i=b.querySelector('.f,input');
      e.hidden=ok; if(i.classList.contains('f')) i.setAttribute('aria-invalid',ok?'false':'true');
      if(!ok&&!primeiro) primeiro=i;
    });
    if(primeiro) primeiro.focus();
    return !primeiro;
  }
  form.addEventListener('submit',function(ev){
    ev.preventDefault(); if(!confere()) return;
    var url='https://wa.me/'+FONE+'?text='+encodeURIComponent(mensagem());
    form.querySelector('.depois').hidden=false;
    form.querySelector('.depois a').href=url;
    var j=window.open(url,'_blank'); if(j) j.opener=null; else location.href=url;
  });
  form.addEventListener('input',function(ev){
    var b=ev.target.closest('[data-obrigatorio]');
    if(b&&valores(b)){b.querySelector('.err').hidden=true; var i=b.querySelector('.f'); if(i) i.setAttribute('aria-invalid','false');}
  });
})();
