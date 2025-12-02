import React from "react";

const stack=['React','JavaScript','TypeScript','HTML','CSS','Vite','Jest','RTL','Git','Accessibility']
export default function Skills(){return(<div className="card"><h2 className="section-title">Skills</h2>
<div className="skills">{stack.map(s=><span key={s} className="pill">{s}</span>)}</div></div>)}