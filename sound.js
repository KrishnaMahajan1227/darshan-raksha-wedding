'use strict';
// The build adds the release path here, including for scripts in a streamed page.
const asset = path => path;

// Keep one player from the first paint through replay. A gesture must call play()
// synchronously, even if the rest of the invitation is still downloading.
const {startMusic, restartSound, musicPosition} = (function soundtrack(config){
  const button=document.getElementById('music');
  const label=document.getElementById('musicLabel');
  const link=document.getElementById('song');
  const url=new URL(config.song);
  url.searchParams.set('t',config.startSeconds+'s');
  link.href=url.href;
  const audio=new Audio();
  const cue=Number(config.localStartSeconds)||0;
  // This copy of the supplied recording starts exactly at the configured cue.
  // A different recording or start time automatically uses normal seeking.
  let useClip=config.audio==='assets/audio/song.mp3' && cue===20;
  let userPaused=false, unavailable=false, fadeTimer, attempt=0;
  let retryOnShow=false;
  function indicate(playing){
    const text=playing?'Pause music':'Play music';
    button.classList.toggle('playing',playing);
    button.setAttribute('aria-label',text);
    label.textContent=text;
  }
  function volume(level){
    try{audio.volume=level}catch{} // System volume on iOS
  }
  function fadeIn(){
    clearInterval(fadeTimer);
    const initial=audio.volume;
    if(initial>=.76)return;
    let n=0;
    fadeTimer=setInterval(()=>{
      volume(initial+(.76-initial)*(++n/20));
      if(n>=20)clearInterval(fadeTimer);
    },50);
  }
  function rewind(){
    if(!audio.readyState)return;
    audio.currentTime=!useClip && cue>0 && cue<audio.duration ? cue : 0;
  }
  function failed(){
    if(unavailable)return;
    clearInterval(fadeTimer);
    if(useClip){
      useClip=false;
      load();
      play();
      return;
    }
    unavailable=true;
    button.hidden=true;
    link.hidden=false;
  }
  function play(){
    if(userPaused||unavailable||!audio.paused)return;
    if(document.hidden){retryOnShow=true;return}
    retryOnShow=false;
    const ticket=++attempt;
    const rejected=error=>{
      if(ticket!==attempt||userPaused)return;
      if(error.name==='NotSupportedError'){failed();return}
      // NotAllowedError is normal on a new visit. Leave the gesture handlers armed.
      if(audio.paused)indicate(false);
    };
    try{audio.play()?.catch(rejected)}catch(error){rejected(error)}
  }
  function load(){
    ++attempt;
    audio.preload='none';
    audio.setAttribute('playsinline','');
    audio.loop=useClip||!cue;
    audio.onloadedmetadata=audio.loop?null:rewind;
    audio.src=asset(useClip?'assets/audio/entry.mp3':config.audio);
  }
  function replay(){
    if(unavailable)return;
    rewind();
    if(!userPaused){
      volume(.08);
      if(audio.paused)play();else fadeIn();
    }
  }
  audio.onplaying=()=>{indicate(true);fadeIn()};
  audio.onpause=()=>{clearInterval(fadeTimer);indicate(false)};
  audio.onended=()=>{rewind();play()};
  audio.onerror=failed;
  button.onclick=()=>{
    userPaused=!audio.paused;
    if(userPaused){
      ++attempt;
      clearInterval(fadeTimer);
      audio.pause();
      indicate(false);
    }else play();
  };
  function gesture(event){
    if(event.target?.closest?.('.tune')||event.repeat||event.ctrlKey||event.metaKey||event.altKey)return;
    if(event.type==='keydown'&&!['Enter',' ','ArrowDown','ArrowUp','ArrowRight','ArrowLeft','PageDown','PageUp','Home'].includes(event.key))return;
    play();
  }
  if(config.audio){
    button.hidden=false;
    for(const type of ['pointerdown','pointerup','touchend','click','keydown']){
      document.addEventListener(type,gesture,{capture:true,passive:true});
    }
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden)retryOnShow=retryOnShow||!audio.paused;
      else if(retryOnShow)play();
    });
    window.addEventListener('pageshow',event=>{if(event.persisted&&retryOnShow)play()});
    volume(.14);
    load();
    play();
  }else failed();
  // The lighting cues are measured against the original recording.
  return {startMusic:play,restartSound:replay,musicPosition:()=>
    audio.paused||audio.readyState<2||unavailable?null:audio.currentTime+(useClip?cue:0)};
})(invitation);
