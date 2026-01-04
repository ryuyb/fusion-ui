"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layers, Bell, Sparkles } from "lucide-react";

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
              Meet the unified platform that brings together Twitch, Douyu, Huya, and TikTok streams — so you never miss a moment from your favorite creators.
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
              { value: "∞", label: "Streams available" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-normal tracking-tight text-foreground">{stat.value}</p>
                <p className="mt-3 text-sm font-medium text-muted-foreground">{stat.label}</p>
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
                description: "Fusion UI's platform brings all your favorite streams together. Optimized to eliminate platform switching and deliver seamless viewing."
              },
              {
                icon: Bell,
                title: "Never miss a stream",
                description: "Real-time notifications keep you connected — enabling instant alerts when your favorite creators go live."
              },
              {
                icon: Sparkles,
                title: "Discover content",
                description: "Find new streamers across platforms with AI-powered recommendations tailored to your interests."
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <feature.icon className="h-8 w-8 text-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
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
              Join thousands of viewers who have unified their streaming experience.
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
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © 2024 Fusion UI. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/login" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Sign In
              </Link>
              <Link href="/register" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Register
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}