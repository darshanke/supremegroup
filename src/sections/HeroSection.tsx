
import React from "react";
// import AutomotiveVideo from '@/SupremeGroupAssetsVideo/automotive.224e7418884105595114.mp4';

export const HeroSection = () => {
  return (
    <section className="relative bg-hero min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] lg:min-h-[90vh] flex items-center justify-center z-30">

         <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/SupremeGroupAssetsVideo/automotive.mp4"
       
        autoPlay
        loop
        muted
        playsInline
      />
      
      <div className="px-4 sm:px-6 md:px-8 flex flex-col items-center justify-center text-center z-20">
        
        {/* Small title */}
        <p className="text-white font-manrope font-normal 
          text-base sm:text-lg md:text-xl lg:text-2xl 
          leading-tight">
          Performance in motion
        </p>

        {/* Main heading */}
        <h1 className="mt-4 text-white font-manrope font-light 
          text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 
          leading-snug sm:leading-[1.3] md:leading-[1.35] lg:leading-[1.4] 
          tracking-tight">
          <span className="font-light">Soft Trims and NVH Solutions</span>
          <br />
          <span className="font-semibold">for seamless rides</span>
        </h1>
      </div>
    </section>
  );
};
