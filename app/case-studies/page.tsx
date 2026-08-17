import Link from 'next/link';
import { getAllEntries } from '@/lib/content';

export default function CaseStudiesIndex() {
  const entries = getAllEntries('case-studies');
  return (
    <div className="container-wide" style={{ padding: '3rem 0' }}>
      <h1>Case Studies</h1>
      <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
        {entries.map((entry: any) => (
          <Link key={entry.slug} href={`/case-studies/${entry.slug}`} className="card" style={{ color: 'var(--color-text)' }}>
            <h3 style={{ margin: 0 }}>{entry.title}</h3>
            <p style={{ color: 'var(--color-text-muted)', margin: '0.5rem 0 0' }}>{entry.date}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}