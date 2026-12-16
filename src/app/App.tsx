import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout';
import routes from '../config/routes.json';
const Home = lazy(() => import('../pages/Home'));
const Creators = lazy(() => import('../pages/Creators'));
const Listing = lazy(() => import('../pages/Listing'));
const Info = lazy(() => import('../pages/Info'));
const Join = lazy(() => import('../pages/Join'));
const ComponentLab = lazy(() => import('../pages/ComponentLab'));
const IntegrationLab = lazy(() => import('../pages/IntegrationLab'));
const ResponsiveLab = lazy(() => import('../pages/ResponsiveLab'));
const PhaseLab = lazy(() => import('../pages/PhaseLab'));
const TemporalHome = lazy(() => import('../pages/TemporalHome'));
const FanLab = lazy(() => import('../pages/FanLab'));
const FanTransition = lazy(() => import('../pages/FanTransition'));
const FanGeometry = lazy(() => import('../pages/FanGeometry'));
const ConstraintLab = lazy(() => import('../pages/ConstraintLab'));
const LayoutV12 = lazy(() => import('../pages/LayoutV12'));
const HeightLab = lazy(() => import('../pages/HeightLab'));
const ProgressLab = lazy(() => import('../pages/ProgressLab'));
const ProtectedFan = lazy(() => import('../pages/ProtectedFan'));
const ProtectedHomeV16 = lazy(() => import('../pages/ProtectedHomeV16'));
const EventHomeV17 = lazy(() => import('../pages/EventHomeV17'));
const ResponsiveHomeV18 = lazy(() => import('../pages/ResponsiveHomeV18'));
const CaptureHomeV19 = lazy(() => import('../pages/CaptureHomeV19'));
const NotFound = lazy(() => import('../pages/NotFound'));
export default function App() {
 return <Layout><Suspense fallback={<p role="status" className="container">Loading page…</p>}><Routes>
 {routes.map(r => <Route key={r.path} path={r.path} element={r.kind==='home'?<Home/>:r.kind==='creators'?<Creators/>:r.kind==='resources'||r.kind==='cases'?<Listing key={r.kind} kind={r.kind}/>:r.kind==='join'||r.kind==='demo'?<Join demo={r.kind==='demo'}/>:<Info title={r.label} kind={r.kind} path={r.path}/>}/>)}
 <Route path="/research/components" element={<ComponentLab/>}/>
 <Route path="/research/integration" element={<IntegrationLab/>}/>
 <Route path="/research/responsive" element={<ResponsiveLab/>}/>
 <Route path="/research/phase" element={<PhaseLab/>}/>
 <Route path="/research/home-v7" element={<TemporalHome/>}/>
 <Route path="/research/fan-v8" element={<FanLab/>}/>
 <Route path="/research/fan-v9" element={<FanTransition/>}/>
 <Route path="/research/fan-v10" element={<FanGeometry/>}/>
 <Route path="/research/fan-v11" element={<ConstraintLab/>}/>
 <Route path="/research/fan-v12" element={<LayoutV12/>}/>
 <Route path="/research/fan-v13" element={<HeightLab/>}/>
 <Route path="/research/fan-v14" element={<ProgressLab/>}/>
 <Route path="/research/fan-v15" element={<ProtectedFan/>}/>
 <Route path="/research/home-v16" element={<ProtectedHomeV16/>}/>
 <Route path="/research/home-v17" element={<EventHomeV17/>}/>
 <Route path="/research/home-v18" element={<ResponsiveHomeV18/>}/>
 <Route path="/research/home-v19" element={<CaptureHomeV19/>}/>
 <Route path="*" element={<NotFound/>}/></Routes></Suspense></Layout>;
}
