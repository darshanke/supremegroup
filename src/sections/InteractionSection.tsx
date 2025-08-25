// "use client";

// import {
//   motion,
//   useScroll,
//   useMotionValueEvent,
//   useTransform,
//   AnimatePresence,
// } from "framer-motion";
// import { useRef, useState, useEffect } from "react";
// import Image from "next/image";

// // Assets
// import Car from "@/assets/Passenger Alpha 1.jpg";
// import Front from "@/assets/Front.jpg";
// import Cabin from "@/assets/Cabin.jpg";
// import Trunk from "@/assets/Trunk.jpg";
// import Exterior from "@/assets/Exterior.jpg";
// import CompleteBodyIcon from "@/assets/Passenger Alpha 1.png";
// import FrontIcon from "@/assets/FrontIcon.png";
// import TrunkIcon from "@/assets/TrunkIcon.png";
// import ExteriorIcon from "@/assets/ExteriorIcon.png";
// import Commercial from "@/assets/Commercial 3.jpg";

// const MotionImage = motion(Image);

// const STEPS = [
//   {
//     id: 1,
//     label: "Passenger vehicles",
//     desc: "Revving up innovation from interior to exterior.",
//     slides: [
//       { text: "Complete Body", src: Car, icon: CompleteBodyIcon },
//       { text: "Front", src: Front, icon: FrontIcon },
//       { text: "Cabin", src: Cabin, icon: CompleteBodyIcon },
//       { text: "Trunk", src: Trunk, icon: TrunkIcon },
//       { text: "Exterior", src: Exterior, icon: ExteriorIcon },
//     ],
//   },
//   {
//     id: 2,
//     label: "Commercial vehicles",
//     desc: "Advancing engineering for heavy-duty vehicles.",
//     slides: [
//       { text: "Complete Body", src: Commercial, icon: CompleteBodyIcon },
//       { text: "Engine", src: Front, icon: FrontIcon },
//       { text: "Cabin", src: Cabin, icon: CompleteBodyIcon },
//     ],
//   },
// ];

// export default function InteractionSection() {
//   const ref = useRef<HTMLDivElement | null>(null);

//   // Scroll binding for THIS section only
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start start", "end end"],
//   });

//   // ----- STATE -----
//   const [activeTab, setActiveTab] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [rotationProgress, setRotationProgress] = useState(0);
//   // Keep a per-tab selected slide and rotation state
//   const [tabStates, setTabStates] = useState(
//     STEPS.map(() => ({
//       activeSlide: 0,
//       rotationProgress: 0,
//       isPlaying: true
//     }))
//   );

//   const currentTabState = tabStates[activeTab];
//   const activeSlide = currentTabState.activeSlide;
//   const currentSlides = STEPS[activeTab].slides;

//   const handleTabClick = (i: number) => {
//     setActiveTab(i);
//   };

//   const handleSlideClick = (index: number) => {
//     setTabStates(prev => {
//       const newStates = [...prev];
//       newStates[activeTab] = {
//         ...newStates[activeTab],
//         activeSlide: index,
//         rotationProgress: (index / currentSlides.length) * 360 // Set progress based on slide index
//       };
//       return newStates;
//     });
//   };

//   const togglePlay = () => {
//     setTabStates(prev => {
//       const newStates = [...prev];
//       newStates[activeTab] = {
//         ...newStates[activeTab],
//         isPlaying: !newStates[activeTab].isPlaying
//       };
//       return newStates;
//     });
//   };

//   // Update rotation progress for active tab only
//   useEffect(() => {
//     let animationFrameId: number;
//     let lastTimestamp: number;
    
//     const updateProgress = (timestamp: number) => {
//       if (!lastTimestamp) lastTimestamp = timestamp;
      
//       const elapsed = timestamp - lastTimestamp;
      
//       if (currentTabState.isPlaying) {
//         setTabStates(prev => {
//           const newStates = [...prev];
//           const currentState = newStates[activeTab];
//           const slidesCount = STEPS[activeTab].slides.length;
          
//           // Calculate new progress
//           let newProgress = currentState.rotationProgress + (elapsed / 5000) * 360; // 5 seconds for full rotation
          
