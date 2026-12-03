(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var K=['t','b','d','l','s'];function cp(){var v={};K.forEach(function(k){v[k]=+$('cp-'+k).value;$('cp-'+k+'v').textContent=v[k];});
 var base=v.t*v.b+v.d,lay=v.l+1,n=base*lay*Math.max(1,v.s);$('cp-n').textContent=n.toLocaleString();
 $('cp-d').textContent=(v.t*v.b)+' top and bottom pairs plus '+v.d+' dresses, each worn with or without '+v.l+' layers, across '+v.s+' pairs of shoes.';
 var g='';for(var i=0;i<Math.min(n,200);i++)g+='<i style="animation-delay:'+(i*4)+'ms"></i>';$('cp-g').innerHTML=g;
 var gain=[['a top',(v.b)*lay*v.s],['a bottom',v.t*lay*v.s],['a layer',base*v.s],['a dress',lay*v.s]];gain.sort(function(a,b){return b[1]-a[1];});
 $('cp-t').textContent=n===0?'Add a few pieces to see your outfits.':'Adding '+gain[0][0]+' would create about '+gain[0][1]+' more outfits: the best next piece for your capsule.';}
if($('cp-t')){K.forEach(function(k){$('cp-'+k).addEventListener('input',cp);});cp();}
var PAL={warm:{n:[['Cream','#F3E8D2'],['Camel','#C19A6B'],['Chocolate','#4E3524']],m:{classic:[['Olive','#6B7341'],['Rust','#B5562E']],earthy:[['Terracotta','#C46A45'],['Moss','#7A7F45']],bold:[['Tomato','#E04E2E'],['Marigold','#E8A317']]},a:[['Teal','#2F7F7A'],['Gold','#D4A537']]},
 cool:{n:[['White','#F7F7F5'],['Grey','#8E9197'],['Navy','#1F2A44']],m:{classic:[['Burgundy','#6E1F35'],['Slate blue','#5A6F8E']],earthy:[['Plum','#5E3A55'],['Pine','#2F5A4C']],bold:[['Cobalt','#2846B8'],['Fuchsia','#C42F7C']]},a:[['Icy pink','#E9C6D3'],['Emerald','#1E8A63']]},
 neutral:{n:[['Ivory','#F2EDE2'],['Taupe','#9C8E80'],['Charcoal','#3A3A3C']],m:{classic:[['Soft navy','#33415C'],['Dusty rose','#C48A92']],earthy:[['Sage','#9BA88C'],['Clay','#B07D62']],bold:[['Jade','#2E8B6E'],['Cherry','#B42C3A']]},a:[['Mustard','#D9A441'],['Lavender','#A796C8']]}};
var U='warm',C='mid',M='classic';function pa(){var p=PAL[U],all=p.n.concat(p.m[M]).concat(p.a),c=C==='high'?'High contrast: pair your darkest neutral with your lightest.':C==='low'?'Soft contrast: keep outfits tonal, two shades apart.':'Medium contrast: mix one light and one mid-tone piece.';
 $('pa-s').innerHTML=all.map(function(x){var l=parseInt(x[1].slice(1,3),16)*.3+parseInt(x[1].slice(3,5),16)*.59+parseInt(x[1].slice(5,7),16)*.11;return '<div style="background:'+x[1]+';color:'+(l>150?'#151515':'#fff')+'">'+x[0]+'</div>';}).join('');
 $('pa-x').innerHTML='<p><b>Base:</b> '+p.n.map(function(x){return x[0];}).join(', ')+'</p><p><b>Main:</b> '+p.m[M].map(function(x){return x[0];}).join(' and ')+'</p><p><b>Accents:</b> '+p.a.map(function(x){return x[0];}).join(' and ')+'</p><p><b>Try:</b> '+p.n[2][0].toLowerCase()+' trousers, a '+p.n[0][0].toLowerCase()+' shirt and a '+p.m[M][0][0].toLowerCase()+' knit, finished with a '+p.a[1][0].toLowerCase()+' scarf.</p><p>'+c+'</p>';}
function chips(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});pa();});});}
if($('pa-s')){chips('pa-u',function(v){U=v;});chips('pa-c',function(v){C=v;});chips('pa-m',function(v){M=v;});pa();}
})();
