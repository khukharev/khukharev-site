import './globals.css';

export const metadata = {
  title: 'Stepan Khukharev',
  description: 'AI systems for regulated commerce.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ borderBottom: '1px solid var(--color-border)', padding: '1.5rem 0' }}>
          <nav className="container-wide" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <a href="/" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)' }}>
              Stepan Khukharev
            </a>
            <div style={{ display: 'flex', gap: '1.25rem', marginLeft: 'auto' }}>
              <a href="/field">Field</a>
              <a href="/case-studies">Case Studies</a>
              <a href="/projects">Projects</a>
              <a href="/research">Research</a>
              <a href="/writing">Writing</a>
              <a href="/cv">CV</a>
              <a href="/contact">Contact</a>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer style={{ borderTop: '1px solid var(--color-border)', marginTop: '4rem', padding: '2rem 0', color: 'var(--color-text-muted)' }}>
          <div className="container-wide">
            © {new Date().getFullYear()} Stepan Khukharev · <a href="https://t.me/stepankhukharev">Telegram</a> · <a href="https://linkedin.com/in/stepan-khukharev">LinkedIn</a>
          </div>
        </footer>
      </body>
    </html>
  );
}