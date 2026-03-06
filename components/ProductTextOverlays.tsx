"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

interface OverlaySectionProps {
    title: string;
    subtitle: string;
    opacity: MotionValue<number>;
    y: MotionValue<number>;
    align?: "left" | "center" | "right";
}

const positionMap: Record<string, string> = {
    left: "bottom-[18%] left-0 pl-12 md:pl-24 text-left items-start",
    center: "bottom-[18%] left-0 right-0 px-6 text-center items-center",
    right: "bottom-[18%] right-0 pr-12 md:pr-24 text-right items-end",
};

function OverlaySection({ title, subtitle, opacity, y, align = "left" }: OverlaySectionProps) {
    return (
        <motion.div
            style={{ opacity, y }}
            className={`absolute flex flex-col gap-4 max-w-xl pointer-events-none ${positionMap[align]}`}
        >
            <h2 className="text-5xl md:text-7xl font-black text-white drop-shadow-lg leading-[1.05] tracking-tight">
                {title}
            </h2>
            {subtitle && (
                <p className="text-lg md:text-2xl text-white/75 font-medium drop-shadow-md leading-snug">
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}

export default function ProductTextOverlays({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // Section 1: 0% – 20%
    const op1 = useTransform(scrollYProgress, [0, 0.05, 0.18, 0.25], [0, 1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.05], [30, 0]);

    // Section 2: 25% – 48%
    const op2 = useTransform(scrollYProgress, [0.25, 0.32, 0.44, 0.52], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.32], [30, 0]);

    // Section 3: 52% – 72%
    const op3 = useTransform(scrollYProgress, [0.52, 0.59, 0.70, 0.78], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.52, 0.59], [30, 0]);

    // Section 4: 78% – 100%
    const op4 = useTransform(scrollYProgress, [0.78, 0.85, 0.96, 1.0], [0, 1, 1, 0]);
    const y4 = useTransform(scrollYProgress, [0.78, 0.85], [30, 0]);

    // Stats pill — appears with section 2
    const opStats = useTransform(scrollYProgress, [0.25, 0.35, 0.50, 0.56], [0, 1, 1, 0]);
    const yStats = useTransform(scrollYProgress, [0.25, 0.35], [20, 0]);

    // Features pill — appears with section 3
    const opFeatures = useTransform(scrollYProgress, [0.52, 0.62, 0.72, 0.78], [0, 1, 1, 0]);
    const yFeatures = useTransform(scrollYProgress, [0.52, 0.62], [20, 0]);

    return (
        <div
            ref={containerRef}
            className="relative"
            style={{ height: "500vh" }}
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none pt-20">
                {/* Section 1 */}
                <OverlaySection
                    title={product.section1.title}
                    subtitle={product.section1.subtitle}
                    opacity={op1}
                    y={y1}
                    align="left"
                />

                {/* Section 2 */}
                <OverlaySection
                    title={product.section2.title}
                    subtitle={product.section2.subtitle}
                    opacity={op2}
                    y={y2}
                    align="right"
                />
                {/* Stats pills */}
                <motion.div
                    style={{ opacity: opStats, y: yStats }}
                    className="absolute top-[32%] left-1/2 -translate-x-1/2 flex gap-4 pointer-events-none"
                >
                    {product.stats.map((s: { label: string; val: string }) => (
                        <div key={s.label} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 text-center">
                            <p className="text-3xl font-black text-white">{s.val}</p>
                            <p className="text-xs text-white/60 uppercase tracking-widest mt-1">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Section 3 */}
                <OverlaySection
                    title={product.section3.title}
                    subtitle={product.section3.subtitle}
                    opacity={op3}
                    y={y3}
                    align="left"
                />
                {/* Features pills */}
                <motion.div
                    style={{ opacity: opFeatures, y: yFeatures }}
                    className="absolute top-[20%] right-8 md:right-16 flex flex-col gap-3 pointer-events-none"
                >
                    {product.features.map((f: string) => (
                        <div key={f} className="bg-black/30 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-sm font-semibold text-white flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-orange-400 inline-block" />
                            {f}
                        </div>
                    ))}
                </motion.div>

                {/* Section 4 */}
                <OverlaySection
                    title={product.section4.title}
                    subtitle={product.section4.subtitle}
                    opacity={op4}
                    y={y4}
                    align="center"
                />
            </div>
        </div>
    );
}
