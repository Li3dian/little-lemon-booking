import React from "react";

const links=[{href:'#about',label:'About'},{href:'#projects',label:'Projects'},{href:'#skills',label:'Skills'},{href:'#contact',label:'Contact'}]
export default function Navbar(){
 return(<nav className="nav"><div className="container nav-inner">
 <div className="brand">Raj Sharma</div>
 <div className="menu">{links.map(l=><a key={l.href} href={l.href} aria-label={l.label}>{l.label}</a>)}</div>
 </div></nav>) }