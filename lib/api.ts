import fs from 'fs'
import { join } from 'path'
import matter from 'gray-matter'
import Post from '../types/post'
import { normalizeTags } from './tags'

const postsDirectory = join(process.cwd(), '_posts')

export function getPostSlugs() {
  return fs.readdirSync(postsDirectory)
}

export function getPostBySlug(slug: string, fields: (keyof Post)[] = []) {
  const realSlug = slug.replace(/\.md$/, '')
  const fullPath = join(postsDirectory, `${realSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  const items: Partial<Post> = {}

  // Ensure only the minimal needed data is exposed
  fields.forEach((field) => {
    if (field === 'slug') {
      items[field] = realSlug
    } else if (field === 'content') {
      items[field] = content
    } else if (field === 'tags') {
      items.tags = normalizeTags(data.tags)
    } else if (data[field]) {
      items[field] = data[field]
    }
  })

  return items
}

export function getAllPosts(fields: (keyof Post)[] = []) {
  const slugs = getPostSlugs()
  const posts = slugs
    .map((slug) => getPostBySlug(slug, fields))
    // sort posts by date in descending order
    .sort((post1, post2) => (post2.date || '').localeCompare(post1.date || ''))
  return posts
}
