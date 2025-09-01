import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav">
        <div className="brand">
          <a href="/">MyCompany</a>
        </div>
        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/what-we-do">What We Do</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
