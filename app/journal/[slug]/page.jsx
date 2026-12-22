import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '@/lib/content';
import { Img, Reveal } from '@/components/Ui';
import { Footer } from '@/components/Sections';
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const p = posts.find((x) => x.slug === slug); return { title: p ? p.title : 'Journal' }; }
export default async function Post({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (<>
    <article className="container post-page">
      <Reveal><Link href="/#journal" className="textlink">← Back to journal</Link>
        <h1 className="display sm">{p.title}</h1><p className="meta">{p.date} · {p.category}</p></Reveal>
      <Reveal delay={0.1}><Img src={p.image} label="Cover image" className="cover" /></Reveal>
      <div className="prose">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div>
    </article><Footer /></>);
}
