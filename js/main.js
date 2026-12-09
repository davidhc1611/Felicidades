var msgs=["Cada meta que alcanzaste lleva tu esfuerzo y tu constancia. ✨","Llegaste lejos y apenas estás empezando. 🌷","Lo que lograste no fue suerte: fue tu esfuerzo. ✨","Brillas por lo que eres y por lo que has construido. 🌟","Que nunca te falte orgullo de ti misma. Yo lo tengo por ti. 🌷"];
var secs=['logros','navidad','cumple','carta'],mi=0,snowT=null;
function spark(el,n){for(var i=0;i<n;i++){var s=document.createElement('i');s.className='sp';s.style.left=Math.random()*95+'%';s.style.top=Math.random()*90+'%';s.style.animationDelay=(Math.random()*2)+'s';s.style.transform='scale('+(.6+Math.random())+')';el.appendChild(s)}}
spark(document.getElementById('logros'),30);spark(document.getElementById('cumple'),16);
function go(d){mi=(mi+d+msgs.length)%msgs.length;document.getElementById('msg').textContent=msgs[mi];document.getElementById('cnt').textContent=(mi+1)+' / '+msgs.length}
go(0);
function snow(on){if(!on){clearInterval(snowT);document.querySelectorAll('.snow').forEach(function(e){e.remove()});return}
snowT=setInterval(function(){var s=document.createElement('div');s.className='snow';s.textContent='❄';s.style.left=Math.random()*100+'vw';s.style.fontSize=(8+Math.random()*14)+'px';s.style.animationDuration=(5+Math.random()*6)+'s';document.body.appendChild(s);setTimeout(function(){s.remove()},11000)},350)}
function route(){var h=(location.hash||'#logros').slice(1);if(secs.indexOf(h)<0)h='logros';
secs.forEach(function(s){document.getElementById(s).classList.toggle('on',s===h)});
document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+h)});
snow(false);if(h==='navidad')snow(true)}
window.addEventListener('hashchange',route);route();
document.getElementById('seal').onclick=function(){var e=document.getElementById('env');e.classList.add('open');
setTimeout(function(){e.classList.add('gone');document.getElementById('hint').style.display='none';document.getElementById('letter').classList.add('show')},1000)};
