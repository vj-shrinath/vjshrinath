import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageHint?: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export default function ProjectCard({
  title,
  description,
  imageUrl,
  imageHint,
  tags,
  liveUrl,
  repoUrl,
}: ProjectCardProps) {
  const showLive = Boolean(liveUrl && liveUrl !== '#');

  return (
    <article className="group flex flex-col h-full bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] rounded-xl overflow-hidden transition-colors duration-150">
      <div className="aspect-video overflow-hidden relative bg-[#0b0d14] border-b border-white/[0.06]">
        <Image
          src={imageUrl}
          alt={title}
          fill
          referrerPolicy="no-referrer"
          className="object-cover"
          data-ai-hint={imageHint || 'software project preview'}
        />
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <div className="text-xs font-mono text-[#7a8296] mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          {tags.slice(0, 4).map((tag, index) => (
            <span key={tag} className="inline-flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">·</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>

        <h3 className="text-lg font-semibold font-headline text-[#eef0f5] mb-2.5 leading-snug">
          {title}
        </h3>

        <p className="text-[#a3a9b8] text-sm font-sans leading-relaxed flex-grow">
          {description}
        </p>

        {(showLive || repoUrl) && (
          <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center gap-3">
            {showLive && liveUrl && (
              <Link
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.08] text-xs font-medium text-[#eef0f5] transition-colors duration-150 whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#a3a9b8]" strokeWidth={1.5} />
                <span>Live site</span>
              </Link>
            )}
            {repoUrl && (
              <Link
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg hover:bg-[#1a1e28] border border-white/[0.08] text-xs font-medium text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150 whitespace-nowrap"
              >
                <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Source</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
