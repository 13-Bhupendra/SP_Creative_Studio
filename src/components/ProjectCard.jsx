import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, Maximize, Minimize, Play } from "lucide-react";
import { FadeImage } from "@/components/FadeImage";
import { PROJECT_CATEGORIES } from "@/data/site";
import { useEffect, useRef, useState } from "react";

export const ProjectCard = ({ project, onOpen, index = 0, showPlayIcon = true }) => {
    const [videoReady, setVideoReady] = useState(false);
    const category = PROJECT_CATEGORIES.find((c) => c.id === project.category);
    const isWebsite = project.category === "web";
    const visual = (
        <div className={`relative overflow-hidden bg-base ${project.video ? "aspect-[9/16]" : isWebsite ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
            {project.video ? (
                <>
                    <video
                        src={project.video}
                        poster={project.image}
                        aria-label={`${project.title} looping preview`}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        onLoadedData={() => setVideoReady(true)}
                        className="h-full w-full bg-black object-contain"
                    />
                    <FadeImage
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        showLoader
                        visible={!videoReady}
                        className="absolute inset-0 h-full w-full bg-black object-contain"
                    />
                </>
            ) : (
                <FadeImage
                    src={project.image}
                    alt={project.title}
                    showLoader
                    className={`h-full w-full ${isWebsite ? "object-contain" : "object-cover transition-transform duration-[time:1.1s] ease-out group-hover:scale-110"}`}
                />
            )}
            {!isWebsite && (
                <>
                    <div className="absolute inset-0 bg-gradient-to-t from-base via-base/25 to-transparent opacity-90" aria-hidden="true" />
                    <div
                        className="absolute inset-0 bg-acc/15 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-100"
                        aria-hidden="true"
                    />
                </>
            )}

            {!isWebsite && (
                <span className="absolute left-4 top-4 rounded-full border hairline bg-base/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-body backdrop-blur-md">
                    {category?.label}
                </span>
            )}
            {project.demo && (
                <span className="absolute right-4 top-4 rounded-full bg-acc/85 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-base">
                    Demo
                </span>
            )}

            {project.video && showPlayIcon && (
                <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span className="grid h-16 w-16 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md">
                        <Play size={20} className="ml-0.5" />
                    </span>
                </div>
            )}

            {!isWebsite && (
                <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="break-words font-display text-2xl font-light leading-tight text-white sm:text-[1.7rem]">{project.title}</h3>
                    <p className="mt-1 break-words text-xs text-white/75">{project.subtitle}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {project.tags.map((t) => (
                            <span key={t} className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-white/85 backdrop-blur-sm">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <motion.article
            layout
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            data-testid={`project-card-${project.id}`}
            className="group relative cursor-pointer overflow-hidden rounded-3xl border hairline bg-elev/50"
            onClick={!project.liveUrl ? () => onOpen(project) : undefined}
        >
            {project.liveUrl ? (
                <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} in a new tab`}
                    data-testid={`project-link-${project.id}`}
                    className="block"
                >
                    {visual}
                </a>
            ) : visual}

            {project.liveUrl && (
                <div className="border-t hairline p-4">
                    {isWebsite && (
                        <div className="mb-4 min-w-0" data-testid={`project-details-${project.id}`}>
                            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acc">{category?.label}</p>
                            <h3 className="mt-1 break-words font-display text-xl font-light leading-tight text-body">
                                {project.title}
                            </h3>
                            <p className="mt-1 break-words text-xs text-mutd">{project.subtitle}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="rounded-full border hairline bg-base/60 px-2.5 py-1 text-[10px] text-body/80">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        data-testid={`project-live-${project.id}`}
                        className="inline-flex w-full items-center justify-between rounded-xl bg-acc/10 px-4 py-3 text-xs font-semibold text-acc transition-colors duration-300 ease-in-out hover:bg-acc hover:text-base"
                    >
                        Live Preview <ExternalLink size={14} />
                    </a>
                </div>
            )}
        </motion.article>
    );
};

