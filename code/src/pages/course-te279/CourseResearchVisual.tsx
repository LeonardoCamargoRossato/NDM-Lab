import {Link} from 'react-router-dom';
import {useLanguage} from '../../locales/LanguageContext';
import {assets} from '../../lib/Assets';

export default function CourseResearchVisual({proposal}:{proposal:boolean}){
 const {t}=useLanguage();
 return <div className="course-research-visual">
 {proposal?<figure className="course-research-figure"><img src={assets.manifestoCover} loading="lazy" alt={t('Imagem pública do Manifesto Quântico Nacional','Public image of the National Quantum Manifesto')}/><figcaption>{t('Contexto público da proposta — imagem do Manifesto Quântico Nacional. Não é uma reprodução da apresentação reservada.','Public proposal context — National Quantum Manifesto image. Not a reproduction of the restricted presentation.')}</figcaption></figure>:<>
 <figure className="course-research-figure"><svg className="course-research-diagram" viewBox="0 0 720 390" role="img" aria-labelledby="course-research-diagram-title" xmlns="http://www.w3.org/2000/svg">
 <title id="course-research-diagram-title">{t('Diagrama conceitual público da pesquisa','Public conceptual research diagram')}</title>
 <rect width="720" height="390" rx="16" fill="#f3f7fb"/><path d="M0 76H720" stroke="#d5e2ee"/><text x="30" y="34" fill="#234d70" fontSize="13" fontWeight="700" letterSpacing="1.4">NDM LAB · TE-279</text><text x="30" y="58" fill="#163854" fontSize="22" fontWeight="700">{t('Contexto da pesquisa','Research context')}</text>
 <g fill="#fff" stroke="#b4ccde" strokeWidth="1.5"><rect x="30" y="102" width="316" height="93" rx="12"/><rect x="374" y="102" width="316" height="93" rx="12"/><rect x="178" y="235" width="364" height="83" rx="12" fill="#234d70" stroke="#234d70"/></g>
 <g textAnchor="middle" fill="#234d70"><text x="188" y="137" fontSize="19" fontWeight="700">{t('Tecnologias emergentes','Emerging technologies')}</text><text x="188" y="164" fontSize="14">{t('Manifesto Quântico Nacional','National Quantum Manifesto')}</text><text x="532" y="137" fontSize="19" fontWeight="700">{t('Decisões de gestores','Managers’ decisions')}</text><text x="532" y="164" fontSize="14">{t('Contexto organizacional','Organizational context')}</text></g>
 <path d="M188 195V215H360V235M532 195V215H360" fill="none" stroke="#287fa5" strokeWidth="2.5"/><path d="m354 228 6 7 6-7" fill="none" stroke="#287fa5" strokeWidth="2.5"/>
 <text x="360" y="270" fill="#fff" textAnchor="middle" fontSize="18" fontWeight="700">{t('Tomada de Decisão Naturalista','Naturalistic Decision Making')}</text><text x="360" y="294" fill="#d5e7f5" textAnchor="middle" fontSize="14">{t('Perspectiva conceitual da pesquisa','Conceptual research perspective')}</text>
 <rect x="30" y="343" width="660" height="26" rx="6" fill="#e6edf4"/><text x="360" y="360" textAnchor="middle" fontSize="12" fill="#34516a">{t('Ilustração pública · sem dados ou resultados inéditos','Public illustration · no unpublished data or results')}</text></svg><figcaption>{t('Diagrama contextual ilustrativo, criado para esta página. Não reproduz figuras, protocolo ou resultados do artigo.','Illustrative contextual diagram created for this page. Does not reproduce manuscript figures, protocol or results.')}</figcaption></figure>
 <div className="course-research-restricted"><strong>{t('Manuscrito inédito — publicação restrita','Unpublished manuscript — restricted publication')}</strong><p>{t('O artigo integral não pode ser disponibilizado aqui. Consulte somente as informações públicas e as condições de solicitação de acesso.','The complete paper cannot be made available here. Consult only public information and access request conditions.')}</p><Link className="course-supplementary-action" to="/artigo/informacoes-suplementares"><span>Supplementary Information</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link></div>
 </>}
 </div>;
}
