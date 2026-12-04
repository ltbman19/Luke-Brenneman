(function(){var lb=document.getElementById('lb'),im=lb.querySelector('img'),cp=lb.querySelector('p');
function close(){lb.classList.remove('on');}
document.querySelectorAll('.zoom').forEach(function(b){b.addEventListener('click',function(){var i=b.querySelector('img');im.src=i.src;im.alt=i.alt;cp.textContent=i.alt;lb.classList.add('on');lb.querySelector('button').focus();});});
lb.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});})();