//           // Check if we've completed a full rotation and need to move to next slide
//           if (newProgress >= 360) {
//             newProgress = newProgress - 360;
            
//             // Move to next slide
//             const nextSlide = (currentState.activeSlide + 1) % slidesCount;
//             newStates[activeTab] = {
//               ...currentState,
//               rotationProgress: newProgress,
//               activeSlide: nextSlide
//             };
//           } else {
//             newStates[activeTab] = {
//               ...currentState,
//               rotationProgress: newProgress
//             };
//           }
          
//           return newStates;
//         });
//       }
      
//       lastTimestamp = timestamp;
//       animationFrameId = requestAnimationFrame(updateProgress);
//     };
    
//     animationFrameId = requestAnimationFrame(updateProgress);
    
//     return () => {
//       cancelAnimationFrame(animationFrameId);
//     };
//   }, [activeTab, currentTabState.isPlaying]);

//   // Calculate progress percentage (0-100) for current tab
//   const progressPercentage = (currentTabState.rotationProgress / 360) * 100;

//   // ----- SCROLL EFFECTS -----
//   // Switch TAB on scroll (0 -> 1), but DO NOT touch icons/slides
//   useMotionValueEvent(scrollYProgress, "change", (latest) => {
//     const newTabIndex = latest < 0.5 ? 0 : 1;
//     if (activeTab !== newTabIndex) {
//       setActiveTab(newTabIndex);
//     }
//   });

//   // Title starts centered, glides to the top, then stays pinned
//   const titleTop = useTransform(scrollYProgress, [0, 0.15], ["50%", "1.25rem"]);
//   const titleOpacity = useTransform(scrollYProgress,  [0, 0.2], [1, 0.85]);

//   // Content (tabs+image+icons) fades in AFTER the heading centers (no overlap at entry)
//   const contentOpacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);
//   const contentY = useTransform(scrollYProgress, [0.1, 0.25], [50, 0]);

//   return (
//     <main className="bg-black text-white">
//       <section
//         ref={ref}
//         className="relative w-full"
//         style={{ height: "240vh" }}
//       >
//         {/* Sticky viewport for the whole section */}
//         <div className="sticky top-0 h-screen overflow-hidden">
//           <div className="relative h-full">
//             {/* ===== Title that centers first, then sticks to top ===== */}
//             <motion.div
//               className="absolute left-1/2 -translate-x-1/2 text-center px-6 max-w-5xl z-10"
//               style={{ 
//                 top: titleTop, 
//                 opacity: titleOpacity,
//                 transition: "all 0.5s ease-out"
//               }}
//             >
//               <h2 className="text-2xl md:text-4xl font-semibold leading-tight">
//                 Evolving the drive with{" "}
//                 <span className="font-extrabold">360-degree</span> comprehensive
//                 solutions
//               </h2>
//             </motion.div>

//             {/* ===== Content fades in a bit later ===== */}
//             <motion.div
//               className="absolute inset-0 flex items-center justify-center"
//               style={{ 
//                 opacity: contentOpacity,
//                 y: contentY,
//                 transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)"
//               }}
//             >
//               <div className="flex w-full max-w-7xl mx-auto px-12 pt-24">
//                 {/* LEFT: Tabs (these react to scroll) */}
//                 <div className="w-1/3 flex flex-col justify-center">
//                   {STEPS.map((tab, i) => (
//                     <motion.button
//                       key={tab.id}
//                       onClick={() => handleTabClick(i)}
//                       className={`text-left px-6 py-6 border-l-2 transition-all ${
//                         activeTab === i
//                           ? "border-white text-white"
//                           : "border-transparent text-white/60 hover:text-white"
//                       }`}
//                       initial={{ opacity: 0, x: -20 }}
//                       animate={{ 
//                         opacity: 1, 
//                         x: 0,
//                         transition: {
//                           duration: 0.5,
//                           delay: i * 0.1
//                         }
//                       }}
//                       whileHover={{ 
//                         x: 5,
//                         transition: { duration: 0.2 }
//                       }}
//                     >
//                       <h3 className="text-lg font-medium">{tab.label}</h3>
//                       <p className="text-sm">{tab.desc}</p>
//                     </motion.button>
//                   ))}
//                 </div>

