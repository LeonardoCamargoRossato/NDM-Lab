import {useEffect,useRef,useState} from 'react';
import {useLanguage} from '../../locales/LanguageContext';
import {LcrActionIcon} from '../ui/LcrActionIcon';

type GalleryImage={src:string;alt:string};
type Props={src:string;alt:string;onDismiss:()=>void;gallery?:GalleryImage[];initialIndex?:number};
const clamp=(v:number)=>Math.max(10,Math.min(500,Math.round(v)));

export default function ImageViewer({src,alt,onDismiss,gallery,initialIndex=0}:Props){
 const {t}=useLanguage();
 const dialog=useRef<HTMLDialogElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const content=useRef<HTMLDivElement>(null);
 const close=useRef<HTMLButtonElement>(null);
 const drag=useRef<{id:number;x:number;y:number;px:number;py:number}|null>(null);
 const images=gallery&&gallery.length>0?gallery:[{src,alt}];
 const [activeIndex,setActiveIndex]=useState(()=>Math.max(0,Math.min(images.length-1,initialIndex)));
 const active=images[activeIndex]||images[0];
 const [zoom,setZoom]=useState(100);
 const [draft,setDraft]=useState('100');
 const [pan,setPan]=useState({x:0,y:0});
 const [error,setError]=useState('');

 function change(v:number){if(Number.isFinite(v)){const next=clamp(v);setZoom(next);setDraft(String(next));if(next===100)setPan({x:0,y:0});}}
 function selectImage(index:number){const next=(index+images.length)%images.length;setActiveIndex(next);setZoom(100);setDraft('100');setPan({x:0,y:0});setError('');}
 function moveImage(offset:number){if(images.length>1)selectImage(activeIndex+offset);}
 useEffect(()=>{const node=dialog.current!;const fullNode=content.current;const old=document.activeElement as HTMLElement|null;const overflow=document.body.style.overflow;document.body.style.overflow='hidden';node.showModal();close.current?.focus();return()=>{if(document.fullscreenElement===fullNode)void document.exitFullscreen().catch(()=>{});if(node.open)node.close();document.body.style.overflow=overflow;old?.focus();};},[]);
 useEffect(()=>{const node=stage.current;if(!node)return;const wheel=(event:WheelEvent)=>{if(event.ctrlKey||event.metaKey)return;event.preventDefault();change(zoom+(event.deltaY<0?10:-10));};node.addEventListener('wheel',wheel,{passive:false});return()=>node.removeEventListener('wheel',wheel);},[zoom]);
 async function fullscreen(){setError('');try{if(document.fullscreenElement===content.current)await document.exitFullscreen();else if(document.fullscreenEnabled&&content.current?.requestFullscreen)await content.current.requestFullscreen();else setError(t('Tela cheia indisponível neste navegador.','Fullscreen unavailable in this browser.'));}catch{setError(t('Não foi possível abrir a tela cheia.','Could not enter fullscreen.'));}}
 function commit(){const v=Number(draft.trim());if(draft.trim()&&Number.isFinite(v))change(v);else setDraft(String(zoom));}
 return <dialog ref={dialog} className="image-viewer" aria-label={active.alt} onCancel={e=>{e.preventDefault();onDismiss();}} onKeyDown={e=>{if(e.ctrlKey||e.metaKey||e.target instanceof HTMLInputElement)return;if(e.key==='+'||e.key==='=')change(zoom+10);if(e.key==='-')change(zoom-10);if(e.key==='ArrowRight'&&images.length>1){e.preventDefault();moveImage(1);}else if(e.key==='ArrowLeft'&&images.length>1){e.preventDefault();moveImage(-1);}else if(e.key.startsWith('Arrow')){e.preventDefault();setPan(p=>({x:p.x+(e.key==='ArrowRight'?20:e.key==='ArrowLeft'?-20:0),y:p.y+(e.key==='ArrowDown'?20:e.key==='ArrowUp'?-20:0)}));}}}>
  <div ref={content} className="viewer-content">
   <div className="viewer-toolbar">
    {images.length>1&&<><button type="button" aria-label={t('Imagem anterior','Previous image')} onClick={()=>moveImage(-1)}><LcrActionIcon name="previous"/></button><span className="viewer-image-counter" aria-live="polite">{t('Imagem','Image')} {activeIndex+1} {t('de','of')} {images.length}</span><button type="button" aria-label={t('Próxima imagem','Next image')} onClick={()=>moveImage(1)}><LcrActionIcon name="next"/></button></>}
    <button type="button" aria-label={t('Ampliar','Zoom in')} onClick={()=>change(zoom+10)}><LcrActionIcon name="zoom-in"/></button>
    <label className="zoom-field"><input aria-label={t('Percentual de zoom','Zoom percentage')} type="text" inputMode="numeric" value={draft} onChange={e=>setDraft(e.target.value)} onBlur={commit} onKeyDown={e=>{if(e.key==='Enter'){commit();e.currentTarget.blur();}}}/>%</label>
    <button type="button" aria-label={t('Reduzir','Zoom out')} onClick={()=>change(zoom-10)}><LcrActionIcon name="zoom-out"/></button>
    <a href={active.src} download aria-label="Download" title={t('Baixar imagem original','Download original image')}><LcrActionIcon name="download"/></a>
    <button type="button" aria-label={t('Tela cheia','Fullscreen')} onClick={()=>void fullscreen()}><LcrActionIcon name="expand"/></button>
    <button type="button" ref={close} aria-label={t('Fechar','Close')} onPointerUp={e=>{if(e.pointerType==='touch'&&e.isPrimary){e.preventDefault();onDismiss();}}} onClick={onDismiss}><LcrActionIcon name="close"/></button>
   </div>
   <div ref={stage} className="viewer-stage" onPointerDown={e=>{if(e.button!==0||!e.isPrimary)return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,px:pan.x,py:pan.y};}} onPointerMove={e=>{const d=drag.current;if(d&&d.id===e.pointerId)setPan({x:d.px+e.clientX-d.x,y:d.py+e.clientY-d.y});}} onPointerUp={e=>{drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}} onPointerCancel={e=>{drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}} onLostPointerCapture={()=>{drag.current=null;}}>
    <img src={active.src} alt={active.alt} draggable={false} style={{transform:'translate('+pan.x+'px,'+pan.y+'px) scale('+zoom/100+')'}} onError={()=>setError(t('Imagem indisponível.','Image unavailable.'))}/>
   </div>
   {error&&<p role="status">{error}</p>}<p className="viewer-caption">{active.alt}</p>
  </div>
 </dialog>;
}