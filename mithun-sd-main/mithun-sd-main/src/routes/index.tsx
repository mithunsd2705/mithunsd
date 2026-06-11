import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Mail, MapPin, Phone, Github, Linkedin, FileText, Code2, ExternalLink,
  Menu, X, Download, Send, GraduationCap, School as SchoolIcon, Award,
  Briefcase, Sparkles, Palette, Brain, Database, Smartphone, Layout,
  Layers, CheckCircle2, Trophy, Target,
} from "lucide-react";

import mithunPortrait from "@/assets/mithun-portrait.png.asset.json";
import sarathaSchool from "@/assets/saratha-school.png.asset.json";
import petImg from "@/assets/project-pet.jpg";
import stationeryImg from "@/assets/project-stationery.jpg";
import cervicalImg from "@/assets/project-cervical.jpg";
import railwayImg from "@/assets/project-railway.jpg";

const heroImg = mithunPortrait.url;
const collegeImg = "https://kongu.ac.in/static/media/12.a4a0210e8f84aa85d661.webp";
const schoolImg = sarathaSchool.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mithun S D — Portfolio | Software, Full Stack, UI/UX, AI/ML" },
      { name: "description", content: "Multi-domain portfolio of Mithun S D — Computer Science and Design student open to fresher roles in software, full-stack, UI/UX, and AI/ML." },
    ],
  }),
  component: Portfolio,
});

const LINKS = {
  linkedin: "https://www.linkedin.com/in/mithun-sd-752244259?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  github: "https://share.google/6f1eXIU2SrN6dvyIU",
  leetcode: "https://share.google/XutmYP1SOsWC8PNYS",
  resume: "https://drive.google.com/file/d/1LCA-iAcDRE-KimqDJtBTLLRNd6bxU074/view?usp=drivesdk",
  email: "mailto:sdmithun2701@gmail.com",
};