//                 {/* RIGHT: Image + Icons (icons/slides DO NOT change on scroll) */}
//                 <div className="w-2/3 flex flex-col items-center justify-center space-y-6">
//                   {/* Image container with max-height */}
//                   <motion.div 
//                     className="relative w-full max-w-[800px] aspect-[16/9] max-h-[40vh] mx-auto overflow-hidden rounded-2xl bg-black flex items-center justify-center"
//                     initial={{ opacity: 0, scale: 0.95 }}
//                     animate={{ 
//                       opacity: 1, 
//                       scale: 1,
//                       transition: { duration: 0.7, ease: "easeOut" }
//                     }}
//                   >
//                     <AnimatePresence mode="wait">
//                       {currentSlides.map((slide, i) => (
//                         activeSlide === i && (
//                           <MotionImage
//                             key={`${activeTab}-${slide.text}`}
//                             src={slide.src}
//                             alt={slide.text}
//                             fill
//                             className="absolute inset-[1rem] w-full h-full object-contain"
//                             priority={i === activeSlide}
//                             initial={{ opacity: 0, x: 100 }}
//                             animate={{ 
//                               opacity: 1, 
//                               x: 0,
//                               transition: { 
//                                 duration: 1.2,
//                                 ease: "easeOut",
//                               }
//                             }}
//                             exit={{ 
//                               opacity: 0, 
//                               x: -100,
//                               transition: { duration: 0.8 }
//                             }}
//                           />
//                         )
//                       ))}
//                     </AnimatePresence>
//                   </motion.div>

//                   {/* Icon buttons with play/pause control */}
//                   <div className="flex items-center justify-center w-full gap-8">
//                     {/* Icon buttons */}
//                     <motion.div 
//                       className="flex flex-wrap gap-6 justify-center"
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ 
//                         opacity: 1, 
//                         y: 0,
//                         transition: { duration: 0.5, delay: 0.3 }
//                       }}
//                     >
//                       {currentSlides.map((slide, index) => (
//                         <motion.button
//                           key={index}
//                           onClick={() => handleSlideClick(index)}
//                           className={`flex flex-col items-center text-xs sm:text-sm transition-colors ${
//                             activeSlide === index ? "text-white" : "text-gray-400"
//                           }`}
//                           whileHover={{ 
//                             scale: 1.05,
//                             transition: { duration: 0.2 }
//                           }}
//                           whileTap={{ scale: 0.95 }}
//                           initial={{ opacity: 0, y: 10 }}
//                           animate={{ 
//                             opacity: 1, 
//                             y: 0,
//                             transition: {
//                               duration: 0.4,
//                               delay: index * 0.1
//                             }
//                           }}
//                         >
//                           {slide.icon && (
//                             <motion.span 
//                               className="w-12 h-12 mb-2 relative flex items-center justify-center"
//                               animate={{
//                                 scale: activeSlide === index ? 1.1 : 1,
//                                 transition: { duration: 0.3 }
//                               }}
//                             >
//                               <Image
//                                 src={slide.icon}
//                                 alt={slide.text}
//                                 fill
//                                 className={`object-contain transition-opacity duration-500 ${
//                                   activeSlide === index
//                                     ? "opacity-100"
//                                     : "opacity-50"
//                                 }`}
//                               />
//                             </motion.span>
//                           )}
//                           <motion.span 
//                             className="mt-1"
//                             animate={{
//                               fontWeight: activeSlide === index ? "600" : "400",
//                               transition: { duration: 0.2 }
//                             }}
//                           >
//                             {slide.text}
//                           </motion.span>
//                         </motion.button>
//                       ))}
//                     </motion.div>

//                     {/* Play/Pause button with circular progress - RIGHT SIDE */}
//                     <div className="flex flex-col items-center gap-2 ml-4">
//                       <div className="relative">
//                         <button
//                           onClick={togglePlay}
//                           className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-white focus:outline-none text-white text-lg"
//                         >
//                           {currentTabState.isPlaying ? '❚❚' : '▶'}
//                         </button>
                        
