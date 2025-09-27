"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchool = [
  {
    title: "Live Composition Sync",
    description:
      "Witness your creative score evolve in real time. Whether you're arranging a melody or refining lyrics, our system ensures every change is instantly visible—eliminating the dissonance of outdated drafts and keeping your creative rhythm intact.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white">
        Live Composition Sync
      </div>
    ),
  },
  {
    title: "Score Preservation",
    description:
      "Maintain the integrity of your musical vision with intelligent version tracking. Our platform safeguards each iteration of your composition, ensuring that your creative journey remains coherent, traceable, and free from disruptive rewrites.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white">
        Score Preservation
      </div>
    ),
  },
  {
    title: "Creative Cadence",
    description:
      "Never lose your rhythm. Our platform ensures that your musical content flows continuously, even when inspiration wanes. With intuitive tools and seamless updates, you can maintain momentum and keep your creative cadence alive.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Creative Cadence
      </div>
    ),
  },
  {
  title: "Rhythmic Flow",
  description:
    "Let your creative process unfold with the fluidity of a well-paced rhythm. Our platform ensures seamless transitions between ideas, enabling you to compose, refine, and orchestrate your musical vision without missing a beat.",
  content: (
    <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--violet-500),var(--fuchsia-500))] text-white">
      Rhythmic Flow
    </div>
  ),
},
{
  title: "Soundscapes in Sync",
  description:
    "Craft immersive sonic environments with collaborative precision. Whether you're layering harmonies or engineering beats, our tools keep your team synchronized—ensuring every sound aligns perfectly within your shared creative landscape.",
  content: (
    <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--blue-500),var(--indigo-500))] text-white">
      Soundscapes in Sync
    </div>
  ),
}
];

const WhyChooseUs = () => {
  return (
    <div className="w-full py-4">
      <StickyScroll content={musicSchool}/>
    </div>
  )
}

export default WhyChooseUs
