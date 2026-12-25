"use client";

import { useState, useEffect } from "react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Leadership", href: "#leadership" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  {
    number: "01",
    title: "SYCLE",
    subtitle: "AI-Powered Health & Environmental Awareness",
    role: "Team Leader",
    year: "2026",
    image: "/images/sycle.jpg",
    description:
      "An AI-powered progressive web application that promotes women's reproductive health awareness by connecting environmental factors such as temperature, humidity, UV exposure, and air quality with personalized educational insights. Integrated with a Retrieval-Augmented Generation (RAG) system to deliver context-aware health information and recommendations.",
    technologies: [
      "Next.js",
      "Python",
      "FastAPI",
      "Supabase",
      "RAG",
    ],
    category: "AI & Health Technology",
  },
  {
    number: "02",
    title: "GoGem",
    subtitle: "Smart Virtual Tour Guide",
    role: "Team Leader",
    year: "2025",
    image: "/images/gogem.jpg",
    description:
      "A smart mobile tourism application developed to help travelers explore Indonesia through destination discovery, interactive maps, and intelligent travel recommendations. Integrates location-based services and generative AI to create a more accessible and engaging travel experience.",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "Google Maps API",
      "Gemini API",
    ],
    category: "Mobile & Tourism",
  },
  {
    number: "03",
    title: "KOPSAN",
    subtitle: "Integrated Cooperative Management Platform",
    role: "Independent Developer",
    year: "2026",
    image: "/images/kopsan.jpg",
    description:
      "An integrated digital cooperative management platform designed to streamline membership administration, savings and loans, financial reporting, Arisan management, and business unit operations. Built around centralized data management, role-based access control, and interconnected cooperative workflows.",
    technologies: [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "JavaScript",
      "PWA",
    ],
    category: "Business & Digital Transformation",
  },
];

const experiences = [
  {
    position: "Lecturer",
    organization: "STIKes Ranah Minang Padang",
    period: "2019 – Present",
    description:
      "Teaching chemistry, physics, biomedical sciences, and pharmacology for nursing and midwifery students. Developing teaching materials, academic assessments, and learning strategies.",
  },
  {
    position: "Lecturer & Chair of Natural Product Study Center",
    organization: "Universitas Fort De Kock Bukittinggi",
    period: "2015 – 2017",
    description:
      "Led natural product research activities, supervised student research, and delivered chemistry and physics courses across health science departments.",
  },
  {
    position: "Project Engineer Intern",
    organization: "Institut Teknologi Bandung",
    period: "2014",
    description:
      "Contributed to an advanced field development study in South Jambi, including technology option assessment and economic evaluation.",
  },
];

const leadership = [
  {
    title: "Team Leader — SYCLE",
    organization: "Perempuan Inovasi GENerasi AI Bootcamp",
    period: "2026",
    points: [
      "Led a cross-functional digital product development team.",
      "Distributed tasks and coordinated team responsibilities.",
      "Managed project timelines and development milestones.",
      "Led frontend development and core integration.",
      "Coordinated final presentation and product demonstration.",
    ],
  },
  {
    title: "Team Leader — GoGem",
    organization: "BEKUP Create Flutter Bootcamp",
    period: "2025",
    points: [
      "Led the development of a mobile tourism application.",
      "Assigned tasks according to team responsibilities.",
      "Managed the project timeline and team coordination.",
      "Ensured project completion through the final demo.",
    ],
  },
];

