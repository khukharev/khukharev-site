import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

type Frontmatter = {
  title?: string;
  date: string;
  [key: string]: unknown;
};

const contentDir = path.join(process.cwd(), 'content');

export function getAllSlugs(section: string): string[] {
  const dir = path.join(contentDir, section);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
}

export function getEntry(section: string, slug: string): { frontmatter: Frontmatter; rawContent: string } {
  const filePath = path.join(contentDir, section, `${slug}.md`);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);
  const frontmatter: Frontmatter = { ...data, date: String(data.date ?? '') };
  return { frontmatter, rawContent: content };
}

export async function renderMarkdown(md: string): Promise<string> {
  const result = await remark().use(remarkHtml).process(md);
  return result.toString();
}

export function getAllEntries(section: string) {
  return getAllSlugs(section).map((slug) => {
    const { frontmatter } = getEntry(section, slug);
    return { slug, ...frontmatter, date: String(frontmatter.date ?? '') };
  }).sort((a: any, b: any) => (b.date || '').localeCompare(a.date || ''));
}