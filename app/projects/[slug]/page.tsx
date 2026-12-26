import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Globe2, Layers3, Workflow, Target, CheckCircle2, Code2, Mail } from "lucide-react";
import { profile } from "../../../data/profile";
import { architectures } from "../../../data/project-architecture";
import { ArchitectureDiagram, CaseThemeToggle, CopyStudyLink } from "../../../components/case-study-tools";

export const dynamicParams = false;
export function generateStaticParams(){return profile.projects.map(project=>({slug:project.slug}));}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const project=profile.projects.find(p=>p.slug===slug);
  if(!project)return {title:"Project not found"};
  const url="/projects/"+project.slug+"/";
  const title=project.title+" | Kishan Sakariya";
  return {title:{absolute:title},description:project.description,alternates:{canonical:url},
    openGraph:{title,description:project.description,url,type:"article",siteName:"Kishan Sakariya",images:[{url:"/social-card.jpg",width:1200,height:630,alt:"Kishan Sakariya, software engineer"}]},
    twitter:{card:"summary_large_image",title,description:project.description,images:["/social-card.jpg"]}};
}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const index=profile.projects.findIndex(p=>p.slug===slug);
  if(index<0)notFound();
  const project=profile.projects[index];
  const architecture=architectures[project.slug];
  const next=profile.projects[(index+1)%profile.projects.length];
  const other=profile.projects.filter(p=>p.slug!==slug&&p.category===project.category);
  return <>
    <a href="#case-main" className="skip-link">Skip to content</a>
    <header className="site-header"><div className="header-inner case-header"><a className="wordmark" href="/#home">kishan<span>.</span></a><nav className="case-nav" aria-label="Case study navigation"><a href="/#work"><ArrowLeft size={17}/> All projects</a><a href="/#contact">Contact</a></nav><div className="header-actions"><CaseThemeToggle/><a className="header-resume" href={profile.resumeUrl} download={profile.resumeFilename}><Download size={15}/> Resume</a></div></div></header>
    <main id="case-main" className="shell case-main">
      <a className="case-breadcrumb" href="/#work"><ArrowLeft size={16}/> Selected work</a>
      <section className="case-hero">
        <div className="case-hero-copy"><span className="eyebrow"><span className="tiny-dot"/>{project.category}{project.year?" · "+project.year:""}</span><h1>{project.title}<span>.</span></h1><p className="case-intro">{project.description}</p>
          <div className="case-actions">{project.url&&<a className="primary-button" href={project.url} target="_blank" rel="noopener noreferrer"><Globe2 size={18}/> {project.category==="Personal projects"?"Open live showcase":"Project website"} <ArrowUpRight size={16}/></a>}<CopyStudyLink/></div>
        </div>
        <aside className="case-impact"><div className="case-impact-icon"><Target size={25}/></div><span className="eyebrow">Project outcome</span><strong>{project.metric}</strong><p>{project.outcome||project.description}</p></aside>
      </section>
      <div className="case-overview">
        <article className="case-overview-card"><div className="case-section-icon"><Target size={23}/></div><h2>Challenge</h2><p>{project.challenge}</p></article>
        <article className="case-overview-card"><div className="case-section-icon"><Code2 size={23}/></div><h2>My contribution</h2><p>{project.approach}</p></article>
        <article className="case-overview-card"><div className="case-section-icon"><CheckCircle2 size={23}/></div><h2>Result</h2><p>{project.outcome}</p></article>
      </div>
      {architecture&&<section className="case-section"><div className="case-section-header"><div><span className="eyebrow"><Workflow size={17}/> Engineering breakdown</span><h2>{architecture.title}</h2></div><p>{architecture.summary}</p></div><ArchitectureDiagram architecture={architecture}/>
        <div className="case-decision-grid">{architecture.decisions.map(item=><article className="case-decision" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
      </section>}
      {!!project.stack.length&&<section className="case-section case-tech"><div><span className="eyebrow"><Layers3 size={17}/> Technical toolkit</span><h2>{project.category==="Personal projects"?"Project concepts":"Technology stack"}</h2></div><div className="tag-row">{project.stack.map(tech=><span className="tag case-tech-tag" key={tech}>{tech}</span>)}</div></section>}
      <section className="case-next"><div><span className="eyebrow">Next project</span><h2>{next.title}</h2><p>{next.description}</p></div><a className="primary-button" href={"/projects/"+next.slug+"/"}>Read case study <ArrowRight size={18}/></a></section>
      {!!other.length&&<div className="case-related"><h3>Related projects</h3>{other.map(p=><a key={p.slug} href={"/projects/"+p.slug+"/"}>{p.title}<ArrowUpRight size={15}/></a>)}</div>}
      <section className="case-contact"><h2>Let’s discuss your next engineering challenge.</h2><a className="secondary-button" href="/#contact"><Mail size={18}/> Get in touch</a></section>
    </main>
    <footer className="shell footer"><a className="wordmark" href="/">kishan<span>.</span></a><p>© {new Date().getFullYear()} Kishan Sakariya · Built with Next.js</p><a className="text-button" href="/#work">All projects <ArrowUpRight size={16}/></a></footer>
  </>;
}
