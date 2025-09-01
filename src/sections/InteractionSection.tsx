
// // // // "use client";

// // // // import React, { useEffect, useRef, useState } from "react";
// // // // import {
// // // //   motion,
// // // //   AnimatePresence,
// // // //   useScroll,
// // // //   useTransform,
// // // //   useMotionValueEvent,
// // // // } from "framer-motion";
// // // // import Image from "next/image";

// // // // // Icons
// // // // import CompleteBodyIcon from "@/assets/Passenger Alpha 1.png";
// // // // import FrontIcon from "@/assets/FrontIcon.png";
// // // // import TrunkIcon from "@/assets/TrunkIcon.png";
// // // // import ExteriorIcon from "@/assets/ExteriorIcon.png";

// // // // const STEPS = [
// // // //   {
// // // //     id: 1,
// // // //     label: "Passenger vehicles",
// // // //     desc: "Revving up innovation from interior to exterior.",
// // // //     slides: [
// // // //       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Passenger_Alpha.mp4", icon: CompleteBodyIcon },
// // // //       { text: "Front", src: "/SupremeGroupAssetsVideo/Front.mp4", icon: FrontIcon },
// // // //       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Cabin.mp4", icon: CompleteBodyIcon },
// // // //       { text: "Trunk", src: "/SupremeGroupAssetsVideo/Trunk.mp4", icon: TrunkIcon },
// // // //       { text: "Exterior", src: "/SupremeGroupAssetsVideo/Exterior.mp4", icon: ExteriorIcon },
// // // //     ],
// // // //   },
// // // //   {
// // // //     id: 2,
// // // //     label: "Commercial vehicles",
// // // //     desc: "Advancing engineering for heavy-duty vehicles.",
// // // //     slides: [
// // // //       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Commercial_Alpha.mp4", icon: CompleteBodyIcon },
// // // //       { text: "Engine", src: "/SupremeGroupAssetsVideo/Commercial_Engine.mp4", icon: FrontIcon },
// // // //       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Commercial_Cabin.mp4", icon: CompleteBodyIcon },
// // // //     ],
// // // //   },
// // // // ];

// // // // export default function InteractionSection() {
// // // //   const ref = useRef<HTMLDivElement | null>(null);
// // // //   const videoRef = useRef<HTMLVideoElement | null>(null);
// // // //   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

// // // //   const [activeTab, setActiveTab] = useState(0);
// // // //   const [activeSlide, setActiveSlide] = useState(0);
// // // //   const [isPlaying, setIsPlaying] = useState(true);
// // // //   const [progress, setProgress] = useState(0);
// // // //   const [cycleKey, setCycleKey] = useState(0);
// // // //   const [isTransitioning, setIsTransitioning] = useState(false);

// // // //   const currentSlides = STEPS[activeTab].slides;
// // // //   const currentVideo = currentSlides[activeSlide];

// // // //   // Play/Pause toggle
// // // //   const togglePlay = () => {
// // // //     if (!videoRef.current) return;
// // // //     if (isPlaying) {
// // // //       videoRef.current.pause();
// // // //       setIsPlaying(false);
// // // //     } else {
// // // //       videoRef.current.play().catch(() => { });
// // // //       setIsPlaying(true);
// // // //     }
// // // //   };

// // // //   // Reset video on slide/tab change
// // // //   useEffect(() => {
// // // //     const el = videoRef.current;
// // // //     if (!el) return;
// // // //     el.pause();
// // // //     el.currentTime = 0;
// // // //     el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
// // // //     setCycleKey((k) => k + 1);
// // // //   }, [activeSlide, activeTab]);

// // // //   // Progress loop
// // // //   useEffect(() => {
// // // //     let start: number | null = null;
// // // //     const duration = 6000;
// // // //     let raf: number;

// // // //     const step = (timestamp: number) => {
// // // //       if (!start) start = timestamp;
// // // //       const elapsed = timestamp - start;
// // // //       const pct = Math.min((elapsed / duration) * 100, 100);
// // // //       setProgress(pct);
// // // //       if (pct < 100 && isPlaying) raf = requestAnimationFrame(step);
// // // //     };

// // // //     if (isPlaying) raf = requestAnimationFrame(step);
// // // //     return () => cancelAnimationFrame(raf);
// // // //   }, [cycleKey, isPlaying]);

// // // //   // Scroll-based tab switching
// // // //   useMotionValueEvent(scrollYProgress, "change", (v) => {
// // // //     if (isTransitioning) return;
// // // //     const idx = Math.min(STEPS.length - 1, Math.floor(v * STEPS.length));
// // // //     if (idx !== activeTab) {
// // // //       setIsTransitioning(true);
// // // //       setActiveTab(idx);
// // // //       setActiveSlide(0);
// // // //       setTimeout(() => setIsTransitioning(false), 500);
// // // //     }
// // // //   });

// // // //   // Animations
// // // //   const rawTitleTop = useTransform(scrollYProgress, [0, 0.3], ["20%", "5%"]);
// // // //   const titleTop = useTransform(rawTitleTop, (v) => (parseFloat(v) <= 5 ? "5%" : v));
// // // //   const videoScale = useTransform(scrollYProgress, [0, 1], [1, 0.75]);
// // // //   const videoOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

// // // //   const R = 46;
// // // //   const C = 2 * Math.PI * R;
// // // //   const dashOffset = C * (1 - progress / 100);

