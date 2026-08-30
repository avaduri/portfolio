import { Link } from 'react-router-dom';
import { getSortedPosts, formatDate } from '../data/posts';
import SectionHeader from '../components/SectionHeader';

export default function Blog() {
  const posts = getSortedPosts();

  return (
    <main className="page-container fade-in">
      <SectionHeader
        label="Notes"
        title="Project Log"
        subtitle="Short write-ups on 3D printing experiments, CAD decisions, and engineering lessons learned."
      />

      <div className="space-y-5 stagger-children">
        {posts.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="card block p-6 group"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
              <h2 className="font-display font-semibold text-slate-900 text-base group-hover:text-accent transition-colors leading-snug">
                {post.title}
              </h2>
              <span className="font-mono text-xs text-slate-400 shrink-0 sm:pt-0.5">
                {formatDate(post.date)}
              </span>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed mb-3">{post.preview}</p>

            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {posts.length === 0 && (
        <p className="text-slate-400 text-sm font-mono py-12 text-center">
          No posts yet. Add entries in src/data/posts.ts.
        </p>
      )}
    </main>
  );
}
