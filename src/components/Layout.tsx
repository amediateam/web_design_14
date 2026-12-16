import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
export function Layout({children}:{children:ReactNode}) {return <><a className="skip" href="#content">Skip to content</a><aside className="notice">Independent research demo — no affiliation or live services.</aside><Header/><main id="content" tabIndex={-1}>{children}</main><Footer/></>}
