"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SocialIcons } from "./social-icons";

const quotes = [
  '"The only way to do great work is to love what you do."',
  '"Code is poetry written in logic."',
  '"Innovation distinguishes between a leader and a follower."',
  '"Simplicity is the ultimate sophistication."',
];

export function ProfileSection() {
  const [displayText, setDisplayText] = useState("");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentQuote = quotes[quoteIndex];
    let charIndex = 0;
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      const typeChar = () => {
        if (charIndex <= currentQuote.length) {
          setDisplayText(currentQuote.slice(0, charIndex));
          charIndex++;
          timeout = setTimeout(typeChar, 50);
        } else {
          setTimeout(() => setIsTyping(false), 3000);
        }
      };
      typeChar();
    } else {
      const deleteChar = () => {
        if (charIndex > 0) {
          charIndex--;
          setDisplayText(currentQuote.slice(0, charIndex));
          timeout = setTimeout(deleteChar, 30);
        } else {
          setQuoteIndex((prev) => (prev + 1) % quotes.length);
          setIsTyping(true);
        }
      };
      charIndex = displayText.length;
      deleteChar();
    }

    return () => clearTimeout(timeout);
  }, [quoteIndex, isTyping]);

  return (
    <div className="text-center px-5 mb-5">
      {/* Profile Image */}
      <div className="relative w-[115px] h-[115px] mx-auto mb-6 animate-zoom-bounce">
        {/* Glow Ring */}
        <div
          className="absolute -top-[3px] -left-[3px] -right-[3px] -bottom-[3px] rounded-full p-[3px] z-[1] animate-glow-ring"
          style={{
            background: "linear-gradient(135deg, #ff1744, #ff5252, #ff1744)",
          }}
        />
        <Image
          src="https://imgur.com/5e5eBdd.jpg"
          alt="Profile Picture"
          fill
          className="rounded-full object-cover relative z-[2] border-4 border-[var(--background)]"
          style={{ boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)" }}
        />
      </div>

      {/* Name with Verified Badge */}
      <h1 className="text-[27px] font-bold text-[var(--foreground)] mb-2.5 tracking-tight animate-slide-right flex items-center justify-center gap-2">
        Siegfried Sama
        <span
          className="w-[18px] h-[18px] bg-[#1877f2] rounded-full inline-flex items-center justify-center flex-shrink-0 animate-badge-pop"
          style={{ boxShadow: "0 2px 8px rgba(24, 119, 242, 0.3)" }}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full" fill="white">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
          </svg>
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-[10px] text-[var(--muted)] mb-2.5 font-bold uppercase tracking-[1.5px] animate-subtitle">
        developer
      </p>

      {/* Quote with typing effect */}
      <p className="text-[9px] mb-9 font-medium animate-fade-up min-h-[40px] flex items-center justify-center tracking-wide text-[var(--muted)]">
        <span>{displayText}</span>
        <span className="inline-block w-0.5 h-[11px] bg-current ml-1 animate-typing-cursor opacity-80" />
      </p>

      <SocialIcons />
    </div>
  );
}
