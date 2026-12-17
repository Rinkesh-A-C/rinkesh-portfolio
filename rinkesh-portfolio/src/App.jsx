import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, ArrowRight, BrainCircuit, Code2, Github, Linkedin, Mail,
  Menu, Moon, Sun, X, ExternalLink, BriefcaseBusiness, GraduationCap, Cpu,
  Sparkles, FolderGit2, Award, Send, Download, MapPin, BookOpen, FileText,
  CheckCircle2, CalendarDays, Rocket, Terminal, Layers3
} from 'lucide-react';

const profile = {
  name: 'Rinkesh A C',
  firstName: 'Rinkesh',
  title: 'Computer Science & Engineering Student',
  descriptor: 'Aspiring Full-Stack Developer · AI/ML Developer · Robotics Enthusiast',
  email: 'akrinkesh@gmail.com',
  github: 'https://github.com/Rinkesh-AC',
  linkedin: 'https://www.linkedin.com/in/rinkesh-ac-44b707356/',
  college: 'Sri Venkateswara College of Engineering (SVCE)',
  location: 'Sriperumbudur, Tamil Nadu · 602117',
  degree: 'B.E. Computer Science and Engineering',
  period: '2024 – 2028',
  cgpa: '8.3',
  semesterGpa: '8.7',
  semester: 'Semester 5'
};

const skillGroups = [
  { title: 'Programming languages', icon: Code2, level: 'Beginner – Intermediate', items: ['Java', 'Python', 'C', 'C++'] },
  { title: 'Frontend development', icon: Layers3, level: 'Beginner – Intermediate', items: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Backend development', icon: Terminal, level: 'Beginner – Intermediate', items: ['Node.js', 'Express.js'] },
  { title: 'Databases', icon: Cpu, level: 'Beginner – Intermediate', items: ['MySQL', 'MongoDB'] },
  { title: 'AI & machine learning', icon: BrainCircuit, level: 'Beginner – Intermediate', items: ['NumPy', 'Pandas', 'Scikit-learn', 'ML fundamentals', 'Data preprocessing', 'Model evaluation'] },
  { title: 'Tools & workflow', icon: FolderGit2, level: 'Beginner – Intermediate', items: ['Git', 'GitHub', 'Visual Studio Code', 'AI-assisted development tools'] }
];

const projects = [
  {
    id: 'trip-planner', title: 'AI-Powered Trip Planner', category: 'Full-Stack + AI', status: 'Concept / In progress',
    summary: 'A personalized travel-planning experience designed to turn a traveller’s preferences into a practical trip plan.',
    problem: 'Planning a group trip often means comparing destinations, budgets and preferences across multiple people and conversations.',
    features: ['Mood-based destination recommendations', 'Budget, trip duration and group-size planning', 'AI-generated itinerary ideas', 'Group collaboration, chat and destination polls'],
    contribution: 'Project ideation and feature planning; implementation details can be added as development progresses.',
    stack: ['JavaScript', 'React (planned)', 'AI integration (planned)']
  },
  {
    id: 'heart-ml', title: 'Heart Disease Prediction', category: 'Machine Learning', status: 'Academic project',
    summary: 'A machine-learning project exploring classification models to estimate heart-disease risk from a structured dataset.',
    problem: 'Explore how supervised learning models can identify patterns in health-related tabular data.',
    features: ['Dataset preprocessing', 'Exploratory data analysis', 'Logistic Regression', 'Decision Tree classification and model evaluation'],
    contribution: 'Worked on the machine-learning workflow, including preprocessing, model training and evaluation.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn']
  },
  {
    id: 'file-optimizer', title: 'Intelligent File Storage Optimizer', category: 'Research', status: 'Research / project work',
    summary: 'A research-oriented project focused on intelligent file storage management and storage optimization.',
    problem: 'Explore approaches that can make file storage and organization more efficient.',
    features: ['Storage optimization problem analysis', 'Research and concept development', 'Intelligent file-management approach'],
    contribution: 'Research and project work presented at SVCE Innovates 2026; add specific implementation details when ready.',
    stack: ['Technology details to be added']
  },
  {
    id: 'canteen', title: 'Online Canteen Ordering System', category: 'Full-Stack', status: 'Concept / in progress',
    summary: 'A web application concept for students to browse a college canteen menu and place orders online.',
    problem: 'Reduce friction in browsing food options and managing student canteen orders.',
    features: ['Food menu display', 'Online ordering flow', 'Order management', 'Admin management'],
    contribution: 'Project concept and feature planning; add your implemented modules as they are completed.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Backend and database to be confirmed']
  }
];

