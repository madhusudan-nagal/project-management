const toLocalDate = (dateString) => new Date(`${dateString}T00:00:00`);

// count items per week, using any date field ("createdAt", "completedAt"...)
export function getWeeklyCounts(items, field = "createdAt", weeks = 6) {
  const now = new Date();
  const thisMonday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  thisMonday.setDate(thisMonday.getDate() - ((thisMonday.getDay() + 6) % 7));

  const labels = [];
  const values = [];

  for (let i = weeks - 1; i >= 0; i--) {
    const start = new Date(thisMonday);
    start.setDate(start.getDate() - i * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    labels.push(
      start.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
    );
    values.push(
      items.filter((item) => {
        if (!item[field]) return false;
        const date = toLocalDate(item[field].slice(0, 10));
        return date >= start && date < end;
      }).length,
    );
  }

  return { labels, values };
}
