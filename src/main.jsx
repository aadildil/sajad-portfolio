import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Download, Linkedin, BriefcaseBusiness } from 'lucide-react';
import { profile } from './config';
import './styles.css';

const skills = [
  ['UI/UX Design', 'User Interface (UI) Design, User Experience (UX) Design, User Flow & Journey Mapping, Information Architecture, Wireframing (Low & High Fidelity), Interactive Prototyping, Website & Mobile App Design, Responsive Web Design, Interaction Design, Visual Hierarchy.'],
  ['Graphic Design & Branding', 'Branding & Visual Identity, Logo Design, Brand Guidelines, Typography & Color Theory, Social Media Design, Marketing & Advertising Design, Packaging Design, Print Design, Company Profile Design, Creative Direction, Motion Graphics.'],
  ['AI-Powered Creative Design', 'Generative AI Image Creation, AI Image Generation and Visual Concept Development, AI Prompt Writing and Prompt Engineering, Text-to-Image Prompt Development, Image-to-Image Generation, AI-Assisted Product Visualization, AI-Based Advertising and Campaign Visuals, AI Image Refinement and Creative Enhancement, AI-Assisted Visual Content Production.']
];
const tools = ['Figma','Adobe Illustrator','Adobe Photoshop','Adobe After Effects','Adobe Premiere Pro','Adobe InDesign','AI Image Generation Tools','AI-Assisted Creative Tools'];
const career = [
  ['Visual Designer','Media Squad | Kerala, India'],
  ['Graphic Designer','Berries.in | Kerala, India'],
  ['Graphic Designer','Townmonk Branding LLP | Kerala, India'],
  ['Graphic Designer','Doodlezz | Kerala, India']
];
function App(){
  return <main className="page">
    <header className="topbar"><a className="brand" href="#top" aria-label="Sajad home"><span>S</span><b>R</b> SAJAD</a><a className="availability" href={`mailto:${profile.email}`}>AVAILABLE FOR WORK <i/></a></header>
    <section className="intro" id="top"><p>MULTIDISCIPLINARY CREATIVE DESIGNER / INDIA</p><h1>I MAKE IDEAS LOOK AND FEEL DIFFERENT.</h1></section>
    <section className="hero" aria-label="Design, create, inspire"><div className="hero-words"><span className="design">Design.</span><span className="create">Create<span className="period">.</span></span><span className="inspire">Inspire.</span></div><div className="portrait-glow"/><img className="portrait" src="/assets/sajad-portrait.png" alt="Portrait of Sajad Rahman"/></section>
    <section className="about"><h2>ABOUT ME</h2><p>I'm Sajad Rahman, a creative designer specializing in brand identity, graphic design, and digital experiences</p><h3>CREATIVITY WITH PURPOSE.</h3><p>I believe great design is more than aesthetics. It's about solving problems, communicating ideas and<br className="desktop"/> creating memorable experiences.</p></section>
    <section className="highlight"><div><h2>WHAT I DO</h2><ul><li>Brand identity & graphic design</li><li>UI/UX & digital experiences</li><li>Creative advertising & campaigns</li></ul></div><div className="experience"><h2>EXPERIENCE</h2><div className="years"><strong>7+</strong><span>YEARS OF<br/>CREATIVE<br/>THINKING.</span></div></div></section>
    <section className="details"><div className="process"><h2>MY PROCESS</h2><div><span>DISCOVER</span><span>DEFINE</span><span>DESIGN</span><span>DELIVER</span></div></div>
      <section className="skills"><h2>CORE SKILLS</h2>{skills.map(([name,desc])=><p key={name}><strong>{name} :</strong> {desc}</p>)}</section>
      <section className="tools"><h2>SOFTWARE & TOOLS</h2><div className="pills">{tools.map(t=><span key={t}>{t}</span>)}</div></section>
      <section className="career"><h2>CAREER JOURNEY</h2><ul>{career.map(([role,place])=><li key={place}><span>{role}</span><small>{place}</small></li>)}</ul></section>
      <section className="social"><h2>BEHANCE AND SOCIAL INTEGRATION</h2><div className="actions"><a className="pill lime" href={profile.behance} target="_blank" rel="noreferrer"><b>Bē</b> Explore My Work <ArrowUpRight size={17}/></a><a className="pill light" href={profile.resume} download><Download size={16}/> Download Resume</a><a className="pill lime" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> Let’s Connect <ArrowUpRight size={17}/></a></div></section>
    </section>
    <footer className="footer"><div className="footer-copy"><p>HAVE A PROJECT IN MIND?</p><h2>LET'S CREATE SOMETHING GREAT.</h2><span>SAJAD RAHMAN · CREATIVE DESIGNER</span></div><img src="/assets/footer-hands.png" alt="Chrome hands reaching toward a lime star"/></footer>
    <a className="mail-fab" href={`mailto:${profile.email}`} aria-label="Email Sajad"><BriefcaseBusiness size={18}/></a>
  </main>
}

createRoot(document.getElementById('root')).render(<App/>);