//                         {/* Circular progress indicator - ONLY around play/pause button */}
//                         <svg className="absolute top-0 left-0 w-12 h-12 transform -rotate-90" viewBox="0 0 100 100">
//                           <circle
//                             cx="50"
//                             cy="50"
//                             r="48"
//                             fill="none"
//                             stroke="rgba(255,255,255,0.3)"
//                             strokeWidth="2"
//                           />
//                           <circle
//                             cx="50"
//                             cy="50"
//                             r="48"
//                             fill="none"
//                             stroke="white"
//                             strokeWidth="2"
//                             strokeDasharray="301.6"
//                             strokeDashoffset={301.6 - (progressPercentage / 100) * 301.6}
//                           />
//                         </svg>
//                       </div>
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
  useScroll,
  useMotionValueEvent,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

// Assets
import Car from "@/assets/Passenger Alpha 1.jpg";
import Front from "@/assets/Front.jpg";
import Cabin from "@/assets/Cabin.jpg";
import Trunk from "@/assets/Trunk.jpg";
import Exterior from "@/assets/Exterior.jpg";
import CompleteBodyIcon from "@/assets/Passenger Alpha 1.png";
import FrontIcon from "@/assets/FrontIcon.png";
import TrunkIcon from "@/assets/TrunkIcon.png";
import ExteriorIcon from "@/assets/ExteriorIcon.png";
import Commercial from "@/assets/Commercial 3.jpg";

const MotionImage = motion(Image);

const STEPS = [
  {
    id: 1,
    label: "Passenger vehicles",
    desc: "Revving up innovation from interior to exterior.",
    slides: [
      { text: "Complete Body", src: Car, icon: CompleteBodyIcon },
      { text: "Front", src: Front, icon: FrontIcon },
      { text: "Cabin", src: Cabin, icon: CompleteBodyIcon },
      { text: "Trunk", src: Trunk, icon: TrunkIcon },
      { text: "Exterior", src: Exterior, icon: ExteriorIcon },
    ],
  },
  {
    id: 2,
    label: "Commercial vehicles",
    desc: "Advancing engineering for heavy-duty vehicles.",
    slides: [
      { text: "Complete Body", src: Commercial, icon: CompleteBodyIcon },
      { text: "Engine", src: Front, icon: FrontIcon },
      { text: "Cabin", src: Cabin, icon: CompleteBodyIcon },
    ],
  },
];

