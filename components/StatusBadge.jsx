export default function StatusBadge({ status }) {
  let bgColor = 'bg-wm-surface';
  let textColor = 'text-wm-muted';
  let dotColor = 'bg-wm-muted';

  if (status === 'In Review') {
    bgColor = 'bg-wm-surface';
    textColor = 'text-wm-lime';
    dotColor = 'bg-wm-lime';
  } else if (status === 'Approved') {
    bgColor = 'bg-wm-purple';
    textColor = 'text-wm-white';
    dotColor = 'bg-wm-white';
  } else if (status === 'In Progress') {
    bgColor = 'bg-wm-surface';
    textColor = 'text-wm-accent';
    dotColor = 'bg-wm-accent';
  }

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 ${bgColor} border border-wm-surface rounded-[2px]`}>
      <span className={`w-2 h-2 rounded-full ${dotColor}`}></span>
      <span className={`text-sm font-mono uppercase tracking-wider ${textColor}`}>
        {status || 'Unknown'}
      </span>
    </div>
  );
}
