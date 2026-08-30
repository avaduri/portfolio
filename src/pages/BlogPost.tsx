import { useParams, Link, Navigate } from 'react-router-dom';
import { getPostBySlug, formatDate } from '../data/posts';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) return <Navigate to="/blog" replace />;

  // Existing text-only posts continue to use paragraph rendering.
  const paragraphs = post.content
    ? post.content
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
    : [];

  const sizeClasses = {
    small: 'max-w-md',
    medium: 'max-w-2xl',
    large: 'max-w-4xl',
  };

  const alignClasses = {
    left: 'mr-auto',
    center: 'mx-auto',
    right: 'ml-auto',
  };

  return (
    <main className="fade-in">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm font-mono text-slate-400">
          <Link
            to="/blog"
            className="hover:text-accent transition-colors"
          >
            ← Project Log
          </Link>

          <span className="mx-2">/</span>

          <span className="text-slate-600 truncate">
            {post.title}
          </span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display font-bold text-2xl text-slate-900 mb-3 leading-snug">
            {post.title}
          </h1>

          <p className="font-mono text-xs text-slate-400">
            {formatDate(post.date)}
          </p>
        </header>

        {/* Optional hero image */}
        {post.heroImage && (
          <figure className="mb-12">
            <img
              src={post.heroImage}
              alt={`${post.title} project`}
              className="w-full h-auto rounded-xl border border-slate-200"
            />
          </figure>
        )}

        <div className="section-divider mb-10" />

        {/* Existing text-only post format */}
        {paragraphs.length > 0 && (
          <article className="max-w-2xl space-y-4 text-sm text-slate-700 leading-relaxed">
            {paragraphs.map((paragraph, index) => {
              const containsList =
                paragraph.includes('\n- ') ||
                paragraph.startsWith('- ');

              if (containsList) {
                const lines = paragraph.split('\n');

                const listItems = lines.filter((line) =>
                  line.trim().startsWith('- ')
                );

                const intro = lines
                  .filter((line) => !line.trim().startsWith('- '))
                  .join(' ')
                  .trim();

                return (
                  <div key={index}>
                    {intro && (
                      <p className="mb-3">
                        {intro}
                      </p>
                    )}

                    <ul className="space-y-1.5">
                      {listItems.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="flex gap-3"
                        >
                          <span className="font-mono text-accent shrink-0">
                            —
                          </span>

                          <span>
                            {item.replace(/^- /, '')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              return <p key={index}>{paragraph}</p>;
            })}
          </article>
        )}

        {/* New structured post format */}
        {post.sections && (
          <article className="space-y-14">
            {post.sections.map((section, sectionIndex) => (
              <section key={section.heading ?? sectionIndex}>
                <div className="max-w-2xl">
                  {section.heading && (
                    <h2 className="font-display font-semibold text-xl text-slate-900 mb-4">
                      {section.heading}
                    </h2>
                  )}

                  {section.body && (
                    <p className="text-sm text-slate-700 leading-relaxed mb-5">
                      {section.body}
                    </p>
                  )}

                  {section.bullets && (
                    <ul className="space-y-2 text-sm text-slate-700 leading-relaxed mb-6">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span className="font-mono text-accent shrink-0">
                            —
                          </span>

                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {section.images && (
                  <div className="space-y-8 mt-7">
                    {section.images.map((image) => (
                      <figure
                        key={image.src}
                        className={[
                          'w-full',
                          sizeClasses[image.size ?? 'medium'],
                          alignClasses[image.align ?? 'center'],
                        ].join(' ')}
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          className="w-full h-auto rounded-xl border border-slate-200"
                        />

                        {image.caption && (
                          <figcaption className="mt-3 text-center text-xs text-slate-500">
                            {image.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </article>
        )}

        {/* Footer */}
        <div className="mt-12 pt-8 section-divider">
          <Link to="/blog" className="btn-secondary">
            ← Back to Project Log
          </Link>
        </div>
      </div>
    </main>
  );
}