export const ProjectLightbox = ({ project, onClose }) => {
    const videoRef = useRef(null);
    const playerRef = useRef(null);
    const [fullscreenError, setFullscreenError] = useState("");
    const [videoError, setVideoError] = useState("");
    const [videoReady, setVideoReady] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        if (!project) return undefined;

        const previousOverflow = document.body.style.overflow;
        const videoElement = videoRef.current;
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
            videoElement?.pause();
        };
    }, [project, onClose]);

    useEffect(() => {
        setFullscreenError("");
        setVideoError("");
        setVideoReady(false);
    }, [project?.id]);

    useEffect(() => {
        const updateFullscreenState = () => {
            setIsFullscreen(document.fullscreenElement === playerRef.current);
        };
        document.addEventListener("fullscreenchange", updateFullscreenState);
        return () => document.removeEventListener("fullscreenchange", updateFullscreenState);
    }, []);

    const toggleFullscreen = async () => {
        const player = playerRef.current;
        const video = videoRef.current;
        if (!player || !video) return;

        setFullscreenError("");
        if (document.fullscreenElement === player) {
            try {
                await document.exitFullscreen();
            } catch {
                setFullscreenError("Could not exit full screen. Press Escape to return.");
            }
            return;
        }

        if (!player.requestFullscreen) {
            setFullscreenError("Full-screen playback is not available in this browser.");
            return;
        }

        const playbackRequest = video.play();
        try {
            await player.requestFullscreen();
        } catch {
            video.pause();
            setFullscreenError("Could not open full screen. You can still use the video controls.");
            return;
        }

        try {
            await playbackRequest;
        } catch {
            setFullscreenError("Full screen opened, but playback did not start. Press Play in the video controls.");
        }
    };

    const category = project ? PROJECT_CATEGORIES.find((c) => c.id === project.category) : null;

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-8"
                    data-testid="project-modal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.97 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border hairline bg-elev"
                    >
                        <button
                            data-testid="project-modal-close"
                            onClick={onClose}
                            aria-label="Close preview"
                            className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-acc hover:text-base"
                        >
                            <X size={18} />
                        </button>
                        {project.video ? (
                            <div ref={playerRef} className="project-video-player relative bg-black">
                                <video
                                    ref={videoRef}
                                    key={project.video}
                                    src={project.video}
                                    poster={project.image}
                                    aria-label={project.title}
                                    controls
                                    loop
                                    playsInline
                                    preload="metadata"
                                    onCanPlay={() => setVideoReady(true)}
                                    onPlaying={() => setVideoReady(true)}
                                    onError={() => setVideoError("This video could not be loaded. Please try again later.")}
                                    className="relative z-0 max-h-[62vh] w-full bg-black object-contain"
                                />
                                <img
                                    src={project.image}
                                    alt=""
                                    aria-hidden="true"
                                    className={`project-video-poster pointer-events-none absolute inset-0 z-10 h-full w-full bg-black object-contain transition-opacity duration-500 ${videoReady ? "opacity-0" : "opacity-100"}`}
                                />
                                <button
                                    type="button"
                                    onClick={toggleFullscreen}
                                    aria-label={`${isFullscreen ? "Exit" : "View"} ${project.title} full screen`}
                                    className="absolute right-16 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-acc hover:text-base"
                                >
                                    {isFullscreen ? <Minimize size={17} /> : <Maximize size={17} />}
                                </button>
                                {(videoError || fullscreenError) && (
                                    <p className="absolute bottom-16 left-4 right-4 z-20 rounded-lg bg-black/75 px-3 py-2 text-center text-xs text-white" role="alert">
                                        {videoError || fullscreenError}
                                    </p>
                                )}
                            </div>
                        ) : (
                            <img src={project.image} alt={project.title} className="max-h-[62vh] w-full object-cover" />
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-4 p-6 sm:p-8">
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-acc">{category?.label}</p>
                                <h3 className="mt-2 font-display text-3xl font-light">{project.title}</h3>
                                <p className="mt-1 text-sm text-mutd">{project.subtitle}</p>
                            </div>
                            {project.liveUrl ? (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-testid="project-modal-live"
                                    className="inline-flex items-center gap-2 rounded-full bg-acc px-6 py-3 text-sm font-semibold text-base"
                                >
                                    <ExternalLink size={14} /> Live Preview
                                </a>
                            ) : (
                                <span className="rounded-full border hairline px-5 py-3 text-xs text-mutd">
                                    Live link appears when the real project goes online
                                </span>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
