import {useState} from 'react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../../locales/LanguageContext';
import {assets} from '../../lib/Assets';
import ImageViewer from '../../components/viewers/ImageViewer';
import CoursePdfPreview from '../../components/viewers/CoursePdfPreview';
import CourseVideoPlayer from '../../components/viewers/CourseVideoPlayer';
import catalog from '../../content/CourseWorks.json';

const root=import.meta.env.BASE_URL+'assets/course-te279/works/';
export default function CourseWorkPage(){
 const {t,lang}=useLanguage();const [opened,setOpened]=useState(false);const [caseOpened,setCaseOpened]=useState(false);const pt=lang==='pt';
 const alt=t('Infográfico didático do RPD com três exemplos','RPD teaching infographic with three examples');
 return <div className="course-works-page">
 <p className="eyebrow">ITA · TE-279 · 2026</p><h1>{t('Trabalhos desenvolvidos na disciplina','Course work')}</h1>
 <section className="panel course-work-intro"><p>{t('Disciplina: Tomada de Decisão Naturalista (TE-279). Prof. Dr. Moacyr Machado Cardoso Júnior. Ordem crescente pelo primeiro marco documental verificável de cada trabalho. Prazos, avisos, avaliações e datas de arquivos não equivalem à entrega efetiva.','Course: Naturalistic Decision Making (TE-279). Prof. Dr. Moacyr Machado Cardoso Júnior. Ordered by the earliest verified documentary milestone for each work. Deadlines, announcements, grades and file dates do not establish actual submission dates.')}</p></section>
 <div className="academic-work-grid course-work-list">{catalog.map((w,i)=>{const title=pt?w.titlePt:w.titleEn;const src=w.path?root+w.path:'';
 return <article className="panel academic-work-card" key={w.id} data-work-id={w.id}>
 <div className="work-info"><p className="eyebrow">{String(i+1).padStart(2,'0')} · {w.method}</p><h2>{title}</h2><p>{pt?w.descriptionPt:w.descriptionEn}</p><p><strong>{t('Material desenvolvido:','Material developed:')}</strong> {pt?w.outputPt:w.outputEn}</p><p><strong>{t('Registro de data:','Date record:')}</strong> {pt?w.datePt:w.dateEn}</p><p className="work-status">{pt?w.statusPt:w.statusEn}</p></div>
 <div className="work-media">{w.kind==='pdf'?<CoursePdfPreview src={src} title={title}/>:w.kind==='video'?<CourseVideoPlayer source={{provider:'drive',id:'1Ppr3b8VcOZ3rxK9TD4CVFVRZgXg_EXW3'}}/>:w.kind==='html'?<div className="course-case-preview">{caseOpened?<iframe title={title} src={src} sandbox="allow-scripts" loading="lazy"/>:<button type="button" onClick={()=>setCaseOpened(true)}>{t('Carregar estudo de caso','Load case study')}</button>}<div className="course-media-controls"><a href={src} target="_blank" rel="noopener noreferrer">{t('Abrir estudo de caso','Open case study')}</a><a href={src} download>{t('Baixar HTML publicado','Download published HTML')}</a></div></div>:w.kind==='image'?<><button className="screenshot-card course-visual" type="button" onClick={()=>setOpened(true)}><img src={assets.rpdOriginal} loading="lazy" alt={alt}/><span>{t('Ver infográfico enviado','View submitted infographic')}</span></button><a href={assets.rpdOriginal} download>{t('Baixar PNG original','Download original PNG')}</a></>:w.kind==='restricted'?<div className="work-access-note"><strong>{t('Acervo científico protegido','Protected scientific collection')}</strong><Link to="/artigo/informacoes-suplementares">{t('Acessar Supplementary Information','Open Supplementary Information')}</Link></div>:<div className="work-access-note"><strong>{t('Publicação pendente de autorização','Publication pending authorization')}</strong><p>{t('O documento não foi incluído no site.','The document has not been included on the site.')}</p></div>}</div>
 </article>})}</div>{opened&&<ImageViewer src={assets.rpdOriginal} alt={alt} onDismiss={()=>setOpened(false)}/>}</div>;
}
