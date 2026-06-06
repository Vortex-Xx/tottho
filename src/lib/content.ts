import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Guide, GuideFrontmatter } from './types';
import { CATEGORIES } from './constants';

const CONTENT_PATH = path.join(process.cwd(), 'content');

export function getGuideBySlug(category: string, slug: string): Guide | null {
  try {
    const filePath = path.join(CONTENT_PATH, category, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);
    
    return {
      frontmatter: data as GuideFrontmatter,
      content,
      slug,
      category
    };
  } catch (error) {
    console.error(`Error reading guide ${category}/${slug}:`, error);
    return null;
  }
}

export function getAllGuides(): Guide[] {
  const guides: Guide[] = [];
  
  if (!fs.existsSync(CONTENT_PATH)) {
    return [];
  }
  
  const categories = fs.readdirSync(CONTENT_PATH);
  
  for (const category of categories) {
    const categoryPath = path.join(CONTENT_PATH, category);
    if (!fs.statSync(categoryPath).isDirectory()) {
      continue;
    }
    
    const files = fs.readdirSync(categoryPath);
    for (const file of files) {
      if (!file.endsWith('.mdx')) {
        continue;
      }
      const slug = file.replace(/\.mdx$/, '');
      const guide = getGuideBySlug(category, slug);
      if (guide) {
        guides.push(guide);
      }
    }
  }
  
  // Sort guides by lastUpdated descending (newest first)
  return guides.sort((a, b) => {
    return new Date(b.frontmatter.lastUpdated).getTime() - new Date(a.frontmatter.lastUpdated).getTime();
  });
}

export function getGuidesByCategory(category: string): Guide[] {
  return getAllGuides().filter(guide => guide.category === category);
}

export function getFeaturedGuides(): Guide[] {
  return getAllGuides().filter(guide => guide.frontmatter.featured === true);
}

export function getRecentlyUpdated(limit = 5): Guide[] {
  return getAllGuides().slice(0, limit);
}

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find(c => c.slug === slug) || null;
}
