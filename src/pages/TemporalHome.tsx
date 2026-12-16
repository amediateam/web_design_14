import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {FeatureGrid} from '../components/FeatureGrid';
import {features} from '../data/fixtures';
import {CaseCardFan} from '../research/components/CaseCardFan';
import {LogoSwap} from '../research/components/LogoSwap';
import {RollButton} from '../research/components/RollButton';
import {phaseAt,profile,tiles} from '../research/v7/temporal.mjs';
import '../research/styles/lab.css';
import '../research/v7/home.css';
export default function TemporalHome(){
 const [width,setWidth]=useState(()=>window.innerWidth),[elapsed,setElapsed]=useState(0),[velocity,setVelocity]=useState(0);
 useEffect(()=>{const resize=()=>setWidth(window.innerWidth);window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize);},[]);
 const w=Math.max(320,Math.min(2560,width)),p=profile(w),phase=phaseAt({elapsed,velocity,period:p.period});
 return <div className="v7home"><section className="container v7intro"><p>Protected independent V7 integration · research preview</p><h1>Creative collaboration, in motion.</h1><p>Observed geometry with synthetic artwork. Motion controls are a local simulation, not verified original behavior.</p><Link className="button" to="/join/brands">Explore the local demo</Link></section><section className="container v7panel"><h2>Photo wall geometry</h2><p data-testid="v7-profile">{p.columns} columns · {p.gap}px gap</p><label>Elapsed milliseconds <input type="range" min="0" max="8000" step="100" value={elapsed} onChange={e=>setElapsed(Number(e.target.value))}/></label><label>Simulated velocity <select value={velocity} onChange={e=>setVelocity(Number(e.target.value))}><option value="0">Static</option><option value="-60">Left 60 px/s</option><option value="60">Right 60 px/s</option></select></label><output data-testid="v7-phase">{phase.toFixed(2)} px</output></section><div className="v7wall" data-testid="v7wall" style={{height:p.wall}} aria-hidden="true">{tiles(w,phase).map((c,i)=><div className="v7tile" key={i} style={{left:c.x/w*100+'%',width:c.width/w*100+'%',top:c.y,height:c.height}}>{c.paired&&<span style={{top:c.height+p.gap,height:c.height}}/>}</div>)}</div><FeatureGrid title="Independent collaboration concepts" items={features}/><div className="container lab v7extras"><CaseCardFan/><LogoSwap/><RollButton/></div></div>;
}
