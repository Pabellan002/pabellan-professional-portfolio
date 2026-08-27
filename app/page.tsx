'use client';

import { useState } from 'react';

const projects = [
  {
    number: '01',
    code: 'SFAS',
    title: 'Student Financial Assistance System',
    category: 'Full-stack web system',
    challenge: 'Make a high-stakes student support workflow easier to track, review, and manage.',
    solution: 'A centralized platform for student applications, records, and assistance workflows—designed around the information administrators actually need.',
    contribution: 'System planning · Database architecture · Interface · Full-stack development',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    tone: 'blue',
  },
  {
    number: '02',
    code: 'SZ',
    title: 'Support Zebra Employee & Attendance',
    category: 'Employee operations platform',
    challenge: 'Replace fragmented employee information and daily attendance records with one dependable view.',
    solution: 'An operations workspace that organizes employee profiles, attendance status, and everyday record management with less friction.',
    contribution: 'Workflow design · Frontend development · Backend integration',
    tools: ['React', 'Laravel', 'MySQL'],
    tone: 'acid',
  },
  {
    number: '03',
    code: 'G&S',
    title: 'Green and Sweets Inventory',
    category: 'Inventory management system',
    challenge: 'Give a small operation a clearer picture of stock before low inventory becomes a problem.',
    solution: 'A focused inventory tool for monitoring products, stock movement, and low-stock signals needed for daily decisions.',
    contribution: 'Data modeling · Product flows · Full-stack development',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    tone: 'coral',
  },
  {
    number: '04',
    code: 'DYS',
    title: 'Dystopia',
    category: 'Interactive game project',
    challenge: 'Create an atmosphere that responds to the player, not just a scene that looks complete.',
    solution: 'A Unity experience combining gameplay logic, scene systems, interaction, and iterative playtesting in one playable world.',
    contribution: 'Gameplay programming · Scene logic · Testing · Iteration',
    tools: ['Unity', 'C#', 'Game Design'],
    tone: 'violet',
  },
];

