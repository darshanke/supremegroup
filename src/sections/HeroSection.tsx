// import React from "react";

// export const HeroSection = () => {
//   return (
//     <section className="bg-hero h-[925px] flex items-center justify-center z-30">
//       <div className="p-6 flex flex-col items-center justify-center text-center">
        
//         {/* Small title */}
//         <p className="text-[#FFFFFF] font-manrope font-normal text-[22px] leading-[22px]">
//           Performance in motion
//         </p>

//         {/* Main heading */}
//         <h1 className="mt-4 text-[#FFFFFF] font-manrope font-light text-[48px] leading-[58px] tracking-[-0.5%]">
//           <span className="font-light">Soft Trims and NVH Solutions</span>
//           <br />
//           <span className="font-semibold">for seamless rides</span>
//         </h1>
//       </div>
//     </section>
//   );
// };
import React from "react";

export const HeroSection = () => {
  return (
    <section className="bg-hero min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] lg:min-h-[90vh] flex items-center justify-center z-30">
      <div className="px-4 sm:px-6 md:px-8 flex flex-col items-center justify-center text-center">
        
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
