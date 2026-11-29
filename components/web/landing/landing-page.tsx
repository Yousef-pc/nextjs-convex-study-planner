"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";

import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Check,
  Languages,
  Sparkles,
  WandSparkles,
  LayoutDashboard,
  Puzzle,
  Settings,
  Store,
  Pencil,
  Plus,
  Search,
  Trash2,
  LogOut,
  Sun,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type Accent = "primary" | "sky" | "violet" | "emerald";

/* One place to control the colour language of the whole page. */
const accentStyles: Record<
  Accent,
  { tile: string; soft: string; solid: string; edge: string; spot: string; hoverEdge: string; text: string }
> = {
  primary: {
    tile: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
    soft: "bg-primary/10 text-primary",
    solid: "bg-primary text-primary-foreground",
    edge: "border-primary/30",
    spot: "bg-primary/15",
    hoverEdge: "hover:border-primary/40",
    text: "text-primary",
  },
  sky: {
    tile: "bg-sky-500/10 text-sky-600 dark:text-sky-400 group-hover:bg-sky-500 group-hover:text-white",
    soft: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    solid: "bg-sky-500 text-white",
    edge: "border-sky-500/30",
    spot: "bg-sky-500/15",
    hoverEdge: "hover:border-sky-500/40",
    text: "text-sky-600 dark:text-sky-400",
  },
  violet: {
    tile: "bg-violet-500/10 text-violet-600 dark:text-violet-400 group-hover:bg-violet-500 group-hover:text-white",
    soft: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    solid: "bg-violet-500 text-white",
    edge: "border-violet-500/30",
    spot: "bg-violet-500/15",
    hoverEdge: "hover:border-violet-500/40",
    text: "text-violet-600 dark:text-violet-400",
  },
  emerald: {
    tile: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white",
    soft: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    solid: "bg-emerald-500 text-white",
    edge: "border-emerald-500/30",
    spot: "bg-emerald-500/15",
    hoverEdge: "hover:border-emerald-500/40",
    text: "text-emerald-600 dark:text-emerald-400",
  },
};

const previewNavigation = [
  { title: "Dashboard", icon: LayoutDashboard, active: true },
  { title: "Marketplace", icon: Store, active: false },
  { title: "Settings", icon: Settings, active: false },
];

type PreviewSubject = {
  name: string;
  status?: "new" | "updated";
};

const previewSubjects: PreviewSubject[] = [
  { name: "Mathematics", status: "updated" },
  { name: "Computer Science", status: "new" },
  { name: "History" },
  { name: "Physics" },
];

const steps = [
  {
    icon: LayoutDashboard,
    accent: "primary" as Accent,
    title: "Set up your subjects",
    description:
      "Create a subject for each class and keep its assignments and study material together.",
  },
  {
    icon: Languages,
    accent: "violet" as Accent,
    title: "Capture what you learn",
    description:
      "Save new words with their meanings and examples, or bring in structured data all at once with Smart Import.",
  },
  {
    icon: Puzzle,
    accent: "emerald" as Accent,
    title: "Shape your workspace",
    description:
      "Switch between plugins from the dashboard and add the tools that fit the way you study.",
  },
];

