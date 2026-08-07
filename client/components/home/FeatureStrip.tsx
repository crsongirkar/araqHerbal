"use client";

import React from "react";

// Feature items with custom styled SVG icons matching reference UI
const FEATURES = [
  {
    id: 1,
    title: "100% Organic & Handcrafted",
    description: "Cold-processed botanical remedies",
    icon: (
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
          <path d="M12 22V12" />
        </svg>
      </div>
    )
  },
  {
    id: 2,
    title: "Beginner-Friendly Guidance Included",
    description: "Usage rituals with every order",
    icon: (
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 20h10" />
          <path d="M10 20c0-2.5 1-4 3-5.5s3.5-3 3.5-6.5a6.5 6.5 0 0 0-13 0c0 3.5 1.5 5 3.5 6.5s3 3 3 5.5" />
          <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        </svg>
      </div>
    )
  },
  {
    id: 3,
    title: "Trusted by 3.5L+ Herbal Lovers",
    description: "4.9★ Customer satisfaction",
    icon: (
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-50 flex items-center justify-center shrink-0 border border-amber-100">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.4 7.4h7.6l-6.2 4.5 2.4 7.4-6.2-4.5-6.2 4.5 2.4-7.4-6.2-4.5h7.6z" />
        </svg>
      </div>
    )
  },
  {
    id: 4,
    title: "Ships Across India",
    description: "Fast doorstep courier dispatch",
    icon: (
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13" rx="2" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      </div>
    )
  },
  {
    id: 5,
    title: "Safe Delivery & Eco Packaging",
    description: "Zero plastic & tamper proof",
    icon: (
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-50 flex items-center justify-center shrink-0 border border-amber-100">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      </div>
    )
  }
];

// Tripled list for seamless infinite rotation marquee
const ROTATING_FEATURES = [...FEATURES, ...FEATURES, ...FEATURES];

export default function FeatureStrip() {
  return (
    <section className="w-full bg-[#fcfdfc] border-y border-[#e2eae4] py-3 sm:py-4 my-6 overflow-hidden relative">
      <style>{`
        @keyframes marqueeTrack {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333333%); }
        }
        .animate-marquee-strip {
          display: flex;
          width: max-content;
          animation: marqueeTrack 28s linear infinite;
        }
        .animate-marquee-strip:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Infinite Rotating Marquee Track */}
      <div className="animate-marquee-strip flex items-center">
        {ROTATING_FEATURES.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="flex items-center gap-3 px-6 sm:px-8 border-r border-[#e2eae4]/80 shrink-0"
          >
            {item.icon}
            <div className="text-left">
              <h4 className="text-xs sm:text-sm font-semibold text-[#1e2521] leading-tight whitespace-nowrap">
                {item.title}
              </h4>
              <p className="text-[11px] sm:text-xs text-[#5c6b62] leading-tight mt-0.5 whitespace-nowrap">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
