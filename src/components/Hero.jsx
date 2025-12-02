import React from "react";

export default function Hero(){
 return(<section className="hero"><div>
 <span className="badge">Frontend Developer</span>
 <h1 className="title">Hi, I'm Raj Sharma — I craft clean, fast React apps.</h1>
 <p className="muted">I build responsive SPAs with a11y and performance in mind.</p>
 <div style={{display:'flex',gap:10,marginTop:16}}>
 <a className="btn" href="#projects">View Projects</a>
 <a className="btn secondary" href="#contact">Contact Me</a>
 </div></div><div className="card"><p className="muted">Quick Stats</p>
 <div className="grid cols-2" style={{marginTop:12}}><div className="card"><strong>10+</strong><br/><span className="muted">Projects</span></div>
 <div className="card"><strong>3 yrs</strong><br/><span className="muted">Experience</span></div></div></div></section>) }