// // // //   return (
// // // //     <main className="bg-black text-white">
// // // //       {/* Sticky Evolving Title */}
// // // //       <div className="sticky top-0 z-20 w-full bg-black/80 backdrop-blur-sm">
// // // //         <motion.h2
// // // //           className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center leading-tight py-6"
// // // //           style={{ top: titleTop }}
// // // //         >
// // // //           Evolving the drive with <span className="font-extrabold">360-degree</span>
// // // //           <br />
// // // //           comprehensive solutions
// // // //         </motion.h2>
// // // //       </div>
// // // //       {/* Video + Tabs Section */}
// // // //       <section ref={ref} className="relative w-full" style={{ height: "200vh" }}>
// // // //         <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-start">
// // // //           <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto px-6 lg:px-12 gap-10">
// // // //             {/* Tabs */}
// // // //             <div className="w-full md:w-1/4 flex flex-col space-y-3 relative">
// // // //               {STEPS.map((tab, i) => (
// // // //                 <button
// // // //                   key={tab.id}
// // // //                   onClick={() => { setActiveTab(i); setActiveSlide(0); setCycleKey((k) => k + 1); }}
// // // //                   className={`text-left p-4 transition-all duration-300 rounded-r-md ${activeTab === i ? "text-white border-l-4 border-white" : "text-white/60 hover:text-white"
// // // //                     }`}
// // // //                 >
// // // //                   <h3 className="text-xl font-medium">{tab.label}</h3>
// // // //                   <p className="text-sm mt-1">{tab.desc}</p>
// // // //                 </button>
// // // //               ))}
// // // //             </div>

// // // //             {/* Video + Controls */}
// // // //             <div className="relative w-full md:w-3/4 flex flex-col items-center justify-center">
// // // //               <motion.div
// // // //                 className="relative w-full max-w-[1000px] aspect-[16/9] max-h-[60vh] mx-auto flex items-center justify-center rounded-lg bg-black"
// // // //                 style={{ scale: videoScale, opacity: videoOpacity }}
// // // //               >
// // // //                 <AnimatePresence mode="wait">
// // // //                   <motion.video
// // // //                     key={`${activeTab}-${activeSlide}`}
// // // //                     ref={videoRef}
// // // //                     src={currentVideo.src}
// // // //                     autoPlay
// // // //                     muted
// // // //                     playsInline
// // // //                     className="w-full h-full object-contain"
// // // //                     initial={{ opacity: 0, y: 40 }}
// // // //                     animate={{ opacity: 1, y: 0 }}
// // // //                     exit={{ opacity: 0, y: -40 }}
// // // //                     transition={{ duration: 0.5 }}
// // // //                   />
// // // //                 </AnimatePresence>
// // // //               </motion.div>

// // // //               {/* Bottom controls */}
// // // //               <div className="relative w-full flex items-center justify-between px-6 mt-6 max-w-[1000px]">
// // // //                 <div className="flex-1 flex justify-center gap-8">
// // // //                   {currentSlides.map((slide, index) => (
// // // //                     <motion.button
// // // //                       key={index}
// // // //                       onClick={() => { setActiveSlide(index); setCycleKey((k) => k + 1); }}
// // // //                       className={`flex flex-col items-center text-xs ${activeSlide === index ? "text-white" : "text-gray-400"
// // // //                         }`}
// // // //                       whileHover={{ scale: 1.06 }}
// // // //                       whileTap={{ scale: 0.95 }}
// // // //                     >
// // // //                       {slide.icon && (
// // // //                         <motion.span
// // // //                           className="w-12 h-12 mb-1 relative"
// // // //                           animate={{ opacity: activeSlide === index ? 1 : 0.45, scale: activeSlide === index ? 1.1 : 1 }}
// // // //                         >
// // // //                           <Image src={slide.icon} alt={slide.text} fill className="object-contain" />
// // // //                         </motion.span>
// // // //                       )}
// // // //                       <span className="text-[11px]">{slide.text}</span>
// // // //                     </motion.button>
// // // //                   ))}
// // // //                 </div>

// // // //                 {/* Play/Pause + Progress */}
// // // //                 <div className="relative w-16 h-16 sm:w-20 sm:h-20 ml-auto">
// // // //                   <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
// // // //                     <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="6" />
// // // //                     <motion.circle
// // // //                       cx="50"
// // // //                       cy="50"
// // // //                       r={R}
// // // //                       fill="none"
// // // //                       stroke="white"
// // // //                       strokeWidth="6"
// // // //                       strokeLinecap="round"
// // // //                       strokeDasharray={C}
// // // //                       strokeDashoffset={dashOffset}
// // // //                       transition={{ ease: "linear" }}
// // // //                     />
// // // //                   </svg>

// // // //                   <button
// // // //                     onClick={togglePlay}
// // // //                     aria-label={isPlaying ? "Pause" : "Play"}
// // // //                     className="absolute inset-0 rounded-full bg-black text-white text-xl flex items-center justify-center"
// // // //                     style={{ margin: 6 }}
// // // //                   >
// // // //                     {isPlaying ? "❚❚" : "▶"}
// // // //                   </button>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </section>
// // // //     </main>
// // // //   );
// // // // }
// // // "use client";

// // // import React, { useEffect, useRef, useState } from "react";
// // // import {
// // //   motion,
// // //   AnimatePresence,
// // //   useScroll,
// // //   useTransform,
// // //   useMotionValueEvent,
// // // } from "framer-motion";
// // // import Image from "next/image";

// // // // Icons
// // // import CompleteBodyIcon from "@/assets/Passenger Alpha 1.png";
// // // import FrontIcon from "@/assets/FrontIcon.png";
// // // import TrunkIcon from "@/assets/TrunkIcon.png";
// // // import ExteriorIcon from "@/assets/ExteriorIcon.png";

// // // const STEPS = [
// // //   {
// // //     id: 1,
// // //     label: "Passenger vehicles",
// // //     desc: "Revving up innovation from interior to exterior.",
// // //     slides: [
// // //       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Passenger_Alpha.mp4", icon: CompleteBodyIcon },
// // //       { text: "Front", src: "/SupremeGroupAssetsVideo/Front.mp4", icon: FrontIcon },
// // //       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Cabin.mp4", icon: CompleteBodyIcon },
// // //       { text: "Trunk", src: "/SupremeGroupAssetsVideo/Trunk.mp4", icon: TrunkIcon },
// // //       { text: "Exterior", src: "/SupremeGroupAssetsVideo/Exterior.mp4", icon: ExteriorIcon },
// // //     ],
// // //   },
// // //   {
// // //     id: 2,
// // //     label: "Commercial vehicles",
// // //     desc: "Advancing engineering for heavy-duty vehicles.",
// // //     slides: [
// // //       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Commercial_Alpha.mp4", icon: CompleteBodyIcon },
// // //       { text: "Engine", src: "/SupremeGroupAssetsVideo/Commercial_Engine.mp4", icon: FrontIcon },
// // //       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Commercial_Cabin.mp4", icon: CompleteBodyIcon },
// // //     ],
// // //   },
// // // ];

