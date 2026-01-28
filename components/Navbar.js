'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <Link href="/" className="logo">
          JnU<span className="highlight">Campus</span>
        </Link>
        <div className="nav-links">
          <Link href="/classrooms">Classrooms</Link>
          <Link href="/labs">Labs</Link>
          <Link href="/buses">Buses</Link>
        </div>
      </div>
      <style jsx>{`
        .navbar {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: var(--max-width);
          z-index: 1000;
          padding: 15px 0;
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .highlight {
          color: var(--primary);
        }
        .nav-links {
          display: flex;
          gap: 30px;
        }
        .nav-links a {
          color: var(--text-muted);
          transition: color 0.3s ease;
          font-weight: 500;
        }
        .nav-links a:hover {
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none; /* Mobile menu to be implemented if needed */
          }
        }
      `}</style>
    </nav>
  );
}
