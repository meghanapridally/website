"use client";
import { motion } from "framer-motion";
import {
  FaHeartbeat,
  FaBrain,
  FaUsers,
  FaVenusMars,
  FaHeart,
} from "react-icons/fa";
import { HoverEffect } from "./components/ui/card-hover-effect";
import { InfiniteMovingCards } from "./components/ui/infinite-moving-cards";

const healthItems = [
  { title: "Physical", icon: <FaHeartbeat size={36} className="text-red-500" /> },
  { title: "Mental", icon: <FaBrain size={36} className="text-blue-500" /> },
  { title: "Social", icon: <FaUsers size={36} className="text-green-500" /> },
  { title: "Reproductive", icon: <FaVenusMars size={36} className="text-pink-500" /> },
  { title: "Sexual", icon: <FaHeart size={36} className="text-purple-500" /> },
];
const keyFeatures = [
  {
    quote: "Quick Assessment – Your mental health, in your words. Quick, private, and tailored.",
    name: "",
    title: "Assessment"
  },
  {
    quote: "Chat Companion – Our colorful caterpillar friend is always here to talk, listen, and guide.",
    name: "",
    title: "Chat Companion"
  },
  {
    quote: "Mood + Journal Log – Reflect, grow, and look back at how far you’ve come.",
    name: "",
    title: "Journal Log"
  },
  {
    quote: "Personal Insights – Get gentle nudges based on patterns in your journey.",
    name: "",
    title: "Insights"
  },
  {
    quote: "Research-Backed – Built in partnership with universities, clinicians, and queer folks like you.",
    name: "",
    title: "Research"
  },
  {
    quote: "Safety Scores – AI + human-reviewed interactions to keep it safe, helpful, and affirming.",
    name: "",
    title: "Safety"
  },
];
export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Hero Banner */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold text-gray-900 leading-tight"
        >
          Care that meets you gently,<br /> right where you are.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg text-gray-600"
        >
        Whether you’re navigating identity, health, or healing — PRIDaLLY offers warmth, wisdom, and safety at every step.
        </motion.p>
        <div className="flex gap-4 mt-6">
          <button className="bg-pink-500 text-white px-6 py-2 rounded-full font-medium">Start Now</button>
          <button className="bg-purple-500 text-white px-6 py-2 rounded-full font-medium">Explore Features</button>
          <button className="bg-blue-500 text-white px-6 py-2 rounded-full font-medium">Meet Our Companion</button>
        </div>
      </section>

      {/* What is PRIDaLLY */}
      <section className="px-6 py-8 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">What Is PRIDaLLY?</h2>
        <p className="text-gray-700">
          PRIDaLLY is your one-stop health and care solution for LGBTQIA+ individuals and their allies. It’s not just an app. It’s a living, breathing support system — powered by science, shaped by community, and designed to help you feel seen, supported, and safe.
        </p>
      </section>

      {/* FiHolistic Icons */}
      <section className="px-4 py-10">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-2xl font-semibold mb-8"
        >
          Five-Dimensional Health
        </motion.h2>
        <HoverEffect items={healthItems} />
      </section>

      {/* Features */}
     <section className=" max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-4">Key Features</h2>
        <div className="rounded-md flex flex-col items-center justify-center relative overflow-hidden">
          <InfiniteMovingCards items={keyFeatures} direction="right" speed="medium" />
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-gray-50 px-6 py-10">
        <h2 className="text-2xl font-semibold text-center mb-4">🧬 What Makes Us Different?</h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto mb-4">
          We’re not here to “fix” you. We’re here to:
        </p>
        <ul className="text-center text-gray-700 space-y-2">
          <li>• Affirm your identity</li>
          <li>• Centre your voice</li>
          <li>• Respect your privacy</li>
          <li>• Deliver care that’s both soft and strong</li>
        </ul>
        <p className="mt-4 text-center text-gray-700">Other apps might help you with one thing. We’re your one-stop health ally.</p>
      </section>



      {/* Real Stories */}
      <section className="px-6 py-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">💬 Real Stories: “Voices of Pride”</h2>
        <blockquote className="text-gray-700 italic max-w-xl mx-auto">“PRIDaLLY helped me track my transition and my mood swings in a way that didn’t feel clinical or cold.”</blockquote>
        <blockquote className="text-gray-700 italic mt-4 max-w-xl mx-auto">“As a parent of a trans kid, I finally feel like I have tools to support them — and learn with them.”</blockquote>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 px-6 py-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">📘 How It Works</h2>
        <ol className="list-decimal list-inside text-gray-700 max-w-xl mx-auto text-left">
          <li>Choose your path: User, Ally, or Provider</li>
          <li>Set your goals (from mental wellness to medical needs)</li>
          <li>Use tools: Assessments, Journals, Forums, Insights</li>
          <li>Grow: Reflect, evolve, and thrive</li>
          <li>Track your growth visually as your caterpillar companion transforms 🌈</li>
        </ol>
      </section>

  

      {/* Footer */}
      <footer className="px-6 py-6 text-center text-gray-400 text-sm border-t">
        © 2025 PRIDaLLY. All rights reserved.
      </footer>
    </main>
  );
}
