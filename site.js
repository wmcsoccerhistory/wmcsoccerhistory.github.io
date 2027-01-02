(function(){
var S=[].slice.call(document.querySelectorAll('.story'));
if(S.length>1){var i=Math.floor(Math.random()*S.length),n=document.getElementById('num');
 var go=function(k){S.forEach(function(x){x.classList.remove('on')});i=(k+S.length)%S.length;S[i].classList.add('on');n.textContent='Story '+(i+1)+' of '+S.length};go(i);
 document.getElementById('prev').onclick=function(){go(i-1)};document.getElementById('next').onclick=function(){go(i+1)}}
var A=document.getElementById('asks');if(A){var q=JSON.parse(A.textContent),a=q[Math.floor(Math.random()*q.length)];document.getElementById('ask1').textContent=a[0]+': '+a[1];document.getElementById('asky').href=a[0]+'.html'}
var P=[].slice.call(document.querySelectorAll('a[data-big]'));
if(P.length&&window.HTMLDialogElement){var d=document.createElement('dialog');d.id='box';d.setAttribute('aria-label','Photo');
 d.innerHTML='<img alt=""><div><span class="ctl"><button type="button" class="pv">Previous</button><button type="button" class="nx">Next</button><button type="button" class="cl">Close</button></span><span class="c"></span><a></a></div>';document.body.appendChild(d);
 var c=0,w=!!document.querySelector('.wall'),show=function(k){c=(k+P.length)%P.length;var p=P[c],g=d.querySelector('img');g.src=p.href;g.alt=p.querySelector('img').alt;d.querySelector('.c').textContent='Photo '+(c+1)+' of '+P.length+(p.dataset.by?'. '+p.dataset.by:'');var l=d.querySelector('a');l.hidden=!w;if(w){l.href=p.dataset.big+'.html';l.textContent='Go to the '+p.dataset.big+' season'}};
 P.forEach(function(p,k){p.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(k);d.showModal()})});
 if(P.length<2){d.querySelector('.pv').hidden=d.querySelector('.nx').hidden=true}
 d.querySelector('.pv').onclick=function(){show(c-1)};d.querySelector('.nx').onclick=function(){show(c+1)};d.querySelector('.cl').onclick=function(){d.close()};
 d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(c-1);if(e.key==='ArrowRight')show(c+1)})}
var R=document.getElementById('res');
if(R&&window.LINES){var I=document.getElementById('q'),M=document.getElementById('msg');
 var f=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\u2018\u2019]/g,"'").toLowerCase()};
 var esc=function(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')};
 var run=function(){var s=f(I.value).trim().replace(/\s+/g,' ');R.innerHTML='';if(s.length<2){M.textContent='Type a name, a school or a year.';return}
  var re=function(x){return new RegExp('(^|[^a-z0-9])'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'\\s+'),'g')};
  var exact=true,T=[s],hit=function(t){return T.every(function(x){return re(x).test(t)})};
  var H=LINES.filter(function(l){return hit(f(l[1]))||(l[0]===s&&!l[1].indexOf(s))});
  if(!H.length&&s.indexOf(' ')>0){exact=false;T=s.split(' ');H=LINES.filter(function(l){return hit(f(l[1]))});
   if(!H.length){var j=s.replace(/[^a-z0-9]/g,'');T=[j];if(j.length>4){exact=true;H=LINES.filter(function(l){return f(l[1]).replace(/[^a-z0-9]/g,'').indexOf(j)>=0})}}}
  var G={},O=[];H.forEach(function(l){if(!G[l[0]]){G[l[0]]=[];O.push(l[0])}G[l[0]].push(l[1])});
  M.textContent=!H.length?'Nothing found for "'+I.value.trim()+'". Try just the last name, or another spelling.':(exact?'':'No exact match. These lines have all of your words. ')+O.length+(O.length===1?' page':' pages')+' found.';
  R.innerHTML=O.map(function(p){var L=G[p];return '<li><a href="'+p+'.html">'+esc(TITLES[p]||p+' season')+'</a>'+L.slice(0,4).map(function(t){var z=f(t),m=re(T[0]).exec(z),at=m?m.index+m[1].length:0,same=!!m&&z.length===t.length,a=Math.max(0,at-70),b=Math.min(t.length,at+110);
   return '<p>'+(a?'\u2026':'')+(same?esc(t.slice(a,at))+'<mark>'+esc(t.slice(at,at+T[0].length))+'</mark>'+esc(t.slice(at+T[0].length,b)):esc(t.slice(a,b)))+(b<t.length?'\u2026':'')+'</p>'}).join('')+(L.length>4?'<p class="small">and '+(L.length-4)+' more on this page</p>':'')+'</li>'}).join('')};
 var u=new URLSearchParams(location.search).get('q');if(u){I.value=u}run();I.addEventListener('input',run);document.getElementById('sf').addEventListener('submit',function(e){e.preventDefault();run()})}
})();
(function(){var t=document.querySelector('.top');if(!t)return;var f=function(){t.hidden=window.scrollY<window.innerHeight*.9};f();window.addEventListener('scroll',f,{passive:true})})();
(function(){var B=[].slice.call(document.querySelectorAll('.tlf button'));if(!B.length)return;document.querySelector('.tlf').hidden=false;
B.forEach(function(x){x.onclick=function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});[].forEach.call(document.querySelectorAll('.tl li'),function(l){l.hidden=x.dataset.k!=='all'&&l.dataset.k!==x.dataset.k})}})})();
