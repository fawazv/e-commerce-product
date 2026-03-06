"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { products, Product } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import { ChevronLeft, ChevronRight, ShoppingCart, Truck, RefreshCw, CheckCircle, Zap, Leaf, Shield } from "lucide-react";

// ─── Reveal Wrapper ───────────────────────────────────
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Stat Card ────────────────────────────────────────
function StatCard({ label, val, index }: { label: string; val: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "backOut" }}
      className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xl p-6 text-center hover:bg-white/10 transition-colors duration-300 cursor-default"
    >
      <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <p className="text-5xl font-black text-white tracking-tight mb-2">{val}</p>
      <p className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em]">{label}</p>
    </motion.div>
  );
}

// ─── Details Section ──────────────────────────────────
function DetailsSection({ product }: { product: Product }) {
  const icons = [Zap, Leaf, Shield];
  return (
    <section className="relative z-10 py-28 px-6">
      {/* faint glow blob */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: product.themeColor }}
        />
      </div>
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: copy */}
          <div>
            <Reveal>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.35em] text-white/40 mb-5">
                Product Details
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-5xl md:text-6xl font-black text-white leading-[1.05] mb-7">
                {product.detailsSection.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg text-white/65 leading-relaxed mb-10">
                {product.detailsSection.description}
              </p>
            </Reveal>
            {/* Features */}
            <div className="flex flex-col gap-4">
              {product.features.map((f, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <Reveal key={f} delay={0.15 + i * 0.07}>
                    <div className="flex items-center gap-4 group cursor-default">
                      <div
                        className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                        style={{ background: product.themeColor + "30", border: `1px solid ${product.themeColor}50` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: product.themeColor }} />
                      </div>
                      <span className="text-white/80 font-medium">{f}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
          {/* Right: stat cards */}
          <div className="grid grid-cols-3 gap-4 mt-8 lg:mt-16">
            {product.stats.map((s, i) => (
              <StatCard key={s.label} label={s.label} val={s.val} index={i} />
            ))}
            {/* Wide description card */}
            <Reveal className="col-span-3" delay={0.2}>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
                  style={{ background: `linear-gradient(90deg, transparent, ${product.themeColor}, transparent)` }}
                />
                <p className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-3">Process</p>
                <p className="text-base text-white/70 leading-relaxed">
                  {product.freshnessSection.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Process Section ──────────────────────────────────
function ProcessSection({ product }: { product: Product }) {
  return (
    <section className="relative z-10 py-28 px-6">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(ellipse at 50% 50%, ${product.themeColor}15 0%, transparent 70%)` }}
      />
      <div className="container mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.35em] text-white/40 mb-5">
            Our Process
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            {product.freshnessSection.title}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {product.buyNowSection.processingParams.map((param, i) => (
              <div
                key={param}
                className="flex items-center gap-2.5 border border-white/15 rounded-full px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm"
                style={{ background: `${product.themeColor}18` }}
              >
                <CheckCircle className="w-4 h-4" style={{ color: product.themeColor }} />
                {param}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Buy Now Section ──────────────────────────────────
function BuyNowSection({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <section className="relative z-10 py-28 px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Section header */}
        <Reveal className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.35em] text-white/40 mb-4">
            Order Today
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            {product.name}
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: order panel */}
          <Reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 lg:p-10">
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${product.themeColor}, transparent)` }}
            />
            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-6xl font-black text-white">{product.buyNowSection.price}</span>
                <span className="text-white/40 text-sm">{product.buyNowSection.unit}</span>
              </div>
              <div className="flex gap-2 flex-wrap mt-4">
                {product.buyNowSection.processingParams.map((p) => (
                  <span
                    key={p}
                    className="text-xs font-semibold px-3 py-1 rounded-full border border-white/15"
                    style={{ color: product.themeColor }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold text-white/60 mr-2">Quantity</span>
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:border-white/40 hover:bg-white/10 transition-all flex items-center justify-center text-lg leading-none"
              >−</button>
              <span className="text-2xl font-black text-white w-6 text-center tabular-nums">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:border-white/40 hover:bg-white/10 transition-all flex items-center justify-center text-lg leading-none"
              >+</button>
            </div>

            {/* Add to cart */}
            <motion.button
              onClick={handleAdd}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full relative py-5 rounded-2xl font-black text-base text-white overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${product.themeColor}, ${product.gradient.match(/#[A-Fa-f0-9]{6}/g)?.[1] ?? product.themeColor})` }}
            >
              <div className="absolute inset-0 bg-white/0 hover:bg-white/10 transition-colors" />
              <AnimatePresence mode="wait">
                {added ? (
                  <motion.span key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center justify-center gap-2 relative">
                    <CheckCircle className="w-5 h-5" /> Added to Cart!
                  </motion.span>
                ) : (
                  <motion.span key="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center gap-2 relative">
                    <ShoppingCart className="w-5 h-5" /> Add to Cart — {product.buyNowSection.price}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </Reveal>

          {/* Right: info cards */}
          <div className="flex flex-col gap-5">
            <Reveal delay={0.1}>
              <div className="flex gap-5 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-7">
                <div className="w-11 h-11 rounded-2xl bg-blue-500/20 border border-blue-400/20 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="font-bold text-white mb-2">Delivery Promise</p>
                  <p className="text-sm text-white/60 leading-relaxed">{product.buyNowSection.deliveryPromise}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex gap-5 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-7">
                <div className="w-11 h-11 rounded-2xl bg-green-500/20 border border-green-400/20 flex items-center justify-center shrink-0">
                  <RefreshCw className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="font-bold text-white mb-2">Return Policy</p>
                  <p className="text-sm text-white/60 leading-relaxed">{product.buyNowSection.returnPolicy}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-7">
                <p className="font-bold text-white mb-3">In Every Sip</p>
                <div className="grid grid-cols-3 gap-3">
                  {product.stats.map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="text-2xl font-black text-white">{s.val}</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Next Flavor CTA ──────────────────────────────────
function NextFlavorCTA({ nextProduct, onNavigate }: { nextProduct: Product; onNavigate: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <section ref={ref} className="relative z-10 py-20 px-6 border-t border-white/8">
      <div className="container mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 p-10 md:p-16 text-center"
          style={{ background: `radial-gradient(ellipse at center, ${nextProduct.themeColor}18 0%, transparent 70%)` }}
        >
          <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-white/40 mb-4">Continue the Journey</p>
            <h3 className="text-3xl md:text-5xl font-black text-white mb-3">
              Try {nextProduct.name} Next
            </h3>
            <p className="text-white/50 mb-10">{nextProduct.subName}</p>
            <motion.button
              onClick={onNavigate}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-black text-white text-base"
              style={{ background: `linear-gradient(135deg, ${nextProduct.themeColor}, ${nextProduct.gradient.match(/#[A-Fa-f0-9]{6}/g)?.[1] ?? nextProduct.themeColor})` }}
            >
              Explore {nextProduct.name}
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────
export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const product = products[currentIndex];
  const nextIndex = (currentIndex + 1) % products.length;
  const prevIndex = (currentIndex - 1 + products.length) % products.length;

  // Reset scroll on flavor change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [currentIndex]);

  const navigate = (idx: number) => setCurrentIndex(idx);

  return (
    <div
      className="min-h-screen"
      suppressHydrationWarning
      style={{
        background: product.gradient,
        transition: "background 0.8s ease",
      }}
    >
      <Navbar />

      {/* Side arrows */}
      {["left", "right"].map((side) => (
        <motion.button
          key={side}
          onClick={() => navigate(side === "left" ? prevIndex : nextIndex)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`fixed ${side === "left" ? "left-4" : "right-4"} top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-black/30 backdrop-blur-xl border border-white/15 text-white hover:bg-white/10 transition-colors flex items-center justify-center`}
          aria-label={`${side === "left" ? "Previous" : "Next"} flavor`}
        >
          {side === "left" ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </motion.button>
      ))}

      {/* Bottom pill menu */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <motion.div
          layout
          className="flex gap-1.5 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full p-1.5 shadow-2xl"
        >
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => navigate(i)}
              className={`relative px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${i === currentIndex ? "text-black" : "text-white/70 hover:text-white"
                }`}
            >
              {i === currentIndex && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: p.gradient }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{p.name}</span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Main content with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Canvas scroll + text overlays layered together */}
          <div className="relative">
            <div className="absolute inset-0 z-10 pointer-events-none">
              <ProductTextOverlays product={product} />
            </div>
            <ProductBottleScroll product={product} />
          </div>

          {/* Divider */}
          <div className="relative z-10 h-px mx-6 bg-linear-to-r from-transparent via-white/15 to-transparent" />

          <DetailsSection product={product} />

          <div className="relative z-10 h-px mx-6 bg-linear-to-r from-transparent via-white/15 to-transparent" />

          <ProcessSection product={product} />

          <div className="relative z-10 h-px mx-6 bg-linear-to-r from-transparent via-white/15 to-transparent" />

          <BuyNowSection product={product} />

          <NextFlavorCTA
            nextProduct={products[nextIndex]}
            onNavigate={() => navigate(nextIndex)}
          />
          <Footer />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
