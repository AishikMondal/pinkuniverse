import { useRef, useState } from 'react';
import { assets } from '../data/assets';
import { mediaSource } from '../lib/journey';
export function MusicControl(){
  const ref=useRef<HTMLAudioElement>(null);
  const [playing,setPlaying]=useState(false);
  const [volume,setVolume]=useState(.35);
  const [error,setError]=useState('');
  const [muted,setMuted]=useState(true);
  const url=mediaSource(assets.music,import.meta.env.BASE_URL);
  if(!url)return null;
  async function toggle(){
    const audio=ref.current;if(!audio)return;
    if(playing){audio.pause();return;}
    if(!url){setError('Music has not been added yet.');return;}
    setError('');
    if(!audio.getAttribute('src'))audio.src=url;
    audio.volume=volume;audio.muted=false;setMuted(false);
    try{await audio.play();}catch{setError('Music is not available yet.');setPlaying(false);}
  }
  function changeVolume(value:number){setVolume(value);if(ref.current)ref.current.volume=value;}
  function toggleMute(){const next=!muted;setMuted(next);if(ref.current)ref.current.muted=next;}
  return <div className="music-control"><audio ref={ref} preload="none" loop muted={muted} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>{setPlaying(false);setError('Music is not available yet.');}}/>
    <button type="button" className="audio-button" onClick={toggle} aria-label={playing?'Pause music':'Play music'} title={playing?'Pause music':'Play music'}><span aria-hidden="true">{playing?'Ⅱ':'♫'}</span><span className="music-text">{playing?'Pause':'Music'}</span></button>
    <button type="button" className="audio-button mute" onClick={toggleMute} aria-label={muted?'Unmute music':'Mute music'} aria-pressed={muted} title={muted?'Unmute':'Mute'}>{muted?'♩':'♪'}</button>
    <label className="volume-label"><span className="sr-only">Music volume</span><input type="range" min="0" max="1" step=".05" value={volume} onChange={e=>changeVolume(Number(e.target.value))}/></label>
    {error&&<span className="audio-error" role="status">{error}</span>}
  </div>;
}
