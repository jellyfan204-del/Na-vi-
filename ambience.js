(()=>{
 const music=new Audio(); music.loop=true; music.preload='none';
 const toggle=document.getElementById('music-toggle'), slider=document.getElementById('music-volume'), status=document.getElementById('music-status');
 let enabled=localStorage.getItem('navi-music-enabled')==='1', volume=Number(localStorage.getItem('navi-music-volume')??20), speech=0, ready=null;
 volume=Number.isFinite(volume)?Math.max(0,Math.min(100,volume)):20;slider.value=volume;
 function update(){music.volume=volume/100*(speech||document.body.classList.contains('conversation-view')?0:1);toggle.textContent=enabled?'Pause music':'Play music';toggle.setAttribute('aria-pressed',String(enabled));}
 async function play(){if(!enabled||document.hidden)return;try{if(!ready)ready=fetch('./ambience.mp3').then(r=>{if(!r.ok)throw Error('Music unavailable');return r.blob()}).then(b=>{music.src=URL.createObjectURL(b)}).catch(e=>{ready=null;throw e});await ready;if(enabled&&!document.hidden){await music.play();status.textContent='';}}catch(e){status.textContent='Tap Play music to start.';enabled=false;update();}}
 toggle.onclick=()=>{enabled=!enabled;localStorage.setItem('navi-music-enabled',enabled?'1':'0');update();if(enabled)play();else music.pause();};
 slider.oninput=()=>{volume=Number(slider.value);localStorage.setItem('navi-music-volume',String(volume));update();};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)music.pause();else play();});
 document.addEventListener('click',()=>{if(enabled&&music.paused)play();},{capture:true});
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.naviPlayPronunciation=async src=>{const a=new Audio(src);speech++;update();let done=false;const finish=()=>{if(!done){done=true;speech--;update();}};a.addEventListener('ended',finish,{once:true});a.addEventListener('error',finish,{once:true});a.addEventListener('pause',finish,{once:true});try{await a.play()}catch(e){finish();throw e}};
 update();
})();
