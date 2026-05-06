"use client";

import { useState } from "react";

export default function FeedbackForm({ projectSlug }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      message: formData.get("message"),
      projectSlug,
    };

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        e.target.reset();
      } else {
        setError("Failed to submit feedback. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-wm-surface p-8 border border-wm-surface">
      <h3 className="font-display text-2xl mb-6">Submit Feedback</h3>
      {success && (
        <div className="mb-6 p-4 bg-wm-lime/10 border border-wm-lime text-wm-lime font-mono text-sm">
          Thank you! Your feedback has been received.
        </div>
      )}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500 text-red-400 font-mono text-sm">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <label className="block font-mono text-xs text-wm-muted uppercase tracking-wider mb-2">Your Name</label>
          <input 
            type="text" 
            name="name" 
            required
            className="w-full bg-wm-black border border-wm-muted/30 p-3 text-wm-light font-body focus:border-wm-purple focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-wm-muted uppercase tracking-wider mb-2">Message</label>
          <textarea 
            name="message" 
            required
            rows="4"
            className="w-full bg-wm-black border border-wm-muted/30 p-3 text-wm-light font-body focus:border-wm-purple focus:outline-none transition-colors resize-none"
          ></textarea>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-wm-white text-wm-black hover:bg-wm-lime py-3 px-8 font-mono uppercase tracking-wider transition-colors border border-transparent self-start disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Send Feedback"}
        </button>
      </form>
    </div>
  );
}
