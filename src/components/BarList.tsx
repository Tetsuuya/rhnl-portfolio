// Bullet list with short bars for bullets
const BarList = ({ items, className = '' }: { items: string[]; className?: string }) => (
  <ul className={`space-y-1.5 ${className}`}>
    {items.map((item, i) => (
      <li key={i} className="flex gap-3">
        <span aria-hidden className="mt-[9.5px] w-4 h-[5px] shrink-0 rounded-full bg-bar-3" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default BarList;
