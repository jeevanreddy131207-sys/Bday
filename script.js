(function(){
var NAME=(window.CONFIG&&CONFIG.name)||'Neelu';document.title='Happy Birthday, '+NAME+'!';document.querySelectorAll('.n').forEach(function(e){e.textContent=NAME});
var root=document.documentElement,app=document.getElementById('app');
var photos=(window.CONFIG&&CONFIG.photos||[]).map(function(p){return typeof p==="string"?{file:p,caption:""}:p});
var count=Math.max(photos.length,1),i=0,timer;
var frame=document.getElementById('frame'),cap=document.getElementById('cap');
function show(n){
i=(n+count)%count;
frame.innerHTML='';
var p=photos[i];
if(p){var bg=document.createElement('div');bg.className='bg';bg.style.backgroundImage='url("photos/'+p.file+'")';frame.appendChild(bg);
var im=new Image();im.alt=p.caption||('Memory '+(i+1));im.src='photos/'+p.file;frame.appendChild(im);}
else{frame.textContent='Add photos in config.js (Memory '+(i+1)+')';}
cap.textContent=(p&&p.caption)||'';
document.getElementById('count').textContent=(i+1)+' / '+count;
}
function auto(){clearInterval(timer);timer=setInterval(function(){show(i+1)},3500);}
document.getElementById('prev').onclick=function(){show(i-1);auto()};
document.getElementById('next').onclick=function(){show(i+1);auto()};
show(0);auto();
var btns=document.querySelectorAll('.themes button');
btns.forEach(function(b){b.onclick=function(){
var t=b.getAttribute('data-t');
if(t==='fun')root.removeAttribute('data-theme');else root.setAttribute('data-theme',t);
btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
try{sessionStorage.setItem('neelu-theme',t)}catch(e){}
};});
try{var s=sessionStorage.getItem('neelu-theme');if(s){var m=document.querySelector('[data-t="'+s+'"]');if(m)m.click();}}catch(e){}
var cv=document.getElementById('c'),cx=cv.getContext('2d'),parts=[],run=false;
function size(){cv.width=innerWidth;cv.height=innerHeight}
size();addEventListener('resize',size);
function burst(){
var cols=['#ff4f8b','#ffd84d','#22c1c3','#8a5cf6','#ff8a3d','#ffffff'];
for(var k=0;k<160;k++){parts.push({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*16,vy:-Math.random()*15-3,s:Math.random()*8+4,c:cols[k%cols.length],r:Math.random()*6,vr:(Math.random()-.5)*.4,l:1});}
if(!run){run=true;requestAnimationFrame(tick);}
}
function tick(){
cx.clearRect(0,0,cv.width,cv.height);
parts=parts.filter(function(p){return p.l>0&&p.y<cv.height+20});
parts.forEach(function(p){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.l-=.004;
cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore();});
if(parts.length)requestAnimationFrame(tick);else run=false;
}
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.getElementById('open').onclick=function(){
app.classList.add('opened');
if(!reduce){burst();setTimeout(burst,700);}
setTimeout(function(){document.getElementById('reveal').scrollIntoView({behavior:reduce?'auto':'smooth'})},300);
};
document.getElementById('again').onclick=function(){if(!reduce)burst()};
})();
(function(){
var q=(window.CONFIG&&CONFIG.quotes)||[],k=-1,box=document.getElementById('quote');
document.getElementById('joke').onclick=function(){k=(k+1)%q.length;box.textContent=q[k];};
})();

(function(){
var C=window.CONFIG||{},name=C.name||'Neelu';
var bl=C.bestLines||[],box=document.getElementById('lines');
bl.forEach(function(t,n){var d=document.createElement('div');d.className='line c'+(n%6);d.textContent=t;box.appendChild(d);});
var item='\u{1F382} Happy Birthday '+name+'! \u{1F389} \u2728 \u{1F388} ';
var tr=document.getElementById('track');tr.textContent=(item).repeat(12);
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!reduce){var f=document.getElementById('float'),em=['\u{1F388}','\u{1F389}','\u2728','\u{1F382}','\u{1F381}','\u{1F496}','\u{1F38A}'];
for(var k=0;k<16;k++){var e=document.createElement('span');e.textContent=em[k%em.length];
e.style.left=(Math.random()*96)+'%';e.style.fontSize=(22+Math.random()*26)+'px';
e.style.animationDuration=(9+Math.random()*10)+'s';e.style.animationDelay=(-Math.random()*16)+'s';f.appendChild(e);}}
})();
