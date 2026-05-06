export default function VersionTimeline({ changelog }) {
  if (!changelog || changelog.length === 0) return null;

  return (
    <div className="border-l border-wm-purple ml-2 pl-6 py-2 flex flex-col gap-8">
      {changelog.map((entry, idx) => (
        <div key={idx} className="relative">
          <div className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-wm-purple" />
          <div className="font-mono text-sm text-wm-muted mb-1">{entry.date}</div>
          <h4 className="font-mono uppercase tracking-wide text-wm-light mb-2">{entry.label}</h4>
          {entry.note && <p className="font-body text-sm text-wm-muted leading-relaxed">{entry.note}</p>}
        </div>
      ))}
    </div>
  );
}
