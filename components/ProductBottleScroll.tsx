"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

// Loading overlay
function LoadingOverlay({ progress }: { progress: number }) {
    const pct = Math.round(progress * 100);
    const circumference = 2 * Math.PI * 44;
    const strokeDashoffset = circumference - (pct / 100) * circumference;

    return (
        <motion.div
            key="loader"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
            <svg width="100" height="100" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="8" />
                <circle
                    cx="50" cy="50" r="44" fill="none"
                    stroke="url(#progressGradient)" strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    transform="rotate(-90 50 50)"
                    style={{ transition: "stroke-dashoffset 0.2s ease" }}
                />
                <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F97316" />
                        <stop offset="100%" stopColor="#EC4899" />
                    </linearGradient>
                </defs>
            </svg>
            <p className="text-white font-bold text-xl mt-4 tracking-widest">{pct}%</p>
            <p className="text-white/60 text-sm mt-1">Loading experience…</p>
        </motion.div>
    );
}

export default function ProductBottleScroll({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    const [loadedCount, setLoadedCount] = useState(0);
    const [allLoaded, setAllLoaded] = useState(false);

    const { scrollYProgress } = useScroll({ target: containerRef });
    const frameIndex = useTransform(
        scrollYProgress,
        [0, 1],
        [0, product.frameCount - 1]
    );

    // Preload all images
    useEffect(() => {
        imagesRef.current = [];
        setLoadedCount(0);
        setAllLoaded(false);
        let loaded = 0;

        for (let i = 1; i <= product.frameCount; i++) {
            const img = new Image();
            const num = String(i).padStart(3, "0");
            img.src = `${product.folderPath}/frame-${num}.${product.imageExtension}`;
            img.onload = () => {
                loaded++;
                setLoadedCount(loaded);
                if (loaded === product.frameCount) {
                    setAllLoaded(true);
                    // Draw first frame immediately
                    drawFrame(0);
                }
            };
            imagesRef.current[i - 1] = img;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [product.folderPath, product.frameCount, product.imageExtension]);

    // Draw frame helper
    const drawFrame = (index: number) => {
        const canvas = canvasRef.current;
        const img = imagesRef.current[Math.round(index)];
        if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;

        // "cover" fit — fills the canvas without blank bars
        const scale = Math.max(cw / iw, ch / ih);
        const sw = iw * scale;
        const sh = ih * scale;
        const ox = (cw - sw) / 2;
        const oy = (ch - sh) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, ox, oy, sw, sh);
    };

    // On scroll, schedule frame draw via RAF
    useEffect(() => {
        return frameIndex.on("change", (v) => {
            const idx = Math.round(v);
            currentFrameRef.current = idx;
            if (!allLoaded) return;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => drawFrame(idx));
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [frameIndex, allLoaded]);

    // Resize canvas responsively
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            canvas.width = parent.clientWidth;
            canvas.height = parent.clientHeight;
            if (allLoaded) drawFrame(currentFrameRef.current);
        };

        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allLoaded]);

    const loadProgress = loadedCount / product.frameCount;

    return (
        <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <AnimatePresence>
                    {!allLoaded && <LoadingOverlay progress={loadProgress} />}
                </AnimatePresence>
                <canvas
                    ref={canvasRef}
                    className="w-full h-full"
                    style={{ display: "block" }}
                />
            </div>
        </div>
    );
}
