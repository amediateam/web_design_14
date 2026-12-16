import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
// Static HTML evidence shows join pages use a different shell. Local design is independent.
export function Layout({children}:{children:ReactNode}) {
 const {pathname}=useLocation();
 const focused=pathname==='/join'||pathname==='/join/brands';
 return <><a className="skip" href="#content">Skip to content</a><aside className="notice">Independent research demo — no affiliation or live services.</aside>{focused?<header className="container focused-header"><Link to="/" className="wordmark">creator<span>lab.</span></Link><Link to="/">Return home</Link></header>:<Header/>}<main id="content" tabIndex={-1}>{children}</main>{!focused&&<Footer/>}</>;
}
