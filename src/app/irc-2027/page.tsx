"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Wrench,
  Code2,
  Activity,
  Map,
  Shield,
  Zap,
  ChevronRight,
  FileText,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* CONTENT — edit text and lists here, not in the layout below          */
/* ------------------------------------------------------------------ */

type Subsystem = {
  id: string;
  title: string;
  icon: ReactNode;
  accent: string; // Tailwind text color classes for light + dark
  tint: string; // background tint classes for light + dark
  content: string;
  specs: string[];
};

const subsystems: Subsystem[] = [
  {
    id: "mechanical",
    title: "Mechanical & Mobility",
    icon: <Wrench className="h-5 w-5" />,
    accent: "text-blue-600 dark:text-blue-400",
    tint: "bg-blue-50 dark:bg-blue-900/20",
    content:
      "Our custom rocker-bogie suspension is built for traction over uneven terrain. The robotic manipulator arm has 6 degrees of freedom and is designed to handle payloads with fine positioning accuracy.",
    specs: [
      "Rocker-bogie suspension",
      "6-DoF robotic arm",
      "Custom 3D-printed wheels",
      "Carbon-fiber connector frame",
      "Differential bar mechanism",
      "High-torque planetary gears",
    ],
  },
  {
    id: "electronics",
    title: "Electronics & Power",
    icon: <Zap className="h-5 w-5" />,
    accent: "text-amber-600 dark:text-amber-400",
    tint: "bg-amber-50 dark:bg-amber-900/20",
    content:
      "Powered by a 6S LiPo battery system. Custom PCBs and a power distribution board handle current monitoring and fault protection, with hardware kill-switches for safe operation.",
    specs: [
      "Custom power distribution",
      "Custom PCBs",
      "Active current monitoring",
      "Redundant communication link",
      "Thermal management sensors",
      "Emergency hardware kill-switches",
    ],
  },
  {
    id: "software",
    title: "Software & Autonomy",
    icon: <Code2 className="h-5 w-5" />,
    accent: "text-purple-600 dark:text-purple-400",
    tint: "bg-purple-50 dark:bg-purple-900/20",
    content:
      "Built on ROS 2 Humble. The autonomy stack combines depth cameras, GPS localization, and stereo vision for obstacle avoidance and path planning.",
    specs: [
      "ROS 2 Humble architecture",
      "GPS-based localization",
      "Stereo vision mapping",
      "Computer vision tag detection",
      "A* path planning",
      "Low-latency telemetry",
    ],
  },
  {
    id: "science",
    title: "Science & Biology",
    icon: <Activity className="h-5 w-5" />,
    accent: "text-emerald-600 dark:text-emerald-400",
    tint: "bg-emerald-50 dark:bg-emerald-900/20",
    content:
      "An onboard spectrometer and chemical assay setup for on-site sample analysis. The soil retrieval system is sterilized to prevent contamination of samples.",
    specs: [
      "Onboard Raman spectrometer",
      "Chemical assay analysis",
      "UV-C sterilized retrieval mechanism",
      "In-situ soil moisture and pH",
      "Microscopic imaging camera",
      "Sealed environmental enclosure",
    ],
  },
];

const missions = [
  {
    title: "Astrobiology Expedition",
    desc: "Serving as a mobile science lab to collect subsurface soil, run onboard chemical assays, and cache sterilized samples.",
    icon: <Activity className="h-6 w-6" />,
  },
  {
    title: "Autonomous Delivery",
    desc: "Teleoperated reconnaissance to locate objects across the course, followed by fully autonomous navigation and payload pick-up.",
    icon: <Map className="h-6 w-6" />,
  },
  {
    title: "Instrument Deployment",
    desc: "Precise 6-DoF manipulation on a mock panel: turning knobs, operating joysticks, typing, and connecting plugs.",
    icon: <Wrench className="h-6 w-6" />,
  },
  {
    title: "Project Management",
    desc: "System engineering through technical reviews, sponsorship planning, and a public rover exhibition.",
    icon: <Shield className="h-6 w-6" />,
  },
];

// Hero photo: put the file at /public/rover_photo.png. Until it exists the hero shows a placeholder.
const HERO_PHOTO = "/rover_photo.png";
const ROVER_GALLERY: { src: string; alt: string }[] = [
  // { src: "/rover/side.jpg", alt: "ARC rover, side view" },
];

const roverHighlights = [
  "6-DoF Robotic Arm",
  "Rocker-Bogie Suspension",
  "ROS 2 Humble",
  "GPS Localization",
];

type Person = { name: string; role?: string; image?: string };

const teamCaptain: Person[] = [{ name: "Prateek", role: "Team Captain", image: "/IRC_Team/Prateek.jpg" }];

const subCaptains: Person[] = [
  { name: "Jayant", role: "Software", image: "/IRC_Team/Jayant.jpg" },
  { name: "Arjun Kori", role: "Chassis & Assembly", image: "/IRC_Team/Arjun_Kori.jpg" },
  { name: "Sarwesh", role: "Electronics", image: "/IRC_Team/Sarwesh.jpg" },
  { name: "Konark", role: "Arm & Gripper", image: "/IRC_Team/Konark.jpg" },
  { name: "Tanmay", role: "AbEx", image: "/IRC_Team/Tanmay.jpg" },
];