// // // export default function InteractionSection() {
// // //   const ref = useRef<HTMLDivElement | null>(null);
// // //   const videoRef = useRef<HTMLVideoElement | null>(null);
// // //   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

// // //   const [activeTab, setActiveTab] = useState(0);
// // //   const [activeSlide, setActiveSlide] = useState(0);
// // //   const [isPlaying, setIsPlaying] = useState(true);
// // //   const [progress, setProgress] = useState(0);
// // //   const [cycleKey, setCycleKey] = useState(0);
// // //   const [isTransitioning, setIsTransitioning] = useState(false);

// // //   const currentSlides = STEPS[activeTab].slides;
// // //   const currentVideo = currentSlides[activeSlide];

// // //   // Scroll-based tab switching
// // //   useMotionValueEvent(scrollYProgress, "change", (v) => {
// // //     if (isTransitioning) return;
// // //     const idx = Math.min(STEPS.length - 1, Math.floor(v * STEPS.length));
// // //     if (idx !== activeTab) {
// // //       setIsTransitioning(true);
// // //       setActiveTab(idx);
// // //       setActiveSlide(0);
// // //       setTimeout(() => setIsTransitioning(false), 800);
// // //     }
// // //   });

// // //   // Manual Tab Switch
// // //   const handleTabClick = (i: number) => {
// // //     setIsTransitioning(true);
// // //     setActiveTab(i);
// // //     setActiveSlide(0);
// // //     setTimeout(() => setIsTransitioning(false), 800);
// // //   };

// // //   // Reset video
// // //   useEffect(() => {
// // //     const el = videoRef.current;
// // //     if (!el) return;
// // //     el.pause();
// // //     el.currentTime = 0;
// // //     el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
// // //     setCycleKey((k) => k + 1);
// // //   }, [activeSlide, activeTab]);

// // //   // Progress loop
// // //   useEffect(() => {
// // //     let start: number | null = null;
// // //     const duration = 6000;
// // //     let raf: number;

// // //     const step = (timestamp: number) => {
// // //       if (!start) start = timestamp;
// // //       const elapsed = timestamp - start;
// // //       const pct = Math.min((elapsed / duration) * 100, 100);
// // //       setProgress(pct);
// // //       if (pct < 100 && isPlaying) raf = requestAnimationFrame(step);
// // //     };

// // //     if (isPlaying) raf = requestAnimationFrame(step);
// // //     return () => cancelAnimationFrame(raf);
// // //   }, [cycleKey, isPlaying]);

// // //   const togglePlay = () => {
// // //     if (!videoRef.current) return;
// // //     if (isPlaying) {
// // //       videoRef.current.pause();
// // //       setIsPlaying(false);
// // //     } else {
// // //       videoRef.current.play().catch(() => {});
// // //       setIsPlaying(true);
// // //     }
// // //   };

// // //   const R = 46;
// // //   const C = 2 * Math.PI * R;
// // //   const dashOffset = C * (1 - progress / 100);

// // //   return (
// // //     <main className="bg-black text-white">
// // //       {/* Sticky Header */}
// // //       <div className="sticky top-0 z-20 w-full bg-black/80 backdrop-blur-sm">
// // //         <motion.h2
// // //           className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center leading-tight py-6"
// // //         >
// // //           Evolving the drive with <span className="font-extrabold">360-degree</span>
// // //           <br />
// // //           comprehensive solutions
// // //         </motion.h2>
// // //       </div>

// // //       {/* Main Scroll Section */}
// // //       <section ref={ref} className="relative w-full" style={{ height: "200vh" }}>
// // //         <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-start">
// // //           <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto px-6 lg:px-12 gap-10">

// // //             {/* Tab Buttons - Always Visible */}
// // //             <div className="w-full md:w-1/4 flex flex-col space-y-3">
// // //               {STEPS.map((tab, i) => (
// // //                 <button
// // //                   key={tab.id}
// // //                   onClick={() => handleTabClick(i)}
// // //                   className={`text-left p-4 transition-all duration-300 rounded-r-md ${
// // //                     activeTab === i
// // //                       ? "text-white border-l-4 border-white"
// // //                       : "text-white/60 hover:text-white"
// // //                   }`}
// // //                 >
// // //                   <h3 className="text-xl font-medium">{tab.label}</h3>
// // //                   <p className="text-sm mt-1">{tab.desc}</p>
// // //                 </button>
// // //               ))}
// // //             </div>

// // //             {/* Video Section */}
// // //             <div className="relative w-full md:w-3/4 flex flex-col items-center justify-center">
// // //               <div className="relative w-full max-w-[1000px] aspect-[16/9] max-h-[60vh] mx-auto flex items-center justify-center rounded-lg bg-black">
// // //                 <AnimatePresence mode="wait">
// // //                   <motion.video
// // //                     key={`${activeTab}-${activeSlide}`}
// // //                     ref={videoRef}
// // //                     src={currentVideo.src}
// // //                     autoPlay
// // //                     muted
// // //                     playsInline
// // //                     className="w-full h-full object-contain"
// // //                     initial={{ opacity: 0, y: 40 }}
// // //                     animate={{ opacity: 1, y: 0 }}
// // //                     exit={{ opacity: 0, y: -40 }}
// // //                     transition={{ duration: 0.5 }}
// // //                   />
// // //                 </AnimatePresence>
// // //               </div>

