'use client'

import { cn } from "@/utils/cn";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const musicSchoolTestimonials = [
  {
    quote:
      "Joining this music school was a transformative experience. It felt like stepping into a symphony—each lesson, each mentor, perfectly orchestrated to elevate my craft.",
    name: "Aarav Mehta",
    title: "Advanced Piano Student",
  },
  {
    quote:
      "Before enrolling, I struggled to find my rhythm. Now, I not only understand musical theory—I feel it in my bones. The instructors here don’t just teach, they inspire.",
    name: "Ishita Roy",
    title: "Vocal Performance Major",
  },
  {
    quote:
      "The jazz improvisation module unlocked a new dimension in my playing. It taught me to listen, respond, and create in real time—like a conversation through sound.",
    name: "Rohan Kapoor",
    title: "Jazz Guitarist",
  },
  {
    quote:
      "From classical composition to modern production, this school bridges tradition and innovation. I’ve learned to write music that resonates both emotionally and technically.",
    name: "Neha Sharma",
    title: "Composition & Theory Scholar",
  },
  {
    quote:
      "Every rehearsal, every critique, every performance—this place shaped me. It’s more than a school; it’s a stage where you discover your voice and learn to own it.",
    name: "Kabir Singh",
    title: "Contemporary Music Graduate",
  },
];

const MusicSchoolTestimonial = () => {
  return (
    <div className="h-[40rem] w-full dark:bg-black dark:bg-grid-white/[0.3] relative flex flex-col items-center justify-center overflow-hidden"> 
    <div 
    className={cn(
          "absolute inset-0",
          "[background-size:20px_20px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}>
      </div>
      <h2 className="text-3xl font-bold text-center mb-8 z-10">Hear our Harmony: Voices of Success </h2>
      <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl">
          <InfiniteMovingCards
            items = {musicSchoolTestimonials}
            direction="right"
            speed="slow"
          />
        </div>
      </div>
    </div>
  )
}

export default MusicSchoolTestimonial
