"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Project } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";

interface ProjectStoryViewerProps {
  projects: Project[];
  isOpen: boolean;
  onClose: () => void;
}

const STORY_DURATION = 5000; // 5 seconds per story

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

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextStory();
          return 0;
        }
        return prev + (100 / (STORY_DURATION / 100)); // Update every 100ms
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isOpen, currentIndex, nextStory]);

  if (!isOpen) return null;

  const currentProject = projects[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md sm:p-6"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="relative w-full h-[100dvh] sm:h-[800px] sm:max-h-[90vh] sm:max-w-[450px] bg-background/50 overflow-hidden sm:rounded-[32px] sm:border border-white/10 shadow-2xl flex flex-col"
          >
            {/* Progress Bars */}
            <div className="absolute top-0 inset-x-0 pt-4 pb-8 px-4 z-30 flex gap-1 bg-gradient-to-b from-black/80 to-transparent">
              {projects.map((_, idx) => (
                <div key={idx} className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
                  <div
                    className="h-full bg-white transition-all duration-100 ease-linear"
                    style={{
                      width: idx === currentIndex ? progress + "%" : idx < currentIndex ? "100%" : "0%",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Header */}
            <div className="absolute top-8 inset-x-0 px-4 z-30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image src="/profile-photo.jpeg" alt="Avatar" width={32} height={32} className="rounded-full border border-white/20" />
                <div className="flex flex-col">
                  <span className="text-white text-sm font-semibold tracking-wide drop-shadow-md">Vijay Shrinath</span>
                  <span className="text-white/80 text-xs drop-shadow-md">{currentProject.category}</span>
                </div>
              </div>
              <button onClick={onClose} className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors backdrop-blur-sm">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Touch Areas */}
            <div className="absolute inset-x-0 top-20 bottom-32 z-20 flex">
              <div className="w-1/3 h-full cursor-pointer" onClick={prevStory} />
              <div className="w-2/3 h-full cursor-pointer" onClick={nextStory} />
            </div>

            {/* Story Content */}
            <div className="relative flex-1 bg-black">
              <div className="absolute inset-0">
                <Image 
                  src={currentProject.imageUrl} 
                  alt={currentProject.title}
                  fill
                  className="object-cover opacity-60 sm:opacity-70 scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent sm:from-background" />
              </div>

              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-0 inset-x-0 p-6 z-30 flex flex-col gap-4"
              >
                <div className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/10 backdrop-blur-md">
                  <span className="text-xs font-semibold tracking-wide text-white uppercase">{currentProject.shortTitle}</span>
                </div>
                
                <h2 className="text-3xl font-bold text-white leading-tight drop-shadow-lg">{currentProject.title}</h2>
                <p className="text-white/80 text-sm line-clamp-3 balance-text font-medium drop-shadow-md">{currentProject.description}</p>
                
                <div className="flex flex-wrap gap-2 my-2">
                  {currentProject.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1.5 bg-background/50 rounded-md backdrop-blur-md border border-white/10 text-white/90">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 relative z-40">
                  {currentProject.liveUrl && currentProject.liveUrl !== '#' && (
                    <a href={currentProject.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:opacity-90 transition-opacity">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                  {currentProject.repoUrl && (
                    <a href={currentProject.repoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center px-4 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors border border-white/10">
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
