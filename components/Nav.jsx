import Link from 'next/link';
import { site } from '@/lib/content';
const links = [['About', '/#about'], ['Work', '/#work'], ['Skills', '/#skills'], ['Journal', '/#journal'], ['Contact', '/#contact']];
export default function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="logo">{site.name}</Link>
      <nav aria-label="Main">{links.map(([a, h]) => <Link key={a} href={h}>{a}</Link>)}</nav>
    </header>
  );
}
