import NotificationCard from "./NotificationCard";


function Section({ title, items }) {
 
  
  return (
    <div>
      <h2 className="text-xs uppercase tracking-wider text-zinc-500 mb-3">
        {title}
      </h2>

      <div className="flex flex-col gap-3">
        {items.map((n) => (
          <NotificationCard key={n.id} n={n} />
        ))}
      </div>
    </div>
  );
}
export default Section;