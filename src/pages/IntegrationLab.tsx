import {useState} from 'react';
import {resolveProfile,typography} from '../research/v4/oracle.mjs';
import {CaseCardFan} from '../research/components/CaseCardFan';
import {LogoSwap} from '../research/components/LogoSwap';
import {RollButton} from '../research/components/RollButton';
import '../research/styles/lab.css';
import '../research/v4/integration.css';
export default function IntegrationLab(){
 const [width,setWidth]=useState(390);const p=resolveProfile(width);const h=typography(p,'home'),c=typography(p,'cases');
 return <div className="container v4lab"><h1>Geometry integration laboratory</h1><p>Measured numeric profiles with independent content and system fonts. Intermediate values are hypotheses, not original parity.</p>
 <label>Calibration width <select value={width} onChange={e=>setWidth(Number(e.target.value))}>{[390,810,1024,1200,1440].map(w=><option key={w}>{w}</option>)}</select></label>
 <p role="status" data-profile={p.classification}>{p.classification}</p>
 <section className="v4panel"><h2>Typography oracle</h2><div data-testid="home-type" className="v4type" style={{fontSize:h.size,lineHeight:h.lineHeight+'px',letterSpacing:h.letterSpacing+'px',fontWeight:h.weight,maxWidth:p.homeWidth}}>Creative ideas, organized.</div><div data-testid="cases-type" className="v4type" style={{fontSize:c.size,lineHeight:c.lineHeight+'px',letterSpacing:c.letterSpacing+'px',fontWeight:c.weight,maxWidth:p.casesWidth}}>Independent case examples.</div></section>
 <section className="v4panel"><h2>Navigation scroll experiment</h2><p>Sticky containment is a local hypothesis. Scroll within the panel.</p><div className="v4scroll" tabIndex={0} aria-label="Scrollable navigation experiment"><div className="v4sticky" style={{top:p.navY,minHeight:p.navHeight,maxWidth:p.navWidth}}><strong>Creator laboratory</strong><a href="#v4-wall">Wall</a></div><div className="v4spacer">Synthetic scroll area</div></div></section>
 <section id="v4-wall" className="v4panel"><h2>PhotoWall envelope experiment</h2><p>Outer height is calibrated; inner geometry is synthetic.</p><div data-testid="wall-envelope" className="v4wall" style={{height:p.wallHeight}}>{Array.from({length:6},(_,i)=><div key={i} className={'v4tile v4tile-'+i} aria-hidden="true"/>)}</div></section>
 <section className="v4panel"><h2>CTA motion experiment</h2><p>500 ms transform and 300 ms color transition; endpoint and easing are hypotheses.</p><button className="v4cta" type="button" onClick={()=>setWidth(390)}>Reset calibration</button></section>
 <div className="lab v4reuse"><CaseCardFan/><LogoSwap/><RollButton/></div></div>;
}