// // //               {/* Controls Under Video */}
// // //               <div className="relative w-full flex items-center justify-between px-6 mt-6 max-w-[1000px]">
// // //                 <div className="flex-1 flex justify-center gap-8">
// // //                   {currentSlides.map((slide, index) => (
// // //                     <motion.button
// // //                       key={index}
// // //                       onClick={() => setActiveSlide(index)}
// // //                       className={`flex flex-col items-center text-xs ${
// // //                         activeSlide === index ? "text-white" : "text-gray-400"
// // //                       }`}
// // //                       whileHover={{ scale: 1.06 }}
// // //                       whileTap={{ scale: 0.95 }}
// // //                     >
// // //                       {slide.icon && (
// // //                         <motion.span
// // //                           className="w-12 h-12 mb-1 relative"
// // //                           animate={{
// // //                             opacity: activeSlide === index ? 1 : 0.5,
// // //                             scale: activeSlide === index ? 1.1 : 1,
// // //                           }}
// // //                         >
// // //                           <Image src={slide.icon} alt={slide.text} fill className="object-contain" />
// // //                         </motion.span>
// // //                       )}
// // //                       <span className="text-[11px]">{slide.text}</span>
// // //                     </motion.button>
// // //                   ))}
// // //                 </div>

// // //                 {/* Play/Pause Button with Progress */}
// // //                 <div className="relative w-16 h-16 sm:w-20 sm:h-20 ml-auto">
// // //                   <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
// // //                     <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="6" />
// // //                     <motion.circle
// // //                       cx="50"
// // //                       cy="50"
// // //                       r={R}
// // //                       fill="none"
// // //                       stroke="white"
// // //                       strokeWidth="6"
// // //                       strokeLinecap="round"
// // //                       strokeDasharray={C}
// // //                       strokeDashoffset={dashOffset}
// // //                       transition={{ ease: "linear" }}
// // //                     />
// // //                   </svg>

// // //                   <button
// // //                     onClick={togglePlay}
// // //                     className="absolute inset-0 rounded-full bg-black text-white text-xl flex items-center justify-center"
// // //                     style={{ margin: 6 }}
// // //                   >
// // //                     {isPlaying ? "❚❚" : "▶"}
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>
// // //     </main>
// // //   );
// // // }

// // "use client";

// // import {
// //   motion,
// //   useScroll,
// //   useMotionValueEvent,
// //   useTransform,
// //   AnimatePresence,
// // } from "framer-motion";
// // import { useRef, useState, useEffect } from "react";
// // import Image from "next/image";

// // // ✅ Icons
// // import CompleteBodyIcon from "@/assets/Passenger Alpha 1.png";
// // import FrontIcon from "@/assets/FrontIcon.png";
// // import TrunkIcon from "@/assets/TrunkIcon.png";
// // import ExteriorIcon from "@/assets/ExteriorIcon.png";

// // const STEPS = [
// //   {
// //     id: 1,
// //     label: "Passenger vehicles",
// //     desc: "Revving up innovation from interior to exterior.",
// //     slides: [
// //       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Passenger_Alpha.mp4", icon: CompleteBodyIcon },
// //       { text: "Front", src: "/SupremeGroupAssetsVideo/Front.mp4", icon: FrontIcon },
// //       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Cabin.mp4", icon: CompleteBodyIcon },
// //       { text: "Trunk", src: "/SupremeGroupAssetsVideo/Trunk.mp4", icon: TrunkIcon },
// //       { text: "Exterior", src: "/SupremeGroupAssetsVideo/Exterior.mp4", icon: ExteriorIcon },
// //     ],
// //   },
// //   {
// //     id: 2,
// //     label: "Commercial vehicles",
// //     desc: "Advancing engineering for heavy-duty vehicles.",
// //     slides: [
// //       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Commercial_Alpha.mp4", icon: CompleteBodyIcon },
// //       { text: "Engine", src: "/SupremeGroupAssetsVideo/Commercial_Engine.mp4", icon: FrontIcon },
// //       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Commercial_Cabin.mp4", icon: CompleteBodyIcon },
// //     ],
// //   },
// // ];

// // export default function InteractionSection() {
// //   const ref = useRef<HTMLDivElement | null>(null);
// //   const videoRef = useRef<HTMLVideoElement | null>(null);

// //   const { scrollYProgress } = useScroll({
// //     target: ref,
// //     offset: ["start start", "end end"],
// //   });

// //   const [activeTab, setActiveTab] = useState(0);
// //   const [activeSlide, setActiveSlide] = useState(0);
// //   const [isPlaying, setIsPlaying] = useState(true);
// //   const [progress, setProgress] = useState(0);
// //   const [userInteracted, setUserInteracted] = useState(false);

// //   const currentSlides = STEPS[activeTab].slides;
// //   const currentVideo = currentSlides[activeSlide];

// //   // Toggle play/pause via button only
// //   const togglePlay = () => {
// //     if (!videoRef.current) return;

// //     setUserInteracted(true);

// //     if (isPlaying) {
// //       videoRef.current.pause();
// //       setIsPlaying(false);
// //     } else {
// //       videoRef.current.play().catch(e => console.log("Play failed:", e));
// //       setIsPlaying(true);
// //     }
// //   };

// //   const handleTabClick = (i: number) => {
// //     if (i === activeTab) return;

// //     setActiveTab(i);
// //     setActiveSlide(0);
// //     setUserInteracted(false);
// //     setIsPlaying(true);
// //   };

// //   const handleSlideClick = (index: number) => {
// //     if (index === activeSlide) return;

// //     setActiveSlide(index);
// //     setUserInteracted(false);
// //     setIsPlaying(true);
// //   };

// //   // Reset video on tab/slide change
// //   useEffect(() => {
// //     const el = videoRef.current;
// //     if (!el) return;

// //     el.currentTime = 0;
// //     setProgress(0);

// //     // Only auto-play if user hasn't manually paused
// //     if (!userInteracted) {
// //       el.play().catch(e => console.log("Auto-play prevented:", e));
// //       setIsPlaying(true);
// //     }
// //   }, [activeSlide, activeTab, userInteracted]);

