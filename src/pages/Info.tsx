import { Hero } from '../components/Hero';
import { FeatureGrid } from '../components/FeatureGrid';
import { features } from '../data/fixtures';
export default function Info({title,kind,path}:{title:string;kind:string;path:string}){return <><Hero title={title} description={kind==='legal'?'Original legal language is not reproduced in this prototype.':'An independently implemented information page.'} cta={kind==='partner'?'Explore the demo':undefined}/>{kind==='legal'?<section className="container section"><a href={'https://hashtagpaid.com'+path} rel="noreferrer">Read the original policy on its official website</a></section>:<FeatureGrid title="Concept overview" items={features}/>}</>}
