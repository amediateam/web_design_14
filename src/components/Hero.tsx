import { Link } from 'react-router-dom';
export function Hero({title,description,cta,href='/join/brands'}:{title:string;description:string;cta?:string;href?:string}){return <section className="hero container"><p className="eyebrow">Creator collaboration / Research prototype</p><h1>{title}</h1><p className="lead">{description}</p>{cta&&<Link className="button" to={href}>{cta}</Link>}</section>}
