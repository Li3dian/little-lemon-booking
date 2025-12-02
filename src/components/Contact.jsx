import React,{useState}from'react'
export default function Contact({onSuccess}){
 const[form,setForm]=useState({name:'',email:'',message:''});const[errors,setErrors]=useState({})
 const validate=()=>{const e={};if(!form.name.trim())e.name='Name is required'
 if(!form.email.trim())e.email='Email is required';else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))e.email='Enter a valid email'
 if(!form.message.trim())e.message='Message is required';return e}
 const submit=(ev)=>{ev.preventDefault();const e=validate();setErrors(e);if(Object.keys(e).length===0){onSuccess&&onSuccess();setForm({name:'',email:'',message:''})}}
 const bind=k=>({value:form[k],onChange:e=>setForm(f=>({...f,[k]:e.target.value}))})
 return(<div className="card"><h2 className="section-title">Contact</h2>
 <form onSubmit={submit} className="grid" style={{gap:12}}>
 <label className="field"><span>Name</span><input className="input" placeholder="Your name" aria-label="name" {...bind('name')}/>{errors.name&&<span className="error">{errors.name}</span>}</label>
 <label className="field"><span>Email</span><input className="input" placeholder="you@example.com" aria-label="email" {...bind('email')}/>{errors.email&&<span className="error">{errors.email}</span>}</label>
 <label className="field"><span>Message</span><textarea className="textarea" placeholder="Say hello..." aria-label="message" {...bind('message')}/>{errors.message&&<span className="error">{errors.message}</span>}</label>
 <div style={{display:'flex',gap:10,marginTop:4}}><button className="btn" type="submit">Send</button>
 <button className="btn secondary" type="button" onClick={()=>setForm({name:'',email:'',message:''})}>Reset</button></div>
 </form></div>) }