export default function InteractionSection() {
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const [activeTab, setActiveTab] = useState(0);
  const [tabStates, setTabStates] = useState(
    STEPS.map(() => ({
      activeSlide: 0,
      rotationProgress: 0,
      isPlaying: true,
    }))
  );

  const currentTabState = tabStates[activeTab];
  const activeSlide = currentTabState.activeSlide;
  const currentSlides = STEPS[activeTab].slides;

  const handleTabClick = (i: number) => setActiveTab(i);

  const handleSlideClick = (index: number) => {
    setTabStates((prev) => {
      const newStates = [...prev];
      newStates[activeTab] = {
        ...newStates[activeTab],
        activeSlide: index,
        rotationProgress: (index / currentSlides.length) * 360,
      };
      return newStates;
    });
  };

  const togglePlay = () => {
    setTabStates((prev) => {
      const newStates = [...prev];
      newStates[activeTab] = {
        ...newStates[activeTab],
        isPlaying: !newStates[activeTab].isPlaying,
      };
      return newStates;
    });
  };

  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp: number;

    const updateProgress = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const elapsed = timestamp - lastTimestamp;

      if (currentTabState.isPlaying) {
        setTabStates((prev) => {
          const newStates = [...prev];
          const currentState = newStates[activeTab];
          const slidesCount = STEPS[activeTab].slides.length;

          let newProgress =
            currentState.rotationProgress + (elapsed / 5000) * 360;

          if (newProgress >= 360) {
            newProgress -= 360;
            const nextSlide = (currentState.activeSlide + 1) % slidesCount;
            newStates[activeTab] = {
              ...currentState,
              rotationProgress: newProgress,
              activeSlide: nextSlide,
            };
          } else {
            newStates[activeTab] = {
              ...currentState,
              rotationProgress: newProgress,
            };
          }
          return newStates;
        });
      }

      lastTimestamp = timestamp;
      animationFrameId = requestAnimationFrame(updateProgress);
    };

    animationFrameId = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(animationFrameId);
  }, [activeTab, currentTabState.isPlaying]);

  const progressPercentage = (currentTabState.rotationProgress / 360) * 100;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const newTabIndex = latest < 0.5 ? 0 : 1;
    if (activeTab !== newTabIndex) {
      setActiveTab(newTabIndex);
    }
  });

  const titleTop = useTransform(scrollYProgress, [0, 0.15], ["50%", "1.25rem"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.85]);
  const contentOpacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.1, 0.25], [50, 0]);

  return (
    <main className="bg-black text-white">
      <section ref={ref} className="relative w-full" style={{ height: "240vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="relative h-full">
            {/* Title */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 text-center px-4 sm:px-6 md:px-8 max-w-5xl z-10"
              style={{ top: titleTop, opacity: titleOpacity }}
            >
              <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold leading-tight">
                Evolving the drive with{" "}
                <span className="font-extrabold">360-degree</span>{" "}
                comprehensive solutions
              </h2>
            </motion.div>

            {/* Content */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ opacity: contentOpacity, y: contentY }}
            >
              <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 pt-20 md:pt-24 gap-10">
                {/* LEFT: Tabs */}
                <div className="w-full md:w-1/3 flex flex-col justify-center space-y-4">
                  {STEPS.map((tab, i) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => handleTabClick(i)}
                      className={`text-left px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-6 border-l-2 transition-all ${
                        activeTab === i
                          ? "border-white text-white"
                          : "border-transparent text-white/60 hover:text-white"
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <h3 className="text-base sm:text-lg font-medium">{tab.label}</h3>
                      <p className="text-xs sm:text-sm">{tab.desc}</p>
                    </motion.button>
                  ))}
                </div>

                {/* RIGHT: Image + Icons */}
                <div className="w-full md:w-2/3 flex flex-col items-center justify-center space-y-6">
                  {/* Image */}
                  <motion.div
                    className="relative w-full max-w-[800px] aspect-[16/9] max-h-[40vh] mx-auto overflow-hidden rounded-xl bg-black flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <AnimatePresence mode="wait">
                      {currentSlides.map(
                        (slide, i) =>
                          activeSlide === i && (
                            <MotionImage
                              key={`${activeTab}-${slide.text}`}
                              src={slide.src}
                              alt={slide.text}
                              fill
                              className="absolute inset-[2px] w-full h-full object-contain"
                              priority={i === activeSlide}
                            />
                          )
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Icons + Play/Pause */}
                  <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-6 sm:gap-8">
                    {/* Icons */}
                    <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
                      {currentSlides.map((slide, index) => (
                        <button
                          key={index}
                          onClick={() => handleSlideClick(index)}
                          className={`flex flex-col items-center text-xs sm:text-sm transition-colors ${
                            activeSlide === index ? "text-white" : "text-gray-400"
                          }`}
                        >
                          {slide.icon && (
                            <span className="w-10 h-10 sm:w-12 sm:h-12 mb-2 relative">
                              <Image
                                src={slide.icon}
                                alt={slide.text}
                                fill
                                className={`object-contain ${
                                  activeSlide === index
                                    ? "opacity-100"
                                    : "opacity-50"
                                }`}
                              />
                            </span>
                          )}
                          <span>{slide.text}</span>
                        </button>
                      ))}
                    </div>

                    {/* Play/Pause */}
                    <div className="flex flex-col items-center gap-2 sm:ml-4">
                      <div className="relative">
                        <button
                          onClick={togglePlay}
                          className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border-2 border-white text-white text-sm sm:text-lg"
                        >
                          {currentTabState.isPlaying ? "❚❚" : "▶"}
                        </button>
                        <svg
                          className="absolute top-0 left-0 w-10 h-10 sm:w-12 sm:h-12 transform -rotate-90"
                          viewBox="0 0 100 100"
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r="48"
                            fill="none"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="2"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="48"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            strokeDasharray="301.6"
                            strokeDashoffset={
                              301.6 - (progressPercentage / 100) * 301.6
                            }
                          />
                        </svg>
                      </div>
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
