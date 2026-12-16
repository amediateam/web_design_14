import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { createDemoPreview } from '../services/demo';
export default function Join({demo}:{demo:boolean}){const [message,setMessage]=useState('');return <><Hero title={demo?'Brand workflow preview':'Explore collaboration paths'} description="This research demo does not create accounts, collect contact details, or send submissions."/><section className="container section"><div className="grid"><article className="tile"><h2>Brands</h2>{demo?<button className="button" onClick={()=>setMessage(createDemoPreview('Brand').message)}>Open local preview</button>:<Link className="button" to="/join/brands">Brand demo</Link>}</article><article className="tile"><h2>Creators</h2><button className="button" onClick={()=>setMessage(createDemoPreview('Creator').message)}>Open local preview</button></article></div><p role="status">{message}</p></section></>}
