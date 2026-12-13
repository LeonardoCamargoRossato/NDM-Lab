import {useState} from 'react';
import {useLanguage} from '../../locales/LanguageContext';
type Source={provider:'drive'|'youtube';id:string};
export default function CourseVideoPlayer({source}:{source:Source}){
 const {t}=useLanguage();const [active,setActive]=useState(false);const drive=source.provider==='drive';const embed=drive?'https://drive.google.com/file/d/'+source.id+'/preview':'https://www.youtube-nocookie.com/embed/'+source.id;const url=drive?'https://drive.google.com/file/d/'+source.id+'/view':'https://www.youtube.com/watch?v='+source.id;
 return <div className="course-video"><div className="course-video-stage">{active?<iframe src={embed} title="Videocast RPD" allow="autoplay; encrypted-media; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<button type="button" onClick={()=>setActive(true)}><span aria-hidden="true">▶</span>{t('Carregar videocast','Load videocast')}</button>}</div><div className="course-media-controls"><a href={url} target="_blank" rel="noopener noreferrer">{t('Abrir vídeo na fonte','Open video at source')}</a></div><p className="course-media-note">{t('Arquivo público por link no Drive. Reprodução sujeita à disponibilidade do player externo.','Public link on Drive. Playback depends on the external player.')}</p></div>
}
