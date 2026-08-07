"use client";

import React from "react";

// 1. Sprout in Hand colorful SVG (Larger size)
const SproutInHandIcon = (
  <svg className="w-11 h-11 sm:w-13 sm:h-13 shrink-0 drop-shadow-md" viewBox="0 0 64 64" fill="none">
    {/* Hand */}
    <path d="M12 44c4-2 10-6 16-6 4 0 8 2 12 5 3 2.5 7 3.5 11 2.5l5-1.5c1.5-.5 2.5.5 2 2l-3.5 7.5c-1 2-3 3.5-5.5 4l-14 3c-5 1-10-1-14-4l-8-5.5c-1.5-1-1.5-3 0-4z" fill="#f5ab80"/>
    {/* Soil */}
    <path d="M22 37c4-2 10-3 16-1s8 4 10 5c-6 2-14 2-20-1-3-1.5-4-2.5-6-3z" fill="#6d4c41"/>
    {/* Stem & Leaves */}
    <path d="M30 37c0-7 2-13 7-18" stroke="#2e7d32" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M37 19c-7-4-15-1-17 5 5 1 13-1 17-5z" fill="#7cb342"/>
    <path d="M37 19c4-7 13-8 17-3-2 6-9 9-17 3z" fill="#9ccc65"/>
  </svg>
);

// 2. Trusted Avatar with 5 Stars Badge colorful SVG (Larger size)
const TrustedStarsBadgeIcon = (
  <svg className="w-11 h-11 sm:w-13 sm:h-13 shrink-0 drop-shadow-md" viewBox="0 0 64 64" fill="none">
    {/* Center Green Circle */}
    <circle cx="32" cy="38" r="13" fill="#00a86b"/>
    {/* User Avatar Head & Body */}
    <circle cx="32" cy="33" r="4.5" fill="#ffffff"/>
    <path d="M23 45c0-4.5 4-7 9-7s9 2.5 9 7" fill="#ffffff"/>
    {/* 5 Surrounding Stars */}
    <polygon points="12,30 14,24 19,24 15,20 17,14 12,18 7,14 9,20 5,24 10,24" fill="#fbbf24" transform="translate(1, 4) scale(0.65)"/>
    <polygon points="12,30 14,24 19,24 15,20 17,14 12,18 7,14 9,20 5,24 10,24" fill="#fbbf24" transform="translate(10, -5) scale(0.65)"/>
    <polygon points="12,30 14,24 19,24 15,20 17,14 12,18 7,14 9,20 5,24 10,24" fill="#fbbf24" transform="translate(25, -9) scale(0.7)"/>
    <polygon points="12,30 14,24 19,24 15,20 17,14 12,18 7,14 9,20 5,24 10,24" fill="#fbbf24" transform="translate(40, -5) scale(0.65)"/>
    <polygon points="12,30 14,24 19,24 15,20 17,14 12,18 7,14 9,20 5,24 10,24" fill="#fbbf24" transform="translate(49, 4) scale(0.65)"/>
  </svg>
);

// 3. Delivery Truck with Red Location Pin colorful SVG (Larger size)
const DeliveryTruckIcon = (
  <svg className="w-11 h-11 sm:w-13 sm:h-13 shrink-0 drop-shadow-md" viewBox="0 0 64 64" fill="none">
    {/* Speed accent lines */}
    <line x1="4" y1="31" x2="11" y2="31" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="2" y1="37" x2="9" y2="37" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Yellow Cargo Box */}
    <rect x="18" y="24" width="35" height="21" rx="3" fill="#f59e0b"/>
    <rect x="18" y="24" width="35" height="4" fill="#fbbf24"/>
    {/* Red Cabin */}
    <path d="M18 30h-7l-5 7v8h12V30z" fill="#ef4444"/>
    {/* Window */}
    <path d="M16 32h-4l-3 5v1h7V32z" fill="#7dd3fc"/>
    {/* Wheels */}
    <circle cx="16" cy="45" r="4.5" fill="#1f2937"/>
    <circle cx="16" cy="45" r="1.8" fill="#9ca3af"/>
    <circle cx="43" cy="45" r="4.5" fill="#1f2937"/>
    <circle cx="43" cy="45" r="1.8" fill="#9ca3af"/>
    {/* Location Pin Marker on Top */}
    <path d="M30 7c-4.5 0-8 3.5-8 7.5 0 5.5 8 12.5 8 12.5s8-7 8-12.5c0-4-3.5-7.5-8-7.5z" fill="#dc2626"/>
    <circle cx="30" cy="14.5" r="2.8" fill="#ffffff"/>
  </svg>
);

// 4. 3D Yellow Parcel Box with Pink Tape colorful SVG (Larger size)
const ParcelBoxIcon = (
  <svg className="w-11 h-11 sm:w-13 sm:h-13 shrink-0 drop-shadow-md" viewBox="0 0 64 64" fill="none">
    {/* Top Flap */}
    <polygon points="32,12 54,23 32,34 10,23" fill="#fde047"/>
    {/* Left Side */}
    <polygon points="10,23 32,34 32,53 10,42" fill="#f59e0b"/>
    {/* Right Side */}
    <polygon points="32,34 54,23 54,42 32,53" fill="#d97706"/>
    {/* Pink/Red Sealing Tape */}
    <polygon points="26,15 38,21 38,36 26,30" fill="#f43f5e"/>
    <polygon points="38,21 44,18 44,33 38,36" fill="#e11d48"/>
  </svg>
);

// Feature items array
const FEATURES = [
  {
    id: 1,
    title: "100% Organic & Handcrafted",
    description: "Cold-processed botanical remedies",
    icon: SproutInHandIcon
  },
  {
    id: 2,
    title: "Beginner-Friendly Guidance Included",
    description: "Usage rituals with every order",
    icon: SproutInHandIcon
  },
  {
    id: 3,
    title: "Trusted by 3.5L+ Herbal Lovers",
    description: "4.9★ Customer satisfaction",
    icon: TrustedStarsBadgeIcon
  },
  {
    id: 4,
    title: "Ships Across India",
    description: "Fast doorstep courier dispatch",
    icon: DeliveryTruckIcon
  },
  {
    id: 5,
    title: "Safe Delivery & Eco Packaging",
    description: "Zero plastic & tamper proof",
    icon: ParcelBoxIcon
  }
];

// Tripled list for seamless infinite rotation marquee
const ROTATING_FEATURES = [...FEATURES, ...FEATURES, ...FEATURES];

export default function FeatureStrip() {
  return (
    <section className="w-full bg-[#fcfdfc] border-y border-[#e2eae4] py-5 sm:py-6 my-6 overflow-hidden relative">
      <style>{`
        @keyframes marqueeTrack {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333333%); }
        }
        .animate-marquee-strip {
          display: flex;
          width: max-content;
          animation: marqueeTrack 32s linear infinite;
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
            className="flex items-center gap-4 px-8 sm:px-10 border-r border-[#e2eae4]/80 shrink-0"
          >
            {item.icon}
            <div className="text-left">
              <h4 className="text-sm sm:text-base font-semibold text-[#1e2521] leading-snug whitespace-nowrap">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#5c6b62] leading-snug mt-0.5 whitespace-nowrap font-normal">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
