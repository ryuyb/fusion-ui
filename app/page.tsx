"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Home() {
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

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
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

      {/* Stats/Features Grid - Duna-inspired minimal cards */}
      <section className="border-t border-border bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Platforms", value: "4+" },
              { label: "Unified Experience", value: "100%" },
              { label: "Live Notifications", value: "Real-time" },
              { label: "Content Discovery", value: "AI-Powered" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background p-8 sm:p-10"
              >
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="mt-2 text-3xl font-light tracking-tight text-foreground">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Feature Section - Duna-inspired contrast */}
      <section className="bg-foreground py-24 text-background dark:bg-background dark:text-foreground sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-4xl font-light tracking-tight sm:text-5xl">
              Everything in one place
            </h2>
            <p className="mt-6 text-lg leading-8 opacity-80">
              A unified streaming experience designed for the modern viewer
            </p>
          </motion.div>

          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Unified Viewing",
                  description: "Watch streams from all platforms in one interface",
                  icon: "M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504 1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125Z"
                },
                {
                  title: "Live Notifications",
                  description: "Get instant alerts when streamers go live",
                  icon: "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                },
                {
                  title: "Content Discovery",
                  description: "Discover new streamers with AI recommendations",
                  icon: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="rounded-lg border border-background/10 bg-background/5 p-8 backdrop-blur-sm dark:border-foreground/10 dark:bg-foreground/5"
                >
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-background/10 dark:bg-foreground/10">
                    <svg className="size-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <title>{feature.title}</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-80">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Circular/Radial Section - Duna-inspired geometric */}
      <section className="relative overflow-hidden bg-background py-24 sm:py-32">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-[600px] rounded-full border border-border/50" />
          <div className="absolute size-[400px] rounded-full border border-border/30" />
          <div className="absolute size-[200px] rounded-full border border-border/20" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-4xl font-light tracking-tight text-foreground sm:text-5xl">
              Built for creators
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Supporting streamers across Twitch, Douyu, Huya, and TikTok
            </p>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
              {["Twitch", "Douyu", "Huya", "TikTok"].map((platform, index) => (
                <motion.div
                  key={platform}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-xl font-light text-muted-foreground transition-colors hover:text-foreground"
                >
                  {platform}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-4xl font-light tracking-tight text-foreground sm:text-5xl">
              Ready to get started?
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Join thousands of viewers who have simplified their streaming experience
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10"
            >
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/register">Create Account</Link>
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
