import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, getFeedbackBySlug } from "@/lib/projects";
import Logo from "@/components/Logo";
import StatusBadge from "@/components/StatusBadge";
import VersionTimeline from "@/components/VersionTimeline";
import FileCard from "@/components/FileCard";
import FeedbackForm from "@/components/FeedbackForm";

export const dynamic = "force-dynamic";

export default async function ProjectPage({ params }) {
  const { slug } = params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const feedback = await getFeedbackBySlug(slug);

  return (
    <div className="min-h-screen bg-wm-black">
      <header className="px-8 py-6 flex justify-between items-center bg-wm-surface/50 border-b border-wm-surface">
        <Logo />
        <Link href="https://watermelon.agency" className="text-wm-muted hover:text-wm-white font-mono text-sm uppercase tracking-wider transition-colors">
          Main Site &rarr;
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <section className="mb-20">
          <div className="mb-6">
            <StatusBadge status={project.status} />
          </div>
          <h1 className="font-display text-5xl md:text-7xl mb-4 leading-none text-wm-white">{project.name}</h1>
          <p className="text-wm-lime font-mono text-lg mb-8 uppercase tracking-wide">{project.client}</p>
          <p className="text-wm-muted font-body text-lg max-w-2xl leading-relaxed">{project.description}</p>
        </section>

        <section className="mb-20">
          <h2 className="font-mono uppercase tracking-widest text-wm-muted text-sm mb-8 flex items-center gap-4">
            <span className="w-8 h-px bg-wm-muted/30"></span> SECTION 01 — FILES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.files && project.files.map((file, idx) => (
              <FileCard key={idx} file={file} projectSlug={project.slug} />
            ))}
            {(!project.files || project.files.length === 0) && (
              <div className="col-span-full border border-wm-surface p-12 text-center text-wm-muted font-mono">
                No files uploaded yet.
              </div>
            )}
          </div>
        </section>

        {project.changelog && project.changelog.length > 0 && (
          <section className="mb-20">
            <h2 className="font-mono uppercase tracking-widest text-wm-muted text-sm mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-wm-muted/30"></span> SECTION 02 — HISTORY
            </h2>
            <VersionTimeline changelog={project.changelog} />
          </section>
        )}

        <section className="mb-20">
          <h2 className="font-mono uppercase tracking-widest text-wm-muted text-sm mb-8 flex items-center gap-4">
            <span className="w-8 h-px bg-wm-muted/30"></span> SECTION 03 — FEEDBACK
          </h2>
          <FeedbackForm projectSlug={project.slug} />
        </section>
      </main>

      <footer className="border-t border-wm-surface py-8 text-center px-6">
        <p className="text-wm-muted font-mono text-xs uppercase tracking-wider">
          Powered by Watermelon Agency &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
