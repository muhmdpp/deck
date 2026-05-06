"use client";

import { useState, useEffect } from "react";

export default function AdminProjectClient({ project, feedback, slug }) {
  const [publicUrl, setPublicUrl] = useState("");
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPublicUrl(`${window.location.origin}/project/${slug}`);
    }
  }, [slug]);

  return (
    <div className="max-w-4xl grid grid-cols-1 gap-8">
      <div className="bg-wm-surface p-8 border border-wm-surface">
        <h1 className="font-display text-4xl mb-2">{project.name}</h1>
        <p className="text-wm-muted font-mono mb-6">{project.client}</p>
        
        <div className="flex gap-4 items-center bg-wm-black p-4 border border-wm-muted/20 mb-8">
          <span className="text-wm-light font-mono text-sm break-all">{publicUrl}</span>
          <button 
            onClick={() => navigator.clipboard.writeText(publicUrl)}
            className="ml-auto bg-wm-purple hover:bg-wm-accent text-wm-white px-4 py-2 font-mono text-xs uppercase transition-colors whitespace-nowrap"
          >
            Copy Link
          </button>
        </div>
        
        <div className="bg-wm-black border border-wm-purple p-6">
          <h3 className="font-mono text-wm-accent uppercase tracking-wider mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-wm-accent"></span> Production Notice
          </h3>
          <p className="font-body text-sm text-wm-light leading-relaxed">
            In serverless environments (like Vercel), file uploads and data mutations via the UI will not persist permanently. For production deployment, manage <code className="text-wm-lime font-mono">project.json</code> and project files directly via Git.
          </p>
        </div>
      </div>

      <div className="bg-wm-surface p-8 border border-wm-surface">
        <h2 className="font-mono text-lg uppercase tracking-wider text-wm-light mb-6">Client Feedback ({feedback?.length || 0})</h2>
        {(!feedback || feedback.length === 0) ? (
          <p className="text-wm-muted font-mono text-sm">No feedback received yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {feedback.map((item, idx) => (
              <div key={idx} className="bg-wm-black p-4 border border-wm-muted/20 border-l-2 border-l-wm-lime">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-mono text-wm-light text-sm">{item.name}</span>
                  <span className="font-mono text-wm-muted text-xs">{new Date(item.date).toLocaleString()}</span>
                </div>
                <p className="font-body text-sm text-wm-muted">{item.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
