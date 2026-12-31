export interface Post {
  slug: string
  title: string
  date: string
  description: string
  category: string
  tags: string[]
  body: string
}

export interface Project {
  slug: string
  title: string
  description: string
  featured: boolean
  links: { label: string; url: string }[]
  body: string
}
