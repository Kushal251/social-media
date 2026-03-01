import { isToday, isThisWeek } from "date-fns";

export function groupNotifications(notifications) {
  const today = [];
  const thisWeek = [];
  const earlier = [];
   console.log(notifications);
   
  notifications.forEach((n) => {
    const date = new Date(n.createdAt);

    if (isToday(date)) {
      today.push(n);
    } else if (isThisWeek(date, { weekStartsOn: 1 })) {
      thisWeek.push(n);
    } else {
      earlier.push(n);
    }
  });

  // 🔥 Explicit sorting (most recent first)
  const sortDesc = (a, b) =>
    new Date(b.createdAt) - new Date(a.createdAt);

  today.sort(sortDesc);
  thisWeek.sort(sortDesc);
  earlier.sort(sortDesc);
  console.log("today",today);
  console.log("thisWeek",thisWeek);
  console.log("earlier",earlier);
  return { today, thisWeek, earlier };
}