const faqs = [
  {
    question: "What is StudyPro?",
    answer:
      "StudyPro is a study workspace where you keep your subjects, assignments, and vocabulary organized in one place.",
  },
  {
    question: "Is it free to get started?",
    answer:
      "Yes. You can create an account and start organizing your studies for free.",
  },
  {
    question: "What is the Word Bank?",
    answer:
      "The Word Bank is your personal vocabulary list. You save unfamiliar words with their meanings and example sentences, so the vocabulary you learn stays easy to find.",
  },
  {
    question: "What does Smart Import do?",
    answer:
      "Smart Import lets you add structured study data in bulk instead of entering every item by hand.",
  },
  {
    question: "How do plugins work?",
    answer:
      "Plugins add focused study tools to your dashboard. You pick the plugin you want to work in, such as Study Planner, and extend your workspace as your needs grow.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "StudyPro",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "A study workspace to organize subjects, assignments, and vocabulary in one place.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  Styles (keyframes + the few helpers Tailwind can't express)               */
/* -------------------------------------------------------------------------- */

const css = `
@keyframes sp-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -14px, 0); }
}
@keyframes sp-spin {
  from { transform: rotateX(-24deg) rotateY(0deg); }
  to { transform: rotateX(-24deg) rotateY(360deg); }
}
@keyframes sp-gradient {
  from { background-position: 0% 50%; }
  to { background-position: 100% 50%; }
}
@keyframes sp-enter {
  from { opacity: 0; transform: translate3d(0, 18px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes sp-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

.sp-float { animation: sp-float 6s ease-in-out infinite; }
.sp-spin { animation: sp-spin 18s linear infinite; }
.sp-gradient-text {
  background-size: 200% auto;
  animation: sp-gradient 7s ease-in-out infinite alternate;
}
.sp-enter { animation: sp-enter 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
.sp-pulse { animation: sp-pulse 3s ease-in-out infinite; }

/* Grid lines drawn with a mask so the colour comes from the theme (text-*). */
.sp-grid {
  -webkit-mask-image:
    linear-gradient(to right, #000 1px, transparent 1px),
    linear-gradient(to bottom, #000 1px, transparent 1px);
  mask-image:
    linear-gradient(to right, #000 1px, transparent 1px),
    linear-gradient(to bottom, #000 1px, transparent 1px);
  -webkit-mask-size: 64px 64px;
  mask-size: 64px 64px;
}

/* Page-wide dot texture so no section ever looks like a flat block. */
.sp-dots {
  background-image: radial-gradient(currentColor 1px, transparent 1.5px);
  background-size: 28px 28px;
}

@media (prefers-reduced-motion: reduce) {
  .sp-float,
  .sp-spin,
  .sp-gradient-text,
  .sp-enter,
  .sp-pulse {
    animation: none !important;
  }
}
`;

/* -------------------------------------------------------------------------- */
/*  3D helpers                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Tilts its children in 3D following the mouse. The resting angle gives the
 * block a permanent 3D feel, even on touch devices where there is no hover.
 */
function Tilt({
  children,
  className = "",
  max = 10,
  rest = { x: 0, y: 0 },
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  rest?: { x: number; y: number };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const base = `rotateX(${rest.x}deg) rotateY(${rest.y}deg)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.transform = `rotateX(${rest.x - py * max}deg) rotateY(${
      rest.y + px * max
    }deg)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = base;
  };

  return (
    <div
      className={`[perspective:1500px] ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        ref={ref}
        className="relative transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d]"
        style={{ transform: base }}
      >
        {children}
      </div>
    </div>
  );
}

/** A spinning glass cube. Each face shows one icon. */
function Cube({
  size,
  icons,
  duration = 18,
  reverse = false,
  className = "",
}: {
  size: number;
  icons: LucideIcon[];
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const half = size / 2;

  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{ width: size, height: size, perspective: size * 5 }}
    >
      <div
        className="sp-spin relative size-full [transform-style:preserve-3d]"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {faces.map((transform, i) => {
          const Icon = icons[i % icons.length];

          return (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/25 via-sky-500/10 to-violet-500/20 text-primary shadow-lg shadow-primary/10 backdrop-blur-sm"
              style={{ transform }}
            >
              <Icon
                style={{ width: size * 0.36, height: size * 0.36 }}
                strokeWidth={1.75}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Small glass label that floats in front of the hero preview. */
function FloatChip({
  icon: Icon,
  label,
  className = "",
  z,
  delay = 0,
}: {
  icon: LucideIcon;
  label: string;
  className?: string;
  z: number;
  delay?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute hidden md:block ${className}`}
      style={{ transform: `translateZ(${z}px)` }}
    >
      <div
        className="sp-float flex items-center gap-2.5 rounded-2xl border border-border bg-card/85 px-3.5 py-2.5 text-sm font-semibold shadow-xl shadow-primary/15 backdrop-blur-md"
        style={{ animationDelay: `${delay}s` }}
      >
        <span className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-4" />
        </span>
        {label}
      </div>
    </div>
  );
}

/** Card with a soft spotlight that follows the cursor. */
function SpotlightCard({
  children,
  className = "",
  accent = "primary",
}: {
  children: ReactNode;
  className?: string;
  accent?: Accent;
}) {
  const ref = useRef<HTMLElement>(null);
  const a = accentStyles[accent];

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-colors duration-300 ${a.hoverEdge} sm:p-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${a.spot} opacity-0 transition-opacity duration-300 [mask-image:radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),black,transparent)] group-hover:opacity-100`}
      />
      <div className="relative">{children}</div>
    </article>
  );
}

function FeatureHeading({
  icon: Icon,
  title,
  description,
  accent = "primary",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: Accent;
}) {
  return (
    <>
      <div
        className={`flex size-12 items-center justify-center rounded-2xl transition-colors duration-300 ${accentStyles[accent].tile}`}
      >
        <Icon className="size-6" />
      </div>

      <h3 className="mt-6 text-xl font-bold tracking-tight sm:text-2xl">
        {title}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
        {description}
      </p>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

/** Shared heading style so every section reads the same. */
function SectionHeading({
  title,
  accent,
  description,
  align = "center",
}: {
  title: string;
  accent: string;
  description?: string;
  align?: "center" | "split";
}) {
  const center = align === "center";

  return (
    <div
      className={
        center ? "mx-auto max-w-3xl text-center" : "text-center md:text-left"
      }
    >
      <h2 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
        {title}
        <span className="mt-1 block bg-gradient-to-r from-primary via-sky-500 to-violet-500 bg-clip-text pb-1 text-transparent">
          {accent}
        </span>
      </h2>

      {description && (
        <p
          className={`mt-6 text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9 ${
            center ? "mx-auto max-w-2xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background font-sans antialiased">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Background: glow + 3D perspective floor                            */}
      {/* ------------------------------------------------------------------ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Dot texture across the whole page, faded at the very top and bottom */}
        <div className="sp-dots absolute inset-0 text-foreground/[0.09] [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]" />

        {/* Ambient colour that continues all the way down the page */}
        <div className="absolute left-1/2 top-0 h-[560px] w-full max-w-6xl -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-40 top-[20%] size-[540px] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute -right-40 top-[38%] size-[580px] rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -left-32 top-[58%] size-[540px] rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-32 top-[78%] size-[580px] rounded-full bg-primary/10 blur-3xl" />

        {/* 3D perspective floor behind the hero */}
        <div className="absolute inset-x-0 top-0 h-[900px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_35%,transparent)] [perspective:900px]">
          <div className="sp-grid absolute inset-x-[-60%] top-[300px] h-[1100px] origin-top bg-current text-primary/30 [transform:rotateX(64deg)]" />
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-4 pb-24 pt-16 sm:px-6 md:pt-24 lg:grid-cols-2 lg:gap-10 lg:pb-32 lg:pt-28">
        <div className="max-w-2xl">
          <div
            className="sp-enter mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-sm font-semibold text-primary"
            style={{ animationDelay: "0.05s" }}
          >
            <Sparkles className="size-4" />
            A clearer way to organize your studies
          </div>

          <h1
            className="sp-enter text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.15s" }}
          >
            Make room for learning.
            <span className="sp-gradient-text mt-2 block bg-gradient-to-r from-primary via-sky-500 to-violet-500 bg-clip-text pb-2 text-transparent">
              We&apos;ll help organize the rest.
            </span>
          </h1>

          <p
            className="sp-enter mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
            style={{ animationDelay: "0.3s" }}
          >
            Keep your subjects, assignments, and vocabulary organized in one
            workspace. Spend less time managing your study routine and more
            time making progress.
          </p>

          <div
            className="sp-enter mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "0.45s" }}
          >
            <Link
              href="/auth/sign-up"
              className={buttonVariants({
                size: "lg",
                className:
                  "h-12 rounded-xl px-7 text-base font-semibold shadow-lg shadow-primary/30 transition-transform duration-200 hover:-translate-y-0.5",
              })}
            >
              Get started for free
              <ArrowRight className="ml-1 size-4" />
            </Link>

            <Link
              href="/auth/login"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-12 rounded-xl px-7 text-base font-semibold transition-transform duration-200 hover:-translate-y-0.5",
              })}
            >
              Sign in to your account
            </Link>
          </div>

          <div
            className="sp-enter mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-muted-foreground"
            style={{ animationDelay: "0.6s" }}
          >
            <span className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              Organized workspace
            </span>

            <span className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              Personal vocabulary bank
            </span>

            <span className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              Plugin system
            </span>
          </div>
        </div>

        {/* Dashboard preview inside a 3D scene */}
        <Tilt
          className="relative mx-auto w-full max-w-[650px]"
          rest={{ x: 4, y: -9 }}
          max={9}
        >
          {/* Spinning cubes behind / above the preview */}
          <div
            className="absolute -right-6 -top-14 hidden md:block"
            style={{ transform: "translateZ(130px)" }}
          >
            <Cube
              size={76}
              icons={[BookOpen, Languages, CalendarCheck]}
              duration={16}
            />
          </div>

          <div
            className="absolute -bottom-12 -left-8 hidden md:block"
            style={{ transform: "translateZ(90px)" }}
          >
            <Cube
              size={56}
              icons={[Puzzle, WandSparkles, Sparkles]}
              duration={22}
              reverse
            />
          </div>

          {/* ---------- Dashboard preview (unchanged) ---------- */}
          <div
            role="img"
            aria-label="Illustrative preview of the StudyPro dashboard, including its sidebar, plugin selector, and study subjects"
            className="relative mx-auto w-full max-w-[650px]"
          >
            <div
              aria-hidden="true"
              className="absolute -left-8 top-12 size-36 rounded-full bg-primary/20 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-5 size-40 rounded-full bg-sky-500/10 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/10">
              {/* Browser header */}
              <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                <div className="size-3 rounded-full bg-red-500/80" />
                <div className="size-3 rounded-full bg-yellow-500/80" />
                <div className="size-3 rounded-full bg-green-500/80" />

                <div className="ml-4 flex flex-1 justify-center">
                  <div className="flex w-64 max-w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-green-500" />
                    StudyPro dashboard preview
                  </div>
                </div>
              </div>

              {/* Application layout */}
              <div className="flex min-h-[500px] bg-background sm:min-h-[550px]">
                {/* Sidebar */}
                <aside className="hidden w-48 shrink-0 flex-col border-r border-border bg-muted/20 p-3 md:flex">
                  {/* User profile */}
                  <div className="flex items-center gap-3 overflow-hidden border-b border-border px-2 pb-5 pt-2">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-sky-500 text-sm font-bold text-white">
                      S
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">Student</p>

                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        Personal account
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Application
                    </p>

                    <div className="space-y-1">
                      {previewNavigation.map((item) => {
                        const Icon = item.icon;

                        return (
                          <div
                            key={item.title}
                            className={`flex items-center gap-3 rounded-md px-3 py-2 text-xs font-medium ${
                              item.active
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground"
                            }`}
                          >
                            <Icon className="size-4 shrink-0" />
                            {item.title}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </aside>

                {/* Main application area */}
                <div className="min-w-0 flex-1">
                  {/* Dashboard navbar preview */}
                  <div className="flex h-14 items-center justify-between border-b border-border px-3 sm:px-5">
                    <div className="flex items-center gap-2">
                      <BookOpen className="size-5 text-primary" />

                      <span className="text-sm font-bold">
                        Study<span className="text-primary">Pro</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="hidden items-center gap-1.5 rounded-md bg-primary px-2.5 py-1.5 text-[10px] font-medium text-primary-foreground sm:flex">
                        <LogOut className="size-3" />
                        Logout
                      </div>

                      <div className="flex size-8 items-center justify-center rounded-md border border-border">
                        <Sun className="size-4 text-muted-foreground" />
                      </div>
                    </div>
                  </div>

                  {/* Dashboard content */}
                  <div className="p-3 sm:p-5">
                    {/* Dashboard heading and plugin selector */}
                    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-lg font-bold tracking-tight sm:text-2xl">
                        Dashboard
                      </h2>

                      <div className="flex items-center gap-1.5">
                        <Puzzle className="size-4 text-muted-foreground" />

                        <div className="flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-2 text-[10px] sm:text-xs">
                          Study Planner
                          <ChevronDown className="size-3 text-muted-foreground" />
                        </div>

                        <div className="flex size-8 items-center justify-center rounded-md border border-border">
                          <Pencil className="size-3.5 text-muted-foreground" />
                        </div>
                      </div>
                    </div>

                    {/* Study Planner plugin */}
                    <div>
                      <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                          <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                            My Subjects
                          </h3>

                          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                            Manage your classes and track your study material.
                          </p>
                        </div>

                        <div className="flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground">
                          <Plus className="size-4" />
                          Create Subject
                        </div>
                      </div>

                      {/* Search bar and subject status legend */}
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="relative w-full max-w-sm">
                          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />

                          <div className="flex h-9 items-center rounded-md border border-border bg-background pl-9 pr-3 text-xs text-muted-foreground">
                            Search subjects...
                          </div>
                        </div>

                        <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-green-500" />
                            New
                          </span>

                          <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-blue-500" />
                            Updated
                          </span>
                        </div>
                      </div>

                      {/* Subject cards */}
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {previewSubjects.map((subject) => (
                          <Card
                            key={subject.name}
                            className="group h-full cursor-pointer transition-colors hover:bg-accent/50"
                          >
                            <CardHeader className="flex flex-row items-center justify-between gap-2 py-4">
                              <CardTitle className="flex min-w-0 items-center gap-2 text-xs font-semibold sm:text-sm">
                                {subject.status && (
                                  <span
                                    aria-label={
                                      subject.status === "new"
                                        ? "New subject"
                                        : "Updated subject"
                                    }
                                    title={
                                      subject.status === "new"
                                        ? "New subject"
                                        : "Updated subject"
                                    }
                                    className={`size-2.5 shrink-0 rounded-full ${
                                      subject.status === "new"
                                        ? "bg-green-500"
                                        : "bg-blue-500"
                                    }`}
                                  />
                                )}

                                <span className="truncate">
                                  {subject.name}
                                </span>
                              </CardTitle>

                              <Trash2 className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                            </CardHeader>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-4 flex justify-center">
              <span className="rounded-full border border-border bg-card/80 px-4 py-2 text-xs text-muted-foreground shadow-sm">
                A workspace designed around your studies
              </span>
            </div>
          </div>
          {/* ---------- End of dashboard preview ---------- */}

          {/* Floating chips that pop out of the screen */}
          <FloatChip
            icon={Languages}
            label="Word Bank"
            className="-left-6 top-24"
            z={110}
            delay={0}
          />
          <FloatChip
            icon={WandSparkles}
            label="Smart Import"
            className="-right-3 top-1/2"
            z={140}
            delay={1.2}
          />
          <FloatChip
            icon={Puzzle}
            label="Plugins"
            className="bottom-28 -left-4"
            z={80}
            delay={2.4}
          />
        </Tilt>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Features (bento)                                                   */}
      {/* ------------------------------------------------------------------ */}
      <section id="features" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Everything you study,"
            accent="in one place"
            description="A study workspace built around the everyday tasks of being a student."
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-6">
            {/* Plan your studies */}
            <SpotlightCard className="lg:col-span-4">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div>
                  <FeatureHeading
                    icon={CalendarCheck}
                    title="Plan your studies"
                    description="Organize your subjects and assignments in one place. Keep track of what needs to be done and what is coming next."
                  />
                </div>

                <div className="space-y-2.5">
                  {[
                    { label: "Read chapter 4", subject: "Mathematics", done: true },
                    { label: "Finish lab report", subject: "Physics", done: false },
                    { label: "Review class notes", subject: "History", done: false },
                  ].map((task) => (
                    <div
                      key={task.label}
                      className="flex items-center gap-3 rounded-xl border border-border bg-background/70 px-3.5 py-3"
                    >
                      <span
                        className={`flex size-5 shrink-0 items-center justify-center rounded-md border ${
                          task.done
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border"
                        }`}
                      >
                        {task.done && <Check className="size-3.5" />}
                      </span>

                      <div className="min-w-0">
                        <p
                          className={`truncate text-sm font-semibold ${
                            task.done
                              ? "text-muted-foreground line-through"
                              : ""
                          }`}
                        >
                          {task.label}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {task.subject}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Word Bank */}
            <SpotlightCard className="lg:col-span-2" accent="violet">
              <FeatureHeading
                accent="violet"
                icon={Languages}
                title="Build your Word Bank"
                description="Save unfamiliar words, their meanings, and example sentences. Keep the vocabulary you learn easy to find."
              />

              <div className="mt-6 rounded-2xl border border-border bg-background/70 p-4">
                <p className="text-lg font-bold">ephemeral</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Lasting for a very short time.
                </p>
                <p className="mt-3 border-l-2 border-violet-500/50 pl-3 text-sm italic text-muted-foreground">
                  The morning fog was ephemeral.
                </p>
              </div>
            </SpotlightCard>

            {/* Smart Import */}
            <SpotlightCard className="lg:col-span-2" accent="emerald">
              <FeatureHeading
                accent="emerald"
                icon={WandSparkles}
                title="Use Smart Import"
                description="Import structured study data in bulk instead of adding every item manually."
              />

              <div className="mt-6 rounded-2xl border border-border bg-background/70 p-4 font-mono text-xs leading-6 text-muted-foreground">
                <p>
                  <span className="text-emerald-500">{"{"}</span> &quot;subject&quot;:
                  &quot;History&quot;,
                </p>
                <p className="pl-4">&quot;items&quot;: 24</p>
                <p>
                  <span className="text-emerald-500">{"}"}</span>
                </p>
                <div className="mt-3 flex items-center gap-2 font-sans font-semibold text-foreground">
                  <ArrowRight className="size-3.5 text-emerald-500" />
                  24 items added at once
                </div>
              </div>
            </SpotlightCard>

            {/* Plugins */}
            <SpotlightCard className="lg:col-span-4" accent="sky">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div>
                  <FeatureHeading
                    accent="sky"
                    icon={BookOpen}
                    title="Extend your workspace"
                    description="Use the plugin system to add focused study tools and build a workspace that suits your needs."
                  />
                </div>

                <div className="space-y-2.5">
                  {[
                    { name: "Study Planner", active: true },
                    { name: "Word Bank", active: false },
                  ].map((plugin) => (
                    <div
                      key={plugin.name}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold ${
                        plugin.active
                          ? "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400"
                          : "border-border bg-background/70"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Puzzle className="size-4" />
                        {plugin.name}
                      </span>
                      {plugin.active && <Check className="size-4" />}
                    </div>
                  ))}

                  <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-border px-4 py-3 text-sm font-semibold text-muted-foreground">
                    <Store className="size-4" />
                    Find more in the Marketplace
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* How it works                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section id="how-it-works" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Up and running"
            accent="in three steps"
            description="No complicated setup. Start with one subject and grow from there."
          />

          <ol className="relative mt-16 grid gap-6 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block"
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              const a = accentStyles[step.accent];

              return (
                <li key={step.title} className="relative text-center">
                  <div
                    className={`relative mx-auto flex size-16 items-center justify-center rounded-2xl border bg-card shadow-lg shadow-primary/10 ${a.edge} ${a.text}`}
                  >
                    <Icon className="size-7" />
                    <span
                      className={`absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full text-xs font-bold ${a.solid}`}
                    >
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-muted-foreground sm:text-base">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FAQ                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section id="faq" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Questions," accent="answered" />

          <div className="mt-12 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-border bg-card px-6 py-5 transition-colors open:border-primary/40 open:bg-primary/5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary" />
                </summary>

                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Final call to action                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-4 pb-24 pt-12 sm:px-6 sm:pb-32">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-primary/20 bg-primary/5 px-6 py-16 sm:px-14">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/15 via-violet-500/5 to-sky-500/15"
          />

          <div
            aria-hidden="true"
            className="sp-pulse absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-primary/20 blur-3xl"
          />

          <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="text-center md:text-left">
              <SectionHeading
                align="split"
                title="Make your study routine"
                accent="easier to manage."
                description="Bring your subjects, tasks, and vocabulary together. Start organizing your work with StudyPro."
              />

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                <Link
                  href="/auth/sign-up"
                  className={buttonVariants({
                    size: "lg",
                    className:
                      "h-12 rounded-xl px-7 text-base font-semibold shadow-lg shadow-primary/30 transition-transform duration-200 hover:-translate-y-0.5",
                  })}
                >
                  Create your account
                  <ArrowRight className="ml-1 size-4" />
                </Link>

                <Link
                  href="/auth/login"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "h-12 rounded-xl px-7 text-base font-semibold",
                  })}
                >
                  Sign in
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center py-6">
              <Cube
                size={150}
                icons={[
                  BookOpen,
                  Languages,
                  CalendarCheck,
                  WandSparkles,
                  Puzzle,
                  Sparkles,
                ]}
                duration={24}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}