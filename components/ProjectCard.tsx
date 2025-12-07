export default function ProjectCard({
  title,
  subtitle,
  tech,
  link,
}: {
  title: string;
  subtitle: string;
  tech: string[];
  link: string;
}) {
  return (
    <a
      href={link}
      target="_blank"
      className="
        block border border-gray-200 p-5 rounded-xl transition
        hover:-translate-y-1 hover:shadow-lg
      "
    >
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-gray-600 mb-3">{subtitle}</p>
      <div className="flex gap-2 flex-wrap">
        {tech.map(tag => (
          <span
            key={tag}
            className="text-xs bg-gray-100 px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}