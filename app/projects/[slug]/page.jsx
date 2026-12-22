import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/content';
import { Img, Reveal, Button } from '@/components/Ui';
import { Footer } from '@/components/Sections';
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const p = projects.find((x) => x.slug === slug); return { title: p ? p.title : 'Project' }; }
export default async function Project({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (<>
    <section className="container split detail">
      <Reveal>
        <Link href="/#work" className="textlink">← Back to projects</Link>
        <h1 className="display sm">{p.title}</h1>
        <dl><dt>{p.category}</dt><dd>{p.text}</dd><dt>My role</dt><dd>{p.role}</dd><dt>Tools</dt><dd>{p.tools}</dd></dl>
        <Button href="/#contact">Start a project</Button>
      </Reveal>
      <Reveal delay={0.1}><Img src={p.image} label="Main mockup" className="mock" />
        <div className="thumbs">{p.gallery.map((g, i) => <Img key={i} src={g} label={`Detail ${i + 1}`} />)}</div></Reveal>
    </section><Footer /></>);
}