const teamMembers: Person[] = [
  { name: "Aryan", image: "/IRC_Team/Aryan.jpg" },
  { name: "Utkarsh", image: "/IRC_Team/Utkarsh.jpg" },
  { name: "Yashwant", image: "/IRC_Team/Yashwant.jpg" },
  { name: "Ayush", image: "/IRC_Team/Ayush_Tiwari.jpg" },
  { name: "Saanvi", image: "/IRC_Team/Saanvi.jpg" },
  { name: "Priyanka", image: "/IRC_Team/Priyanka.jpg" },
  { name: "Niharika", image: "/IRC_Team/Niharika.jpg" },
  { name: "Atharv", image: "/IRC_Team/Atharv.jpg" },
  { name: "Nishant", image: "/IRC_Team/Nishant.jpg" },
  { name: "Puspa", image: "/IRC_Team/Puspa.jpg" },
  { name: "Manish", image: "/IRC_Team/Manish.jpg" },
  { name: "Durgesh", image: "/IRC_Team/Durgesh.jpg" },
  { name: "Om", image: "/IRC_Team/Om.jpg" },
];

const managementLeads: Person[] = [
  { name: "Anurag", image: "/IRC_Team/Anurag.jpg" },
  { name: "Rudraksh", image: "/IRC_Team/Rudraksh.jpg" },
  { name: "Harsh", image: "/IRC_Team/Harsh.jpg" },
  { name: "Vishnu", image: "/IRC_Team/Vishnu.jpg" },
];

const supporters = [
  { name: "Science and Technology Council IITK", logo: "/sponsors/snt-iitk.png" },
  { name: "Dwart Industries", logo: "/sponsors/dwart-industries.png" },
  { name: "SST Lasertek", logo: "/sponsors/sst-lasertek.jpg" },
  { name: "Bearing House", logo: "/sponsors/bearing-house.jpg" },
];

/* ------------------------------------------------------------------ */
/* UI PARTS                                                            */
/* ------------------------------------------------------------------ */

function SectionHeading({ children, sub, id }: { children: ReactNode; sub?: string; id?: string }) {
  return (
    <div id={id} className="mb-10 scroll-mt-24 text-center">
      <div className="flex items-center justify-center gap-4">
        <div className="h-px w-12 bg-blue-500/30" />
        <h2 className="text-2xl font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200">
          {children}
        </h2>
        <div className="h-px w-12 bg-blue-500/30" />
      </div>
      {sub && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-400">{sub}</p>
      )}
    </div>
  );
}

