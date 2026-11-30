"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Project } from "@/data/portfolio";
import { X, ExternalLink, Github } from "lucide-react";

interface ProjectStoryViewerProps {
  projects: Project[];
  isOpen: boolean;
  onClose: () => void;
}

const STORY_DURATION = 5000;

export default function ProjectStoryViewer({ projects, isOpen, onClose }: ProjectStoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const nextStory = useCallback(() => {
    if (currentIndex < projects.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setProgress(0);
    } else {
      onClose();
    }
  }, [currentIndex, projects.length, onClose]);

  const prevStory = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setProgress(0);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!isOpen) {
      setCurrentIndex(0);
      setProgress(0);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") nextStory();
      if (e.key === "ArrowLeft") prevStory();
    };
    window.addEventListener("keydown", handleKeyDown);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextStory();
          return 0;
        }
        return prev + 100 / (STORY_DURATION / 100);
      });
    }, 100);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearInterval(interval);
    };
  }, [isOpen, currentIndex, nextStory, prevStory, onClose]);

  if (!isOpen) return null;

  const currentProject = projects[currentIndex];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Project highlights viewer"
    >
      <div className="relative w-full h-[100dvh] sm:h-[760px] sm:max-h-[90vh] sm:max-w-[440px] bg-[#11141c] overflow-hidden sm:rounded-2xl sm:border border-white/[0.12] shadow-[0_8px_24px_rgba(0,0,0,0.5)] flex flex-col">
        {/* Progress Bars */}
        <div className="absolute top-0 inset-x-0 pt-4 pb-6 px-4 z-30 flex gap-1 bg-gradient-to-b from-black/80 to-transparent">
          {projects.map((_, idx) => (
            <div key={idx} className="h-0.5 flex-1 bg-white/25 rounded-sm overflow-hidden">
              <div
                className="h-full bg-[#eef0f5] transition-[width] duration-100 ease-linear"
                style={{
                  width: idx === currentIndex ? `${progress}%` : idx < currentIndex ? "100%" : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-7 inset-x-0 px-4 z-30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/profile-photo.jpeg" alt="Vijay Shrinath" width={32} height={32} className="rounded-lg object-cover border border-white/15" />
            <div className="flex flex-col">
              <span className="text-[#eef0f5] text-sm font-medium">Vijay Shrinath</span>
              <span className="text-[#a3a9b8] text-xs">{currentProject.category}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#eef0f5] hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close highlights"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Touch Areas */}
        <div className="absolute inset-x-0 top-20 bottom-40 z-20 flex">
          <div className="w-1/3 h-full cursor-pointer" onClick={prevStory} />
          <div className="w-2/3 h-full cursor-pointer" onClick={nextStory} />
        </div>

        {/* Story Content */}
        <div className="relative flex-1 bg-[#0b0d14]">
          <div className="absolute inset-0">
            <Image
              src={currentProject.imageUrl}
              alt={currentProject.title}
              fill
              referrerPolicy="no-referrer"
              className="object-cover opacity-70"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14] via-[#0b0d14]/75 to-black/30" />
          </div>

          <div className="absolute bottom-0 inset-x-0 p-6 z-30 flex flex-col gap-3">
            <p className="text-xs font-mono text-[#a3a9b8]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} · {currentProject.shortTitle}
            </p>

            <h2 className="text-2xl font-semibold font-headline text-[#eef0f5] leading-tight">
              {currentProject.title}
            </h2>
            <p className="text-[#a3a9b8] text-sm line-clamp-3 leading-relaxed">
              {currentProject.description}
            </p>

            <p className="text-xs font-mono text-[#7a8296] flex flex-wrap items-center gap-x-2">
              {currentProject.tags.slice(0, 4).map((tag, idx) => (
                <span key={tag} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{tag}</span>
                </span>
              ))}
            </p>

            <div className="flex gap-3 pt-2 relative z-40">
              {currentProject.liveUrl && currentProject.liveUrl !== '#' && (
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 h-10 px-4 bg-[#eef0f5] text-[#0b0d14] text-sm font-medium rounded-lg hover:bg-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                  <span>Live Demo</span>
                </a>
              )}
              {currentProject.repoUrl && (
                <a
                  href={currentProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-10 px-4 bg-[#1a1e28] text-[#eef0f5] rounded-lg hover:bg-[#232836] border border-white/[0.1] transition-colors"
                  aria-label="View source repository"
                >
                  <Github className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
