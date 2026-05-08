/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({ src, alt, isHovered }: { src: string; alt: string; isHovered: boolean }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted flex items-center justify-center">
      <span className="text-muted-foreground text-xs">{alt}</span>
    </div>;
  }

  return (
    <div className="relative w-full h-48 overflow-hidden">
      <img
        src={src}
        alt={alt}
        className={cn(
          "w-full h-48 object-cover transition-transform duration-500 ease-in-out",
          isHovered ? "scale-110" : "scale-100"
        )}
        onError={() => setImageError(true)}
      />
      {/* Dark overlay with "View Certificate" text on hover */}
      <div className={cn(
        "absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-400 ease-in-out",
        isHovered ? "opacity-100" : "opacity-0"
      )}>
        <span className="text-white text-sm font-semibold tracking-wide flex items-center gap-1.5">
          View Certificate <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
}: Props) {
  const [isHovered, setIsHovered] = useState(false);

  // For certificate cards, the primary link is the PDF
  const primaryHref = video || href || "#";

  return (
    <div
      className={cn(
        "group flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 cursor-pointer hover:ring-primary/40 hover:shadow-lg transition-all duration-300 bg-card",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative shrink-0 overflow-hidden">
        <Link
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {image ? (
            <ProjectImage src={image} alt={title} isHovered={isHovered} />
          ) : (
            <div className="w-full h-48 bg-muted flex items-center justify-center">
              <span className="text-muted-foreground text-xs">{title}</span>
            </div>
          )}
        </Link>

        {/* Badge links (e.g. Certificate button) — always visible, top-right */}
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2 z-20">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-black/70 backdrop-blur-sm text-white hover:bg-black/90 transition-colors"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold group-hover:text-primary transition-colors duration-200 leading-snug">{title}</h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          <Link
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm shrink-0"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2 py-0"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
