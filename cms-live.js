(function(){
  var ORIG=null;
  function add(){
    var d; try{d=JSON.parse(localStorage.getItem('cms-dest-v2'))||[];}catch(e){d=[];}
    d=d.filter(function(x){return /^d\d/.test(x.id)&&x.title;});
    var cs=[].slice.call(document.querySelectorAll('.scatter')).filter(function(c){return c.querySelector('.tm');});
    var c=cs[cs.length-1]; if(!c||!d.length) return;
    var cols=['#dcf76e','#fcb8d8','#b8eefc','#fff'];
    d.forEach(function(x,i){
      if(c.querySelector('[data-cms="'+x.id+'"]')) return;
      var a=document.createElement('a'); a.className='bbT'; a.setAttribute('data-cms',x.id); a.setAttribute('data-d',String(200+(i*37)%90));
      a.href='destination.html#'+x.id; a.setAttribute('aria-label',x.title);
      var s=210+(i*37)%90;
      a.style.cssText='position:absolute;left:0;top:0;width:'+s+'px;height:'+s+'px;box-sizing:border-box;overflow:hidden;background:'+cols[i%4]+';border:clamp(6px,.8vw,10px) solid '+cols[(i+1)%4]+';border-radius:52% 48% 46% 54%/48% 54% 46% 52%;box-shadow:0 18px 40px rgba(60,40,120,.16);display:flex;align-items:flex-end;justify-content:center;text-decoration:none;color:#fff';
      if(x.hero){var im=document.createElement('img');im.src=x.hero;im.alt='';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';a.appendChild(im);}
      var t=document.createElement('span'); t.textContent=x.title; t.style.cssText="position:relative;font:600 15px 'IBM Plex Sans',sans-serif;padding:28px 14px 18px;width:100%;text-align:center;background:linear-gradient(to top,rgba(31,29,43,.7),transparent)";
      a.appendChild(t); c.appendChild(a);
    });
  }
  var n=0,iv=setInterval(function(){add();if(++n>40)clearInterval(iv);},250);
})();