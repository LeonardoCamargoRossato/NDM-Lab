import type {ReactNode} from 'react';
export type LcrActionIconName='zoom-in'|'zoom-out'|'download'|'expand'|'close'|'previous'|'next';
const paths:Record<LcrActionIconName,ReactNode>={
 'zoom-in':<><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.5 4.5M10.8 7.7v6.2m-3.1-3.1h6.2"/></>,
 'zoom-out':<><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.5 4.5m-10.7-5.2v-6.2"/></>,
 download:<path d="M12 3v11m-4-4 4 4 4-4M5 17v3h14v-3"/>,
 expand:<path d="M4 9V4h5M4 4l6 6m10-1V4h-5m5 0-6 6M4 15v5h5m-5 0 6-6m10 1v5h-5m5 0-6-6"/>,
 close:<path d="m6 6 12 12M18 6 6 18"/>,
 previous:<path d="m15 18-6-6 6-6"/>,
 next:<path d="m9 18 6-6-6-6"/>
};
export function LcrActionIcon({name}:{name:LcrActionIconName}){return <svg className="lcr-action-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>}
