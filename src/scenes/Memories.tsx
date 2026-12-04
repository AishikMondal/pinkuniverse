import { useEffect,useRef,useState,type TouchEvent as ReactTouchEvent } from 'react';
import { AnimatePresence,motion } from 'framer-motion';
import { memories } from '../data/memories';
import { nextIndex,orderMemories } from '../lib/journey';
import { MemoryPhoto } from '../components/SafeMedia';
import { Action, QuietButton, SceneTitle } from '../components/ui';
const ordered=orderMemories(memories);
export function Memories({next}:{next:()=>void}){
  const [index,setIndex]=useState(0);const [zoom,setZoom]=useState(false);const dialog=useRef<HTMLDialogElement>(null);const returnFocus=useRef<HTMLElement|null>(null);const swipe=useRef<{x:number;y:number}|null>(null);const selected=ordered[index];
  function change(delta:number){setIndex(i=>nextIndex(i,delta,ordered.length));}
  function openAt(i:number){returnFocus.current=document.activeElement as HTMLElement|null;setIndex(i);setZoom(true);}
  function closeZoom(){setZoom(false);returnFocus.current?.focus?.();}
  function swipeStart(event:ReactTouchEvent){const point=event.touches[0];swipe.current={x:point.clientX,y:point.clientY};}
  function swipeEnd(event:ReactTouchEvent){const start=swipe.current;swipe.current=null;if(!start)return;const point=event.changedTouches[0];const dx=point.clientX-start.x;const dy=point.clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)change(dx<0?1:-1);}
  useEffect(()=>{if(zoom){dialog.current?.showModal();}else if(dialog.current?.open){dialog.current.close();}},[zoom]);
  if(!selected)return <><SceneTitle chapter="05 / THE MEMORIES" title="Our little moments." description="Your memories can be added whenever you like."/><Action onClick={next}>Continue to the future →</Action></>;
  return <div className="gallery-scene" onKeyDown={e=>{if(!zoom&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&!['INPUT','TEXTAREA'].includes((e.target as HTMLElement).tagName)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1);}}}>
    <div className="gallery-top"><SceneTitle chapter="05 / THE MEMORIES" title={<>Our little <em>infinity.</em></>} description="Fifteen little windows into our universe — every one worth keeping."/><div className="gallery-count"><strong>{String(index+1).padStart(2,'0')}</strong><span>/ {String(ordered.length).padStart(2,'0')}</span></div></div>
    <div className="gallery-layout">
      <div className="gallery-feature-column" onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
        <AnimatePresence mode="wait"><motion.figure key={selected.id} className={`memory-feature ${index%3===1?'scrapbook':index%3===2?'portrait':'cinematic'}`} initial={{opacity:0,y:12,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8}} transition={{duration:.3}}>
          <button className="photo-open" aria-label={`View memory ${selected.id} in full size`} onClick={()=>openAt(index)}><MemoryPhoto memory={selected} className="feature-photo" ambient/><span className="expand-photo" aria-hidden="true">View full ↗</span></button>
          <figcaption><span className="eyebrow">MEMORY / {String(selected.id).padStart(2,'0')}{selected.date?` · ${selected.date}`:''}{selected.category?` · ${selected.category}`:''}</span><p>{selected.caption}</p></figcaption>
        </motion.figure></AnimatePresence>
        <div className="gallery-controls"><QuietButton onClick={()=>change(-1)} aria-label="Previous memory">←</QuietButton><QuietButton onClick={()=>openAt(index)}>Open full frame ↗</QuietButton><QuietButton onClick={()=>change(1)} aria-label="Next memory">→</QuietButton></div>
        <p className="gallery-hint subtle">Swipe or use ← → to move through the moments. Every photograph below opens full size.</p>
      </div>
      <aside className="gallery-sidebar"><p className="eyebrow">A COLLECTION OF LITTLE THINGS</p><h2>One moment<br/><em>at a time.</em></h2><p>Some are silly, some are quiet, some are my favourite kind of ordinary. All of them are ours.</p><div className="nickname-chip" aria-label="Golu molu and kuchu kuchu"><span>GOLU MOLU</span><i aria-hidden="true">×</i><span>KUCHU KUCHU</span></div><p className="subtle">Tap a photograph to open it, or follow the arrows above.</p></aside>
    </div>
    <section className="contact-sheet" aria-labelledby="contact-title">
      <div className="contact-head"><div><p className="eyebrow">THE WHOLE CONSTELLATION</p><h2 id="contact-title">Every little moment,<br/><em>all at once.</em></h2></div><p className="subtle">Fifteen photographs. No favourites, only orbits.</p></div>
      <div className="memory-grid">{ordered.map((m,i)=><button key={m.id} className={`memory-tile ${index===i?'current':''}`} style={{aspectRatio:`${m.width} / ${m.height}`}} onClick={()=>openAt(i)} aria-label={`Open memory ${String(i+1).padStart(2,'0')}: ${m.caption}`} aria-current={index===i?'true':undefined}><MemoryPhoto memory={m} sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw"/><span className="tile-shade" aria-hidden="true"/><span className="tile-meta"><strong>{String(i+1).padStart(2,'0')}</strong><span>{m.caption}</span></span></button>)}</div>
    </section>
    <div className="gallery-end"><span className="small-note" aria-live="polite">Moment {index+1} of {ordered.length}</span><Action onClick={next}>One last transmission →</Action></div>
    <dialog ref={dialog} className="photo-dialog" onCancel={closeZoom} onClose={()=>setZoom(false)} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(e.key==='ArrowLeft'?-1:1);}}} onTouchStart={swipeStart} onTouchEnd={swipeEnd} aria-label={`Full-size memory ${selected.id}`}><QuietButton className="close-photo" onClick={closeZoom}>Close ×</QuietButton>{zoom&&<><div className="dialog-frame"><MemoryPhoto key={`zoom-${selected.id}`} memory={selected} className="dialog-photo" ambient sizes="(min-width:1000px) 900px, 92vw"/></div><div className="dialog-meta"><span className="eyebrow">MEMORY / {String(selected.id).padStart(2,'0')}</span><p>{selected.caption}</p></div><div className="photo-dialog-nav"><QuietButton onClick={()=>change(-1)} aria-label="Previous photograph">←</QuietButton><span className="small-note" aria-live="polite">{index+1} / {ordered.length}</span><QuietButton onClick={()=>change(1)} aria-label="Next photograph">→</QuietButton></div></>}</dialog>
  </div>;
}
