// // src/components/FloatingNav.jsx
// // @ts-nocheck
// import React, { useState, useEffect } from "react";
// import { FileText, CheckSquare, Target, Info, ChevronUp, ChevronDown } from "lucide-react";

// export default function FloatingNav() {
//   const [isMinimized, setIsMinimized] = useState(false);
//   const [currentPath, setCurrentPath] = useState("");

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       setCurrentPath(window.location.pathname.toLowerCase());
//     }
//   }, []);

//   const navItems = [
//     { name: "Notes", href: "/notes", icon: FileText },
//     { name: "Tasks", href: "/tasks", icon: CheckSquare },
//     { name: "Goals", href: "/goals", icon: Target },
//     { name: "About", href: "/about", icon: Info },
//   ];

//   return (
//     <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 font-montserrat">
//       <div className="bg-orange-600 text-white shadow-2xl rounded-full px-4 py-2 flex items-center gap-3 border border-orange-500 backdrop-blur-md">
        
//         {/* Navigation Options */}
//         {!isMinimized && (
//           <div className="flex items-center gap-1 sm:gap-2">
//             {navItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = currentPath === item.href || currentPath === `${item.href}/`;

//               return (
//                 <a
//                   key={item.name}
//                   href={item.href}
//                   className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
//                     isActive
//                       ? "bg-white text-orange-600 shadow-sm"
//                       : "hover:bg-orange-500 text-white"
//                   }`}
//                   title={item.name}
//                 >
//                   <Icon size={16} />
//                   <span className="hidden sm:inline">{item.name}</span>
//                 </a>
//               );
//             })}
//           </div>
//         )}

//         {/* Minimize / Expand Toggle Button (Behavior styled like Astro Dev Navbar) */}
//         <button
//           onClick={() => setIsMinimized(!isMinimized)}
//           className="p-1.5 hover:bg-orange-500 rounded-full text-white transition-colors cursor-pointer flex items-center gap-1 border-l border-orange-500/50 pl-2"
//           title={isMinimized ? "Expand Menu" : "Minimize Menu"}
//         >
//           {isMinimized ? (
//             <div className="flex items-center gap-2 px-2 text-xs font-bold">
//               <span>Menu</span>
//               <ChevronUp size={16} />
//             </div>
//           ) : (
//             <ChevronDown size={16} />
//           )}
//         </button>
//       </div>
//     </div>
//   );
// }



// newer
// src/components/FloatingNav.jsx
// @ts-nocheck
import React, { useState, useEffect } from "react";
import { FileText, CheckSquare, Target, Info, ChevronUp, ChevronDown, Home } from "lucide-react";

export default function FloatingNav() {
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentPath, setCurrentPath] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentPath(window.location.pathname.toLowerCase());

      const handleMouseMove = (e) => {
        // Trigger when the cursor enters the bottom 100px of the viewport
        const distanceToBottom = window.innerHeight - e.clientY;
        if (distanceToBottom <= 100) {
          setIsNearBottom(true);
        } else {
          setIsNearBottom(false);
        }
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Tasks", href: "/tasks", icon: CheckSquare },
    { name: "Goals", href: "/goals", icon: Target },
    { name: "Notes", href: "/notes", icon: FileText },
];

  // Show navbar if the user is hovering near the bottom OR if the mouse is directly over the navbar
  const isVisible = isNearBottom || isHovered;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out font-montserrat ${
        isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <div className="bg-orange-600 text-white shadow-2xl rounded-full px-4 py-2 flex items-center gap-3 border border-orange-500 backdrop-blur-md">
        {!isMinimized && (
          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.href || currentPath === `${item.href}/`;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? "bg-white text-orange-600 shadow-sm"
                      : "hover:bg-orange-500 text-white"
                  }`}
                  title={item.name}
                >
                  <Icon size={16} />
                  <span className="hidden sm:inline">{item.name}</span>
                </a>
              );
            })}
          </div>
        )}

        <button
          onClick={() => setIsMinimized(!isMinimized)}
          className="p-1.5 hover:bg-orange-500 rounded-full text-white transition-colors cursor-pointer flex items-center gap-1 border-l border-orange-500/50 pl-2"
          title={isMinimized ? "Expand Menu" : "Minimize Menu"}
        >
          {isMinimized ? (
            <div className="flex items-center gap-2 px-2 text-xs font-bold">
              <span>Menu</span>
              <ChevronUp size={16} />
            </div>
          ) : (
            <ChevronDown size={16} />
          )}
        </button>
      </div>
    </div>
  );
}
