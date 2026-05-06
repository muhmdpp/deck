import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, getFeedbackBySlug } from "@/lib/projects";
import AdminPasswordGate from "@/components/AdminPasswordGate";
import Logo from "@/components/Logo";
import AdminProjectClient from "./AdminProjectClient";

export const dynamic = "force-dynamic";

export default async function AdminProjectPage({ params }) {
  const { slug } = params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }
  
  const feedback = await getFeedbackBySlug(slug);

  return (
    <AdminPasswordGate>
      <div className="min-h-screen bg-wm-black p-8 md:p-16">
        <header className="mb-12 flex justify-between items-center">
          <Logo />
          <Link href="/" className="text-wm-muted hover:text-wm-white font-mono text-sm uppercase tracking-wider transition-colors">
            &larr; Back to Dashboard
          </Link>
        </header>
        <AdminProjectClient project={project} feedback={feedback} slug={slug} />
      </div>
    </AdminPasswordGate>
  );
}
