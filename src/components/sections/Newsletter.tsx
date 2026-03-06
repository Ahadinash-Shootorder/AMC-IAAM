"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  return (
    <section className="w-full bg-[#F3F6FF] px-4 sm:px-8 lg:px-[60px] py-[45px] flex flex-col items-center gap-[52px]">
      <div className="flex flex-col items-center gap-2 text-center">
        <h2
          className="text-[#474555] text-3xl sm:text-4xl"
          style={{ fontFamily: "'PT Sans', sans-serif" }}
        >
          Stay Informed on IAAM Assemblies
        </h2>
        <p
          className="text-[#474555] text-base sm:text-lg max-w-2xl"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          Receive official updated on upcoming assemblies, Scientific programs
          and Global initiatives
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full max-w-xl">
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 h-[47px] px-4 bg-white border border-[#D9D9D9] rounded-[1px] text-base text-[#474555] placeholder-[rgba(0,0,0,0.20)] outline-none focus:border-[#193590] transition-colors"
        />
        <button className="bg-[#193590] text-white text-lg px-3 py-[9px] rounded-[3px] hover:bg-[#1C3E9C] transition-colors whitespace-nowrap">
          Subscribe
        </button>
      </div>
    </section>
  );
}
