"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layers, Bell, Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  const platforms = [
    { name: "Twitch", logo: "/logos/twitch.svg" },
    { name: "YouTube", logo: "/logos/youtube.svg" },
    { name: "TikTok", logo: "/logos/tiktok.svg" },
    { name: "Bilibili", logo: "/logos/bilibili.svg" },
    { name: "Douyu", logo: "/logos/douyu.svg" },
    { name: "Huya", logo: "/logos/huya2.svg" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Duna-inspired */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        {/* Background Image */}
        <Image
          src="/hero-bg.jpg"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/10 dark:bg-background/40" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl font-normal tracking-tight text-foreground sm:text-7xl"
            >
              The new standard in streaming
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="mt-8 text-lg leading-relaxed text-muted-foreground"
            >
              Meet the unified platform that brings together Twitch, Douyu,
              Huya, and TikTok streams — so you never miss a moment from your
              favorite creators.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mt-12"
            >
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/register">Get started</Link>
              </Button>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="mt-12 text-sm font-medium text-muted-foreground"
            >
              Built for viewers who follow creators across platforms
            </motion.p>
          </div>
        </div>
      </section>

      {/* Platform Carousel - Duna-inspired */}
      <section className="bg-background py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-sm font-medium text-muted-foreground"
          >
            Built for viewers where streaming matters
          </motion.p>

          <div className="mt-16 flex relative overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-background before:to-transparent before:content-[''] after:absolute after:right-0 after:top-0 after:h-full after:w-20 after:bg-gradient-to-l after:from-background after:to-transparent after:content-['']">
            <motion.div
              transition={{ duration: 30, ease: "linear", repeat: Infinity }}
              initial={{ translateX: 0 }}
              animate={{ translateX: "-50%" }}
              className="flex flex-none gap-16 pr-16"
            >
              {[...new Array(2)].fill(0).map((_, index) => (
                <React.Fragment key={index}>
                  {[...platforms, ...platforms].map((platform, idx) => (
                    <Image
                      key={platform.name + idx}
                      src={platform.logo}
                      alt={platform.name}
                      width={120}
                      height={40}
                      className="h-10 w-24 flex-none object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                    />
                  ))}
                </React.Fragment>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section - Duna-inspired */}
      <section className="border-t border-border bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Stats */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 mb-16">
            {[
              { value: "6+", label: "Platforms unified" },
              { value: "100%", label: "Real-time sync" },
              { value: "∞", label: "Streams available" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-normal tracking-tight text-foreground">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center mb-16"
          >
            <h2 className="text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              Designed for viewers. Built to scale.
            </h2>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "Unified experience",
                description:
                  "Fusion UI's platform brings all your favorite streams together. Optimized to eliminate platform switching and deliver seamless viewing.",
              },
              {
                icon: Bell,
                title: "Never miss a stream",
                description:
                  "Real-time notifications keep you connected — enabling instant alerts when your favorite creators go live.",
              },
              {
                icon: Sparkles,
                title: "Discover content",
                description:
                  "Find new streamers across platforms with AI-powered recommendations tailored to your interests.",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <feature.icon className="h-8 w-8 text-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Duna-inspired */}
      <section className="border-t border-border bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center mb-16"
          >
            <h2 className="text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              Loved by viewers
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Join thousands of viewers who have unified their streaming
              experience across platforms.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                quote:
                  "No more switching between apps. I can finally watch all my favorite streamers in one place.",
                author: "Alex Chen",
                role: "Gaming Enthusiast",
                platform: "Watches Twitch & Douyu",
                span: "lg:col-span-1",
                hasIcon: true,
              },
              {
                quote:
                  "The notification system is incredible. I never miss when my favorite creators go live.",
                author: "Sarah Kim",
                role: "Content Consumer",
                platform: "Follows 20+ creators",
                span: "lg:col-span-1",
                hasIcon: false,
              },
              {
                quote:
                  "Finally, a platform that understands viewers follow creators, not platforms. The unified experience saves me so much time.",
                author: "Marcus Liu",
                role: "Stream Viewer",
                platform: "Watches Huya & Bilibili",
                span: "lg:col-span-2",
                bgImage: "/testimonial-bg.png",
              },
              {
                quote:
                  "I love being able to discover new streamers across all platforms. The recommendations are spot-on and help me find content I actually enjoy.",
                author: "Emma Zhang",
                role: "Content Explorer",
                platform: "Multi-platform viewer",
                span: "lg:col-span-2",
                bgImage: "/testimonial-bg-2.png",
              },
              {
                quote:
                  "Best streaming experience I've had. Everything I need in one place.",
                author: "James Park",
                role: "Daily Viewer",
                platform: "Watches YouTube & TikTok",
                span: "lg:col-span-1",
                hasIcon: true,
              },
              {
                quote:
                  "The unified dashboard makes it so easy to keep track of all my favorite creators.",
                author: "Lisa Wang",
                role: "Stream Enthusiast",
                platform: "Watches all platforms",
                span: "lg:col-span-1",
                hasIcon: false,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col justify-between rounded-lg border border-border bg-card p-8 overflow-hidden h-[360px] ${testimonial.span}`}
              >
                {testimonial.bgImage && (
                  <>
                    <Image
                      src={testimonial.bgImage}
                      alt=""
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gray-900/20" />
                  </>
                )}
                <div className="relative z-10">
                  <p
                    className={`text-sm leading-relaxed ${testimonial.bgImage ? "text-white" : "text-muted-foreground"}`}
                  >
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-6">
                    <p
                      className={`text-sm font-medium ${testimonial.bgImage ? "text-white" : "text-foreground"}`}
                    >
                      {testimonial.author}
                    </p>
                    <p
                      className={`text-xs ${testimonial.bgImage ? "text-white/80" : "text-muted-foreground"}`}
                    >
                      {testimonial.role} · {testimonial.platform}
                    </p>
                  </div>
                </div>
                {testimonial.hasIcon && (
                  <Sparkles className="absolute bottom-4 right-4 h-6 w-6 text-muted-foreground/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Section - Duna-inspired */}
      <section className="border-t border-border bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-normal tracking-tight text-foreground sm:text-5xl"
            >
              The platform behind every stream
            </motion.h2>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
            {/* Left side - Text */}
            <div className="flex flex-col justify-start">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-lg leading-8 text-muted-foreground"
              >
                At the heart of Fusion UI is a powerful aggregation engine
                connecting viewers to creators across all major streaming
                platforms.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-8"
              >
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full"
                >
                  <Link href="/register">
                    Explore
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            {/* Right side - Diagram */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative flex items-center justify-center"
              style={{ minHeight: "500px" }}
            >
              {/* Top label - Discover */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2">
                <h6 className="text-xl font-medium text-foreground">
                  Discover
                </h6>
              </div>

              {/* Vertical line from top */}
              <div className="absolute left-1/2 top-8 h-16 w-0.5 -translate-x-1/2 bg-border" />

              {/* Left label - Watch */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2">
                <h6 className="text-xl font-medium text-foreground">Watch</h6>
              </div>

              {/* Horizontal line from left */}
              <div className="absolute left-16 top-1/2 h-0.5 w-16 -translate-y-1/2 bg-border" />

              {/* Central concentric rectangles */}
              <div className="relative flex items-center justify-center">
                {/* Outermost ring */}
                <div className="absolute h-80 w-[28rem] rounded-[150px] border border-border/30" />
                {/* Second ring */}
                <div className="absolute h-72 w-96 rounded-[140px] border border-border/40" />
                {/* Third ring */}
                <div className="absolute h-64 w-[22rem] rounded-[130px] border-2 border-border/50" />
                {/* Fourth ring */}
                <div className="absolute h-56 w-80 rounded-[120px] border-2 border-border/60" />
                {/* Inner rectangle with content */}
                <div className="relative flex h-48 w-72 items-center justify-center rounded-[110px] border-4 border-border bg-card overflow-hidden">
                  <motion.div
                    animate={{
                      y: [0, 10, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src="/stream-hub-bg.png"
                      alt=""
                      fill
                      className="object-cover scale-150"
                    />
                  </motion.div>
                  <h3 className="relative z-10 text-center text-2xl font-medium text-white">
                    Stream Hub
                  </h3>
                </div>
              </div>

              {/* Horizontal line to right */}
              <div className="absolute right-16 top-1/2 h-0.5 w-16 -translate-y-1/2 bg-border" />

              {/* Right label - Notify */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2">
                <h6 className="text-xl font-medium text-foreground">Notify</h6>
              </div>

              {/* Vertical line to bottom */}
              <div className="absolute bottom-8 left-1/2 h-16 w-0.5 -translate-x-1/2 bg-border" />

              {/* Bottom label - Track */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                <h6 className="text-xl font-medium text-foreground">Track</h6>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section - Duna-inspired */}
      <section className="border-t border-border bg-muted/30 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              Ready to get started?
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Join thousands of viewers who have unified their streaming
              experience.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10"
            >
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/register">Get started</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="relative overflow-hidden"
        style={{ backgroundColor: "rgb(70, 131, 140)" }}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image src="/footer-bg.png" alt="" fill className="object-cover" />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-48 lg:px-8">
          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 mb-16">
            {/* Features */}
            <div>
              <h3 className="text-sm font-medium text-white mb-4">Features</h3>
              <ul className="space-y-3">
                {["Discover", "Watch", "Notify", "Track"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/90 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platforms */}
            <div>
              <h3 className="text-sm font-medium text-white mb-4">Platforms</h3>
              <ul className="space-y-3">
                {["Twitch", "YouTube", "Douyu", "Huya", "TikTok"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="text-sm text-white/90 hover:text-white transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Community */}
            <div>
              <h3 className="text-sm font-medium text-white mb-4">Community</h3>
              <ul className="space-y-3">
                {["Viewers", "Creators", "Partners"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/90 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-sm font-medium text-white mb-4">Company</h3>
              <ul className="space-y-3">
                {["About", "Blog", "Careers"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/90 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-medium text-white mb-4">Resources</h3>
              <ul className="space-y-3">
                {["Help Center", "API Docs", "Status"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/90 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
            <span>© Fusion UI 2026</span>
            <Link href="#" className="hover:text-white/90 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white/90 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