// //   // Auto switch tab on scroll
// //   useMotionValueEvent(scrollYProgress, "change", (latest) => {
// //     const newTabIndex = latest < 0.5 ? 0 : 1;
// //     if (activeTab !== newTabIndex) {
// //       setActiveTab(newTabIndex);
// //       setActiveSlide(0);
// //       setUserInteracted(false);
// //       setIsPlaying(true);
// //     }
// //   });

// //   // Track video progress for circular border
// //   useEffect(() => {
// //     const el = videoRef.current;
// //     if (!el) return;

// //     const updateProgress = () => {
// //       if (el.duration > 0) {
// //         setProgress((el.currentTime / el.duration) * 100);
// //       }
// //     };

// //     el.addEventListener("timeupdate", updateProgress);
// //     return () => el.removeEventListener("timeupdate", updateProgress);
// //   }, [activeSlide, activeTab]);

// //   // Handle video end
// //   useEffect(() => {
// //     const el = videoRef.current;
// //     if (!el) return;

// //     const handleEnded = () => {
// //       setProgress(100);
// //       if (userInteracted) {
// //         setIsPlaying(false);
// //       } else {
// //         // If no user interaction, restart the video
// //         el.currentTime = 0;
// //         setProgress(0);
// //         el.play().catch(e => console.log("Restart play failed:", e));
// //       }
// //     };

// //     el.addEventListener("ended", handleEnded);
// //     return () => el.removeEventListener("ended", handleEnded);
// //   }, [userInteracted]);

// //   // Animations
// //   const titleTop = useTransform(scrollYProgress, [0, 0.4], ["25%", "1.25rem"]);
// //   const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.85]);
// //   const contentOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
// //   const contentY = useTransform(scrollYProgress, [0.2, 0.6], [100, 0]);

// //   // Ring math for SVG progress
// //   const R = 46;
// //   const C = 2 * Math.PI * R;
// //   const dashOffset = C * (1 - progress / 100);

// //   return (
// //     <main className="bg-black text-white">
// //       <section ref={ref} className="relative w-full" style={{ height: "240vh" }}>
// //         <div className="sticky top-0 h-screen overflow-hidden">
// //           <div className="relative h-full flex items-center justify-center">
// //             {/* Title */}
// //             <motion.div
// //               className="absolute top-10 left-1/2 -translate-x-1/2 text-center px-4 sm:px-6 md:px-8 min-w-7xl z-10"
// //               style={{ top: titleTop, opacity: titleOpacity }}
// //             >
// //               <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
// //                 Evolving the drive with{" "}
// //                 <span className="font-extrabold">360-degree</span>
// //                 <br />
// //                 comprehensive solutions
// //               </h2>
// //             </motion.div>

// //             {/* Content */}
// //             <motion.div
// //               className="absolute inset-0 flex items-center justify-center"
// //               style={{ opacity: contentOpacity, y: contentY }}
// //             >
// //               <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto px-6 lg:px-12 gap-10">
// //                 {/* LEFT: Tabs */}
// //                 <div className="w-full md:w-1/4 flex flex-col justify-center space-y-0">
// //                   {STEPS.map((tab, i) => (
// //                     <motion.button
// //                       key={tab.id}
// //                       onClick={() => handleTabClick(i)}
// //                       className={`text-left border-l-2 p-4 transition-all duration-300 ${
// //                         activeTab === i
// //                           ? "border-white text-white bg-white/10"
// //                           : "border-transparent text-white/50 hover:text-white hover:bg-white/5"
// //                       }`}
// //                       whileHover={{ scale: 1.02 }}
// //                       whileTap={{ scale: 0.98 }}
// //                     >
// //                       <h3 className="text-xl font-medium">{tab.label}</h3>
// //                       <p className="text-sm">{tab.desc}</p>
// //                     </motion.button>
// //                   ))}
// //                 </div>

// //                 {/* RIGHT: Video + Controls */}
// //                 <div className="relative w-full md:w-3/4 flex flex-col items-center justify-center">
// //                   {/* Video */}
// //                   <motion.div
// //                     className="relative w-full max-w-[1000px] aspect-[16/9] max-h-[60vh] mx-auto overflow-hidden flex items-center justify-center rounded-lg bg-black"
// //                     initial={{ opacity: 0, scale: 0.95 }}
// //                     animate={{ opacity: 1, scale: 1 }}
// //                     transition={{ duration: 0.3 }}
// //                   >
// //                     <AnimatePresence mode="wait">
// //                       <motion.video
// //                         key={`${activeTab}-${currentVideo.text}`}
// //                         ref={videoRef}
// //                         src={currentVideo.src}
// //                         autoPlay
// //                         muted
// //                         playsInline
// //                         className="w-full h-full object-contain"
// //                         initial={{ opacity: 0 }}
// //                         animate={{ opacity: 1 }}
// //                         exit={{ opacity: 0 }}
// //                         transition={{ duration: 0.3 }}
// //                         onPlay={() => setIsPlaying(true)}
// //                         onPause={() => setIsPlaying(false)}
// //                       />
// //                     </AnimatePresence>
// //                   </motion.div>

// //                   {/* Bottom controls */}
// //                   <div className="relative w-full flex items-center justify-between px-10 mt-6">
// //                     {/* Slide Icons */}
// //                     <div className="flex-1 flex justify-center gap-12">
// //                       {currentSlides.map((slide, index) => (
// //                         <motion.button
// //                           key={index}
// //                           onClick={() => handleSlideClick(index)}
// //                           className={`flex flex-col items-center text-xs transition-colors ${
// //                             activeSlide === index ? "text-white" : "text-gray-500"
// //                           }`}
// //                           whileHover={{ scale: 1.1 }}
// //                           whileTap={{ scale: 0.9 }}
// //                         >
// //                           {slide.icon && (
// //                             <motion.span 
// //                               className="w-12 h-12 mb-1 relative"
// //                               animate={{
// //                                 opacity: activeSlide === index ? 1 : 0.4,
// //                                 scale: activeSlide === index ? 1.1 : 1
// //                               }}
// //                               transition={{ duration: 0.2 }}
// //                             >
// //                               <Image
// //                                 src={slide.icon}
// //                                 alt={slide.text}
// //                                 fill
// //                                 className="object-contain"
// //                               />
// //                             </motion.span>
// //                           )}
// //                           <span>{slide.text}</span>
// //                         </motion.button>
// //                       ))}
// //                     </div>

