interface Props {
  skill: string;
  level?: 'primary' | 'secondary';
}

export default function SkillBadge({ skill, level = 'primary' }: Props) {
  if (level === 'secondary') {
    return (
      <span className="inline-block px-3 py-1 text-xs font-mono text-slate-500 bg-slate-50 border border-slate-200 rounded">
        {skill}
      </span>
    );
  }
  return (
    <span className="inline-block px-3 py-1 text-xs font-mono text-blue-700 bg-blue-50 border border-blue-100 rounded">
      {skill}
    </span>
  );
}