const skills = [
  {
    title: "Frontend Development",
    items: [
      "JavaScript",
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend & Database",
    items: [
      "Python",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
      "Firebase",
      "SQL",
      "REST API",
      "Backend Integration",
    ],
  },
  {
    title: "Mobile & Application Development",
    items: [
      "Flutter",
      "Dart",
      "API Integration",
      "Progressive Web Apps (PWA)",
    ],
  },
  {
    title: "AI & Data Science",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Recommendation Systems",
      "Data Analysis",
    ],
  },
  {
    title: "Cloud Computing & DevOps",
    items: [
      "AWS Cloud",
      "AWS Backend Development",
      "Vercel",
      "Railway",
      "Git",
      "GitHub",
      "Deployment",
    ],
  },
  {
    title: "Cybersecurity",
    items: [
      "Cybersecurity Fundamentals",
      "Network Security Fundamentals",
      "Security Awareness",
    ],
  },
  {
    title: "Leadership & Management",
    items: [
      "Project Leadership",
      "Team Coordination",
      "Agile & Scrum",
      "Project Planning",
      "Problem Solving",
      "Cross-functional Collaboration",
    ],
  },
  {
    title: "Development Tools",
    items: [
      "Visual Studio Code",
      "Kiro",
      "Postman",
      "Unix Command Line",
    ],
  },
];


const certifications = [
  {
    title: "AI Full Stack Web Development",
    provider: "Perempuan Inovasi GENerasi AI",
    organizer: "Markoding Foundation",
    platform: "Skilvul",
    year: "2026",
    category: "AI & Full Stack Development",
    type: "Program",
  },
  {
    title: "AWS Back-End Academy",
    provider: "Dicoding",
    year: "2025",
    category: "Cloud & Backend Development",
    type: "Academy Program",
  },
  {
    title: "Data Scientist",
    provider: "IDCamp — Dicoding",
    year: "2025",
    category: "Data Science",
    type: "Academy Program",
  },
  {
    title: "Flutter Bootcamp",
    provider: "BEKUP Create",
    year: "2025",
    category: "Mobile Development",
    type: "Bootcamp",
  },
  {
    title: "Intermediate Cybersecurity Essentials",
    provider: "Cisco Networking Academy",
    category: "Cybersecurity",
    type: "Course Certificate",
  },
];


const learningHighlights = [
  {
    title: "Machine Learning and Deep Learning",
    provider: "IBM SkillsBuild",
    year: "2026",
    category: "AI & Machine Learning",
  },
  {
    title: "Natural Language Processing and Computer Vision",
    provider: "IBM SkillsBuild",
    year: "2026",
    category: "AI & Machine Learning",
  },
  {
    title: "Run AI Models with IBM Watson Studio",
    provider: "IBM SkillsBuild",
    year: "2026",
    category: "AI Development",
  },
  {
    title: "Mastering the Art of Prompting",
    provider: "IBM SkillsBuild",
    year: "2026",
    category: "Generative AI",
  },
  {
    title: "Spec-Driven Development dengan Kiro",
    provider: "Dicoding",
    category: "Software Development",
  },
  {
    title: "Belajar Machine Learning untuk Pemula",
    provider: "Dicoding",
    category: "AI & Machine Learning",
  },
  {
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    provider: "Dicoding",
    category: "Cloud & AI",
  },
  {
    title: "JavaScript Intermediate",
    provider: "Skilvul",
    category: "Web Development",
  },
  {
    title: "React Dasar",
    provider: "Skilvul",
    category: "Frontend Development",
  },
  {
    title: "Python Lanjutan",
    provider: "Skilvul",
    category: "Programming",
  },
  {
    title: "Git & GitHub Dasar",
    provider: "Skilvul",
    category: "Development Tools",
  },
];