// //                     {/* Play/Pause button with SVG progress ring */}
// //                     <div className="relative w-16 h-16 sm:w-20 sm:h-20 ml-auto">
// //                       <svg
// //                         viewBox="0 0 100 100"
// //                         className="absolute inset-0 w-full h-full -rotate-90"
// //                       >
// //                         {/* Track */}
// //                         <circle
// //                           cx="50"
// //                           cy="50"
// //                           r={R}
// //                           fill="none"
// //                           stroke="rgba(255,255,255,0.25)"
// //                           strokeWidth="6"
// //                         />
// //                         {/* Progress */}
// //                         <circle
// //                           cx="50"
// //                           cy="50"
// //                           r={R}
// //                           fill="none"
// //                           stroke="white"
// //                           strokeWidth="6"
// //                           strokeLinecap="round"
// //                           strokeDasharray={C}
// //                           strokeDashoffset={dashOffset}
// //                           className="transition-all duration-100 ease-linear"
// //                         />
// //                       </svg>

// //                       <button
// //                         onClick={togglePlay}
// //                         aria-label={isPlaying ? "Pause" : "Play"}
// //                         className="absolute inset-0 rounded-full bg-black text-white text-xl flex items-center justify-center"
// //                         style={{ margin: 6 }}
// //                       >
// //                         {isPlaying ? "❚❚" : "▶"}
// //                       </button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </motion.div>
// //           </div>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }


// "use client";

// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useTransform,
//   useMotionValueEvent,
// } from "framer-motion";
// import { useRef, useState, useEffect } from "react";
// import Image from "next/image";

// // ✅ Icons
// import CompleteBodyIcon from "@/assets/Passenger Alpha 1.png";
// import FrontIcon from "@/assets/FrontIcon.png";
// import TrunkIcon from "@/assets/TrunkIcon.png";
// import ExteriorIcon from "@/assets/ExteriorIcon.png";

// // ✅ Data
// const STEPS = [
//   {
//     id: 1,
//     label: "Passenger vehicles",
//     desc: "Revving up innovation from interior to exterior.",
//     slides: [
//       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Passenger_Alpha.mp4", icon: CompleteBodyIcon },
//       { text: "Front", src: "/SupremeGroupAssetsVideo/Front.mp4", icon: FrontIcon },
//       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Cabin.mp4", icon: CompleteBodyIcon },
//       { text: "Trunk", src: "/SupremeGroupAssetsVideo/Trunk.mp4", icon: TrunkIcon },
//       { text: "Exterior", src: "/SupremeGroupAssetsVideo/Exterior.mp4", icon: ExteriorIcon },
//     ],
//   },
//   {
//     id: 2,
//     label: "Commercial vehicles",
//     desc: "Advancing engineering for heavy-duty vehicles.",
//     slides: [
//       { text: "Complete body", src: "/SupremeGroupAssetsVideo/Commercial_Alpha.mp4", icon: CompleteBodyIcon },
//       { text: "Engine", src: "/SupremeGroupAssetsVideo/Commercial_Engine.mp4", icon: FrontIcon },
//       { text: "Cabin", src: "/SupremeGroupAssetsVideo/Commercial_Cabin.mp4", icon: CompleteBodyIcon },
//     ],
//   },
// ];

// export default function InteractionSection() {
//   const ref = useRef<HTMLDivElement | null>(null);
//   const videoRef = useRef<HTMLVideoElement | null>(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

//   const [activeTab, setActiveTab] = useState(0);
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [progress, setProgress] = useState(0);
//   const [cycleKey, setCycleKey] = useState(0);

//   const currentSlides = STEPS[activeTab].slides;
//   const currentVideo = currentSlides[activeSlide];

//   // 🔁 Progress loop animation
//   useEffect(() => {
//     let raf: number;
//     let startTime: number | null = null;
//     const duration = 6000;

//     const step = (timestamp: number) => {
//       if (!startTime) startTime = timestamp;
//       const elapsed = timestamp - startTime;
//       const pct = Math.min((elapsed / duration) * 100, 100);
//       setProgress(pct);
//       if (pct < 100 && isPlaying) {
//         raf = requestAnimationFrame(step);
//       }
//     };

//     if (isPlaying) {
//       raf = requestAnimationFrame(step);
//     }

//     return () => cancelAnimationFrame(raf);
//   }, [cycleKey, isPlaying]);

//   // 🔁 Reset on slide or tab change
//   useEffect(() => {
//     const el = videoRef.current;
//     if (!el) return;
//     el.pause();
//     el.currentTime = 0;
//     el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
//     setProgress(0);
//     setCycleKey((k) => k + 1);
//   }, [activeSlide, activeTab]);

//   // ✅ Scroll-based auto tab switch (from first version)
//   useMotionValueEvent(scrollYProgress, "change", (latest) => {
//     const newTabIndex = latest < 0.5 ? 0 : 1;
//     if (activeTab !== newTabIndex) {
//       setActiveTab(newTabIndex);
//       setActiveSlide(0);
//     }
//   });

//   // Play/pause control
//   const togglePlay = () => {
//     const el = videoRef.current;
//     if (!el) return;
//     if (isPlaying) {
//       el.pause();
//       setIsPlaying(false);
//     } else {
//       el.play().then(() => setIsPlaying(true)).catch(() => { });
//     }
//   };

//   // Animations
//   const R = 46;
//   const C = 2 * Math.PI * R;
//   const dashOffset = C * (1 - progress / 100);
//   const titleTop = useTransform(scrollYProgress, [0, 0.4], ["25%", "1.25rem"]);
//   const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.85]);
//   const contentOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
//   const contentY = useTransform(scrollYProgress, [0.2, 0.6], [100, 0]);

