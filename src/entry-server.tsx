import { renderToString } from 'react-dom/server'
import App from './App'
import { ProjectPage } from './ProjectPage'
import { ProjectsPage } from './ProjectsPage'
import { RigPage } from './RigPage'
import { content } from './content'
import { OrbitApp } from './orbit/pages'
import { pages as orbitPages, BASE as ORBIT_BASE, headScript as orbitHeadScript, type PageKey } from './orbit/routes'

export { content, orbitPages, ORBIT_BASE, orbitHeadScript }
export function render(slug?: string) {
  if (slug === 'projects') return renderToString(<ProjectsPage />)
  if (slug === 'rig') return renderToString(<RigPage />)
  if (slug?.startsWith('orbit:')) return renderToString(<OrbitApp page={slug.slice(6) as PageKey} />)
  const project = content.projects.find(item => item.repository.split('/').pop() === slug)
  return renderToString(project ? <ProjectPage project={project} /> : <App />)
}