function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="eyebrow">
        <span className="section-number">{number}</span>
        {eyebrow}
      </div>

      <h2>{title}</h2>

      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} project`}
        />

        <span className="project-number">
          {project.number}
        </span>
      </div>

      <div className="project-content">
        <div className="project-category">
          {project.category}
        </div>

        <h3>{project.title}</h3>

        <h4>{project.subtitle}</h4>

        <div className="project-meta">
          <span>{project.role}</span>
          <span>•</span>
          <span>{project.year}</span>
        </div>

        <p>{project.description}</p>

        <div className="tag-list">
          {project.technologies.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      {/* NAVIGATION */}

      <header className="header">
        <div className="container navbar">
          <a href="#home" className="brand">
            <span className="brand-icon">R</span>
            <span>Revina.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav active" : "nav"}>
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>

        {/* HERO */}
        
        <section className="hero" id="home">
          <div className="hero-background-orb orb-one" />
          <div className="hero-background-orb orb-two" />

          <div className="hero-container">
            <div className="hero-content">
              <span className="hero-eyebrow">
                <span className="status-dot" />
                CHEMICAL ENGINEERING · TECHNOLOGY · INNOVATION
              </span>

              <h1>
                Hello, I'm
                <span className="hero-name">Revina Chitra Sagita.</span>
              </h1>

              <h2>
                Technology, Innovation
                <span>& Project Leadership.</span>
              </h2>

              <p className="hero-description">
                A lecturer and technology enthusiast with a background in
                Chemical Engineering, passionate about building digital
                products, exploring AI-driven solutions, and leading
                meaningful projects.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="hero-button primary-button">
                  Explore My Work <span>↗</span>
                </a>

                <a href="#contact" className="hero-button secondary-button">
                  Let's Connect
                </a>
              </div>

              <div className="hero-highlights">
                <div>
                  <strong>2</strong>
                  <span>Bootcamp Team Leadership</span>
                </div>
                <div>
                  <strong>3</strong>
                  <span>Digital Product Projects</span>
                </div>
                <div>
                  <strong>AI</strong>
                  <span>Emerging Technology</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-glass-card">
                <div className="hero-image-frame">
                  <img
                    src="/images/profile.jpg"
                    alt="Revina Chitra Sagita"
                    className="hero-profile-image"
                  />
                </div>

                <div className="hero-card-caption">
                  <span className="caption-label">THE PERSON BEHIND THE PROJECTS</span>
                  <h3>Curiosity meets execution.</h3>
                  <p>Learning · Building · Leading</p>
                </div>

                <div className="floating-glass-tag tag-top">
                  <span>✦</span> AI & Digital Innovation
                </div>

                <div className="floating-glass-tag tag-bottom">
                  <span>⌘</span> Full Stack Development
                </div>
              </div>

              <div className="hero-decoration decoration-one" />
              <div className="hero-decoration decoration-two" />
            </div>
          </div>

          <div className="hero-scroll-indicator">
            <span>SCROLL TO EXPLORE</span>
            <div />
          </div>
        </section>

        {/* ABOUT */}
   
        <section id="about" className="about-section section">
          <div className="about-container">

            <div className="about-heading">
              <span className="section-eyebrow">GET TO KNOW ME</span>
              <h2>
                Beyond <span>the disciplines.</span>
                <br />
                Driven by curiosity.
              </h2>
              <p>
                A journey shaped by science, technology, and
                the desire to create meaningful impact.
              </p>
            </div>

            <div className="about-layout">

              {/* Main Introduction */}
              <div className="about-glass about-main-card">
                <span className="about-card-label">01 — WHO I AM</span>

                <h3>
                  Connecting Science,
                  <br />
                  Technology & Leadership.
                </h3>

                <p>
                  I am a multidisciplinary professional with an
                  academic background in Chemistry and Chemical
                  Engineering, combining scientific thinking with
                  an evolving expertise in software development,
                  artificial intelligence, and digital innovation.
                </p>

                <p>
                  My journey across academia, engineering, and
                  technology has shaped the way I approach
                  challenges: with analytical thinking, curiosity,
                  adaptability, and a commitment to continuous
                  learning.
                </p>

                <p>
                  Beyond technical development, I enjoy leading
                  collaborative initiatives, managing projects,
                  and transforming ideas into practical solutions.
                </p>

                <div className="about-tags">
                  <span>Analytical Thinking</span>
                  <span>Innovation</span>
                  <span>Project Leadership</span>
                  <span>Continuous Learning</span>
                </div>
              </div>

              {/* Education */}
              <div className="about-glass about-education-card">
                <span className="about-card-label">02 — EDUCATION</span>

                <h3>Academic Foundation</h3>

                <div className="education-item">
                  <span className="education-degree">Master's Degree</span>
                  <h4>Chemical Engineering</h4>
                  <p>Institut Teknologi Bandung</p>
                  <span className="education-year">2011 — 2014</span>
                </div>

                <div className="education-divider" />

                <div className="education-item">
                  <span className="education-degree">Bachelor's Degree</span>
                  <h4>Chemistry</h4>
                  <p>Universitas Andalas</p>
                  <span className="education-year">2003 — 2008</span>
                </div>
              </div>

            </div>

            {/* Core Strengths */}
            <div className="about-strengths">

              <div className="about-glass strength-card">
                <span className="strength-number">01</span>
                <h4>Scientific Foundation</h4>
                <p>
                  Structured thinking, research, and
                  evidence-based problem solving.
                </p>
              </div>

              <div className="about-glass strength-card">
                <span className="strength-number">02</span>
                <h4>Digital Transformation</h4>
                <p>
                  Exploring software engineering, AI,
                  and technology-driven solutions.
                </p>
              </div>

              <div className="about-glass strength-card">
                <span className="strength-number">03</span>
                <h4>Leadership & Execution</h4>
                <p>
                  Coordinating teams, managing project
                  timelines, and delivering outcomes.
                </p>
              </div>

            </div>

          </div>
        </section>
        
        {/* PROFESSIONAL EXPERIENCE */}

        <section id="experience" className="section experience-section">
          <div className="container">

            <SectionHeading
              number="02"
              eyebrow="Professional Experience"
              title="Professional Journey"
              description="A professional journey across academia, research, engineering, and leadership."
            />

            <div className="experience-timeline">

              {experiences.map((item, index) => (
                <article
                  className="experience-card"
                  key={item.position}
                >

                  <div className="experience-dot"></div>

                  <div className="experience-meta">

                    <span className="experience-period">
                      {item.period}
                    </span>

                    {item.period.includes("Present") && (
                      <span className="experience-status">
                        Current Position
                      </span>
                    )}

                  </div>

                  <h3>{item.position}</h3>

                  <h4>{item.organization}</h4>

                  <p>{item.description}</p>

                  <div className="experience-tags">

                    {index === 0 && (
                      <>
                        <span>Higher Education</span>
                        <span>Teaching</span>
                        <span>Academic Development</span>
                      </>
                    )}

                    {index === 1 && (
                      <>
                        <span>Research Leadership</span>
                        <span>Team Coordination</span>
                        <span>Natural Products</span>
                      </>
                    )}

                    {index === 2 && (
                      <>
                        <span>Engineering</span>
                        <span>Technology Assessment</span>
                        <span>Economic Evaluation</span>
                      </>
                    )}

                  </div>

                </article>
              ))}

            </div>

          </div>
        </section>

        {/* LEADERSHIP */}

        <section id="leadership" className="section leadership-section">
          <div className="container">

            <SectionHeading
              number="03"
              eyebrow="Leadership & Organization"
              title="Leading Teams & Projects"
              description="Leadership experiences in cross-functional teams, project management, and digital product development."
            />

            <div className="leadership-grid">

              {leadership.map((item, index) => (
                <article
                  className="leadership-card"
                  key={item.title}
                >

                  <div className="leadership-card-header">

                    <span className="leadership-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="leadership-period">
                      {item.period}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <h4>{item.organization}</h4>

                  <div className="leadership-divider" />

                  <span className="leadership-label">
                    KEY RESPONSIBILITIES
                  </span>

                  <ul className="leadership-points">
                    {item.points.map((point) => (
                      <li key={point}>
                        {point}
                      </li>
                    ))}
                  </ul>

                </article>
              ))}

            </div>

          </div>
        </section>

        {/* PROJECTS */}

        <section id="projects" className="section section-alt">
          <div className="container">

            <SectionHeading
              number="04"
              eyebrow="Selected Projects"
              title="Featured Work"
              description="A collection of digital products showcasing my experience in AI development, mobile applications, and full-stack engineering."
            />

            <div className="projects-showcase">

              <div className="projects-intro">
                <div className="projects-intro-label">
                  <span className="status-dot"></span>
                  Selected Portfolio
                </div>

                <p>
                  From AI-powered applications to integrated digital platforms,
                  each project represents my approach to building technology
                  that solves real-world problems.
                </p>
              </div>

              <div className="projects-grid">

                {projects.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                  />
                ))}

              </div>

              <div className="projects-footer">
                <span>01 — 03</span>
                <span>Ideas transformed into digital experiences.</span>
              </div>

            </div>
          </div>
        </section>

        {/* SKILLS & COMPETENCIES */}

        <section id="skills" className="section skills-section">
          <div className="container">

            <SectionHeading
              number="05"
              eyebrow="Skills & Competencies"
              title="My Areas of Expertise"
              description="A multidisciplinary skill set combining software development, artificial intelligence, data science, and project leadership."
            />

            <div className="skills-grid">

              {skills.map((category, index) => (
                <article
                  className="skills-card"
                  key={category.title}
                >

                  <div className="skills-card-header">

                    <span className="skills-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="skills-count">
                      {category.items.length} Skills
                    </span>

                  </div>

                  <h3>{category.title}</h3>

                  <div className="skills-divider" />

                  <div className="skills-list">
                    {category.items.map((skill) => (
                      <span
                        className="skill-tag"
                        key={skill}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </article>
              ))}

            </div>

            <div className="skills-note">
              <p>
                Continuously learning, experimenting, and
                expanding my capabilities across technology
                and innovation.
              </p>
            </div>

          </div>
        </section>

        {/* CERTIFICATIONS */}

        <section
          id="certifications"
          className="section section-alt"
        >
          <div className="container">

            <SectionHeading
              number="06"
              eyebrow="Continuous Learning"
              title="Training & Certifications"
            />

            <div className="certification-grid">

              {certifications.map((item) => (
                <article
                  className="certification-card"
                  key={item.title}
                >
                  <span className="small-label">
                    {item.year}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.provider}</p>
                </article>
              ))}

            </div>
          </div>
        </section>

        {/* TECHNICAL LEARNING HIGHLIGHTS */}

        <section id="learning" className="section">
          <div className="container">

            <SectionHeading
              number="06"
              eyebrow="Continuous Learning"
              title="Technical Learning"
              description="A selection of technical courses and learning experiences that support my continuous growth in software development, artificial intelligence, and emerging technologies."
            />

            <div className="learning-showcase">

              <div className="learning-grid">
                {learningHighlights.map((item, index) => (
                  <article className="learning-card" key={item.title}>
                    <div className="learning-card-top">
                      <span className="learning-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="learning-category">
                        {item.category}
                      </span>
                    </div>

                    <div className="learning-card-content">
                      <h3>{item.title}</h3>
                      <p>{item.provider}</p>
                    </div>

                    <div className="learning-card-footer">
                      <span>Learning Certificate</span>
                      {item.year && <span>{item.year}</span>}
                    </div>
                  </article>
                ))}
              </div>

              <div className="learning-footer">
                <p>
                  Committed to continuous learning and exploring
                  emerging technologies.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section id="contact" className="contact-section">
          <div className="container contact-content">

            <div className="eyebrow light">
              07 / Contact
            </div>

            <h2>Let&apos;s Connect.</h2>

            <p>
              Open to professional opportunities,
              collaborative projects, and conversations
              about technology, innovation, and leadership.
            </p>

            <div className="contact-links">

              <a
                href="mailto:revinachitrasagita@gmail.com"
                className="btn btn-light"
              >
                Email Me
              </a>

              <a
                href="https://www.linkedin.com/in/revina-chitra-s-61a71893/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-contact"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/vinachitra"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-contact"
              >
                GitHub ↗
              </a>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="container footer-content">

          <span>
            © {year} Revina Chitra Sagita
          </span>

          <a href="#home">Back to top ↑</a>

        </div>
      </footer>
    </>
  );
}