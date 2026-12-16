import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
export function useNavigationState() {
 const { pathname } = useLocation();
 const [opened, setOpened] = useState(false);
 useEffect(() => { setOpened(false); window.scrollTo(0,0); },[pathname]);
 useEffect(() => { if (!opened) return; const close=(e: KeyboardEvent)=>{ if(e.key==='Escape')setOpened(false); }; document.addEventListener('keydown',close); return()=>document.removeEventListener('keydown',close); },[opened]);
 return { opened, toggle:()=>setOpened(v=>!v),close:()=>setOpened(false) };
}
