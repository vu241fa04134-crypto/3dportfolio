const nav=document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

// Reading progress bar gives the page a continuous cinematic timeline.
const progress=document.getElementById('progressBar');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
window.addEventListener('scroll',updateProgress);updateProgress();

// Pause/resume decorative motion for a presentation.
let paused=false;
document.getElementById('motionToggle').addEventListener('click',function(){
  paused=!paused;document.body.classList.toggle('paused',paused);this.textContent=paused?'▶':'Ⅱ';
});
const pauseStyle=document.createElement('style');
pauseStyle.textContent='.paused *, .paused *:before, .paused *:after{animation-play-state:paused!important}';
document.head.appendChild(pauseStyle);
