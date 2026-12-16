import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { ConceptArt } from '../components/ConceptArt';
import { FeatureGrid } from '../components/FeatureGrid';
import { features } from '../data/fixtures';
export default function Home(){return <><Hero title="Make creator programs work together." description="An independent concept for organizing collaboration, campaign workflows and learning." cta="Explore the brand demo"/><ConceptArt/><FeatureGrid title="Three connected building blocks" items={features}/><section className="container section split"><h2>Build a repeatable process.</h2><p>Move from discovering collaborators to reviewing outcomes with a consistent approach.</p><Link to="/case-studies">Browse sample scenarios</Link></section><section className="container section"><h2>Ready to explore?</h2><Link className="button" to="/join">Choose your path</Link></section></>}