const internships = [
  {
    company: 'Skill Nexis', role: 'AI/ML Intern', dates: '18 July 2026 – 29 August 2026',
    mode: 'Virtual / Remote', description: 'AI and Machine Learning internship.',
    note: 'Add verified responsibilities, tools, tasks and learning outcomes. Supporting offer letter or certificate can be added later.'
  },
  {
    company: 'Tekloomy (OPC) Private Limited', role: 'Full-Stack Development Intern', dates: '20 November 2026 – 20 December 2026',
    mode: 'Virtual / Remote', description: 'Full-Stack Development internship.',
    note: 'Add verified frontend/backend responsibilities, technologies, tasks and learning outcomes.'
  },
  {
    company: 'Zentavix Private Limited', role: 'Full-Stack Developer Intern', dates: '4 December 2026 – 4 January 2027',
    mode: 'Onsite', description: 'Full-stack development internship.',
    note: 'Add verified responsibilities, technologies, tasks and learning outcomes.'
  }
];

const credentials = [
  { title: 'Tata Forage – Generative AI Powered Data Analysis', type: 'Course completion', detail: 'Course completion credential. Add the certificate image or verification link when available.', date: 'Date to be added' },
  { title: 'NPTEL – Software Testing', type: 'NPTEL course', detail: 'Software Testing course. Add the final certificate or result details when available.', date: 'Date to be added' }
];

