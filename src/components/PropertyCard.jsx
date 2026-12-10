import React from 'react';
import {Link} from 'react-router-dom';
import {Heart,MapPin,BedDouble,Bath,MoveUpRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
export default function PropertyCard({property:p}){
 const {saved,toggleSaved}=useApp(); const active=saved.includes(p.id);
 return <article className="property-card"><div className="card-image"><Link to={`/property/${p.id}`}><img src={p.image} alt={p.title}/></Link><span className="tag">{p.tag||p.category}</span><button className={`save-btn ${active?'active':''}`} onClick={()=>toggleSaved(p.id)} aria-label="Save property"><Heart size={18} fill={active?'currentColor':'none'}/></button></div><div className="card-body"><div className="card-location"><MapPin size={14}/>{p.locality}, {p.city}</div><Link to={`/property/${p.id}`} className="card-title">{p.title}</Link><div className="card-meta"><span><BedDouble size={16}/>{p.beds} bed</span><span><Bath size={16}/>{p.baths} bath</span><span>{p.area} sq.ft.</span></div><div className="card-bottom"><div><strong>{p.priceLabel}</strong><small>{p.period||' onwards'}</small></div><Link to={`/property/${p.id}`} className="round-arrow"><MoveUpRight size={17}/></Link></div></div></article>
}