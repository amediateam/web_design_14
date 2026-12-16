import {useState} from 'react';
import wallSamples from '../research/v4/wall-samples.json';
import {resolveProfile,typography} from '../research/v4/oracle.mjs';
import {CaseCardFan} from '../research/components/CaseCardFan';
import {LogoSwap} from '../research/components/LogoSwap';
import {RollButton} from '../research/components/RollButton';
import '../research/styles/lab.css';
import '../research/v4/integration.css';
export default function IntegrationLab(){
 const [width,setWidth]=useState(390);const p=resolveProfile(width);const h=typography(p,'home'),c=typography(p,'cases');const sample=wallSamples[String(width) as keyof typeof wallSamples];
 const frame='<!doctype html><html lang="en"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;font:16px Arial,sans-serif;background:#fff;color:#202c29}nav{position:fixed;top:'+p.navY+'px;left:50%;transform:translateX(-50%);width:min(calc(100% - 24px),'+p.navWidth+'px);min-height:'+p.navHeight+'px;display:flex;align-items:center;justify-content:center;background:#d7f28b;border-radius:12px}main{height:1300px;padding:130px 12px;background:repeating-linear-gradient(0deg,#fff,#fff 70px,#f0f1ed 70px,#f0f1ed 71px)}</style><nav>Creator laboratory</nav><main>Synthetic scroll area</main></html>';
 return <div className="container v4lab"><h1>Geometry integration laboratory</h1><p>Measured numeric profiles with independent content and system fonts. Intermediate values are hypotheses, not original parity.</p>
 <label>Calibration width <select value={width} onChange={e=>setWidth(Number(e.target.value))}>{[390,810,900,1024,1200,1440].map(w=><option key={w}>{w}</option>)}</select></label>
 <p role="status" data-profile={p.classification}>{p.classification}</p>
 <section className="v4panel"><h2>Typography oracle</h2><div data-testid="home-type" className="v4type" style={{fontSize:h.size,lineHeight:h.lineHeight+'px',letterSpacing:h.letterSpacing+'px',fontWeight:h.weight,maxWidth:p.homeWidth}}>Creative ideas, organized.</div><div data-testid="cases-type" className="v4type" style={{fontSize:c.size,lineHeight:c.lineHeight+'px',letterSpacing:c.letterSpacing+'px',fontWeight:c.weight,maxWidth:p.casesWidth}}>Independent case examples.</div></section>
 <section className="v4panel"><h2>Navigation scroll experiment</h2><p>Fixed ancestor observed in V4. Scroll within the isolated frame.</p><iframe key={width} className="v4fixedframe" title="Fixed navigation experiment" sandbox="" srcDoc={frame}/></section>
 <section id="v4-wall" className="v4panel"><h2>PhotoWall envelope experiment</h2><p>Outer height is calibrated. Measured intersecting rectangles are normalized into the local panel when available; artwork is synthetic.</p><div data-testid="wall-envelope" className={sample?"v4wall v4measuredwall":"v4wall"} style={{height:p.wallHeight}}>{sample?sample.map(([x,y,w,h],i)=><div key={i} className={"v4tile v4tile-"+(i%6)} style={{position:"absolute",left:x/p.width*100+"%",top:y/p.wallHeight*100+"%",width:w/p.width*100+"%",height:h/p.wallHeight*100+"%"}} aria-hidden="true"/>):Array.from({length:6},(_,i)=><div key={i} className={"v4tile v4tile-"+i} aria-hidden="true"/>)}</div></section>
 <section className="v4panel"><h2>CTA motion experiment</h2><p>500 ms transform, 300 ms color, observed 1.04 endpoint and overshoot easing; colors are independent.</p><button className="v4cta" type="button" onClick={()=>setWidth(390)}>Reset calibration</button></section>
 <div className="lab v4reuse"><CaseCardFan/><LogoSwap/><RollButton/></div></div>;
}
