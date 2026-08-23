"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import {
  ArrowUpRight,
  Sparkles,
  WandSparkles,
  Mail,
  MapPin,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(Observer);

const projects = [
  {
    number: "01",
    title: "SportFlux",
    category: "IoT · Mobile",
    description:
      "A real-time athlete monitoring application connected with EMG sensors and IoT devices.",
    rune: "ᛟ",
  },
  {
    number: "02",
    title: "Microhydro Monitor",
    category: "IoT · React Native",
    description:
      "Mobile monitoring system for microhydro power plants with real-time operational data.",
    rune: "ᛉ",
  },
  {
    number: "03",
    title: "Inventory System",
    category: "Full Stack",
    description:
      "Inventory management platform designed to simplify stock tracking and operational workflows.",
    rune: "ᚦ",
  },
];

const skills = [
  "Next.js",
  "React",
  "Laravel",
  "Flutter",
  "React Native",
  "CodeIgniter",
  "Unity",
];

type Spark = {
  id: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  scale: number;
  drift: number;
  maxOpacity: number;
};

const FloatingSparks = () => {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const generatedSparks = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 4 + 4,
        delay: Math.random() * -5,
        scale: Math.random() * 0.5 + 0.5,
        drift: Math.random() * 10 - 5,
        maxOpacity: Math.random() * 0.8 + 0.2,
      }));
      setSparks(generatedSparks);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (sparks.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute h-0.5 w-0.5 rounded-full bg-violet-300 shadow-[0_0_8px_2px_rgba(167,139,250,0.8)]"
          initial={{
            x: `${spark.x}vw`,
            y: `${spark.y}vh`,
            opacity: 0,
            scale: spark.scale,
          }}
          animate={{
            y: [`${spark.y}vh`, `${spark.y - 20}vh`],
            x: [`${spark.x}vw`, `${spark.x + spark.drift}vw`],
            opacity: [0, spark.maxOpacity, 0],
          }}
          transition={{
            duration: spark.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: spark.delay,
          }}
        />
      ))}
    </div>
  );
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .catch((err) => console.log("Audio blocked:", err));
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    audioRef.current = new Audio("/bird.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".gsap-panel");
      let currentIndex = 0;
      let animating = false;

      gsap.set(sections, {
        yPercent: 100,
        autoAlpha: 0,
        scale: 0.9,
        filter: "blur(10px)",
      });
      gsap.set(sections[0], {
        yPercent: 0,
        autoAlpha: 1,
        scale: 1,
        filter: "blur(0px)",
      });
      gsap.to(".magic-ring", {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".magic-ring-reverse", {
        rotation: -360,
        duration: 45,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".orb-core", {
        scale: 1.1,
        boxShadow: "0 0 120px rgba(139,92,246,0.7)",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      const handleMouseMove = (event: MouseEvent) => {
        if (!orbRef.current) return;
        const x = (event.clientX / window.innerWidth - 0.5) * 40;
        const y = (event.clientY / window.innerHeight - 0.5) * 40;
        gsap.to(orbRef.current, { x, y, duration: 2, ease: "power3.out" });
      };
      window.addEventListener("mousemove", handleMouseMove);

      const introTl = gsap.timeline();
      introTl
        .from(".hero-eyebrow", {
          opacity: 0,
          y: 20,
          duration: 1,
          ease: "power3.out",
        })
        .from(
          ".hero-title-line",
          {
            opacity: 0,
            y: 80,
            rotateX: -60,
            stagger: 0.15,
            duration: 1.5,
            ease: "expo.out",
          },
          "-=0.6",
        )
        .from(
          ".hero-description",
          { opacity: 0, y: 30, duration: 1, ease: "power3.out" },
          "-=1",
        );

      const gotoSection = (index: number, direction: number) => {
        if (animating) return;
        animating = true;

        const current = sections[currentIndex];
        const next = sections[index];

        const tl = gsap.timeline({
          defaults: { duration: 1.2, ease: "power4.inOut" },
          onComplete: () => {
            animating = false;
          },
        });

        gsap.set(next, {
          autoAlpha: 0,
          yPercent: direction === 1 ? 100 : -100,
          scale: 0.85,
          filter: "blur(15px)",
        });

        tl.to(
          current,
          {
            yPercent: direction === 1 ? -100 : 100,
            scale: direction === 1 ? 1.15 : 0.85,
            filter: "blur(15px)",
            autoAlpha: 0,
          },
          0,
        );

        tl.to(
          next,
          {
            yPercent: 0,
            scale: 1,
            filter: "blur(0px)",
            autoAlpha: 1,
          },
          0,
        );

        const reveals = next.querySelectorAll(".section-reveal");
        const cards = next.querySelectorAll(".project-card");
        const skillBadges = next.querySelectorAll(".skill-badge");

        if (reveals.length) {
          tl.fromTo(
            reveals,
            { opacity: 0, y: 40, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
              stagger: 0.1,
            },
            0.5,
          );
        }
        if (cards.length) {
          tl.fromTo(
            cards,
            { opacity: 0, x: 50, scale: 0.9 },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 1,
              ease: "expo.out",
              stagger: 0.1,
            },
            0.6,
          );
        }
        if (skillBadges.length) {
          tl.fromTo(
            skillBadges,
            { opacity: 0, y: 15, scale: 0.8 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              stagger: 0.05,
              ease: "back.out(1.5)",
            },
            0.7,
          );
        }

        currentIndex = index;
      };

      Observer.create({
        target: containerRef.current,
        type: "wheel,touch,pointer",
        wheelSpeed: 1,
        tolerance: 40,
        lockAxis: true,
        preventDefault: true,
        onDown: () => {
          if (currentIndex < sections.length - 1)
            gotoSection(currentIndex + 1, 1);
        },
        onUp: () => {
          if (currentIndex > 0) gotoSection(currentIndex - 1, -1);
        },
      });

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, containerRef);

    return () => {
      ctx.revert();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <main
      ref={containerRef}
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#050308] text-white selection:bg-violet-500/30"
    >
      <FloatingSparks />

      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-violet-900/15 via-[#050308]/60 to-[#050308] opacity-80" />

      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-6 lg:px-10">
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="group flex items-center gap-3"
          >
            <span className="relative flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 text-violet-300 transition-all duration-500 group-hover:border-violet-300 group-hover:bg-violet-400/20 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]">
              <WandSparkles className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </span>
            <span className="text-xs md:text-sm font-medium tracking-[0.25em] text-white/80 transition-all group-hover:text-white">
              NAUFAL
            </span>
          </motion.a>

          <motion.button
            onClick={toggleAudio}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs text-violet-200 backdrop-blur-md transition-all hover:border-violet-300 hover:bg-violet-500/20 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
          >
            {isPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5 md:h-4 md:w-4 animate-pulse text-violet-300" />
                <span>Mantra Active</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/50" />
                <span>Enable Sound</span>
              </>
            )}
          </motion.button>
        </div>
      </header>

      <section className="gsap-panel absolute inset-0 z-10 flex h-dvh w-screen items-center justify-center overflow-hidden">
        <div
          ref={orbRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 md:h-130 md:w-130 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="absolute inset-10 md:inset-20 rounded-full bg-violet-600/15 blur-[60px] md:blur-[90px]" />
          <div className="magic-ring absolute inset-6 md:inset-12 rounded-full border border-violet-300/30 shadow-[0_0_20px_inset_rgba(139,92,246,0.2)]" />
          <div className="magic-ring-reverse absolute inset-10 md:inset-20 rounded-full border border-dashed border-fuchsia-300/20" />
          <div className="absolute inset-16 md:inset-28 rounded-full border border-white/5" />
          <div className="absolute inset-[39%] rounded-full bg-violet-400/30 blur-2xl md:blur-3xl mix-blend-screen" />
          <div className="orb-core absolute inset-[43%] rounded-full border border-violet-100/50 bg-violet-500/30 backdrop-blur-md" />
          <Sparkles className="absolute left-1/2 top-[39%] h-5 w-5 md:h-8 md:w-8 -translate-x-1/2 text-white drop-shadow-[0_0_15px_rgba(255,255,255,1)]" />
        </div>

        <div className="hero-content relative z-10 mx-auto w-full max-w-7xl px-6 text-center lg:px-10">
          <div className="mx-auto flex max-w-5xl flex-col items-center">
            <div className="hero-eyebrow mb-5 md:mb-7 flex items-center gap-2 md:gap-3 text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-300/80">
              <span className="h-px w-6 md:w-10 bg-violet-400/80 shadow-[0_0_10px_rgba(167,139,250,1)]" />
              Full Stack Developer
              <span className="h-px w-6 md:w-10 bg-violet-400/80 shadow-[0_0_10px_rgba(167,139,250,1)]" />
            </div>

            <h1
              className="font-sans text-6xl sm:text-7xl md:text-[clamp(4rem,10vw,10rem)] font-semibold leading-[0.9] tracking-tighter md:tracking-[-0.07em]"
              style={{ perspective: "1000px" }}
            >
              <span className="hero-title-line block">CRAFTING</span>
              <span className="hero-title-line block bg-linear-to-r from-white via-violet-200 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(139,92,246,0.4)]">
                DIGITAL
              </span>
              <span className="hero-title-line block text-white/20">
                MAGIC.
              </span>
            </h1>

            <div className="mt-6 md:mt-10 max-w-sm md:max-w-xl">
              <p className="hero-description text-sm md:text-lg leading-relaxed md:leading-7 text-white/50">
                I build immersive digital experiences where engineering meets
                imagination — from modern web applications to IoT systems and
                interactive technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="gsap-panel absolute inset-0 z-10 flex h-dvh w-screen items-center justify-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="section-reveal max-w-5xl text-center md:text-left">
            <p className="mb-4 md:mb-7 text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-300/60 drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">
              The philosophy
            </p>
            <h2 className="text-3xl font-medium leading-snug tracking-tight text-white/90 md:text-6xl lg:text-7xl">
              Technology is the spell.
              <br className="hidden md:block" />{" "}
              <span className="bg-linear-to-r from-violet-200/50 to-white/20 bg-clip-text text-transparent">
                Imagination is the magic.
              </span>
            </h2>
          </div>
        </div>
      </section>

      <section className="gsap-panel absolute inset-0 z-10 flex h-dvh w-screen flex-col justify-center py-20 md:py-0">
        <div className="mx-auto w-full max-w-7xl md:px-6 lg:px-10">
          <div className="mb-6 md:mb-10 px-6 md:px-0">
            <div className="section-reveal">
              <p className="mb-2 md:mb-4 text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-300/60">
                Selected quests
              </p>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white">
                My work
              </h2>
            </div>
          </div>

          <div className="flex w-full snap-x snap-mandatory overflow-x-auto px-6 pb-6 pt-4 gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 scrollbar-none [-ms-overflow-style:none]">
            {projects.map((project) => (
              <article
                key={project.number}
                className="project-card group relative w-[80vw] sm:w-[320px] md:w-auto shrink-0 snap-center min-h-75 md:min-h-95 overflow-hidden rounded-3xl border border-white/10 bg-white/1.5 p-6 md:p-7 backdrop-blur-md transition-all duration-700 hover:-translate-y-2 hover:border-violet-500/50 hover:bg-white/4 hover:shadow-[0_0_60px_-15px_rgba(139,92,246,0.4)]"
              >
                <div className="absolute inset-0 bg-linear-to-br from-violet-600/0 via-violet-600/0 to-violet-600/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="absolute -right-10 -top-10 md:-right-20 md:-top-20 h-40 w-40 md:h-60 md:w-60 rounded-full bg-violet-500/10 blur-[50px] md:blur-[70px] transition-all duration-700 group-hover:scale-150 group-hover:bg-violet-400/20" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-white/30 transition-colors group-hover:text-white/60">
                    {project.number}
                  </span>
                  <span className="text-3xl md:text-4xl text-violet-300/20 transition-all duration-500 group-hover:scale-110 group-hover:text-violet-200 group-hover:drop-shadow-[0_0_15px_rgba(221,214,254,0.8)]">
                    {project.rune}
                  </span>
                </div>

                <div className="relative z-10 mt-8 md:mt-16">
                  <p className="mb-3 md:mb-4 text-[10px] md:text-xs uppercase tracking-[0.2em] text-violet-300/50 transition-colors group-hover:text-violet-300/80">
                    {project.category}
                  </p>
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight text-white/90 transition-colors group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 md:mt-4 text-xs md:text-sm leading-relaxed md:leading-6 text-white/40 transition-colors group-hover:text-white/60">
                    {project.description}
                  </p>
                </div>

                <div className="absolute bottom-6 left-6 right-6 md:bottom-7 md:left-7 md:right-7 z-10 flex items-center justify-between">
                  <span className="text-[10px] md:text-xs text-white/20 transition-colors group-hover:text-violet-200/80">
                    View artifact
                  </span>
                  <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-500 group-hover:border-violet-400/60 group-hover:bg-violet-500/30 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                    <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4 text-white/50 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-panel absolute inset-0 z-10 flex h-dvh w-screen items-center justify-center">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 md:gap-12 px-6 lg:flex-row lg:gap-20 lg:px-10">
          <div className="section-reveal relative mx-auto w-32 md:w-56 shrink-0 lg:w-80">
            <div
              className="group relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-700 hover:-translate-y-2 md:hover:-translate-y-3 hover:border-violet-400/60 hover:shadow-[0_0_50px_rgba(139,92,246,0.4)]"
              style={{
                WebkitBoxReflect:
                  "below 8px linear-gradient(transparent, transparent 60%, rgba(255,255,255,0.15))",
              }}
            >
              <Image
                src="/foto.jpeg"
                alt="Naufal Husnianto"
                width={400}
                height={500}
                className="h-full w-full object-cover opacity-60 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 translate-x-[-150%] skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-[150%]" />
              <div className="absolute inset-0 rounded-2xl border border-white/10 mix-blend-overlay shadow-[inset_0_0_20px_rgba(255,255,255,0.15)] transition-all duration-700 group-hover:shadow-[inset_0_0_30px_rgba(139,92,246,0.3)]" />
            </div>
          </div>

          <div className="flex-1 text-center lg:text-left">
            <div className="section-reveal mb-6 md:mb-10">
              <p className="mb-3 md:mb-5 text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-300/60 drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">
                About the mage
              </p>
              <p className="text-sm md:text-xl lg:text-3xl leading-relaxed text-white/80">
                I&apos;m Naufal, a developer who enjoys turning complex ideas
                into simple, useful and memorable digital experiences.
              </p>
              <p className="mt-3 md:mt-4 mx-auto lg:mx-0 max-w-2xl text-xs md:text-sm leading-relaxed md:leading-7 text-white/40">
                My journey spans full-stack web development, mobile
                applications, IoT systems, and interactive technologies.
              </p>
            </div>

            <div>
              <div className="section-reveal mb-4 md:mb-6">
                <p className="mb-2 md:mb-3 text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-300/60">
                  Spellbook
                </p>
              </div>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="skill-badge relative cursor-default overflow-hidden rounded-full border border-white/10 bg-white/3 px-4 py-1.5 md:px-6 md:py-2.5 text-[10px] md:text-sm text-white/60 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-white hover:shadow-[0_0_25px_rgba(139,92,246,0.3)]"
                  >
                    <span className="relative z-10">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gsap-panel absolute inset-0 z-10 flex h-dvh w-screen items-center justify-center">
        <div className="absolute left-1/2 top-1/2 h-64 w-64 md:h-125 md:w-125 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-violet-600/15 blur-[100px] md:blur-[150px]" />

        <div className="relative mx-auto w-full max-w-5xl px-6 text-center">
          <div className="section-reveal">
            <p className="mb-4 md:mb-7 text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-300/80 drop-shadow-[0_0_10px_rgba(167,139,250,0.8)]">
              Final spell
            </p>
            <h2 className="text-4xl md:text-7xl lg:text-8xl font-medium leading-none tracking-[-0.04em]">
              Let&apos;s create
              <br />
              <span className="text-white/20 transition-colors duration-700 hover:text-white/40">
                something magical.
              </span>
            </h2>

            <motion.a
              href="mailto:husniantonaufal@gmail.com"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(255,255,255,0.3)",
              }}
              whileTap={{ scale: 0.97 }}
              className="mx-auto mt-8 md:mt-12 flex w-fit items-center gap-2 md:gap-3 rounded-full bg-white px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-semibold text-black transition-all"
            >
              <Mail className="h-3.5 w-3.5 md:h-4 md:w-4" />
              Get in touch
            </motion.a>

            <div className="mt-12 md:mt-20 flex flex-wrap items-center justify-center gap-6 md:gap-8 text-[10px] md:text-xs text-white/30">
              <span className="flex items-center gap-1.5 md:gap-2">
                <MapPin className="h-3 w-3 md:h-3.5 md:w-3.5" />
                Indonesia
              </span>
              <a
                href="https://github.com/NaufalHusnianto"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-1.5 md:gap-2 transition-colors hover:text-violet-300"
              >
                <WandSparkles className="h-3 w-3 md:h-3.5 md:w-3.5 group-hover:animate-spin" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 z-20 border-t border-white/5 bg-black/20 px-6 py-4 md:py-6 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 md:gap-3 text-center md:text-left text-[9px] md:text-[10px] text-white/30 md:flex-row md:items-center md:justify-between">
            <span>© 2026 Naufal Husnianto</span>
            <span className="tracking-[0.2em] md:tracking-[0.3em]">
              BUILT WITH MAGIC & CODE
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
