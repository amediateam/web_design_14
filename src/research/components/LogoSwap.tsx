import {useState} from 'react';
const marks=['Studio A','Studio B','Studio C'];
export function LogoSwap(){const [active,setActive]=useState(0);return <section className="lab-section" aria-labelledby="marks-title"><h2 id="marks-title">Wordmark swap experiment</h2><p>Fictional labels only; manual switching by design.</p><div className="lab-mark" aria-live="polite" key={active}>{marks[active]}</div><div className="lab-controls"><button type="button" onClick={()=>setActive(i=>(i+1)%marks.length)}>Next wordmark</button></div></section>;}
