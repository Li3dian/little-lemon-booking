import React from "react";

const items=[{title:'Smart Calculator',desc:'Calculator with add/multiply/divide/reset logic and tests.',link:'#'},
{title:'Movie Explorer',desc:'Search & filter movies with routing + API.',link:'#'},
{title:'Task Flow',desc:'Kanban task manager with drag-and-drop.',link:'#'}]
function Card({title,desc,link}){return(<div className="card project-card"><h3>{title}</h3><p className="muted">{desc}</p>
<div style={{marginTop:10}}><a className="btn secondary" href={link} aria-label={`Open ${title}`}>Open</a></div></div>)}
export default function Projects(){return(<div><h2 className="section-title">Projects</h2>
<div className="grid cols-3">{items.map(p=><Card key={p.title}{...p}/>)}</div></div>)}