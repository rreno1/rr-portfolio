import { useEffect, useState, type ReactNode } from 'react';
import { motion, useScroll, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import { ArrowDown, ArrowUpRight, Github, Moon, Sun, Menu, X, Code2, Network, Server, Database, MapPin, GraduationCap, BadgeCheck, BriefcaseBusiness } from 'lucide-react';
import { profile, projects, skills, experience, credentials } from './content';

const nav = [{id:'about',label:'About'},{id:'work',label:'Work'},{id:'expertise',label:'Expertise'},{id:'experience',label:'Experience'}];
const skillIcons = [Code2, Server, Network, Database];

function Reveal({children, delay=0, className=''}:{children:ReactNode;delay?:number;className?:string}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:0.55,delay:reduced?0:delay,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}
function SectionHeading({number,title,description}:{number:string;title:string;description?:string}) {
  return <Reveal className="section-heading"><div className="eyebrow"><span className="index">{number}</span> / {title}</div>{description&&<h2>{description}</h2>}</Reveal>;
}
export default function App() {
  const [theme,setTheme]=useState(document.documentElement.dataset.theme==='light'?'light':'dark');
  const [menu,setMenu]=useState(false);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll();
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('rr-theme',theme)}catch{}},[theme]);
  useEffect(()=>{if(reduced)return;const lenis=new Lenis({autoRaf:true,anchors:true,duration:1.1});return()=>lenis.destroy()},[reduced]);
  useEffect(()=>{if(!menu)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[menu]);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <motion.div className="progress" style={{scaleX:scrollYProgress}} aria-hidden="true"/>
    <header className="header"><nav className="nav shell" aria-label="Main navigation">
      <a className="wordmark" href="#top" aria-label="Ritz Renomeron home">rr<span>.</span></a>
      <div className="nav-links">{nav.map(n=><a key={n.id} href={'#'+n.id}>{n.label}</a>)}</div>
      <div className="nav-actions"><a className="nav-contact" href="#contact">Contact <ArrowUpRight size={14}/></a><button className="icon-button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button><button className="icon-button mobile-menu" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="mobile-links" onClick={()=>setMenu(!menu)}>{menu?<X size={21}/>:<Menu size={21}/>}</button></div>
      {menu&&<div className="mobile-links" id="mobile-links">{[...nav,{id:'contact',label:'Contact'}].map(n=><a key={n.id} href={'#'+n.id} onClick={()=>setMenu(false)}>{n.label}<ArrowUpRight size={16}/></a>)}</div>}
    </nav></header>
    <main id="main">
      <section id="top" className="hero shell">
        <div className="hero-content"><Reveal><div className="eyebrow hero-kicker"><span className="signal"/> {profile.title}</div></Reveal>
        <Reveal delay={0.08}><h1>Ritz<br/>Renomeron<span className="accent">.</span></h1></Reveal>
        <Reveal delay={0.16}><p className="hero-tagline">Practical systems.<br/>Thoughtful implementation.</p><p className="hero-description">{profile.intro}</p></Reveal>
        <Reveal delay={0.24} className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowUpRight size={18}/></a><a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>{profile.resumeUrl&&<a className="button secondary" href={profile.resumeUrl}>Résumé</a>}</Reveal></div>
        <Reveal delay={0.12} className="hero-art"><div className="art-top"><span>RR / PERSONAL PORTFOLIO</span><span>01—26</span></div><div className="art-grid" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="art-monogram">rr<span>.</span></div><span className="cross cross-a">+</span><span className="cross cross-b">+</span></div><div className="art-bottom"><span><MapPin size={13}/> {profile.location}</span><span>IT / SYSTEMS</span></div></Reveal>
        <a href="#about" className="scroll-hint"><ArrowDown size={16}/> Scroll to explore</a>
      </section>
      <section id="about" className="section shell"><SectionHeading number="01" title="About" description="Technology with purpose."/><div className="about-grid"><Reveal><p className="large-copy">{profile.about}</p></Reveal><Reveal delay={0.1} className="about-aside"><span className="eyebrow">My focus</span><p>Systems development<br/>IT infrastructure<br/>Digital public services</p><span className="muted inline-flex items-center gap-2"><MapPin size={15}/>{profile.location}</span></Reveal></div></section>
      <section id="work" className="section shell"><SectionHeading number="02" title="Selected work" description="Turning needs into systems."/>
      {projects.map(p=><Reveal key={p.id} className="project-card"><div className="project-visual"><div className="project-visual-top"><span>PROJECT / 01</span><span>{p.status}</span></div><div className="project-concept"><span className="concept-label">PROJECT IDENTITY</span><div className="peso-mark"><BriefcaseBusiness size={44} strokeWidth={1.4}/></div><strong>PESO<span>.</span></strong><span>HILONGOS · LEYTE</span><div className="concept-lines"><i/><i/><i/></div></div><span className="project-visual-caption">Concept illustration — not a product screenshot</span></div><div className="project-info"><span className="eyebrow">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p><div className="project-role"><span>Contribution</span><strong>{p.role}</strong></div><ul className="feature-list">{p.features.map(f=><li key={f}>{f}</li>)}</ul><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>{p.url&&<a className="button primary" href={p.url} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={17}/></a>}</div></Reveal>)}</section>
      <section id="expertise" className="section shell"><SectionHeading number="03" title="Expertise" description="A multidisciplinary toolkit."/><div className="skills-grid">{skills.map((s,i)=>{const Icon=skillIcons[i];return <Reveal key={s.title} delay={i*0.06} className="skill-card"><div className="skill-top"><Icon size={24} strokeWidth={1.5}/><span>0{i+1}</span></div><h3>{s.title}</h3><p>{s.description}</p><div className="tags">{s.items.map(t=><span key={t}>{t}</span>)}</div></Reveal>})}</div></section>
      <section id="experience" className="section shell"><SectionHeading number="04" title="Experience" description="Learning through doing."/><div className="timeline">{experience.map((e,i)=><Reveal key={e.title} delay={i*0.08} className="timeline-item"><span className="timeline-period">{e.period}</span><div><h3>{e.title}</h3><span className="organization">{e.organization}</span><p>{e.description}</p></div></Reveal>)}</div></section>
      <section id="credentials" className="section shell"><SectionHeading number="05" title="Education & credentials" description="A foundation for continuous growth."/><div className="credential-grid">{credentials.map((c,i)=><Reveal key={c.title} delay={i*0.05} className="credential-card">{i===0?<GraduationCap size={24}/>:<BadgeCheck size={24}/>}<div><h3>{c.title}</h3><p>{c.issuer}{c.date?' · '+c.date:''}</p></div></Reveal>)}</div></section>
      <section id="contact" className="contact shell"><Reveal><div className="eyebrow"><span className="index">06</span> / Contact</div><h2>Let's build something<br/>that matters<span className="accent">.</span></h2><p>Interested in practical technology, systems development, and digital service opportunities.</p><div className="hero-actions"><a href={profile.github} className="button primary" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={18}/></a>{profile.email&&<a className="button secondary" href={'mailto:'+profile.email}>Email me</a>}</div></Reveal></section>
    </main>
    <footer className="footer shell"><span>© {new Date().getFullYear()} {profile.shortName}</span><span>Designed for the web.</span><a href="#top">Back to top ↑</a></footer>
  </>;
}
