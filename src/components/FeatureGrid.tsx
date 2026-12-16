export type Feature={title:string;description:string};
export function FeatureGrid({title,items}:{title:string;items:Feature[]}){return <section className="container section"><h2>{title}</h2><div className="grid">{items.map((item,i)=><article className="tile" key={item.title}><span className="eyebrow">0{i+1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>}
