"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import {
  type WorkCategory,
  workPhotos,
  workProcessVideo,
} from "./work-projects";

const filters: Array<"الكل" | WorkCategory> = [
  "الكل",
  "تغليف",
  "فك وتركيب",
  "ونش",
  "نقل",
];

const galleryPhotos = [
  ...workPhotos.slice(0, 2).reverse(),
  ...workPhotos.slice(2),
];

const projects = [
  ...galleryPhotos.map((project) => ({ ...project, id: project.src })),
  { ...workProcessVideo, id: "moving-process" },
];

export default function OurWorkGallery() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>(
    "الكل",
  );
  const filteredProjects = useMemo(
    () =>
      activeFilter === "الكل"
        ? projects
        : projects.filter((project) =>
            project.categories.includes(activeFilter),
          ),
    [activeFilter],
  );

  return (
    <>
      <div className="work-filters" role="group" aria-label="تصفية الأعمال">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? "is-active" : ""}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div
        className="work-gallery-grid"
        data-project-count={filteredProjects.length}
        aria-live="polite"
      >
        {filteredProjects.map((project) => (
          <WorkProject key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}

type Project = (typeof projects)[number];

function WorkProject({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isVideo = project.kind === "video";

  return (
    <figure
      className={`work-project work-project-${project.layout}${isVideo ? " work-project-video" : ""}`}
    >
      {isVideo ? (
        <div
          className={`work-project-media work-project-video-media${isPlaying ? " is-playing" : ""}`}
        >
          <video
            ref={videoRef}
            controls
            playsInline
            preload="none"
            poster={project.poster}
            title={project.title}
            aria-label={project.alt}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          >
            <source src={project.src} type="video/mp4" />
            متصفحك لا يدعم تشغيل الفيديو.
          </video>
          <button
            className="work-video-play"
            type="button"
            aria-label="تشغيل فيديو مراحل نقل الأثاث"
            onClick={() => {
              void videoRef.current?.play();
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m9 6 10 6-10 6V6Z" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="work-project-media">
          <Image
            src={project.src}
            alt={project.alt}
            fill
            loading={project.id === galleryPhotos[0].src ? "eager" : "lazy"}
            fetchPriority={project.id === galleryPhotos[0].src ? "high" : "auto"}
            sizes="(max-width: 760px) 50vw, (max-width: 1100px) 50vw, 720px"
          />
        </div>
      )}
      <figcaption className="work-project-caption">
        <span className="work-project-title">{project.title}</span>
        <span className="work-project-category">
          <span aria-hidden="true" />
          {project.categories.join(" · ")}
        </span>
      </figcaption>
    </figure>
  );
}
