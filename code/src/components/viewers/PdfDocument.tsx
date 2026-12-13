import {useEffect,useRef,useState} from 'react';
import type {PDFDocumentProxy,PDFPageProxy} from 'pdfjs-dist';
import {useLanguage} from '../../locales/LanguageContext';

export function usePdf(src:string,enabled:boolean){
 const [doc,setDoc]=useState<PDFDocumentProxy|null>(null);
 const [error,setError]=useState(false);
 useEffect(()=>{if(!enabled)return;let cancelled=false;let destroy:(()=>void)|undefined;
  void (async()=>{try{const pdf=await import('pdfjs-dist');const worker=await import('pdfjs-dist/build/pdf.worker.min.mjs?url');if(cancelled)return;pdf.GlobalWorkerOptions.workerSrc=worker.default;
   const task=pdf.getDocument({url:src,isEvalSupported:false,enableXfa:false});destroy=()=>{void task.destroy()};const result=await task.promise;if(!cancelled)setDoc(result);
  }catch{if(!cancelled)setError(true)}})();
  return()=>{cancelled=true;destroy?.()};
 },[src,enabled]);
 return {doc,error};
}

function PdfSheet({doc,number,width,height,zoom,fit}:{doc:PDFDocumentProxy;number:number;width:number;height:number;zoom:number;fit:'width'|'page'}){
 const canvas=useRef<HTMLCanvasElement>(null);const wrapper=useRef<HTMLDivElement>(null);
 const [visible,setVisible]=useState(false);const [page,setPage]=useState<PDFPageProxy|null>(null);const [ratio,setRatio]=useState(1.414);
 const [failed,setFailed]=useState(false);const {t}=useLanguage();
 useEffect(()=>{const el=wrapper.current;if(!el)return;const ob=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){setVisible(true);ob.disconnect()}},{rootMargin:'180px'});ob.observe(el);return()=>ob.disconnect()},[]);
 useEffect(()=>{if(!visible)return;let stopped=false;void doc.getPage(number).then(p=>{if(stopped)return;const v=p.getViewport({scale:1});setRatio(v.height/v.width);setPage(p)}).catch(()=>{if(!stopped)setFailed(true)});return()=>{stopped=true}},[doc,number,visible]);
 const cssWidth=Math.max(1,Math.floor(Math.min(width,fit==='page'?height/ratio:width)*zoom/100));
 useEffect(()=>{const el=canvas.current;if(!el||!page)return;const ctx=el.getContext('2d');if(!ctx)return;const vp=page.getViewport({scale:1});const pixels=Math.min(2,window.devicePixelRatio||1);const view=page.getViewport({scale:cssWidth/vp.width*pixels});el.width=Math.ceil(view.width);el.height=Math.ceil(view.height);let stopped=false;
 const task=page.render({canvasContext:ctx,viewport:view});void task.promise.then(()=>{if(!stopped)el.dataset.rendered='true'}).catch((e:Error)=>{if(!stopped&&e.name!=='RenderingCancelledException')setFailed(true)});return()=>{stopped=true;task.cancel();delete el.dataset.rendered};
 },[page,cssWidth]);
 return <div className="pdf-sheet" ref={wrapper} data-page={number} style={{width:cssWidth,height:cssWidth*ratio}}>{failed?<p role="status">{t('Não foi possível renderizar a página.','Could not render page.')}</p>:<canvas ref={canvas} aria-label={t('Página ','Page ')+number} style={{width:cssWidth,height:cssWidth*ratio}}/>}</div>;
}
export function PdfPages({doc,viewport,zoom=100,fit='width'}:{doc:PDFDocumentProxy;viewport:React.RefObject<HTMLDivElement|null>;zoom?:number;fit?:'width'|'page'}){
 const [size,setSize]=useState({width:300,height:400});
 useEffect(()=>{const el=viewport.current;if(!el)return;const measure=()=>setSize({width:Math.max(100,el.clientWidth-24),height:Math.max(100,el.clientHeight-24)});measure();const ob=new ResizeObserver(measure);ob.observe(el);return()=>ob.disconnect()},[viewport]);
 return <div className="pdf-pages">{Array.from({length:doc.numPages},(_,i)=><PdfSheet key={i+1} doc={doc} number={i+1} width={size.width} height={size.height} zoom={zoom} fit={fit}/>)}</div>;
}