const achievements = [
  { title: 'SVCE Ideathon', date: '6 February 2026', detail: 'Participated in an ideation event and presented a Smart Canteen System concept.' },
  { title: 'Ease The Error 6.0', date: '16–17 March 2026', detail: 'Participated in a national-level hackathon organized by FODSE. Participation certificate received.', tag: 'Participation certificate received' },
  { title: 'SVCE Innovates 2026', date: '23 March 2026', detail: 'Students’ Research Day participation with the research paper “Intelligent File Storage Optimizer”.' },
  { title: 'College 24-Hour Hackathon', date: 'Date to be added', detail: 'Worked on an AI Trip Planner concept with advanced features including collaborative group chat.' }
];

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Contact'];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [notice, setNotice] = useState('');
  const categories = ['All', 'Full-Stack', 'Full-Stack + AI', 'Machine Learning', 'Research'];
  const visibleProjects = useMemo(() => filter === 'All' ? projects : projects.filter(p => p.category === filter), [filter]);
  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };

  const submitContact = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setNotice('Please enter your name, a valid email address and a message.'); return;
    }
    const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setNotice('Your default email application should open with the message prepared. Please send it from there.');
  };

  return <div className={dark ? 'app dark' : 'app light'}>
    <header className="header">
      <a className="brand" href="#home" onClick={e => {e.preventDefault(); scrollTo('home')}}>R<span>.</span>AC</a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {navItems.map(n => <button key={n} onClick={() => scrollTo(n.toLowerCase())}>{n}</button>)}
      </nav>
      <div className="header-actions">
        <button className="icon-btn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="icon-btn menu-btn" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section id="home" className="hero section-shell">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span className="status-dot"/> THIRD-YEAR CSE STUDENT · SVCE</motion.div>
          <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.08}}>Hi, I’m <span>{profile.firstName}.</span></motion.h1>
          <motion.h2 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.16}}>I build, learn & explore <em>what’s next.</em></motion.h2>
          <p className="hero-title">{profile.descriptor}</p>
          <p className="intro">I’m a Computer Science and Engineering student passionate about building useful software and exploring intelligent systems. I enjoy learning new technologies, solving problems and turning ideas into practical applications across full-stack development, AI/ML and robotics.</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => scrollTo('projects')}>Explore my projects <ArrowUpRight size={16}/></button>
            <button className="btn secondary" onClick={() => scrollTo('contact')}>Get in touch <Mail size={16}/></button>
            <a className="btn text-btn" href="/resume.pdf" download><Download size={16}/> Download resume</a>
          </div>
          <div className="social-row">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a>
            <a href={`mailto:${profile.email}`}><Mail size={17}/> Email <ArrowUpRight size={13}/></a>
          </div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.15}}>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="portrait-card">
            <img src="/assets/profile.jpg" alt="Rinkesh A C profile" onError={e => {e.currentTarget.style.display='none';}}/>
            <div className="portrait-fallback"><div className="avatar-initials">R<span>.</span></div><b>PROFILE PHOTO</b><small>Add your photo as <code>public/assets/profile.jpg</code></small></div>
          </div>
          <div className="floating-tag tag-ai"><BrainCircuit size={17}/> AI / ML</div>
          <div className="floating-tag tag-code"><Code2 size={17}/> Full-Stack</div>
          <div className="floating-tag tag-robot"><Cpu size={17}/> Robotics</div>
          <div className="hero-glow"/>
        </motion.div>
        <button className="scroll-cue" onClick={() => scrollTo('about')}><ArrowDown size={14}/> SCROLL TO EXPLORE</button>
      </section>

      <section id="about" className="section section-shell">
        <SectionHeading kicker="ABOUT ME" title="Curiosity that turns into action." text="A student developer building a foundation across software engineering, AI and intelligent systems."/>
        <div className="about-grid">
          <div className="about-text">
            <p>I’m <strong>Rinkesh A C</strong>, a third-year B.E. Computer Science and Engineering student at Sri Venkateswara College of Engineering. I’m interested in developing practical applications and understanding how intelligent systems can solve real-world problems.</p>
            <p>My interests include full-stack development, artificial intelligence, machine learning and robotics. I enjoy learning through hands-on projects, participating in hackathons and research activities, and continuously strengthening my programming and problem-solving skills.</p>
            <p>My career goal is to become a skilled software developer who can build reliable applications and bring AI-powered ideas to life. I value being hardworking, sincere, efficient and open to learning new technologies.</p>
            <div className="trait-list"><span>Continuous learning</span><span>Problem solving</span><span>Practical projects</span><span>Team collaboration</span></div>
          </div>
          <div className="about-facts">
            <Fact icon={<GraduationCap/>} label="Education" value="B.E. Computer Science & Engineering"/>
            <Fact icon={<MapPin/>} label="Location" value="SVCE · Sriperumbudur"/>
            <Fact icon={<Sparkles/>} label="Interests" value="Full-Stack · AI/ML · Robotics"/>
            <Fact icon={<Award/>} label="Current CGPA" value={`${profile.cgpa} / 10`}/>
          </div>
        </div>
      </section>

      <section id="skills" className="section section-shell alt-section">
        <SectionHeading kicker="TECHNICAL TOOLKIT" title="Skills I’m developing" text="My current skills and technologies, presented honestly at a beginner-to-intermediate level. I’ll keep updating this section as I gain experience."/>
        <div className="skills-grid">
          {skillGroups.map((s,i)=><motion.article className="skill-card" key={s.title} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}>
            <div className="skill-icon"><s.icon size={20}/></div><h3>{s.title}</h3><div className="chip-list">{s.items.map(item=><span className="chip" key={item}>{item}</span>)}</div>
            <div className="skill-level"><span>SELF-ASSESSED</span><b>{s.level}</b></div>
          </motion.article>)}
        </div>
      </section>

      <section id="projects" className="section section-shell">
        <SectionHeading kicker="SELECTED WORK" title="Projects & explorations" text="Academic projects, research and application ideas. Each entry has a clear status so visitors can distinguish completed work from concepts and ongoing development."/>
        <div className="filter-row">{categories.map(c=><button key={c} className={filter===c?'filter active':'filter'} onClick={()=>setFilter(c)}>{c}</button>)}</div>
        <div className="projects-grid">
          {visibleProjects.map((p,i)=><motion.article layout className="project-card" key={p.id} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <div className={`project-art art-${projects.findIndex(x=>x.id===p.id)%4}`}><div className="art-symbol">{p.id==='trip-planner'?<BrainCircuit/>:p.id==='heart-ml'?<Cpu/>:p.id==='file-optimizer'?<FolderGit2/>:<Code2/>}</div><span>{p.category}</span></div>
            <div className="project-body">
              <div className="project-meta"><span className="status-label">{p.status}</span><span className="project-number">PROJECT / 0{projects.findIndex(x=>x.id===p.id)+1}</span></div>
              <h3>{p.title}</h3><p>{p.summary}</p>
              <div className="project-detail"><b>Problem focus</b><p>{p.problem}</p></div>
              <div className="project-detail"><b>Key features</b><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul></div>
              <div className="project-detail"><b>My contribution</b><p>{p.contribution}</p></div>
              <div className="chip-list">{p.stack.map(t=><span className="chip" key={t}>{t}</span>)}</div>
              <div className="project-links"><span className="placeholder-link"><Github size={14}/> Repository link to be added</span><span className="placeholder-link"><ExternalLink size={14}/> Live demo to be added</span></div>
            </div>
          </motion.article>)}
        </div>
      </section>

      <section id="experience" className="section section-shell alt-section">
        <SectionHeading kicker="PROFESSIONAL JOURNEY" title="Internships & experience" text="Three internship experiences. Role, organization and dates are shown from the details provided; specific responsibilities and outcomes can be added when verified."/>
        <div className="timeline">
          {internships.map((item,i)=><article className="timeline-item" key={item.company}><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-card">
            <div className="timeline-top"><span className="overline">{item.mode}</span><span className="date">{item.dates}</span></div>
            <h3>{item.role}</h3><h4>{item.company}</h4><p>{item.description}</p><p>{item.note}</p>
            <div className="timeline-tags"><span>Responsibilities: to be added</span><span>Learning outcomes: to be added</span></div>
          </div></article>)}
        </div>
      </section>

      <section id="education" className="section section-shell">
        <SectionHeading kicker="ACADEMIC BACKGROUND" title="Education" text="Developing a strong foundation in computer science, software development and emerging technologies."/>
        <div className="education-card"><div className="education-icon"><GraduationCap size={27}/></div><div className="education-main"><span className="overline">{profile.period}</span><h3>{profile.degree}</h3><h4>{profile.college}</h4><p>{profile.location}</p></div><div className="academic-stats"><div><strong>{profile.cgpa}</strong><span>Current CGPA</span></div><div><strong>{profile.semesterGpa}</strong><span>{profile.semester} GPA</span></div></div></div>
        <div className="coursework"><BookOpen size={18}/><div><b>Relevant coursework & academic activities</b><p>Add your relevant subjects, technical coursework and academic highlights here as you update your resume.</p></div></div>
      </section>

      <section id="achievements" className="section section-shell alt-section">
        <SectionHeading kicker="MILESTONES & LEARNING" title="Achievements & certifications" text="Hackathons, research activities and course credentials that reflect my learning journey."/>
        <div className="achievement-grid">
          {achievements.map(a=><article className="achievement-card" key={a.title}><div className="achievement-icon"><Award size={19}/></div><span className="date">{a.date}</span><h3>{a.title}</h3><p>{a.detail}</p>{a.tag&&<span className="status-label">{a.tag}</span>}</article>)}
        </div>
        <h3 className="subsection-title">Course certifications</h3>
        <div className="credential-grid">{credentials.map(c=><article className="credential-card" key={c.title}><div className="credential-icon"><FileText size={20}/></div><div><span className="overline">{c.type}</span><h3>{c.title}</h3><p>{c.detail}</p><span className="date">{c.date}</span></div><span className="credential-state">Certificate can be added</span></article>)}</div>
        <p className="upload-note"><CheckCircle2 size={15}/> Certificate images and verification links can be added later without changing the overall design.</p>
      </section>

      <section id="contact" className="section section-shell contact-section">
        <SectionHeading kicker="LET’S CONNECT" title="Let’s build something meaningful." text="I’m open to connecting with developers, mentors and teams working on software, AI/ML and robotics opportunities."/>
        <div className="contact-grid">
          <div className="contact-info">
            <a href={`mailto:${profile.email}`} className="contact-link"><span><Mail/></span><div><small>EMAIL</small><b>{profile.email}</b></div><ArrowUpRight/></a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link"><span><Github/></span><div><small>GITHUB</small><b>github.com/Rinkesh-AC</b></div><ArrowUpRight/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link"><span><Linkedin/></span><div><small>LINKEDIN</small><b>linkedin.com/in/rinkesh-ac-44b707356</b></div><ArrowUpRight/></a>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-row"><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div>
            <label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="What would you like to discuss?"/></label>
            <label>Message<textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message..."/></label>
            <button className="btn primary" type="submit">Prepare email <Send size={16}/></button>
            {notice&&<p className="form-notice" role="status">{notice}</p>}
            <small className="form-note">This starter uses your email application (mailto). Connect a form service or backend before production if you want direct website submissions.</small>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home">R<span>.</span>AC</a><p>Designed & built with curiosity by Rinkesh A C.</p><span>© {new Date().getFullYear()} · All rights reserved</span></footer>
    <button className="back-top" onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowDown size={17}/></button>
  </div>;
}

function SectionHeading({kicker,title,text}) {
  return <div className="section-heading"><span className="eyebrow">{kicker}</span><h2>{title}</h2><p>{text}</p></div>;
}
function Fact({icon,label,value}) {
  return <div className="fact"><span className="fact-icon">{icon}</span><div><small>{label}</small><b>{value}</b></div></div>;
}
export default App;
