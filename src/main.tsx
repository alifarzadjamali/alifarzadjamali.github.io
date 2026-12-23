import React from 'react'
import { flushSync } from 'react-dom'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { ProjectPage, projectForPath } from './ProjectPage'
import { ProjectsPage, isProjectsPath } from './ProjectsPage'
import { RigPage, isRigPath } from './RigPage'
import { OrbitApp } from './orbit/pages'
import { orbitPageFor, headScript } from './orbit/routes'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/caveat'
import './styles.css'
import './orbit/orbit.css'

const root = document.getElementById('root')!
const project = projectForPath(window.location.pathname)
const orbitPage = orbitPageFor(window.location.pathname)
// the prerendered ORBIT pages run this in <head>; the dev server doesn't, so run it here once
if (orbitPage && !document.documentElement.classList.contains('orb-doc')) {
  const script = document.createElement('script'); script.textContent = headScript; document.head.append(script)
}
const app = <React.StrictMode>{orbitPage ? <OrbitApp page={orbitPage} /> : project ? <ProjectPage project={project} /> : isProjectsPath(window.location.pathname) ? <ProjectsPage /> : isRigPath(window.location.pathname) ? <RigPage /> : <App />}</React.StrictMode>
// prerendered pages (production) carry real elements; the dev server serves an empty root
if (root.firstElementChild) hydrateRoot(root, app)
// render synchronously so the page exists before the browser reveals it (view transitions need the target elements)
else { const client = createRoot(root); flushSync(() => client.render(app)) }
