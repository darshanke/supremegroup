
"use client";

import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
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
import Commercial from "@/assets/Commercial 3.jpg"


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
      { text: "Cabin", src: Cabin, icon: CompleteBodyIcon }
     
    ],
  },
];

export default function VehicleSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const [activeTab, setActiveTab] = useState(0);
  const [manualSlide, setManualSlide] = useState<number | null>(null);
  const [scrollSlideIndex, setScrollSlideIndex] = useState(0);
  const [isManualControl, setIsManualControl] = useState(false);

  // Reset manual control after 3 seconds of no interaction
  useEffect(() => {
    if (isManualControl) {
      const timer = setTimeout(() => {
        setIsManualControl(false);
        setManualSlide(null);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isManualControl, manualSlide]);

  // Update tab + slide on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isManualControl) return;
    
    const tabIndex = latest < 0.5 ? 0 : 1;
    const slidesLength = STEPS[tabIndex].slides.length;

    // Normalize progress inside active tab
    const tabProgress = tabIndex === 0 ? latest * 2 : (latest - 0.5) * 2;
    
    // Calculate smooth slide index
    const slideIndex = tabProgress * (slidesLength - 1);
    
    setActiveTab(tabIndex);
    setScrollSlideIndex(slideIndex);
  });

  const currentSlides = STEPS[activeTab].slides;
  const activeSlide = manualSlide !== null ? manualSlide : Math.round(scrollSlideIndex);

  const handleTabClick = (i: number) => {
    setActiveTab(i);
    setManualSlide(0);
    setIsManualControl(true);
  };

  const handleSlideClick = (index: number) => {
    setManualSlide(index);
    setIsManualControl(true);
  };

  return (
    <section
      ref={ref}
      className="relative bg-black text-white w-full"
      style={{ height: "240vh" }}
    >
      {/* Sticky container */}
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <div className="flex w-full max-w-7xl mx-auto px-12">
          {/* LEFT: Tabs */}
          <div className="w-1/3 flex flex-col justify-center">
            {STEPS.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(i)}
                className={`text-left px-6 py-6 border-l-2 transition-all ${
                  activeTab === i
                    ? "border-white text-white"
                    : "border-transparent text-white/60 hover:text-white"
                }`}
              >
                <h2 className="text-lg font-medium">{tab.label}</h2>
                <p className="text-sm">{tab.desc}</p>
              </button>
            ))}
          </div>

          {/* RIGHT: Image + Icons */}
          <div className="w-2/3 flex flex-col items-center justify-center">
            {/* Image stack with crossfade */}
            <div className="relative h-[500px] w-full overflow-hidden [clip-path:inset(2rem)]">
              {currentSlides.map((slide, i) => {
                // Calculate opacity based on distance to active slide
                let opacity = 0;
                
                if (isManualControl) {
                  opacity = i === activeSlide ? 1 : 0;
                } else {
                  // Smooth transition between slides during scroll
                  const distance = Math.abs(scrollSlideIndex - i);
                  opacity = 1 - Math.min(distance, 1);
                }

                return (
                  <MotionImage
                    key={`${activeTab}-${slide.text}`}
                    src={slide.src}
                    alt={slide.text}
                    width={1000}
                    height={500}
                    className="object-contain absolute inset-0 w-full h-full"
                    style={{ opacity }}
                    transition={{ duration: 0.5 }}
                  />
                );
              })}
            </div>

            {/* Icon buttons */}
            <div className="flex space-x-8 py-1">
              {currentSlides.map((slide, index) => (
                <button
                  key={index}
                  onClick={() => handleSlideClick(index)}
                  className={`flex flex-col items-center text-sm transition-colors ${
                    activeSlide === index ? "text-white" : "text-gray-400"
                  }`}
                >
                  {slide.icon && (
                    <div className="w-12 h-12 mb-2 relative">
                      <Image
                        src={slide.icon}
                        alt={slide.text}
                        fill
                        className={`object-contain transition-all ${
                          activeSlide === index ? "opacity-100" : "opacity-50"
                        }`}
                      />
                    </div>
                  )}
                  <span className="mt-1">{slide.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}