//   return (
//     <main className="bg-black text-white">
//       <section ref={ref} className="relative w-full" style={{ height: "240vh" }}>
//         <div className="sticky top-0 h-screen overflow-hidden">
//           <div className="relative h-full flex items-center justify-center">
//             {/* Title */}
//             <motion.div
//               className="absolute top-10 left-1/2 -translate-x-1/2 text-center px-4 sm:px-6 md:px-8 min-w-7xl z-10"
//               style={{ top: titleTop, opacity: titleOpacity }}
//             >
//               <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
//                 Evolving the drive with{" "}
//                 <span className="font-extrabold">360-degree</span>
//                 <br />
//                 comprehensive solutions
//               </h2>
//             </motion.div>

//             {/* Main Content */}
//             <motion.div
//               className="absolute inset-0 flex items-center justify-center"
//               style={{ opacity: contentOpacity, y: contentY }}
//             >
//               <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto px-6 lg:px-12 gap-10">
//                 {/* Tabs */}
//                 <div className="w-full md:w-1/4 flex flex-col justify-center space-y-2">
//                   {STEPS.map((tab, i) => (
//                     <button
//                       key={tab.id}
//                       onClick={() => { setActiveTab(i); setActiveSlide(0); setCycleKey(k => k + 1); }}
//                       className={`text-left border-l-2 p-4 transition-all duration-300 rounded-r-md ${activeTab === i
//                           ? "border-white text-white bg-white/10"
//                           : "border-transparent text-white/50 hover:text-white hover:bg-white/5"
//                         }`}
//                     >
//                       <h3 className="text-xl font-medium">{tab.label}</h3>
//                       <p className="text-sm">{tab.desc}</p>
//                     </button>
//                   ))}
//                 </div>

//                 {/* Video and Controls */}
//                 <div className="relative w-full md:w-3/4 flex flex-col items-center justify-center">
//                   <motion.div
//                     className="relative w-full max-w-[1000px] aspect-[16/9] max-h-[60vh] mx-auto overflow-hidden flex items-center justify-center rounded-lg bg-black"
//                     initial={{ opacity: 0, scale: 0.95 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <AnimatePresence mode="wait">
//                       <motion.video
//                         key={`${activeTab}-${activeSlide}`}
//                         ref={videoRef}
//                         src={currentVideo.src}
//                         autoPlay
//                         muted
//                         playsInline
//                         className="w-full h-full object-contain"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         transition={{ duration: 0.3 }}
//                       />
//                     </AnimatePresence>
//                   </motion.div>

//                   {/* Slide Icons + Play/Pause */}
//                   <div className="relative w-full flex items-center justify-between px-6 mt-6 max-w-[1000px]">
//                     <div className="flex-1 flex justify-center gap-10">
//                       {currentSlides.map((slide, index) =>

//                         <motion.button
//                           key={index}
//                           onClick={() => {
//                             setActiveSlide(index);
//                             setCycleKey((k) => k + 1);
//                           }}
//                           className={`flex flex-col items-center text-xs transition-colors ${activeSlide === index ? "text-white" : "text-gray-400"
//                             }`}
//                           whileHover={{ scale: 1.1 }}
//                           whileTap={{ scale: 0.95 }}
//                         >
//                           {slide.icon && (
//                             <motion.span
//                               className="w-12 h-12 mb-1 relative"
//                               animate={{
//                                 opacity: activeSlide === index ? 1 : 0.5,
//                                 scale: activeSlide === index ? 1.1 : 1,
//                               }}
//                               transition={{ duration: 0.2 }}
//                             >
//                               <Image
//                                 src={slide.icon}
//                                 alt={slide.text}
//                                 fill
//                                 className="object-contain"
//                               />
//                             </motion.span>
//                           )}
//                           <span className="text-[11px] text-center">{slide.text}</span>
//                         </motion.button>
//                       ))}
//                     </div>

//                     {/* Play/Pause Button + Progress Ring */}
//                     <div className="relative w-16 h-16 sm:w-20 sm:h-20 ml-auto">
//                       <svg
//                         viewBox="0 0 100 100"
//                         className="absolute inset-0 w-full h-full -rotate-90"
//                       >
//                         {/* Background Track */}
//                         <circle
//                           cx="50"
//                           cy="50"
//                           r={R}
//                           fill="none"
//                           stroke="rgba(255,255,255,0.2)"
//                           strokeWidth="6"
//                         />
//                         {/* Progress Ring */}
//                         <motion.circle
//                           cx="50"
//                           cy="50"
//                           r={R}
//                           fill="none"
//                           stroke="white"
//                           strokeWidth="6"
//                           strokeLinecap="round"
//                           strokeDasharray={C}
//                           strokeDashoffset={dashOffset}
//                           transition={{ ease: "linear" }}
//                         />
//                       </svg>

//                       <button
//                         onClick={togglePlay}
//                         aria-label={isPlaying ? "Pause" : "Play"}
//                         className="absolute inset-0 rounded-full bg-black text-white text-xl flex items-center justify-center"
//                         style={{ margin: 6 }}
//                       >
//                         {isPlaying ? "❚❚" : "▶"}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }


"use client";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// ✅ Icons
import CompleteBodyIcon from "@/assets/Passenger Alpha 1.png";
import FrontIcon from "@/assets/FrontIcon.png";
import TrunkIcon from "@/assets/TrunkIcon.png";
import ExteriorIcon from "@/assets/ExteriorIcon.png";

