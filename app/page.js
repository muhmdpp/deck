import AdminPasswordGate from "@/components/AdminPasswordGate";
import ProjectCard from "@/components/ProjectCard";
import Logo from "@/components/Logo";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const projects = await getProjects();

  return (
    <AdminPasswordGate>
      <div className="min-h-screen bg-wm-black p-8 md:p-16">
        <header className="mb-16 flex justify-between items-center">
          <Logo />
          <button className="bg-wm-purple hover:bg-wm-accent text-wm-white px-6 py-2 font-mono text-sm uppercase tracking-wider transition-colors border border-transparent">
            New Project
          </button>
        </header>

        <main>
          <div className="mb-12">
            <h1 className="font-display text-4xl mb-2 text-wm-white">Projects</h1>
            <p className="text-wm-muted font-body">Manage client portals and deliverables.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          {projects.length === 0 && (
            <div className="text-wm-muted font-mono border border-wm-surface p-12 text-center">
              No projects found.
            </div>
          )}
        </main>
      </div>
    </AdminPasswordGate>
  );
}
