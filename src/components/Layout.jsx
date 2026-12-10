import React from 'react';
import {Link,NavLink,useNavigate} from 'react-router-dom';
import {House,Heart,UserRound,Menu,Plus,LogOut} from 'lucide-react';
import {useApp} from '../context/AppContext';
export function Header(){
 const {user,saved,logout}=useApp(); const nav=useNavigate();
 return <header className="header"><div className="nav wrap"><Link to="/" className="brand"><span className="brand-mark"><House size={20}/></span><span>estate<span className="brand-light">stay</span><small>INDIA</small></span></Link>
 <nav className="desktop-nav"><NavLink to="/search">Explore stays</NavLink><a href="/#how">How it works</a><a href="/#about">About</a></nav>
 <div className="nav-actions"><Link className="saved-link" to="/saved"><Heart size={17}/><span>Saved</span>{saved.length>0&&<b>{saved.length}</b>}</Link>{user?<><Link className="btn btn-outline btn-small" to="/dashboard">Dashboard</Link><button className="icon-btn" title="Log out" onClick={()=>{logout();nav('/')}}><LogOut size={18}/></button></>:<><Link className="login-link" to="/login">Log in</Link><Link className="btn btn-dark btn-small" to="/register">Get started</Link></>}</div></div></header>
}
export function Footer(){return <footer className="footer"><div className="wrap footer-grid"><div><Link to="/" className="brand footer-brand"><span className="brand-mark"><House size={20}/></span><span>estate<span className="brand-light">stay</span><small>INDIA</small></span></Link><p>Better spaces. Better beginnings.<br/>Find a place to call yours.</p></div><div><b>Discover</b><Link to="/search?category=Buy">Buy a home</Link><Link to="/search?category=Rent">Rent a home</Link><Link to="/search?category=PG">PG accommodation</Link></div><div><b>For partners</b><Link to="/dashboard">List your property</Link><Link to="/register">Create an account</Link></div><div><b>EstateStay</b><a href="/#about">About us</a><a href="mailto:hello@estatestay.in">Contact</a><span>India · Made for living</span></div></div><div className="wrap copyright">© {new Date().getFullYear()} EstateStay India. All rights reserved.</div></footer>}
export default function Layout({children}){return <><Header/>{children}<Footer/></>}