const capabilities = [
  { index: '01', title: 'Frontend', note: 'Clear, responsive interfaces built for real people.', tools: ['HTML', 'CSS', 'JavaScript', 'React'], color: 'blue' },
  { index: '02', title: 'Backend + Data', note: 'Reliable logic and well-structured information behind the screen.', tools: ['PHP', 'Laravel', 'MySQL'], color: 'acid' },
  { index: '03', title: 'Mobile', note: 'Purposeful experiences shaped for smaller screens.', tools: ['Flutter', 'React Native', 'Java'], color: 'coral' },
  { index: '04', title: 'Game Dev', note: 'Interactive systems, scenes, and mechanics made to be played.', tools: ['Unity', 'C#'], color: 'ink' },
];

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const project = projects[activeProject];
  const previousProject = () => setActiveProject((current) => (current - 1 + projects.length) % projects.length);
  const nextProject = () => setActiveProject((current) => (current + 1) % projects.length);

  return (
    <main id="top" className="portfolio-2026">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="identity" href="#top" aria-label="Romeo Pabellan, home"><span>RMP</span><span><strong>Romeo Pabellan</strong><small>System developer · CDO</small></span></a>
        <div className="topbar-links"><a href="#work">Work</a><a href="#about">Profile</a><a href="#expertise">Capabilities</a></div>
        <a className="topbar-cta" href="mailto:pabellanromeo1@gmail.com"><span>Start a conversation</span><i aria-hidden="true">↗</i></a>
      </nav>

      <section className="hero-studio">
        <div className="hero-studio-copy">
          <p className="live-label"><span /> Open to internships &amp; junior roles</p>
          <h1>I turn messy workflows into <em>software that feels obvious.</em></h1>
          <div className="hero-studio-intro">
            <p><strong>Hi, I&apos;m Romeo.</strong> I&apos;m a full-stack system developer who pairs reliable logic with interfaces people can understand on the first try.</p>
            <div><a className="primary-action" href="#work">Explore my work <span>↓</span></a><a className="text-action" href="mailto:pabellanromeo1@gmail.com">Email me ↗</a></div>
          </div>
          <div className="quick-facts"><span>Based in Cagayan de Oro</span><span>BSIT · 4th year</span><span>Web · Mobile · Games</span></div>
        </div>

        <aside className="profile-console" aria-label="Romeo Pabellan developer profile">
          <div className="console-bar"><span><i /><i /><i /></span><small>romeo.profile</small><b>● LIVE</b></div>
          <div className="console-stage">
            <div className="console-grid" aria-hidden="true" />
            <div className="profile-cutout"><img src="/romeo-profile.jpg" alt="Romeo Montes Pabellan" /></div>
            <span className="console-title">SYSTEM<br />DEVELOPER</span>
            <span className="console-note">BUILDING THINGS<br />THAT WORK <b>↗</b></span>
            <span className="console-code">const mindset = &quot;curious&quot;;</span>
            <div className="stack-pills"><span>REACT</span><span>LARAVEL</span><span>MYSQL</span><span>UNITY</span></div>
          </div>
        </aside>
      </section>

      <div className="signal-strip" aria-hidden="true"><div>AVAILABLE FOR GOOD PROBLEMS <span>✦</span> FULL-STACK SYSTEMS <span>✦</span> HUMAN-CENTERED INTERFACES <span>✦</span> ALWAYS LEARNING <span>✦</span> AVAILABLE FOR GOOD PROBLEMS <span>✦</span></div></div>

      <section className="snapshot wrap" aria-label="Professional snapshot">
        <article className="manifesto-card"><span className="eyebrow">THE SHORT VERSION / 00</span><h2>Logic in the engine.<br /><em>Personality in the interface.</em></h2><p>I build practical systems without sanding away the human part. Clear beats clever—but clear can still feel alive.</p><div className="manifesto-arrow">↘</div></article>
        <article className="snapshot-stat stat-blue"><span>Projects shipped</span><strong>04</strong><small>End-to-end, not just mockups</small></article>
        <article className="snapshot-stat stat-acid"><span>Disciplines</span><strong>04</strong><small>Web · Backend · Mobile · Games</small></article>
        <article className="location-card"><div className="radar"><i /><i /><span>CDO</span></div><p><strong>Cagayan de Oro</strong><small>Philippines · GMT+8</small></p></article>
        <article className="principle-card"><span>MY DEFAULT MODE</span><strong>Ask better questions.<br />Build the real thing.<br />Keep improving.</strong><small>CTRL + CURIOSITY</small></article>
      </section>

      <section className="work-section-v3" id="work">
        <div className="wrap">
          <header className="section-head-v3"><div><p className="eyebrow">SELECTED WORK / 01</p><h2>Systems with a<br /><em>reason to exist.</em></h2></div><p>No fictional brands. These projects started with real workflows, real constraints, and a useful outcome to build toward.</p></header>

          <div className="case-browser">
            <div className="browser-top"><span><i /><i /><i /></span><small>portfolio://selected-work/{project.number}</small><b>4 CASES</b></div>
            <div className="case-layout">
              <div className="case-nav" role="tablist" aria-label="Select a project">
                {projects.map((item, index) => (
                  <button key={item.title} type="button" className={activeProject === index ? 'active' : ''} onClick={() => setActiveProject(index)} role="tab" aria-selected={activeProject === index} aria-controls="active-case">
                    <span>{item.number}</span><div><strong>{item.title}</strong><small>{item.category}</small></div><i aria-hidden="true">↗</i>
                  </button>
                ))}
              </div>

              <article className={`case-stage case-${project.tone}`} id="active-case" role="tabpanel" aria-live="polite">
                <div className="case-canvas">
                  <div className="project-art" aria-hidden="true">
                    {activeProject === 0 && <div className="finance-art"><span className="art-watermark">SFAS</span><div className="finance-app"><div className="finance-head"><b>STUDENT AID</b><span>APPLICATION CENTER</span></div><div className="finance-summary"><i><small>NEW</small><strong>24</strong></i><i><small>FOR REVIEW</small><strong>18</strong></i><i><small>APPROVED</small><strong>47</strong></i></div><div className="finance-table"><span><b>R. Dela Cruz</b><i>For review</i></span><span><b>M. Santos</b><i>Approved</i></span><span><b>J. Lim</b><i>New</i></span></div></div><span className="paper-note">PEOPLE FIRST.<br /><strong>PAPERWORK SECOND.</strong></span></div>}
                    {activeProject === 1 && <div className="attendance-art"><span className="art-watermark">08:42</span><div className="attendance-clock"><small>TODAY / LIVE</small><strong>08:42 <i>AM</i></strong><span>12 PRESENT · 2 ON LEAVE</span></div><div className="people-board"><b>TEAM STATUS</b><span><i>RP</i><em>Romeo P.</em><small>IN · 08:02</small></span><span><i>MS</i><em>Mara S.</em><small>IN · 08:14</small></span><span><i>JL</i><em>John L.</em><small>ON LEAVE</small></span></div><div className="attendance-orbit"><i /><b>86%</b></div></div>}
                    {activeProject === 2 && <div className="inventory-art"><span className="art-watermark">G&amp;S</span><div className="inventory-panel"><div className="inventory-title"><b>GREEN &amp; SWEETS</b><span>STOCK ROOM / LIVE</span></div><div className="stock-numbers"><strong>148<small>PRODUCTS</small></strong><strong>12<small>LOW STOCK</small></strong></div><div className="shelf"><i style={{ height: '78%' }} /><i style={{ height: '46%' }} /><i style={{ height: '88%' }} /><i style={{ height: '32%' }} /><i style={{ height: '67%' }} /><i style={{ height: '54%' }} /></div></div><div className="low-stock-card"><span>!</span><div><small>RESTOCK SIGNAL</small><b>12 items need attention</b></div></div></div>}
                    {activeProject === 3 && <div className="game-art"><div className="game-sky"><i className="game-moon" /><i className="game-tower tower-one" /><i className="game-tower tower-two" /><i className="game-tower tower-three" /><span className="game-player" /></div><div className="game-title-card"><small>UNITY GAME PROJECT</small><strong>DYSTOPIA</strong><span>PRESS START_</span></div><div className="game-hud"><span>HP <i /></span><b>LVL 04</b></div></div>}
                    <span className="case-stamp">CASE<br /><strong>{project.number}</strong></span>
                  </div>
                  <div className="case-controls" aria-label="Project navigation">
                    <button type="button" onClick={previousProject} aria-label={`Previous project: ${projects[(activeProject - 1 + projects.length) % projects.length].title}`}><span>←</span><small>Previous</small></button>
                    <span>{activeProject + 1} / {projects.length}</span>
                    <button type="button" onClick={nextProject} aria-label={`Next project: ${projects[(activeProject + 1) % projects.length].title}`}><small>Next</small><span>→</span></button>
                  </div>
                </div>
                <div className="case-copy">
                  <div className="case-title"><span>{project.category}</span><h3>{project.title}</h3></div>
                  <div className="case-story"><div><span>The challenge</span><p>{project.challenge}</p></div><div><span>The response</span><p>{project.solution}</p></div></div>
                  <div className="case-meta"><div><span>My contribution</span><strong>{project.contribution}</strong></div><div><span>Built with</span><div>{project.tools.map((tool) => <b key={tool}>{tool}</b>)}</div></div></div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="process-lab">
        <div className="process-grid-bg" aria-hidden="true" />
        <div className="wrap process-inner">
          <header><p className="eyebrow eyebrow-light">MY OPERATING SYSTEM / 02</p><h2>From vague idea<br />to <em>working system.</em></h2><p>A good process is structured enough to guide the work and flexible enough to learn from it.</p></header>
          <ol>
            <li><span>01</span><div><h3>Understand the human part</h3><p>Who needs this, what slows them down, and what does a genuinely better day look like?</p></div><i>ASK</i></li>
            <li><span>02</span><div><h3>Map the moving parts</h3><p>Turn the problem into flows, data, screens, edge cases, and decisions that can be solved.</p></div><i>MAP</i></li>
            <li><span>03</span><div><h3>Build something honest</h3><p>Get to a working version early. Real feedback beats a polished imaginary plan.</p></div><i>MAKE</i></li>
            <li><span>04</span><div><h3>Refine until it feels simple</h3><p>Test the logic, sharpen the interface, and remove every unnecessary speed bump.</p></div><i>TUNE</i></li>
          </ol>
        </div>
      </section>

      <section className="about-section-v3" id="about">
        <div className="wrap about-layout">
          <div className="about-portrait-area">
            <div className="portrait-window"><div className="portrait-window-bar"><span>PROFILE.JPG</span><span>×</span></div><img src="/romeo-profile.jpg" alt="Romeo Pabellan, system developer from Cagayan de Oro" /></div>
            <span className="about-label">ROMEO<br /><strong>MONTES PABELLAN</strong></span>
            <span className="about-spark" aria-hidden="true">✦</span>
          </div>
          <div className="about-content"><p className="eyebrow">THE PERSON IN THE LOOP / 03</p><h2>I didn&apos;t choose tech just to understand it. <em>I wanted to make with it.</em></h2><p className="about-lead">I&apos;m a fourth-year BSIT student at PHINMA Cagayan de Oro College, learning the craft by taking projects all the way from problem to working system.</p><div className="about-columns"><p>Information technology gave my curiosity a practical direction. It showed me that code can organize a complicated process, connect people to a service, and turn an imagined world into something another person can experience.</p><p>That is why my work moves between operational platforms, mobile applications, and games. The context changes. The mindset stays the same: stay curious, structure the problem, build carefully, and learn from what the first version gets wrong.</p></div><blockquote>“The best part of building software is the moment complexity starts to feel clear.”</blockquote></div>
        </div>
      </section>

      <section className="capabilities wrap" id="expertise">
        <header className="section-head-v3 capability-head"><div><p className="eyebrow">CAPABILITY MATRIX / 04</p><h2>Enough range to explore.<br />Enough focus to <em>finish.</em></h2></div><p>I care less about collecting technologies and more about using the right ones to make a dependable result.</p></header>
        <div className="capability-list">
          {capabilities.map((item) => <article className={`capability capability-${item.color}`} key={item.title}><span>{item.index}</span><div><h3>{item.title}</h3><p>{item.note}</p></div><div className="capability-tools">{item.tools.map((tool) => <b key={tool}>{tool}</b>)}</div><i aria-hidden="true">↗</i></article>)}
        </div>
        <div className="learning-module"><span>LEARNING QUEUE</span><div><i /><i /><i /><i /><i /></div><p>Stronger architecture · More expressive interfaces · Better game mechanics · The discipline to finish</p><strong>74%</strong></div>
      </section>

      <section className="contact-section-v3" id="contact">
        <div className="contact-dots" aria-hidden="true" />
        <div className="wrap contact-inner-v3"><p className="eyebrow eyebrow-light">YOUR MOVE / 05</p><h2>Have a useful problem?<br /><em>Let&apos;s build the answer.</em></h2><p>I&apos;m open to internships, junior development roles, and collaborations where I can contribute, keep learning, and make something worth using.</p><a className="email-card" href="mailto:pabellanromeo1@gmail.com?subject=Professional%20Portfolio%20Inquiry"><span>START A CONVERSATION</span><strong>pabellanromeo1@gmail.com</strong><i aria-hidden="true">↗</i></a><div className="contact-meta"><span>Cagayan de Oro · Philippines</span><div><a href="https://www.facebook.com/profile.php?id=61593580649663" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.instagram.com/rpabs358/" target="_blank" rel="noreferrer">Instagram ↗</a></div></div></div>
      </section>

      <footer className="footer-v3"><div className="wrap"><span>© 2026 Romeo Montes Pabellan</span><span>Designed with logic, curiosity &amp; good chaos.</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
