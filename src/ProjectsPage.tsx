import { content } from './content'
import { DetailHeader } from './ProjectPage'
import { SiteFooter } from './SiteFooter'

export const PROJECTS_PATH = '/projects/'
export const isProjectsPath = (path: string) => path.replace(/\/?$/, '/') === PROJECTS_PATH

/** Every public project in one list; the home page only tells the five featured stories. */
export function ProjectsPage() {
  const featured = new Set(content.projects.map(project => project.repository))
  return <div className="site-shell detail-page">
    <a className="skip-link" href="#main">Skip to content</a>
    <DetailHeader />
    <main id="main" tabIndex={-1}>
      <section className="detail-hero" aria-labelledby="projects-page-title">
        <div className="container">
          <h1 id="projects-page-title" className="detail-title">All projects.</h1>
          <p className="detail-lead">Each README covers the method, the evidence and the limits.</p>
        </div>
      </section>
      <section className="detail-notes" aria-label="Projects by area">
        <div className="container">
          <div className="record-grid all-projects">
            {content.allProjects.map((group, index) => (
              <div className="record-col" key={group.label}>
                <div className="record-tile record-grow">
                  <h2 className="record-kicker"><span>{String(index + 1).padStart(2, '0')}</span>{group.label.toUpperCase()}</h2>
                  {group.items.map(item => {
                    const slug = item.repository.split('/').pop()
                    return (
                      <div className="all-project" key={item.repository}>
                        <h3>{item.title}</h3>
                        <p>{item.summary}</p>
                        <div>
                          {featured.has(item.repository) && <a className="text-link" href={`${PROJECTS_PATH}${slug}/`} aria-label={`Read about ${item.title}`}>Details</a>}
                          <a className="text-link" href={item.repository} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} repository (opens in a new tab)`}>Repository</a>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <SiteFooter top="#main" />
  </div>
}