function PersonCard({ person }: { person: Person }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-blue-400/60 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl font-bold text-slate-300 dark:text-slate-600">
            {person.name.charAt(0)}
          </span>
        </div>
        {person.image && (
          <Image
            src={person.image}
            alt={person.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-grow flex-col items-center gap-1 p-4 text-center">
        <h3 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
          {person.name}
        </h3>
        {person.role && (
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{person.role}</p>
        )}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function IRC2027Page() {
  const [activeTab, setActiveTab] = useState(subsystems[0].id);
  const active = subsystems.find((s) => s.id === activeTab) ?? subsystems[0];

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-300">
      {/* soft background glow */}
      <div className="pointer-events-none absolute left-[-10%] top-[-20%] h-[600px] w-[600px] rounded-full bg-blue-500/5 blur-[120px] dark:bg-blue-600/10" />

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* 1. HERO */}
        <section id="hero" className="mb-28 pt-4">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="mb-6 inline-block rounded-full border border-blue-200 bg-blue-100 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-blue-600 shadow-sm dark:border-blue-500/30 dark:bg-blue-900/30 dark:text-blue-400">
                Participating Team
              </span>
              <h1 className="mb-6 text-5xl font-black leading-none tracking-tight text-slate-900 dark:text-white md:text-7xl">
                Mission <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-300">
                  IRC 2027
                </span>
              </h1>
              <p className="mb-8 max-w-xl text-lg font-medium leading-relaxed text-slate-600 dark:text-slate-400 md:text-xl">
                Designing an autonomous rover for planetary exploration, built to tackle rough
                terrain and complete science and manipulation tasks on the course.
              </p>

              <div className="mb-10 flex flex-wrap gap-2">
                {roverHighlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#personnel"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
                >
                  <Users className="h-5 w-5" /> Meet the Team
                </a>
                <a
                  href="/rover-documentation.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <FileText className="h-5 w-5" /> Rover Documentation
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-blue-600/20 to-purple-600/20 blur-3xl" />
              <div className="group relative aspect-[2/3] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
                <Image
                  src={HERO_PHOTO}
                  alt="ARC Rover"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 448px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-6 pt-20">
                  <h3 className="text-xl font-bold text-white">ARC Rover</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-blue-400">
                    Official Competition Platform
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. MISSION PARAMETERS */}
        <section id="parameters" className="mb-28">
          <SectionHeading sub="The rover's target tasks, one by one.">Mission Parameters</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {missions.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/30 dark:shadow-lg dark:hover:border-slate-700 dark:hover:bg-slate-800/50"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-500 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:border-blue-500/30 dark:group-hover:bg-blue-900/20 dark:group-hover:text-blue-400">
                  {m.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-800 dark:text-slate-100">{m.title}</h3>
                <p className="font-medium leading-relaxed text-slate-600 dark:text-slate-400">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. SYSTEM ARCHITECTURE */}
        <section id="architecture" className="relative mb-28">
          <SectionHeading sub="A modular, ruggedized platform combining mechanical resilience with onboard autonomy.">
            System Architecture
          </SectionHeading>

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:gap-12">
            {/* tab buttons */}
            <div className="flex w-full flex-col gap-2 lg:w-1/3">
              {subsystems.map((sub) => {
                const isActive = sub.id === activeTab;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setActiveTab(sub.id)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-center gap-4 rounded-2xl border px-6 py-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-blue-500 bg-white shadow-md dark:border-blue-500/50 dark:bg-slate-900 dark:shadow-lg"
                        : "border-slate-200 bg-white/50 hover:bg-slate-100 dark:border-slate-800/50 dark:bg-slate-900/30 dark:hover:bg-slate-800/80"
                    }`}
                  >
                    <div
                      className={`rounded-xl p-3 transition-colors ${
                        isActive
                          ? `${sub.tint} ${sub.accent}`
                          : "bg-slate-200 text-slate-400 group-hover:text-slate-600 dark:bg-slate-800 dark:text-slate-500 dark:group-hover:text-slate-300"
                      }`}
                    >
                      {sub.icon}
                    </div>
                    <span
                      className={`text-lg font-bold tracking-wide ${
                        isActive
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200"
                      }`}
                    >
                      {sub.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* detail panel */}
            <div className="w-full lg:w-2/3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-10 dark:border-slate-800 dark:bg-slate-900/50 dark:shadow-xl"
                >
                  <div className="relative z-10">
                    <div className="mb-8 flex items-center gap-5">
                      <div className={`rounded-2xl p-4 shadow-inner ${active.tint} ${active.accent}`}>{active.icon}</div>
                      <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                        {active.title}
                      </h3>
                    </div>

                    <p className="mb-10 text-lg font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                      {active.content}
                    </p>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8 dark:border-slate-800/50 dark:bg-slate-950/50">
                      <h4 className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        <Activity className="h-4 w-4" /> Technical Focus
                      </h4>
                      <ul className="grid gap-4 sm:grid-cols-2">
                        {active.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/40"
                          >
                            <ChevronRight className={`mt-0.5 h-5 w-5 shrink-0 ${active.accent}`} />
                            <span className="font-semibold leading-tight text-slate-700 dark:text-slate-300">
                              {spec}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 3b. ROVER GALLERY (appears once photos are added to ROVER_GALLERY) */}
        {ROVER_GALLERY.length > 0 && (
          <section id="gallery" className="mb-28">
            <SectionHeading sub="The rover, built and tested by the team.">Rover Gallery</SectionHeading>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ROVER_GALLERY.map((ph) => (
                <div
                  key={ph.src}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mb-24">
          <SectionHeading>Management Leads</SectionHeading>
          <PersonGrid people={managementLeads} cols="lg:grid-cols-4" />
        </section>

        {/* 4. TEAM */}
        <section id="personnel" className="mb-24 scroll-mt-24">
          <SectionHeading>Team Captain</SectionHeading>
          <div className="mx-auto max-w-[280px]">
            {teamCaptain.map((p) => (
              <PersonCard key={p.name} person={p} />
            ))}
          </div>
        </section>

        <section className="mb-24">
          <SectionHeading>Sub Captains</SectionHeading>
          <PersonGrid people={subCaptains} />
        </section>

        <section className="mb-24">
          <SectionHeading>Team Members</SectionHeading>
          <PersonGrid people={teamMembers} />
        </section>

        {/* 5. SUPPORTERS */}
        <section id="supported-by" className="mb-16">
          <SectionHeading>Supported By</SectionHeading>
          <div className="flex flex-wrap justify-center gap-6">
            {supporters.map((sp) => (
              <div
                key={sp.name}
                className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:w-80 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex h-32 items-center justify-center rounded-xl bg-white p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sp.logo} alt={`${sp.name} logo`} className="max-h-full max-w-full object-contain" />
                </div>
                <p className="mt-4 text-center font-semibold tracking-tight text-slate-800 dark:text-slate-200">
                  {sp.name}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function PersonGrid({ people, cols = "lg:grid-cols-5" }: { people: Person[]; cols?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-5 md:grid-cols-3 ${cols}`}>
      {people.map((p) => (
        <PersonCard key={p.name} person={p} />
      ))}
    </div>
  );
}
