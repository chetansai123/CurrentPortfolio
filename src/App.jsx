import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  FaCss3Alt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaLinkedinIn,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa6';
import {
  FiArrowRight,
  FiDownload,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import {
  SiExpress,
  SiGeeksforgeeks,
  SiGit,
  SiJavascript,
  SiMui,
  SiMongodb,
} from 'react-icons/si';
import { portfolio } from './data/portfolio';

const skillIcons = {
  html: FaHtml5,
  css: FaCss3Alt,
  javascript: SiJavascript,
  react: FaReact,
  node: FaNodeJs,
  express: SiExpress,
  mongodb: SiMongodb,
  mui: SiMui,
  git: SiGit,
  java: FaJava,
};

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  gfg: SiGeeksforgeeks,
};

const sections = [
  { id: 'hero', label: 'Hero' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activeExperience, setActiveExperience] = useState(portfolio.experiences[0].id);
  const [activeProject, setActiveProject] = useState(portfolio.projects[0].id);
  const [activeCertificate, setActiveCertificate] = useState(portfolio.certifications[0].id);
  const [activeSkill, setActiveSkill] = useState(portfolio.skills[0].id);
  const [dispatch, setDispatch] = useState({
    name: '',
    email: '',
    message: '',
  });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.18,
  });

  useEffect(() => {
    const root = document.documentElement;
    const handlePointerMove = (event) => {
      root.style.setProperty('--pointer-x', `${event.clientX}px`);
      root.style.setProperty('--pointer-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.45,
        rootMargin: '-12% 0px -12% 0px',
      },
    );

    sections.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, []);

  const selectedExperience = portfolio.experiences.find(
    (item) => item.id === activeExperience,
  );
  const selectedProject = portfolio.projects.find((item) => item.id === activeProject);
  const selectedCertificate = portfolio.certifications.find(
    (item) => item.id === activeCertificate,
  );
  const selectedSkill = portfolio.skills.find((item) => item.id === activeSkill);

  const handleDispatch = (event) => {
    event.preventDefault();
    const subject = dispatch.name
      ? `Portfolio enquiry from ${dispatch.name}`
      : 'Portfolio enquiry';
    const body = [
      dispatch.email ? `Email: ${dispatch.email}` : '',
      '',
      dispatch.message,
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:${portfolio.identity.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="app-shell">
      <SignalCanvas />
      <motion.div className="progress-line" style={{ scaleX: progress }} />

      <header className="floating-nav">
        <a className="brandmark" href="#hero">
          <span className="brandmark-script">Chetan</span>
          <span className="brandmark-title">Sai</span>
        </a>

        <nav className="nav-links" aria-label="Section Navigation">
          {sections.map((section) => (
            <a
              key={section.id}
              className={activeSection === section.id ? 'is-active' : ''}
              href={`#${section.id}`}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Reach Out
        </a>
      </header>

      <main>
        <section className="hero section-shell" id="hero">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow-row">
              <span className="eyebrow-dot" />
              <span>{portfolio.identity.availability}</span>
            </div>

            <p className="section-kicker">Fullstack Developer</p>
            <p className="hero-name">{portfolio.identity.name}</p>
            <h1>
              Building interfaces that
              <span> feel cinematic</span>
              <br />
              and systems that stay grounded.
            </h1>
            <p className="hero-summary">{portfolio.identity.summary}</p>

            <div className="hero-cta-row">
              <a className="primary-cta" href="#projects">
                Explore Mission Files
              </a>
              <a className="ghost-cta" href="#experience">
                Enter Experience Map
              </a>
            </div>

            <div className="hero-stat-grid">
              {portfolio.identity.stats.map((stat) => (
                <div key={stat.label} className="hero-stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero-stage"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <div className="portrait-orbit">
              <div className="portrait-halo halo-one" />
              <div className="portrait-halo halo-two" />
              <div className="portrait-card">
                <div className="portrait-card__meta">
                  <span>Hyderabad Signal</span>
                  <span>React x Node</span>
                </div>
                <img
                  src={portfolio.identity.portrait}
                  alt="Chetan Sai portrait"
                  className="portrait-image"
                />
              </div>

              <div className="floating-label label-top">
                <span>Job Search</span>
                <strong>Active</strong>
              </div>
              <div className="floating-label label-right">
                <span>Focus</span>
                <strong>Interactive UI + APIs</strong>
              </div>
              <div className="floating-label label-bottom">
                <span>Current Grind</span>
                <strong>DSA in Java</strong>
              </div>
            </div>

            <div className="intro-console">
              <p className="console-label">Transmission</p>
              <p>{portfolio.identity.intro}</p>
              <div className="chip-row">
                {portfolio.identity.statusChips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
              <div className="note-stack">
                {portfolio.identity.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="section-shell experience-section" id="experience">
          <SectionHeading
            eyebrow="Experience"
            title="A checkpoint map instead of a plain timeline."
            description="Each node unlocks a different stage of my engineering path, framed more like progress in a game than a generic resume column."
          />

          <div className="experience-grid">
            <div className="checkpoint-rail">
              {portfolio.experiences.map((item, index) => (
                <button
                  key={item.id}
                  className={`checkpoint-button ${
                    activeExperience === item.id ? 'is-selected' : ''
                  }`}
                  onClick={() => setActiveExperience(item.id)}
                  type="button"
                >
                  <span className="checkpoint-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="checkpoint-core" />
                  <span className="checkpoint-copy">
                    <strong>{item.role}</strong>
                    <small>
                      {item.phase} · {item.period}
                    </small>
                  </span>
                </button>
              ))}
            </div>

            <div className="checkpoint-panel">
              <AnimatePresence mode="wait">
                <motion.article
                  key={selectedExperience.id}
                  className="checkpoint-detail"
                  initial={{ opacity: 0, y: 25, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="checkpoint-detail__frame">
                    <span>{selectedExperience.checkpoint}</span>
                    <span>{selectedExperience.phase}</span>
                  </div>
                  <h3>{selectedExperience.role}</h3>
                  <p className="checkpoint-detail__venue">{selectedExperience.venue}</p>
                  <p className="checkpoint-detail__summary">{selectedExperience.summary}</p>

                  <div className="checkpoint-detail__body">
                    <div className="detail-block">
                      <p className="detail-label">Unlocked Outcomes</p>
                      <ul>
                        {selectedExperience.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="detail-block">
                      <p className="detail-label">Tech Stack</p>
                      <div className="tag-cloud">
                        {selectedExperience.stack.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="section-shell skills-section" id="skills">
          <SectionHeading
            eyebrow="Skills"
            title="A capability reactor instead of another icon wall."
            description="The center holds my working style. The surrounding nodes represent the tools I reach for most often across frontend, backend, workflow, and algorithm practice."
          />

          <div className="skills-reactor">
            <div className="reactor-core">
              <span className="reactor-core__eyebrow">Core Mode</span>
              <h3>Build polished things fast, then harden them.</h3>
              <p>{selectedSkill.note}</p>
              <div className="reactor-core__meta">
                <span>{selectedSkill.label}</span>
                <span>{selectedSkill.family}</span>
              </div>
            </div>

            <div className="skill-field">
              {portfolio.skills.map((skill) => {
                const Icon = skillIcons[skill.icon];
                return (
                  <button
                    key={skill.id}
                    className={`skill-node ${activeSkill === skill.id ? 'is-active' : ''}`}
                    onClick={() => setActiveSkill(skill.id)}
                    onMouseEnter={() => setActiveSkill(skill.id)}
                    type="button"
                    style={{
                      left: skill.position.x,
                      top: skill.position.y,
                    }}
                  >
                    <Icon />
                    <span>{skill.label}</span>
                    <small>{skill.family}</small>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-shell projects-section" id="projects">
          <SectionHeading
            eyebrow="Projects"
            title="Presented as mission files, not stacked cards."
            description="Each project opens like a dossier. The goal was to make the browsing experience feel curated and cinematic rather than generic."
          />

          <div className="project-deck">
            <div className="project-switcher">
              {portfolio.projects.map((project) => (
                <button
                  key={project.id}
                  className={activeProject === project.id ? 'is-active' : ''}
                  onClick={() => setActiveProject(project.id)}
                  type="button"
                >
                  <span>{project.mission}</span>
                  <strong>{project.title}</strong>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={selectedProject.id}
                className="project-showcase"
                initial={{ opacity: 0, y: 35, rotateX: 7 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20, rotateX: -5 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="project-showcase__visual">
                  <img src={selectedProject.image} alt={selectedProject.title} />
                  <span className="project-showcase__mission">
                    {selectedProject.mission}
                  </span>
                </div>

                <div className="project-showcase__copy">
                  <p className="project-showcase__eyebrow">Active File</p>
                  <h3>{selectedProject.title}</h3>
                  <p className="project-showcase__summary">{selectedProject.summary}</p>

                  <div className="detail-block">
                    <p className="detail-label">Highlights</p>
                    <ul>
                      {selectedProject.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="tag-cloud">
                    {selectedProject.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={selectedProject.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {selectedProject.ctaLabel}
                    <FiExternalLink />
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </section>

        <section className="section-shell certifications-section" id="certifications">
          <SectionHeading
            eyebrow="Certifications"
            title="Displayed like an achievement vault."
            description="The interaction here leans into ribbon switches and a framed preview so the section feels collected and intentional instead of forgettable."
          />

          <div className="certificate-vault">
            <div className="certificate-switcher">
              {portfolio.certifications.map((certificate) => (
                <button
                  key={certificate.id}
                  className={activeCertificate === certificate.id ? 'is-active' : ''}
                  onClick={() => setActiveCertificate(certificate.id)}
                  type="button"
                >
                  <span>{certificate.issuer}</span>
                  <strong>{certificate.title}</strong>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={selectedCertificate.id}
                className="certificate-preview"
                initial={{ opacity: 0, y: 28, rotate: -1.2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -18, rotate: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="certificate-preview__image">
                  <img src={selectedCertificate.image} alt={selectedCertificate.title} />
                </div>
                <div className="certificate-preview__copy">
                  <p className="detail-label">Issued By</p>
                  <h3>{selectedCertificate.title}</h3>
                  <p className="certificate-preview__issuer">
                    {selectedCertificate.issuer}
                  </p>
                  <p>{selectedCertificate.description}</p>
                  <a
                    className="project-link"
                    href={selectedCertificate.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    View Certificate
                    <FiExternalLink />
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </section>

        <section className="section-shell contact-section" id="contact">
          <SectionHeading
            eyebrow="Contact"
            title="Open a direct channel."
            description="I skipped the usual generic contact block and framed this area like a dispatch console: quick channels, direct contact, and a lightweight message launcher."
          />

          <div className="contact-grid">
            <div className="contact-console">
              <p className="detail-label">Direct Signal</p>
              <h3>{portfolio.contacts.quickPitch}</h3>

              <div className="contact-lines">
                <a href={`mailto:${portfolio.identity.email}`}>
                  <FiMail />
                  <span>{portfolio.identity.email}</span>
                </a>
                <a href={`tel:${portfolio.identity.phone.replace(/\s+/g, '')}`}>
                  <FiPhone />
                  <span>{portfolio.identity.phone}</span>
                </a>
                <div>
                  <FiMapPin />
                  <span>{portfolio.identity.location}</span>
                </div>
              </div>

              <div className="social-row">
                {portfolio.contacts.socials.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <Icon />
                      <span>{social.label}</span>
                    </a>
                  );
                })}

                {portfolio.identity.resumeUrl ? (
                  <a href={portfolio.identity.resumeUrl} rel="noreferrer" target="_blank">
                    <FiDownload />
                    <span>{portfolio.identity.resumeLabel}</span>
                  </a>
                ) : (
                  <button className="social-placeholder" type="button">
                    <FiDownload />
                    <span>{portfolio.identity.resumeLabel} to be added</span>
                  </button>
                )}
              </div>
            </div>

            <form className="dispatch-form" onSubmit={handleDispatch}>
              <p className="detail-label">Dispatch Console</p>
              <h3>Launch a quick email without the usual boring form flow.</h3>

              <label htmlFor="dispatch-name">Your name</label>
              <input
                id="dispatch-name"
                name="dispatch-name"
                onChange={(event) =>
                  setDispatch((previous) => ({
                    ...previous,
                    name: event.target.value,
                  }))
                }
                placeholder="Who is reaching out?"
                type="text"
                value={dispatch.name}
              />

              <label htmlFor="dispatch-email">Your email</label>
              <input
                id="dispatch-email"
                name="dispatch-email"
                onChange={(event) =>
                  setDispatch((previous) => ({
                    ...previous,
                    email: event.target.value,
                  }))
                }
                placeholder="Where should I reply?"
                type="email"
                value={dispatch.email}
              />

              <label htmlFor="dispatch-message">Message</label>
              <textarea
                id="dispatch-message"
                name="dispatch-message"
                onChange={(event) =>
                  setDispatch((previous) => ({
                    ...previous,
                    message: event.target.value,
                  }))
                }
                placeholder="Tell me about the role, project, or opportunity."
                rows="6"
                value={dispatch.message}
              />

              <button className="primary-cta" type="submit">
                Launch Email Draft
                <FiArrowRight />
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function SignalCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };
    let animationFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes = [];

    const createNodes = () =>
      Array.from({ length: 52 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2.6 + 1,
      }));

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes();
    };

    const render = () => {
      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(
        pointer.x || width * 0.5,
        pointer.y || height * 0.25,
        0,
        pointer.x || width * 0.5,
        pointer.y || height * 0.25,
        220,
      );
      glow.addColorStop(0, 'rgba(255, 109, 68, 0.18)');
      glow.addColorStop(0.45, 'rgba(88, 255, 214, 0.1)');
      glow.addColorStop(1, 'rgba(5, 7, 11, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        context.beginPath();
        context.fillStyle = 'rgba(248, 241, 229, 0.5)';
        context.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        context.fill();
      });

      for (let index = 0; index < nodes.length; index += 1) {
        for (let innerIndex = index + 1; innerIndex < nodes.length; innerIndex += 1) {
          const a = nodes[index];
          const b = nodes[innerIndex];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 145) {
            context.beginPath();
            context.strokeStyle = `rgba(110, 244, 216, ${0.12 - distance / 1700})`;
            context.lineWidth = 1;
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }

      if (pointer.active) {
        nodes.forEach((node) => {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 170) {
            context.beginPath();
            context.strokeStyle = `rgba(255, 175, 92, ${0.26 - distance / 850})`;
            context.lineWidth = 1.2;
            context.moveTo(pointer.x, pointer.y);
            context.lineTo(node.x, node.y);
            context.stroke();
          }
        });
      }

      animationFrame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    render();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return <canvas className="signal-canvas" ref={canvasRef} aria-hidden="true" />;
}

export default App;
