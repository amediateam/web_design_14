import { Link } from 'react-router-dom';
import routes from '../config/routes.json';
export function Footer(){return <footer className="footer"><div className="container"><h2>Explore the demo</h2><div className="footer-links">{routes.map(r=><Link key={r.path} to={r.path}>{r.label}</Link>)}</div><p>Independent implementation. All illustrations and sample records are synthetic.</p></div></footer>}
