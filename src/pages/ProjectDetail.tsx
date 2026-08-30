import { useParams, Link, Navigate } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <main className="fade-in">
      {/* Hero image or placeholder */}
      <div className="w-full aspect-video max-h-80 img-placeholder relative">
        {project.heroImage ? (
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-xs font-mono text-slate-400">
            [ hero image placeholder — add heroImage to project data ]
          </span>
        )}
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm font-mono text-slate-400">
          <Link to="/projects" className="hover:text-accent transition-colors">
            ← Projects
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-600">{project.title}</span>
        </nav>

        {/* Title block */}
        <header className="mb-10">
          <span className="tag-accent mb-3 inline-block">{project.category}</span>
          <h1 className="font-display font-bold text-3xl text-slate-900 mb-4">
            {project.title}
          </h1>
          <p className="text-slate-500 text-base leading-relaxed">{project.summary}</p>
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tools.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </header>

        <div className="section-divider mb-10" />

        {/* Flexible project sections */}
        <div className="space-y-10 text-sm text-slate-700 leading-relaxed">
          {project.sections.map((section, index) => (
            <Section
              key={section.heading}
              title={section.heading}
              label={String(index + 1).padStart(2, '0')}
            >
              {section.body && <p>{section.body}</p>}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 mt-4">
                  {section.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono text-accent shrink-0 mt-0.5">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.images && section.images.length > 0 && (
                <div className="space-y-6 mt-6">
                  {section.images.map((image, i) => {
                    const sizeClass =
                      image.size === 'small'
                        ? 'max-w-sm'
                        : image.size === 'medium'
                        ? 'max-w-xl'
                        : 'max-w-3xl';

                    const alignClass =
                      image.align === 'left'
                        ? 'mr-auto'
                        : image.align === 'right'
                        ? 'ml-auto'
                        : 'mx-auto';

                    return (
                      <figure key={i} className={`${sizeClass} ${alignClass}`}>
                        <img
                          src={image.src}
                          alt={image.caption ?? `${project.title} — ${section.heading} ${i + 1}`}
                          className="w-full rounded-lg border border-slate-200"
                        />

                        {image.caption && (
                          <figcaption className="mt-2 text-xs text-slate-500 font-mono">
                            {image.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              )}
              {section.download && (
                <a
                  href={section.download.src}
                  download
                  className="btn-primary inline-flex mt-6"
                  aria-label={section.download.label}
                >
                  {section.download.label}
                </a>
              )}
            </Section>
          ))}

          {project.gallery && project.gallery.length > 0 && (
            <Section
              title="Gallery"
              label={String(project.sections.length + 1).padStart(2, '0')}
            >
              <div className="space-y-8">
                {project.gallery.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="aspect-video img-placeholder rounded overflow-hidden border border-slate-200">
                      {item.type === 'image' && (
                        <img
                          src={item.src}
                          alt={item.caption ?? `${project.title} image ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      )}

                      {item.type === 'video' && (
                        <video controls className="w-full h-full object-cover">
                          <source src={item.src} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      )}

                      {item.type === 'youtube' && (
                        <iframe
                          src={item.src}
                          title={item.caption ?? `${project.title} video ${i + 1}`}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      )}

                      {item.type === 'pdf' && (
                        <iframe
                          src={item.src}
                          title={item.caption ?? `${project.title} PDF ${i + 1}`}
                          className="w-full h-full"
                        />
                      )}
                    </div>

                    {item.caption && (
                      <p className="text-xs text-slate-500 font-mono">
                        {item.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}
        </div>

        {/* Back link */}
        <div className="mt-14 pt-8 section-divider">
          <Link to="/projects" className="btn-secondary">
            ← Back to Projects
          </Link>
        </div>
      </div>
    </main>
  );
}

// Local helper component for labeled sections
function Section({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-baseline gap-3 mb-3">
        <span className="font-mono text-xs text-slate-300">{label}</span>
        <h2 className="font-display font-semibold text-slate-900 text-base">{title}</h2>
      </div>
      {children}
    </section>
  );
}
