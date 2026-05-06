import Link from "next/link";
import StatusBadge from "./StatusBadge";

export default function ProjectCard({ project }) {
  return (
    <Link href={`/project/${project.slug}/admin`} className="block group">
      <div className="bg-wm-surface border border-wm-surface hover:border-wm-purple transition-colors p-6 h-full flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <StatusBadge status={project.status} />
          <span className="text-wm-muted font-mono text-xs">{project.updated}</span>
        </div>
        <h2 className="font-display text-2xl mb-1 group-hover:text-wm-lime transition-colors">{project.name}</h2>
        <p className="text-wm-muted font-mono text-sm mb-4">{project.client}</p>
        <div className="mt-auto pt-4 border-t border-wm-black flex justify-between items-center">
          <span className="text-wm-muted font-mono text-xs">{project.files?.length || 0} Files</span>
          <span className="text-wm-accent font-mono uppercase tracking-wider text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Manage <span aria-hidden="true">&rarr;</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
