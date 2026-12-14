export function PostTags({
  tags,
  className,
}: {
  tags: string[];
  className: string;
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-xs bg-primary-500/10 text-primary-400 px-2.5 py-1 rounded-full border border-primary-500/20"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
