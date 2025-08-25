// "use client";
// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import Logo from "@/assets/SupremeLogo.jpg";
// import LinkedIn from "@/assets/linkedIn.jpg";
// import Link from "next/link";

// const Header = () => {
//   const [show, setShow] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > lastScrollY) {
       
//         setShow(false);
//       } else {
      
//         setShow(true);
//       }
//       setLastScrollY(window.scrollY);
//     };

//     window.addEventListener("scroll", handleScroll);
//     console.log(window.scrollY , lastScrollY)
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   return (
//    <header
//   className={`static top-0 left-0 w-full bg-white/80 z-50 h-16
//     transform transition-all duration-500 ease-in-out flex
//     ${show ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
//   `}
// >
//       <nav className="flex items-center justify-between px-20 w-full">
//         {/* Logo */}
//         <div className="relative w-32 h-10">
//           <Image
//             src={Logo}
//             alt="Supreme"
//             fill
//             className="object-contain"
//             priority
//           />
//         </div>

//         {/* Menu */}
//         <ul className="flex items-center space-x-6 text-gray-800 font-medium">
//           <li>
//             <Link href="#contact">
//               <span className="bg-[#5CD6FF] border border-[#00BFFF] text-black px-6 py-2 rounded-lg transition">
//                 Contact Us
//               </span>
//             </Link>
//           </li>
//           <li>
//             <a
//               href="https://www.linkedin.com/"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <Image
//                 src={LinkedIn}
//                 alt="LinkedIn"
//                 height={24}
//                 width={24}
//                 className="hover:opacity-80 transition"
//               />
//             </a>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;
"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "@/assets/SupremeLogo.jpg";
import LinkedIn from "@/assets/linkedIn.jpg";
import Link from "next/link";

const Header = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShow(false);
      } else {
        setShow(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 w-full bg-white/100 z-50 h-16
      transform transition-all duration-500 ease-in-out flex
      ${show ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
    `}
    >
      <nav className="flex items-center justify-between w-full px-4 sm:px-6 md:px-12 lg:px-20">
        {/* Logo */}
        <div className="relative w-24 h-8 sm:w-28 sm:h-9 md:w-32 md:h-10">
          <Image
            src={Logo}
            alt="Supreme"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Menu */}
        <ul className="flex items-center space-x-3 sm:space-x-4 md:space-x-6 text-gray-800 font-medium">
          <li>
            <Link href="#contact">
              <span className="bg-[#5CD6FF] border border-[#00BFFF] text-black 
                px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 
                text-sm sm:text-base rounded-lg transition">
                Contact Us
              </span>
            </Link>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={LinkedIn}
                alt="LinkedIn"
                height={20}
                width={20}
                className="sm:h-6 sm:w-6 hover:opacity-80 transition"
              />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