const NAV = ["Home","About","Domains","Skills","Projects","Education","Experience","Certifications","Awards","Contact"];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function Section({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div {...fadeUp} className="mb-12 text-center">
          {kicker && <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{kicker}</p>}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground">{title}</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-primary" />
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "bg-background/85 backdrop-blur shadow-soft" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">M</span>
          <span className="text-foreground">Mithun<span className="text-primary">.</span></span>
        </a>
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary hover:bg-accent/50">{n}</a>
          ))}
        </nav>
        <a href={LINKS.resume} target="_blank" rel="noreferrer" className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
          <Download className="h-4 w-4" /> Resume
        </a>
        <button onClick={() => setOpen(!open)} className="lg:hidden rounded-lg p-2 text-foreground" aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 p-4">
            {NAV.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent">{n}</a>
            ))}
            <a href={LINKS.resume} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-primary-glow/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Open to Fresher Opportunities · 2026
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-foreground">
            Hi, I'm <span className="text-gradient">Mithun S D</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg font-semibold text-muted-foreground">
            Software Developer · Full Stack Developer · UI/UX Designer · AI/ML Enthusiast
          </p>
          <p className="mt-5 max-w-xl text-base text-muted-foreground leading-relaxed">
            I am a Computer Science and Design student passionate about building smart, user-friendly, and real-world digital solutions across software development, design, AI, and web technologies.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
              <Layers className="h-4 w-4" /> View Projects
            </a>
            <a href={LINKS.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-soft transition-all hover:border-primary hover:text-primary">
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-soft transition-all hover:border-primary hover:text-primary">
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {[
              { icon: Linkedin, href: LINKS.linkedin, label: "LinkedIn" },
              { icon: Github, href: LINKS.github, label: "GitHub" },
              { icon: Code2, href: LINKS.leetcode, label: "LeetCode" },
              { icon: FileText, href: LINKS.resume, label: "Resume" },
              { icon: Mail, href: LINKS.email, label: "Email" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative mx-auto w-full max-w-xs">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-primary opacity-20 blur-2xl" />
          <img src={heroImg} alt="Mithun S D portrait" width={800} height={1000} className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-[center_20%] shadow-card" />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" title="About Me" kicker="Get to know">
      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div {...fadeUp} className="rounded-3xl border border-border bg-card p-8 shadow-card transition-transform hover:-translate-y-1">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Hello</p>
          <h3 className="mt-2 text-2xl font-extrabold text-foreground">I'm Mithun S D</h3>
          <p className="mt-1 font-semibold text-primary">Software Developer & Designer</p>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            I am passionate about software development, UI/UX design, and building real-world digital solutions. I enjoy combining technical skills with creative thinking to develop user-friendly applications, smart systems, and meaningful digital experiences. My interest lies in full-stack development, AI-based projects, database systems, and smart navigation-based applications.
          </p>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary"><Mail className="h-4 w-4" /></span>
              <span className="text-foreground">sdmithun2701@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary"><MapPin className="h-4 w-4" /></span>
              <span className="text-foreground">Gobichettipalayam, India</span>
            </div>
          </div>
          <a href={LINKS.resume} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
            <FileText className="h-4 w-4" /> View Resume
          </a>
        </motion.div>

        <motion.div {...fadeUp} className="relative">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-gradient-primary opacity-15" />
          <div className="relative rounded-3xl border border-border bg-card p-8 shadow-card transition-transform hover:-translate-y-1">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">My Vision</p>
            <h3 className="mt-2 text-2xl font-extrabold text-foreground">Build for real people</h3>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              I believe in creating digital solutions that are not only functional and efficient but also simple, accessible, and user-friendly. My goal is to build applications that solve real-world problems while continuously improving my skills across software development, design, AI, and modern technologies.
            </p>
            <h4 className="mt-7 text-base font-bold text-foreground">What I Do</h4>
            <ul className="mt-3 space-y-2.5">
              {[
                "Full-stack web application development",
                "Frontend development with modern frameworks",
                "UI/UX design for web and mobile applications",
                "AI/ML and LLM-based project development",
                "Database-driven application development",
                "Smart navigation and user-focused application design",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

const DOMAINS = [
  { icon: Code2, title: "Software Development", desc: "Able to build logical, structured, and scalable software solutions using programming fundamentals and problem-solving skills." },
  { icon: Layers, title: "Full Stack Development", desc: "Able to develop complete web applications using frontend, backend, APIs, authentication, and database integration." },
  { icon: Layout, title: "Frontend Development", desc: "Able to create responsive, interactive, and user-friendly web interfaces using React.js, HTML, CSS, JavaScript, and Tailwind CSS." },
  { icon: Palette, title: "UI/UX Design", desc: "Able to design clean, user-friendly interfaces with proper layout, visual hierarchy, typography, wireframing, and prototyping." },
  { icon: Brain, title: "AI/ML & LLM Projects", desc: "Interested in building AI-powered solutions using machine learning concepts, data analysis, and Large Language Models." },
  { icon: Database, title: "Database & Backend Development", desc: "Able to work with MongoDB, SQL, REST APIs, authentication, inventory systems, and data-driven applications." },
  { icon: Smartphone, title: "Smart Application Development", desc: "Able to design and develop smart, user-friendly applications focused on navigation, accessibility, usability, and real-world problem solving." },
];

function Domains() {
  return (
    <Section id="domains" title="Domains I Can Work In" kicker="Expertise">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DOMAINS.map((d, i) => (
          <motion.div
            key={d.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card hover:border-primary/30"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transition-transform group-hover:scale-110">
              <d.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-foreground">{d.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const SKILL_GROUPS = [
  { title: "Technical Skills", items: ["Java","HTML","CSS","JavaScript","React.js","Node.js","Express.js","MongoDB","SQL","REST APIs","Authentication"] },
  { title: "Design Skills", items: ["Visual Hierarchy","Colour Theory","Layout Design","Typography","Wireframing","Prototyping","Design Thinking","Human Computer Interaction"] },
  { title: "Tools", items: ["Figma","Framer","Sketch","Adobe Illustrator","Canva","Git","GitHub"] },
  { title: "Soft Skills", items: ["Problem Solving","Communication","Teamwork","Adaptability","Creativity","Continuous Learning"] },
];

function Skills() {
  return (
    <Section id="skills" title="Skills" kicker="What I bring">
      <div className="grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((g) => (
          <motion.div key={g.title} {...fadeUp} className="rounded-3xl border border-border bg-card p-7 shadow-soft transition-all hover:shadow-card">
            <h3 className="text-lg font-bold text-foreground">{g.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold text-primary transition-all hover:bg-gradient-primary hover:text-primary-foreground hover:border-transparent">{s}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const PROJECTS = [
  {
    title: "Pet Adoption Platform",
    img: petImg,
    domain: "Full Stack · MERN Stack",
    desc: "A full-stack pet adoption platform where users browse available pets, submit adoption requests, post pet requirements, and track adoption history. Built with secure authentication, REST APIs, search, detailed pet profiles, and database integration.",
    tech: ["MongoDB","Express.js","React.js","Node.js","Bootstrap"],
  },
  {
    title: "Stationery Management System",
    img: stationeryImg,
    domain: "Web Dev · Inventory · Backend",
    desc: "A web-based stationery management system enabling customers to order online while administrators manage inventory, monitor stock levels, and process orders efficiently. Integrated email notifications and a clean, user-friendly interface.",
    tech: ["React.js","Node.js","Express.js","MongoDB","Email Notifications"],
  },
  {
    title: "Cervical Cancer Diagnosis Using LLMs",
    img: cervicalImg,
    domain: "AI/ML · Healthcare · LLM",
    desc: "An AI-powered diagnosis support system that analyzes medical data to identify potential cervical cancer indicators and assists healthcare professionals in informed decisions. A medical diagnosis support tool — not a replacement for doctors.",
    tech: ["Large Language Models","Machine Learning","Python","Medical Data Analysis","AI"],
  },
  {
    title: "Railway Station Navigator",
    img: railwayImg,
    domain: "UI/UX · Navigation · Smart App",
    desc: "A smart railway station navigation system that helps passengers locate platforms, ticket counters, waiting halls, exits, restrooms, and other facilities. Provides route guidance and location-based navigation through an intuitive interface.",
    tech: ["UI/UX Design","Navigation System","Mobile Interface","Smart Application Design"],
  },
];

function Projects() {
  return (
    <Section id="projects" title="Featured Projects" kicker="My work">
      <div className="grid gap-7 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card hover:border-primary/30"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" width={1024} height={640} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-soft backdrop-blur">{p.domain}</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-md bg-secondary px-2 py-1 text-[11px] font-semibold text-secondary-foreground">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-gradient-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
                  <ExternalLink className="h-3.5 w-3.5" /> View Project
                </a>
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary hover:text-primary">
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  const items = [
    { img: collegeImg, icon: GraduationCap, title: "Kongu Engineering College, Erode", line1: "Bachelor of Engineering in Computer Science and Design", line2: "CGPA: 7.66 / 10.00", line3: "Year: 2026" },
    { img: schoolImg, icon: SchoolIcon, title: "Saratha International Senior Secondary School, Erode", line1: "SSLC & HSC", line2: "Percentage: 65%", line3: "Year: 2020 – 2022" },
  ];
  return (
    <Section id="education" title="Education" kicker="My journey">
      <div className="grid gap-7 md:grid-cols-2">
        {items.map((e) => (
          <motion.div key={e.title} {...fadeUp} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
            <div className="aspect-[16/9] overflow-hidden">
              <img src={e.img} alt={e.title} loading="lazy" width={1024} height={576} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-primary">
                <e.icon className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">Education</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-foreground">{e.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.line1}</p>
              <p className="mt-1 text-sm font-semibold text-foreground">{e.line2}</p>
              <p className="mt-1 text-sm text-muted-foreground">{e.line3}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  const skills = ["Creative Design","Brand Consistency","Visual Communication","Team Collaboration","Social Media Design"];
  return (
    <Section id="experience" title="Experience" kicker="Where I've contributed">
      <motion.div {...fadeUp} className="mx-auto max-w-3xl">
        <div className="relative rounded-3xl border border-border bg-card p-8 shadow-card">
          <div className="absolute -top-5 left-8 grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
            <Briefcase className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-xl font-bold text-foreground">Graphic Designer</h3>
          <p className="text-sm font-semibold text-primary">Computer Society of India</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Designed event posters, ID cards, certificates, and engaging social media content while maintaining consistent branding across all materials.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">{s}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

function Certifications() {
  const certs = [
    { title: "MongoDB Certified Associate Developer", org: "MongoDB University", year: "2025" },
    { title: "Oracle Certified Foundations Associate", org: "Oracle", year: "2025" },
    { title: "C# Credit Certification", org: "Kongu Engineering College", year: "2025" },
  ];
  return (
    <Section id="certifications" title="Certifications" kicker="Verified knowledge">
      <div className="grid gap-6 md:grid-cols-3">
        {certs.map((c, i) => (
          <motion.div key={c.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5,delay:i*0.05}} className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card hover:border-primary/30">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-base font-bold text-foreground">{c.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.org}</p>
            <p className="mt-1 text-xs text-muted-foreground">Year: {c.year}</p>
            <button className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary hover:text-primary">
              <ExternalLink className="h-3.5 w-3.5" /> View Certificate
            </button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Awards() {
  return (
    <Section id="awards" title="Awards & Achievements" kicker="Recognition">
      <motion.div {...fadeUp} className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative flex flex-wrap items-start gap-5">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
              <Trophy className="h-7 w-7" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-bold text-foreground">Smart India Hackathon 2024 — Participated</h3>
              <p className="mt-1 text-sm font-semibold text-primary">Project: Railway Station Navigator</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Developed an interactive railway station navigation app with real-time indoor routing, improving accessibility and user navigation experience.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

function CareerInterests() {
  const roles = ["Software Developer","Frontend Developer","Full Stack Developer","React Developer","UI/UX Designer","Web Developer","MERN Stack Developer","AI/ML Project Developer","Database Developer","Smart Application Developer"];
  return (
    <Section id="career" title="Open to Opportunities" kicker="Let's collaborate">
      <motion.div {...fadeUp} className="mx-auto max-w-4xl rounded-3xl border border-border bg-gradient-soft p-8 sm:p-10 shadow-card text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
          <Target className="h-7 w-7" />
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">
          I am open to fresher opportunities, internships, and entry-level roles across multiple domains including Software Development, Full Stack Development, Frontend Development, UI/UX Design, Web Development, AI/ML Projects, Database Development, and product-based application development.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {roles.map((r) => (
            <span key={r} className="rounded-full border border-primary/25 bg-card px-3.5 py-1.5 text-xs font-semibold text-primary shadow-soft">{r}</span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section id="contact" title="Get in Touch" kicker="Contact">
      <div className="grid gap-7 lg:grid-cols-[1fr_1.2fr]">
        <motion.div {...fadeUp} className="rounded-3xl border border-border bg-card p-8 shadow-card">
          <h3 className="text-xl font-bold text-foreground">Let's talk</h3>
          <p className="mt-2 text-sm text-muted-foreground">Reach out for opportunities, collaboration, or just to say hi.</p>
          <div className="mt-6 space-y-4">
            {[
              { icon: Mail, label: "Email", value: "sdmithun2701@gmail.com", href: LINKS.email },
              { icon: Phone, label: "Phone", value: "+91 93457 82260", href: "tel:+919345782260" },
              { icon: MapPin, label: "Location", value: "Gobichettipalayam, India" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><c.icon className="h-4 w-4" /></span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="block truncate text-sm font-semibold text-foreground hover:text-primary">{c.value}</a>
                  ) : (
                    <p className="truncate text-sm font-semibold text-foreground">{c.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {[
              { icon: Linkedin, href: LINKS.linkedin, label: "LinkedIn" },
              { icon: Github, href: LINKS.github, label: "GitHub" },
              { icon: Code2, href: LINKS.leetcode, label: "LeetCode" },
              { icon: FileText, href: LINKS.resume, label: "Resume" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary hover:text-primary">
                <s.icon className="h-3.5 w-3.5" /> {s.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form {...fadeUp} onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3500); (e.target as HTMLFormElement).reset(); }} className="rounded-3xl border border-border bg-card p-8 shadow-card">
          <div className="grid gap-5">
            <div>
              <label className="text-xs font-semibold text-foreground">Name</label>
              <input required type="text" className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" placeholder="Your name" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">Email</label>
              <input required type="email" className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" placeholder="you@example.com" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">Message</label>
              <textarea required rows={5} className="mt-1.5 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary" placeholder="How can I help?" />
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
              <Send className="h-4 w-4" /> {sent ? "Message Sent!" : "Send Message"}
            </button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
        <div className="flex flex-col items-center gap-5 text-center">
          <a href="#home" className="flex items-center gap-2 font-display text-lg font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">M</span>
            <span className="text-foreground">Mithun S D</span>
          </a>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="hover:text-primary">GitHub</a>
            <a href={LINKS.leetcode} target="_blank" rel="noreferrer" className="hover:text-primary">LeetCode</a>
            <a href={LINKS.resume} target="_blank" rel="noreferrer" className="hover:text-primary">Resume</a>
            <a href={LINKS.email} className="hover:text-primary">Email</a>
          </div>
          <p className="text-xs text-muted-foreground">Designed &amp; Developed by Mithun S D</p>
          <p className="text-xs text-muted-foreground">© 2026 Mithun S D. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Domains />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certifications />
        <Awards />
        <CareerInterests />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