const STEPS = [
  {
    id: 1,
    label: "Passenger vehicles",
    desc: "Revving up innovation from interior to exterior.",
    slides: [
      {
        text: "Complete body",
        src: "/SupremeGroupAssetsVideo/Passenger_Alpha.mp4",
        icon: CompleteBodyIcon,
      },
      {
        text: "Front",
        src: "/SupremeGroupAssetsVideo/Front.mp4",
        icon: FrontIcon,
      },
      {
        text: "Cabin",
        src: "/SupremeGroupAssetsVideo/Cabin.mp4",
        icon: CompleteBodyIcon,
      },
      {
        text: "Trunk",
        src: "/SupremeGroupAssetsVideo/Trunk.mp4",
        icon: TrunkIcon,
      },
      {
        text: "Exterior",
        src: "/SupremeGroupAssetsVideo/Exterior.mp4",
        icon: ExteriorIcon,
      },
    ],
  },
  {
    id: 2,
    label: "Commercial vehicles",
    desc: "Advancing engineering for heavy-duty vehicles.",
    slides: [
      {
        text: "Complete body",
        src: "/SupremeGroupAssetsVideo/Commercial_Alpha.mp4",
        icon: CompleteBodyIcon,
      },
      {
        text: "Engine",
        src: "/SupremeGroupAssetsVideo/Commercial_Engine.mp4",
        icon: FrontIcon,
      },
      {
        text: "Cabin",
        src: "/SupremeGroupAssetsVideo/Commercial_Cabin.mp4",
        icon: CompleteBodyIcon,
      },
    ],
  },
];

export default function InteractionSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const [activeTab, setActiveTab] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentSlides = STEPS[activeTab].slides;
  const currentVideo = currentSlides[activeSlide];

  // Toggle Play/Pause
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  // Reset video on slide/tab change
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    setCycleKey((k) => k + 1);
  }, [activeSlide, activeTab]);

  // Progress animation loop
  useEffect(() => {
    let start: number | null = null;
    const duration = 6000; // can be adjusted
    let raf: number;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (pct < 100 && isPlaying) raf = requestAnimationFrame(step);
    };

    if (isPlaying) raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [cycleKey, isPlaying]);

  // Scroll-based tab switching (from first version)
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (isTransitioning) return;
    const idx = Math.min(STEPS.length - 1, Math.floor(v * STEPS.length));
    if (idx !== activeTab) {
      setIsTransitioning(true);
      setActiveTab(idx);
      setActiveSlide(0);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  });

  // Animations
  const titleTop = useTransform(scrollYProgress, [0, 0.4], ["25%", "1.25rem"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.85]);
  const contentOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.2, 0.6], [100, 0]);

  // Ring math
  const R = 46;
  const C = 2 * Math.PI * R;
  const dashOffset = C * (1 - progress / 100);

  return (
    <main className="bg-black text-white">
      <section ref={ref} className="relative w-full" style={{ height: "240vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="relative h-full flex items-center justify-center">
            {/* Title */}
            <motion.div
              className="absolute top-10 left-1/2 -translate-x-1/2 text-center px-4 sm:px-6 md:px-8 min-w-7xl z-10"
              style={{ top: titleTop, opacity: titleOpacity }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
                Evolving the drive with{" "}
                <span className="font-extrabold">360-degree</span>
                <br />
                comprehensive solutions
              </h2>
            </motion.div>

            {/* Content */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ opacity: contentOpacity, y: contentY }}
            >
              <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto px-6 lg:px-12 gap-10">
                {/* Tabs */}
                <div className="w-full md:w-1/4 flex flex-col justify-center space-y-0">
                  {STEPS.map((tab, i) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(i);
                        setActiveSlide(0);
                        setCycleKey((k) => k + 1);
                      }}
                      className={`text-left border-l-2 p-4 transition-all duration-300 ${
                        activeTab === i
                          ? "border-white text-white bg-white/10"
                          : "border-transparent text-white/50 hover:text-white hover:bg-white/5"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <h3 className="text-xl font-medium">{tab.label}</h3>
                      <p className="text-sm">{tab.desc}</p>
                    </motion.button>
                  ))}
                </div>

                {/* Video & Controls */}
                <div className="relative w-full md:w-3/4 flex flex-col items-center justify-center">
                  <motion.div
                    className="relative w-full max-w-[1000px] aspect-[16/9] max-h-[60vh] mx-auto overflow-hidden flex items-center justify-center rounded-lg bg-black"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.video
                        key={`${activeTab}-${currentVideo.text}`}
                        ref={videoRef}
                        src={currentVideo.src}
                        autoPlay
                        muted
                        playsInline
                        className="w-full h-full object-contain"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </AnimatePresence>
                  </motion.div>

                  {/* Slide Icons & Play/Pause */}
                  <div className="relative w-full flex items-center justify-between px-6 mt-6 max-w-[1000px]">
                    {/* Slide Icons */}
                    <div className="flex-1 flex justify-center gap-8">
                      {currentSlides.map((slide, index) => (
                        <motion.button
                          key={index}
                          onClick={() => {
                            setActiveSlide(index);
                            setCycleKey((k) => k + 1);
                          }}
                          className={`flex flex-col items-center text-xs transition-colors ${
                            activeSlide === index ? "text-white" : "text-gray-400"
                          }`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {slide.icon && (
                            <motion.span
                              className="w-12 h-12 mb-1 relative"
                              animate={{
                                opacity: activeSlide === index ? 1 : 0.5,
                                scale: activeSlide === index ? 1.1 : 1,
                              }}
                              transition={{ duration: 0.2 }}
                            >
                              <Image
                                src={slide.icon}
                                alt={slide.text}
                                fill
                                className="object-contain"
                              />
                            </motion.span>
                          )}
                          <span className="text-[11px] text-center">{slide.text}</span>
                        </motion.button>
                      ))}
                    </div>

                    {/* Progress Ring + Play/Pause */}
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 ml-auto">
                      <svg
                        viewBox="0 0 100 100"
                        className="absolute inset-0 w-full h-full -rotate-90"
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r={R}
                          fill="none"
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="6"
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r={R}
                          fill="none"
                          stroke="white"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray={C}
                          strokeDashoffset={dashOffset}
                          transition={{ ease: "linear" }}
                        />
                      </svg>

                      <button
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause" : "Play"}
                        className="absolute inset-0 rounded-full bg-black text-white text-xl flex items-center justify-center"
                        style={{ margin: 6 }}
                      >
                        {isPlaying ? "❚❚" : "▶"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
