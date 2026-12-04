import Image from "next/image";
import type { Project } from "@/data/projects";

/*
  A project's picture: its screenshot, or (for projects without one) an
  ink-wash plate with the title set large and faint.
*/

const tones: Record<"ink" | "plum", string> = {
  ink: "bg-ink text-paper",
  plum: "bg-plum text-paper",
};

interface ProjectCoverProps {
  project: Project;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export default function ProjectCover({ project, sizes, priority = false, className = "" }: ProjectCoverProps) {
  const { cover, title } = project;
  if (cover.kind === "image") {
    return (
      <Image
        src={cover.src}
        alt={`Screenshot of ${title}`}
        fill
        draggable={false}
        priority={priority}
        sizes={sizes}
        placeholder="blur"
        className={`object-cover object-top ${className}`}
      />
    );
  }
  return (
    <div className={`work-wash absolute inset-0 ${tones[cover.tone]} ${className}`}>
      <span className="absolute right-[6%] top-[8%] font-serif text-[clamp(3rem,9vw,8rem)] font-medium italic leading-none opacity-15">
        {title}
      </span>
      <span className="absolute right-[6%] top-[calc(8%+clamp(3rem,9vw,8rem))] font-mono text-[10px] uppercase tracking-[0.3em] opacity-50">
        {cover.label}
      </span>
    </div>
  );
}
