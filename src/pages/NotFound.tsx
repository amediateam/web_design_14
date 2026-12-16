import { Link } from 'react-router-dom';
export default function NotFound(){return <section className="container section"><h1>Page not available</h1><p>This path is not part of the current route inventory.</p><Link to="/">Return home</Link></section>}
