"use client";
import { useState } from "react";

interface Props {
  title?: string;
  description?: string;
  buttonText?: string;
}

export default function Newsletter({
  title,
  description,
  buttonText = "Subscribe"
}: Props) {
  const [email, setEmail] = useState("");
  if (!title) return null;

  return (
    <section className="w-full bg-[#F3F6FF] px-4 sm:px-8 lg:px-[60px] py-[45px] flex flex-col items-center gap-[52px]">
      <div className="flex flex-col items-center gap-2 text-center">
        <h2
          className="text-[#474555] text-3xl sm:text-4xl"
          style={{ fontFamily: "'PT Sans', sans-serif" }}
        >
          {title}
        </h2>
        <p
          className="text-[#474555] text-base sm:text-lg max-w-2xl whitespace-pre-line"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {description}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 sm:gap-6 w-full max-w-xl">
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-[56px] px-5 bg-white border border-[#D9D9D9] rounded-[4px] text-base text-[#474555] placeholder-[rgba(0,0,0,0.4)] outline-none focus:border-[#193590] transition-colors sm:w-auto sm:flex-1 sm:h-[47px] sm:px-4 sm:rounded-[1px] sm:border sm:border-[#D9D9D9]"
        />
        <button className="h-[56px] sm:h-[47px] bg-[#193590] text-white text-lg px-3 py-2 sm:py-[9px] rounded-[4px] sm:rounded-[3px] hover:bg-[#1C3E9C] transition-colors whitespace-nowrap font-bold sm:font-normal">
          {buttonText}
        </button>
      </div>
    </section>
  );
}
