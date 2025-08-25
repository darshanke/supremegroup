"use client";
import React from "react";
import Image from "next/image";
import Logo from "@/assets/SupremeLogo.jpg";
import TransparentLogo from "@/assets/transparentlogo.svg";

const Footer = () => {
  return (
    <footer className="bg-white text-black py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Watermark / Background Logo - Responsive sizing */}
      <Image
        src={TransparentLogo}
        className="absolute bottom-0 right-0 opacity-10 pointer-events-none"
        height={200}
        width={200}
        alt="logoimage"
        style={{
          maxWidth: "100%",
          height: "auto"
        }} />
      
      <div className="max-w-6xl mx-auto">
        {/* Logo Section */}
        <div className="w-full md:w-1/4 mb-8 md:mb-0">
          <div className="relative w-32 md:w-40 h-8 md:h-12">
            <Image
              src={Logo}
              alt="Supreme Group"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 128px, 160px"
            />
          </div>
        </div>

        {/* Top Section - Improved responsive layout */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 md:gap-12">
          {/* Menus - Responsive grid */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12 lg:gap-20 w-full">
            {/* Applications */}
            <div className="text-center xs:text-left">
              <h3 className="font-manrope font-bold text-sm sm:text-[16px] tracking-[1%] uppercase mb-3 sm:mb-4">
                Applications
              </h3>
              <ul className="font-manrope font-medium text-xs sm:text-[14px] leading-8 sm:leading-[41px] tracking-[3%]">
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Apparel</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Automotive</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Filtration</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Customized Solutions</li>
              </ul>
            </div>

            {/* Company */}
            <div className="text-center xs:text-left">
              <h3 className="font-manrope font-bold text-sm sm:text-[16px] tracking-[1%] uppercase mb-3 sm:mb-4">
                Company
              </h3>
              <ul className="font-manrope font-medium text-xs sm:text-[14px] leading-8 sm:leading-[41px] tracking-[3%]">
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Innovation</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Global Competency</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">About Us</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Contact Us</li>
              </ul>
            </div>

            {/* More */}
            <div className="text-center xs:text-left">
              <h3 className="font-manrope font-bold text-sm sm:text-[16px] tracking-[1%] uppercase mb-3 sm:mb-4">
                More
              </h3>
              <ul className="font-manrope font-medium text-xs sm:text-[14px] leading-8 sm:leading-[41px] tracking-[3%]">
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Careers</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Privacy Policy</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Terms and Conditions</li>
              </ul>
            </div>

            {/* Follow Us */}
            <div className="text-center xs:text-left">
              <h3 className="font-manrope font-bold text-sm sm:text-[16px] tracking-[1%] uppercase mb-3 sm:mb-4">
                Follow Us
              </h3>
              <ul className="font-manrope font-medium text-xs sm:text-[14px] leading-8 sm:leading-[41px] tracking-[3%]">
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Twitter</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">LinkedIn</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Instagram</li>
                <li className="hover:text-gray-700 transition-colors cursor-pointer">Medium</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 my-8 md:my-12"></div>

        {/* Bottom Section - Improved responsive text */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-[#000000B2] font-manrope font-medium">
          <p className="text-center md:text-left">©2023. All Rights Reserved.</p>
          <p className="text-center md:text-right">Supreme House: 110, 16th Road, Chembur, Mumbai – 400071.</p>
        </div>
      </div>

      {/* Mobile-specific adjustments */}
      <style jsx>{`
        @media (max-width: 475px) {
          .xs\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          
          .xs\\:text-left {
            text-align: left;
          }
        }
        
        @media (max-width: 360px) {
          .grid {
            grid-template-columns: 1fr;
          }
          
          .text-center.xs\\:text-left {
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;