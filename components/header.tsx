import Link from 'next/link';import {Phone} from 'lucide-react';
export function Brand(){return <Link href="/" className="brand"><span className="logo"><Phone size={22}/></span><span>blazed.<span className="light">tel</span><small>BY BLAZED LABS</small></span></Link>}
export function Header(){return <header className="header"><Brand/><nav><Link href="/#products">Products</Link><Link href="/developers">Developers</Link><Link href="/login">Sign in</Link><Link className="button primary" href="/console">Console →</Link></nav></header>}
export function Footer(){return <footer>© 2026 Blazed Labs LLC <span>Blazed Telecom · blazed.tel</span></footer>}
