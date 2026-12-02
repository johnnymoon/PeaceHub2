import React, {useState} from 'react';
import {NavLink,Outlet,useNavigate,Link} from 'react-router-dom';
import {BookOpen,LayoutDashboard,MapPinned,FolderKanban,Users,Settings,LogOut,ShieldCheck,KeyRound,Mail,Building2,BarChart3,UserCircle,ChevronDown,Newspaper,SlidersHorizontal,Menu,X,MessageSquare} from 'lucide-react';
import {useAuth} from '../context/Auth';
export default function Layout(){
 const {user,logout,hasPermission}=useAuth();const nav=useNavigate();const [mobileNavOpen,setMobileNavOpen]=useState(false);
 const links=[];
 if(hasPermission('dashboard.view'))links.push(['/dashboard','Dashboard',LayoutDashboard]);
 links.push(['/repository','Knowledge',BookOpen]);
 links.push(['/forum','Forum',MessageSquare]);
 if(hasPermission('actions.view'))links.push(['/actions','Peace Actions',FolderKanban]);
 if(hasPermission('organisations.view'))links.push(['/actors','Peace Actors',MapPinned]);
 const contentAdminLinks=[];
 const userAdminLinks=[];
 const settingsAdminLinks=[];
 if(hasPermission('content.review'))contentAdminLinks.push(['/review','Approvals',ShieldCheck]);
 if(user?.role==='System Administrator')contentAdminLinks.push(['/news-management','News Management',Newspaper]);
 if(user?.role==='System Administrator')contentAdminLinks.push(['/landing-slider-settings','Landing Page Slider',SlidersHorizontal]);
 if(hasPermission('users.view'))userAdminLinks.push(['/users','User Management',Users]);
 if(hasPermission('users.create'))userAdminLinks.push(['/invitations','User Invitations',Mail]);
 if(hasPermission('organisations.manage'))userAdminLinks.push(['/organisation-admin','Organisation Management',Building2]);
 if(user?.role==='System Administrator')userAdminLinks.push(['/roles','Access Control',KeyRound]);
 if(hasPermission('reports.view'))settingsAdminLinks.push(['/reports','Administrative Dashboard',BarChart3]);
 if(hasPermission('settings.view'))settingsAdminLinks.push(['/admin','Settings',Settings]);
 return <div className="shell"><button className="mobile-nav-backdrop" aria-label="Close navigation" onClick={()=>setMobileNavOpen(false)} hidden={!mobileNavOpen}/><aside className={`sidebar${mobileNavOpen?' mobile-open':''}`}><button className="mobile-drawer-close" aria-label="Close menu" onClick={()=>setMobileNavOpen(false)}><X size={21}/></button><Link to="/" className="brand" aria-label="Peace Hub home"><div className="brandmark governmentmark"><img src="/office-special-assistant-logo.webp" alt="Office of the Senior Special Assistant on Community Engagement (North-Central)" onError={e=>{e.currentTarget.src="/office-special-assistant-logo.webp"}}/></div><div><b>Peace Hub</b><small>Knowledge & Learning</small></div></Link><nav>{links.map(([to,label,Icon])=><NavLink end={to==='/'} to={to} key={to} onClick={()=>setMobileNavOpen(false)}><Icon size={18}/>{label}</NavLink>)}{(contentAdminLinks.length+userAdminLinks.length+settingsAdminLinks.length)>0&&<details className="navadmin"><summary><Settings size={18}/>Admin <ChevronDown size={15}/></summary><div className="adminnavgroups">{contentAdminLinks.length>0&&<details className="adminnavgroup"><summary>Content<ChevronDown size={13}/></summary><div className="adminnavlinks">{contentAdminLinks.map(([to,label,Icon])=><NavLink to={to} key={to} onClick={()=>setMobileNavOpen(false)}><Icon size={15}/>{label}</NavLink>)}</div></details>}{userAdminLinks.length>0&&<details className="adminnavgroup"><summary>Users<ChevronDown size={13}/></summary><div className="adminnavlinks">{userAdminLinks.map(([to,label,Icon])=><NavLink to={to} key={to} onClick={()=>setMobileNavOpen(false)}><Icon size={15}/>{label}</NavLink>)}</div></details>}{settingsAdminLinks.length>0&&<details className="adminnavgroup"><summary>Settings<ChevronDown size={13}/></summary><div className="adminnavlinks">{settingsAdminLinks.map(([to,label,Icon])=><NavLink to={to} key={to} onClick={()=>setMobileNavOpen(false)}><Icon size={15}/>{label}</NavLink>)}</div></details>}</div></details>}</nav><div className="sidebottom"><Link to="/profile" className="avatar" title="My profile">{user?.name?.slice(0,1)||'U'}</Link><div className="userbox"><b>{user?.name}</b><small>{user?.role}</small></div><button className="iconbtn" title="Sign out" onClick={()=>{logout();nav('/login')}}><LogOut size={17}/></button></div></aside><main className="main"><div className="mobile-topbar"><button className="mobile-menu-button" aria-label="Open navigation" onClick={()=>setMobileNavOpen(true)}><Menu size={22}/></button><strong>Peace Hub</strong><span>{user?.name?.slice(0,1)||'U'}</span></div><section className="content"><Outlet/></section></main></div>;
}
