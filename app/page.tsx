"use client";

import { useState, useEffect } from "react";
import {
  Brain,
  Sparkles,
  GraduationCap,
  Trophy,
  Users,
  Globe,
  Code2,
  Bot,
  BookOpen,
  Gamepad2,
  Network,
  Zap,
  Rocket,
  Star,
  ArrowRight,
  ChevronDown,
  Layers,
  Target,
  MessageSquare,
  Shield,
  Palette,
  BarChart3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Tutor Twin",
    description: "Personalized AI that learns your style, pace, and gaps. Talks to you like a real teacher.",
    gradient: "from-purple-500 to-blue-500",
  },
  {
    icon: Network,
    title: "Living Knowledge Graph",
    description: "Every concept mapped and connected. See exactly what you know and what to learn next.",
    gradient: "from-cyan-500 to-teal-500",
  },
  {
    icon: Gamepad2,
    title: "Quantum Gamification",
    description: "Skill trees, guilds, boss battles, and seasonal quests. Learning becomes an RPG adventure.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: BookOpen,
    title: "AI Content Alchemy",
    description: "Upload any PDF, video, or URL. AI instantly creates notes, quizzes, flashcards, and mind maps.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Code2,
    title: "Code Playground",
    description: "Built-in VS Code editor with AI pair programming. Learn to code with a copilot by your side.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Globe,
    title: "3D Immersive Campus",
    description: "Walk through a virtual campus in your browser. Every subject is a building you can explore.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Users,
    title: "Real-Time Study Rooms",
    description: "Collaborate with peers in voice, video, and shared whiteboard sessions. Learn together.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Zap,
    title: "Bio-Adaptive Learning",
    description: "The platform adapts to your energy and focus levels. Hard topics when you're most alert.",
    gradient: "from-yellow-500 to-amber-500",
  },
  {
    icon: Target,
    title: "Agentic Learning Paths",
    description: "\"I want to become a data scientist in 6 months\" — AI builds your entire curriculum.",
    gradient: "from-red-500 to-pink-500",
  },
  {
    icon: MessageSquare,
    title: "Multi-Modal AI",
    description: "Voice conversations, vision AI for screenshots, text-to-speech in 20+ languages.",
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    icon: Star,
    title: "Creator Marketplace",
    description: "Anyone can create and sell courses. AI helps you build them in minutes.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: ShieldCheck,
    title: "Verifiable Credentials",
    description: "Earn NFTs and verifiable credentials for your skills. Share on LinkedIn with one click.",
    gradient: "from-indigo-500 to-violet-500",
  },
];

const stats = [
  { value: "100M+", label: "Knowledge Concepts Mapped" },
  { value: "50+", label: "Languages Supported" },
  { value: "10M+", label: "Active Learners" },
  { value: "99.9%", label: "Uptime Guaranteed" },
];

const howItWorks = [
  {
    step: "01",
    title: "Discover Your Mindscape",
    description: "AI assesses your current knowledge and learning style to build your personal neural map.",
    color: "from-purple-500 to-blue-500",
  },
  {
    step: "02",
    title: "Learn Your Way",
    description: "Follow adaptive paths, join study rooms, battle in quiz arenas, or explore the 3D campus.",
    color: "from-cyan-500 to-teal-500",
  },
  {
    step: "03",
    title: "Watch Yourself Grow",
    description: "See your knowledge graph expand in real-time. Track mastery, XP, and level up your skills.",
    color: "from-amber-500 to-orange-500",
  },
  {
    step: "04",
    title: "Share & Earn",
    description: "Create courses, earn credentials, teach others, and build your reputation in the community.",
    color: "from-green-500 to-emerald-500",
  },
];

export default function Home() {
  return (
    <>
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${6 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: 0.3 + Math.random() * 0.3,
            }}
          />
        ))}
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-purple-500" />
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                MINDSCAPE
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById("cta");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-5 py-2 bg-purple-600 hover:bg-purple-500 rounded-full text-sm font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25"
            >
              Get Early Access
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
        <div className="absolute inset-0 bg-radial-gradient" />

        {/* Animated rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-[600px] h-[600px] rounded-full border border-purple-500/10 animate-spin-slow" />
          <div className="absolute inset-0 w-[450px] h-[450px] rounded-full border border-cyan-500/10 animate-spin-slower" style={{ margin: "75px" }} />
          <div className="absolute inset-0 w-[300px] h-[300px] rounded-full border border-amber-500/10 animate-spin-slow" style={{ margin: "150px" }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 text-sm text-purple-300 mb-8 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            The Future of Learning is Here
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6">
            <span className="text-gradient">The Neural</span>
            <br />
            <span>Learning Universe</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 mb-10 animate-fade-in-up">
            A learning platform so intelligent it feels like it knows you better than you know yourself.
            <br />
            <span className="text-purple-300">Powered by AI. Designed for humans.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
            <button
              onClick={() => {
                const el = document.getElementById("cta");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group px-8 py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-full text-base font-semibold transition-all hover:shadow-lg hover:shadow-purple-500/25 flex items-center gap-2"
            >
              Join the Revolution
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("features");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3.5 rounded-full text-base font-medium border border-zinc-700 hover:border-zinc-500 transition-colors"
            >
              Explore Features
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-5 h-5 text-zinc-500" />
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="text-gradient">Master Anything</span>
            </h2>
            <p className="max-w-2xl mx-auto text-zinc-400 text-lg">
              12 mind-blowing features that make MINDSCAPE the most advanced learning platform ever created.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group relative p-6 rounded-2xl border border-white/5 bg-white/[0.02] card-hover cursor-pointer"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-32 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Your Journey in{" "}
              <span className="text-gradient">4 Simple Steps</span>
            </h2>
            <p className="max-w-xl mx-auto text-zinc-400 text-lg">
              From zero to mastery — MINDSCAPE guides you every step of the way.
            </p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-cyan-500/50 to-transparent hidden md:block" />

            <div className="space-y-16">
              {howItWorks.map((item, i) => (
                <div key={i} className="relative flex items-start gap-8">
                  <div className={`hidden md:flex w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} items-center justify-center font-bold text-lg shrink-0 glow-sm`}>
                    {item.step}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                    <p className="text-zinc-400 leading-relaxed max-w-xl">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="relative py-32 border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex p-4 rounded-full bg-purple-500/10 border border-purple-500/20 mb-8">
            <Rocket className="w-8 h-8 text-purple-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Ready to Expand Your{" "}
            <span className="text-gradient">Mindscape</span>?
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of learners who are already experiencing the future of education.
            <br />
            <span className="text-purple-300">It&apos;s completely free. Forever.</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                window.open("https://github.com/sourav-bwn/mindscape", "_blank");
              }}
              className="group px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-full text-lg font-semibold transition-all hover:shadow-xl hover:shadow-purple-500/25 flex items-center gap-2"
            >
              Get Started Free
              <Rocket className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={() => {
                window.open("https://github.com/sourav-bwn/mindscape", "_blank");
              }}
              className="px-10 py-4 rounded-full text-lg font-medium border border-zinc-700 hover:border-zinc-500 transition-colors"
            >
              View on GitHub
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-500" />
              <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                MINDSCAPE
              </span>
            </div>
            <p className="text-zinc-500 text-sm">
              &copy; {new Date().getFullYear()} MINDSCAPE. The Neural Learning Universe.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
