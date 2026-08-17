import { getAllSlugs, getEntry, renderMarkdown } from '@/lib/content';

export async function generateStaticParams() {
  return getAllSlugs('case-studies').map((slug) => ({ slug }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { frontmatter, rawContent } = getEntry('case-studies', slug);
  const html = await renderMarkdown(rawContent);
  return (
    <article className="container" style={{ padding: '3rem 0' }}>
      <h1>{frontmatter.title}</h1>
      <p style={{ color: 'var(--color-text-muted)' }}>{frontmatter.date}</p>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}