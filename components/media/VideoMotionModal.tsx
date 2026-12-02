"use client"

import React, { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Play,
  Pause,
  Maximize2,
  Sparkles,
  Film,
  ShieldCheck,
  Cpu,
  Volume2,
  VolumeX,
  RotateCcw,
} from "lucide-react"

interface VideoMotionModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  posterSrc: string
  videoSrc?: string
  tags?: string[]
  description?: string
}

export function VideoMotionModal({
  isOpen,
  onClose,
  title,
  subtitle,
  posterSrc,
  videoSrc,
  tags = ["4K Cinematic", "Hardware CAD", "Go RoBo Studio"],
  description,
}: VideoMotionModalProps) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }, [isOpen, videoSrc])

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {})
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    const nextMuted = !isMuted
    videoRef.current.muted = nextMuted
    setIsMuted(nextMuted)
  }

  const toggleFullScreen = () => {
    if (!containerRef.current) return
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {})
    } else {
      document.exitFullscreen().catch(() => {})
    }
  }

  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    const cur = videoRef.current.currentTime
    const dur = videoRef.current.duration || 1
    setProgress((cur / dur) * 100)
    setDuration(dur)
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const pct = Math.max(0, Math.min(1, clickX / rect.width))
    const dur = videoRef.current.duration || 1
    videoRef.current.currentTime = pct * dur
    setProgress(pct * 100)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-emerald-500/30 bg-zinc-950 p-5 sm:p-6 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3.5 border-b border-zinc-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  <Film className="size-3" />
                  Motion &amp; 3D Video Viewport
                </span>
                {subtitle && <span className="text-xs text-zinc-400 font-mono hidden sm:inline">{subtitle}</span>}
              </div>
              <h3 className="text-base sm:text-xl font-bold text-white mt-1">{title}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close motion viewport"
              className="rounded-full bg-zinc-900 border border-zinc-800 p-2 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Media Player Container */}
          <div
            ref={containerRef}
            className="relative aspect-video w-full my-4 overflow-hidden rounded-2xl bg-black border border-zinc-800 flex items-center justify-center group select-none"
          >
            {videoSrc ? (
              <>
                <video
                  ref={videoRef}
                  poster={posterSrc}
                  playsInline
                  autoPlay
                  muted={isMuted}
                  loop
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="size-full object-cover"
                >
                  <source src={videoSrc} type="video/mp4" />
                  <source src={videoSrc.replace(".mp4", ".webm")} type="video/webm" />
                </video>

                {/* Ambient Top Overlay Header in Video Viewport */}
                <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-xl bg-black/60 px-3 py-1.5 backdrop-blur-md border border-white/10 text-xs text-emerald-400 font-mono opacity-90 transition-opacity group-hover:opacity-100">
                  <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Go RoBo 3D Motion CAD Studio</span>
                </div>

                {/* Hover Play/Pause Quick Center Button */}
                <button
                  type="button"
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  <div className="rounded-full bg-emerald-500/90 text-black p-4 shadow-xl hover:scale-110 transition-transform">
                    {isPlaying ? <Pause className="size-6 fill-black" /> : <Play className="size-6 fill-black" />}
                  </div>
                </button>

                {/* Bottom Custom Playback Bar */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 pt-6 flex flex-col gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                  {/* Progress scrubber bar */}
                  <div
                    onClick={handleSeek}
                    className="h-1.5 w-full bg-white/20 rounded-full cursor-pointer relative overflow-hidden hover:h-2 transition-all"
                  >
                    <div
                      style={{ width: `${progress}%` }}
                      className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full"
                    />
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center gap-1 font-mono text-[11px]"
                      >
                        {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                        <span>{isPlaying ? "PAUSE" : "PLAY"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center gap-1 font-mono text-[11px]"
                      >
                        {isMuted ? <VolumeX className="size-3.5 text-zinc-400" /> : <Volume2 className="size-3.5 text-emerald-400" />}
                        <span>{isMuted ? "MUTED" : "AUDIO"}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900/80 px-2 py-0.5 rounded border border-zinc-800">
                        1080p · 60fps
                      </span>
                      <button
                        type="button"
                        onClick={toggleFullScreen}
                        className="hover:text-emerald-400 transition-colors cursor-pointer p-1"
                        aria-label="Toggle Fullscreen"
                      >
                        <Maximize2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              // High-resolution photorealistic visual fallback with ambient cinematic animation
              <div className="relative size-full overflow-hidden">
                <img
                  src={posterSrc}
                  alt={title}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Ambient holographic scanline wave */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                <div className="absolute top-4 left-4 flex items-center gap-2 rounded-xl bg-black/60 px-3 py-1.5 backdrop-blur-md border border-white/10 text-xs text-emerald-400 font-mono">
                  <Sparkles className="size-3.5" />
                  <span>Interactive 3D Photorealistic Blueprint</span>
                </div>
              </div>
            )}
          </div>

          {/* Description & Tags */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-zinc-800/80">
            <p className="text-xs text-zinc-300 max-w-xl leading-relaxed">
              {description ||
                "High-precision engineering visual crafted for Go RoBo hardware prototyping, collegiate competitions, and fast Chennai dispatch."}
            </p>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {tags.map((t) => (
                <span
                  key={t}
                  className="rounded-lg bg-zinc-900 border border-zinc-800 px-2 py-1 text-[10px] font-mono text-zinc-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

