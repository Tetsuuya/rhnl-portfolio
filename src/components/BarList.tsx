// Bullet list with short bars for bullets
const BarList = ({ items, className = '' }: { items: string[]; className?: string }) => (
  <ul className={`space-y-2 ${className}`}>
    {items.map((item, i) => (
      <li key={i} className="flex gap-3.5">
        <span aria-hidden className="mt-[10px] w-5 h-[6px] shrink-0 rounded-full bg-bar-3" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default BarList;
