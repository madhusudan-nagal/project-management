const DAY = 24 * 60 * 60 * 1000;

const toLocalDate = (dateString) =>
  new Date(`${dateString.slice(0, 10)}T00:00:00`);

export const todayString = () => new Date().toLocaleDateString("en-CA");

// due date → a short label and a colour tone ("Today", "Tomorrow", "27 Nov")
export function dueLabel(dateString) {
  if (!dateString) return { text: "No date", tone: "muted" };

  const diffDays = Math.round(
    (toLocalDate(dateString) - toLocalDate(todayString())) / DAY,
  );

  if (diffDays < 0) return { text: "Overdue", tone: "danger" };
  if (diffDays === 0) return { text: "Today", tone: "danger" };
  if (diffDays === 1) return { text: "Tomorrow", tone: "muted" };

  return {
    text: toLocalDate(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    }),
    tone: "muted",
  };
}

// a past date → "just now", "2h ago", "3d ago"
export function timeAgo(dateString) {
  const minutes = Math.floor(
    (Date.now() - new Date(dateString).getTime()) / 60000,
  );

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
