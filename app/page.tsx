import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Globe, Linkedin } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function LandingPage() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Header */}
      <header className="absolute top-3 w-full z-20 flex items-center justify-between px-8 py-6">
        <a
          className="text-sm text-white/80 hover:text-white transition cursor-pointer!"
          href="/video.mp4"
        >
          Watch the Video
        </a>

        <Image
          height={250}
          width={250}
          src="/logo.png"
          alt="Interview Prep Logo"
          className="h-25 w-auto opacity-90"
        />

        <a
          href="https://app.interviewprepmate.in/auth/signup"
          className="rounded-full border border-white/30 px-5 cursor-pointer! py-2 text-sm hover:bg-white hover:text-black transition"
        >
          Sign Up
        </a>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex h-full flex-col items-center mt-5 justify-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Re‑inventing Interview Prep
        </h1>
        <p className="mt-4 max-w-xl text-white/70 text-base md:text-lg">
          Practice interviews that think, adapt, and push you like a real panel.
        </p>
        <a
          href="https://app.interviewprepmate.in/auth/signup"
          className="mt-8 cursor-pointer! inline-block rounded-full bg-white px-8 py-3 text-sm font-medium text-black hover:bg-white/90 transition"
        >
          Try Now
        </a>
      </main>
      <div className="absolute bottom-10 left-10 z-20">
        <Tooltip>
          <TooltipTrigger asChild>
            <Image
              height={50}
              width={50}
              alt="Vihaan"
              src="/vihaan.jpeg"
              className="h-12 w-12 rounded-full border border-white/30 cursor-pointer transition-transform duration-300 hover:scale-110"
            />
          </TooltipTrigger>

          <TooltipContent
            side="top"
            className="rounded-xl px-4 py-3 bg-black/90 text-white border border-white/20 backdrop-blur-md shadow-xl data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in data-[state=delayed-open]:zoom-in-95"
          >
            <div className="flex items-center gap-3">
              <Image
                height={50}
                width={50}
                alt="vihaan"
                src="/vihaan.jpeg"
                className="h-10 w-10 rounded-full"
              />
              <div>
                <p className="font-medium leading-none">Vihaan Verma</p>
                <div className="flex gap-3 mt-2">
                  <a
                    href="https://www.linkedin.com/in/vihaan-verma-73334a21a/"
                    target="_blank"
                    className="opacity-70 hover:opacity-100 transition"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="https://vihaanv.in/"
                    target="_blank"
                    className="opacity-70 hover:opacity-100 transition"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="absolute bottom-10 left-28 z-20">
        <Tooltip>
          <TooltipTrigger asChild>
            <Image
              height={50}
              width={50}
              alt="arnav jain"
              src="/arnav.jpg"
              className="h-12 w-12 rounded-full border border-white/30 cursor-pointer transition-transform duration-300 hover:scale-110"
            />
          </TooltipTrigger>

          <TooltipContent
            side="top"
            className="rounded-xl px-4 py-3 bg-black/90 text-white border border-white/20 backdrop-blur-md shadow-xl data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in data-[state=delayed-open]:zoom-in-95"
          >
            <div className="flex items-center gap-3">
              <Image
                height={50}
                width={50}
                alt="arnav"
                src="/arnav.jpg"
                className="h-10 w-10 rounded-full"
              />
              <div>
                <p className="font-medium leading-none">Arnav Jain</p>
                <div className="flex gap-3 mt-2">
                  <a
                    href="https://www.linkedin.com/in/arnav-jain-696a38268/"
                    target="_blank"
                    className="opacity-70 hover:opacity-100 transition"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
