'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Filigree, Bow, Divider } from './Ornaments';
import { Img, Reveal, ArchReveal, Button, Sticker, Polaroid } from './Ui';
import { site, services, projects, filters, skills, journey, testimonial, posts, faqs } from '@/lib/content';

const ease = [0.22, 1, 0.36, 1];
const word = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease } } };

export function Hero() {
  return (
    <section className="hero container">
      <motion.div className="hero-text" initial="hidden" animate="show" transition={{ staggerChildren: 0.12, delayChildren: 0.2 }}>
        <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="lead">Hello, I’m</motion.p>
        <h1 className="display">
          {site.name.split(' ').map((w, i) => <span key={i} className="mask"><motion.span variants={word}>{w}&nbsp;</motion.span></span>)}
        </h1>
        <motion.p variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} className="body-l">{site.intro}</motion.p>
        <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}><Button href="/#work">View my work</Button></motion.div>
      </motion.div>
      <div className="hero-art">
        <Filigree size={520} spin={200} style={{ position: 'absolute', right: -90, top: -40, color: '#D9ADA2', opacity: 0.55 }} />
        <motion.div className="arch-wrap" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.4, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}>
          <Img src={site.heroImage} label="Your portrait or best work" className="arch" />
        </motion.div>
        <Sticker style={{ top: 30, right: -10 }} rotate={8}>new portfolio ’{String(site.year).slice(2)}</Sticker>
      </div>
    </section>
  );
}
export function Marquee() {
  const t = 'Branding ✦ Packaging ✦ Editorial ✦ Illustration ✦ ';
  return <div className="marquee" aria-hidden><div className="track">{[0, 1, 2, 3].map((i) => <span key={i}>{t.repeat(3)}</span>)}</div></div>;
}
export function About() {
  return (
    <section id="about" className="container split about">
      <Reveal><div className="pol-wrap"><Polaroid src={site.aboutImage} label="About photo" /><Sticker style={{ bottom: -20, right: 20 }}>hi, it’s me!</Sticker></div></Reveal>
      <Reveal delay={0.1}>
        <Bow /><h2>A little about me</h2>
        <p className="body-l">[Your story, your style and what you love to design. Two or three warm sentences.]</p>
        <p>{site.role} based in {site.city}. Open for freelance projects and collaborations.</p>
        <Button href="/#contact">Let’s talk</Button>
      </Reveal>
    </section>
  );
}
export function Services() {
  return (
    <section id="services" className="container center">
      <Reveal><h2>What I do</h2><p className="script">with love</p><Bow style={{ margin: '12px auto 0' }} /></Reveal>
      <div className="grid3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12}>
            <motion.div className={`card arched ${i === 1 ? 'pink' : ''}`} whileHover={{ y: -8 }}>
              <Filigree size={64} spin={60} style={{ color: '#7E453B' }} />
              <h3>{s.title}</h3><p>{s.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function Work() {
  const [f, setF] = useState('All');
  const list = projects.filter((p) => f === 'All' || p.category === f);
  return (
    <section id="work" className="container">
      <Reveal className="row"><h2>My latest projects</h2>
        <div className="filters" role="tablist">{filters.map((x) => (
          <button key={x} role="tab" aria-selected={f === x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>
            {f === x && <motion.span layoutId="pill" className="pill" />}<span>{x}</span>
          </button>))}</div>
      </Reveal>
      <motion.div layout className={`bento ${f === 'All' ? 'all' : ''}`}>
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div layout key={p.slug} className="proj" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.5, ease }}>
              <Link href={`/projects/${p.slug}/`}>
                <Img src={p.image} label={p.title} />
                <span className="cap"><b>{p.title}</b><i>{p.category}</i></span>
              </Link>
            </motion.div>))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
export function Skills() {
  return (
    <section id="skills" className="container split">
      <div>
        <Reveal><h2>My skills</h2><Bow /></Reveal>
        <div className="bars">{skills.map(([n, v]) => (
          <div key={n} className="bar"><span>{n}</span>
            <div className="track-bar"><motion.i initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease }} /></div></div>))}</div>
      </div>
      <Reveal className="pol-wrap"><Polaroid src={site.portrait} label="Workspace photo" style={{ rotate: 4 }} /><Filigree size={170} style={{ position: 'absolute', left: -70, bottom: -50, color: '#7E453B' }} /><Sticker style={{ top: -10, right: 0 }}>toolbox</Sticker></Reveal>
    </section>
  );
}
export function Journey() {
  return (
    <section id="journey" className="container split">
      <div>
        <Reveal><h2>My journey</h2><Bow /></Reveal>
        <div className="timeline">
          <motion.span className="line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
          {journey.map((j, i) => (
            <Reveal key={i} delay={i * 0.15} className="step"><span className="dot" /><small>{j.years}</small><h3>{j.title}</h3><p>{j.text}</p></Reveal>))}
        </div>
      </div>
      <ArchReveal className="oval"><Img src={site.experienceImage} label="Experience photo" className="ovalimg" /></ArchReveal>
    </section>
  );
}
export function Words() {
  return (
    <section id="words" className="container split">
      <Reveal className="quote card">
        <Sticker style={{ top: -16, left: 24 }}>sweet notes</Sticker>
        <span className="qm">“</span><p className="body-l">{testimonial.quote}</p>
        <p><b>{testimonial.name}</b><br />{testimonial.company}</p>
      </Reveal>
      <ArchReveal className="arch-sm"><Img src={site.testimonialImage} label="Client or product photo" className="arch" /></ArchReveal>
    </section>
  );
}
export function Journal() {
  return (
    <section id="journal" className="container">
      <Reveal className="row"><h2>Thoughts &amp; inspirations</h2><Link href="/#journal" className="textlink">All posts</Link></Reveal>
      <div className="grid3">{posts.map((p, i) => (
        <Reveal key={p.slug} delay={i * 0.1}>
          <Link href={`/journal/${p.slug}/`} className="post">
            <motion.div whileHover={{ y: -6 }}><Img src={p.image} label={p.title} className="postimg" />
              <div className="postbody"><small>{p.category}</small><h3>{p.title}</h3><p>{p.date}</p></div></motion.div>
          </Link>
        </Reveal>))}</div>
    </section>
  );
}
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="container split faq">
      <div>
        <Reveal><h2>Frequently asked questions</h2><Bow /></Reveal>
        {faqs.map(([q, a], i) => (
          <div key={q} className="qa">
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }}>+</motion.span></button>
            <AnimatePresence initial={false}>{open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} style={{ overflow: 'hidden' }}><p>{a}</p></motion.div>)}</AnimatePresence>
          </div>))}
      </div>
      <div className="center"><Filigree size={340} style={{ color: '#7E453B' }} spin={120} /></div>
    </section>
  );
}
export function Contact() {
  const router = useRouter();
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'error'

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/thank-you/');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="container split contact">
      <Reveal>
        <h2>Let’s create something beautiful together</h2><Bow />
        <dl><dt>Email</dt><dd>{site.email}</dd><dt>Instagram</dt><dd>{site.instagram}</dd><dt>Location</dt><dd>{site.city}</dd></dl>
      </Reveal>
      <Reveal delay={0.1}>
        <form className="card form" onSubmit={handleSubmit}>
          <label>Your name<input required name="name" autoComplete="name" /></label>
          <label>Your email<input required type="email" name="email" autoComplete="email" /></label>
          <label>Your message<textarea required name="message" rows={5} /></label>
          <button type="submit" className="btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          {status === 'error' && (
            <p style={{ marginTop: 12, color: '#7E453B' }}>
              Something went wrong, please try again.
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container fgrid">
        <div><p className="script big">{site.name}</p><p>Creating designs with simplicity, elegance and purpose.</p></div>
        <div><b>Navigation</b>{['About', 'Work', 'Journal', 'Contact'].map((l) => <Link key={l} href={`/#${l.toLowerCase()}`}>{l}</Link>)}</div>
        <div><b>Connect</b><span>Instagram</span><span>Behance</span><span>Dribbble</span><span>Email</span></div>
        <Polaroid src={site.footerImage} label="Footer photo" style={{ width: 170 }} />
      </div>
      <Divider /><p className="copy">© {site.year} {site.name}. All rights reserved.</p>
    </footer>
  );
}
