"use client";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowDown, Braces, Database, Globe2, Layers3, Moon, Sun, Sparkles, Workflow, Check, Link2 } from "lucide-react";
import type { Architecture } from "../data/project-architecture";

const icons = {input:Globe2,service:Braces,queue:Workflow,data:Database,output:Layers3,ai:Sparkles};

export function CaseThemeToggle() {
  const [theme,setTheme]=useState("dark");
  useEffect(()=>{const saved=localStorage.getItem("kishan-theme");if(saved==="light"||saved==="dark"){setTheme(saved);document.documentElement.dataset.theme=saved;}},[]);
  function toggle(){const next=theme==="dark"?"light":"dark";setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem("kishan-theme",next);}
  return <button className="icon-button" aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"} onClick={toggle}>{theme==="dark"?<Sun size={19}/>:<Moon size={19}/>}</button>;
}
export function CopyStudyLink(){
  const [copied,setCopied]=useState(false);
  const [failed,setFailed]=useState(false);
  async function copy(){try{await navigator.clipboard.writeText(window.location.href);setCopied(true);setFailed(false);setTimeout(()=>setCopied(false),2500)}catch{setFailed(true)}}
  return <div className="share-study"><button className="secondary-button" onClick={copy}>{copied?<Check size={17}/>:<Link2 size={17}/>} {copied?"Link copied":"Copy case study link"}</button>{failed&&<small role="status">Copy the address from your browser.</small>}</div>;
}
export function ArchitectureDiagram({architecture}:{architecture:Architecture}){
  const [selected,setSelected]=useState(0);
  const step=architecture.steps[selected];
  return <div className="architecture-panel">
    <div className="architecture-grid" role="group" aria-label="Select a workflow stage">
      {architecture.steps.map((item,i)=>{const Icon=icons[item.kind];return <div className="architecture-step-wrap" key={item.title}>
        <button className={"architecture-step "+(selected===i?"selected":"")} aria-pressed={selected===i} onClick={()=>setSelected(i)}>
          <span className={"architecture-icon architecture-icon-"+item.kind}><Icon size={23}/></span>
          <strong>{item.title}</strong><small>{item.technology}</small>
        </button>
        {i<architecture.steps.length-1&&<span className="architecture-arrow" aria-hidden="true"><ArrowRight size={17}/><ArrowDown size={17}/></span>}
      </div>})}
    </div>
    <div className="architecture-detail" aria-live="polite"><span className="eyebrow">Selected stage</span><h3>{step.title}</h3><p>{step.detail}</p></div>
    <p className="architecture-note">Illustrative workflow based on documented project work, not an internal production topology.</p>
  </div>;
}
