import { featuredProjects, moreProjects } from './portfolioData'

/* Every project, featured and earlier, in one list with one shape. */
const linkFor = (href) => {
  if (href.includes('github.com')) return { label: 'GitHub', href, kind: 'code' }
  return { label: 'Live site', href, kind: 'site' }
}

export const allProjects = [
  ...featuredProjects,
  ...moreProjects.map((p) => ({
    id: p.id,
    tags: p.tags,
    title: p.title,
    tagline: p.description,
    description: p.description,
    category: p.category === 'Web' ? 'Web app' : 'C++',
    stack: p.stack.split(/\s*[+/]\s*/),
    status: null,
    icon: null,
    feature: p.image,
    gallery: p.gallery || (p.image ? [p.image] : []),
    cycle: Boolean(p.gallery && p.gallery.length > 1),
    screens: [],
    links: [
      ...(p.href ? [linkFor(p.href)] : []),
      ...(p.github ? [{ label: 'GitHub', href: p.github, kind: 'code' }] : []),
    ],
    note: p.note || null,
  })),
]

