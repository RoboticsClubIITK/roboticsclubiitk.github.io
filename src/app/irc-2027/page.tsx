"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Wrench, Target, FlaskConical } from "lucide-react";

/* ------------------------------------------------------------------ */
/* CONTENT                                                             */
/* ------------------------------------------------------------------ */

const missions = [
  {
    area: "Reconnaissance & Autonomous Delivery",
    code: "RADO",
    desc: "Search the field up to 500 m from base, then deliver objects to marked locations.",
    icon: Target,
    features: [
      "Reconnaissance stage (10 min): photograph and GPS-log each object located",
      "Autonomous delivery stage (15 min): pick up objects and deliver them to designated locations",
      "Deliveries are carried out in autonomous mode",
      "Objects include hand tools, toolboxes and rocks up to 5 kg",
    ],
  },
  {
    area: "Instrument Deployment & Maintenance",
    code: "IDMO",
    desc: "Operate a mock instrument panel with the arm: switches, drawers, plugs and cache placement.",
    icon: Wrench,
    features: [
      "Maintenance: place a cache in a drawer, push buttons, flip switches, turn knobs",
      "Operate a joystick, undo latches, open panels, connect a three-pin plug",
      "Deployment: place cache components at designated spots and read codes from the panel",
      "Panel up to 1.8 m high; sub-missions can be done in any order",
    ],
  },
  {
    area: "Astrobiology Expedition (ABEx)",
    code: "ABEx",
    desc: "Mobile science lab that collects subsurface soil, runs on-board tests and seals samples.",
    icon: FlaskConical,
    features: [
      "Subsurface soil sample from at least 10 cm deep, at least 10 g",
      "On-board tests of temperature, humidity, pH and atmospheric pressure, plus a life-detection assay",
      "Uncontaminated sample sealed in a cache tube for later retrieval",
      "Panoramic documentation of each site, tagged with GPS coordinates and elevation",
    ],
  },
];

type Person = { name: string; role?: string; image?: string };

const managementLeads: Person[] = [
  { name: "Anurag", image: "/IRC_Team/Anurag.jpg" },
  { name: "Rudraksh", image: "/IRC_Team/Rudraksh.jpg" },
  { name: "Harsh", image: "/IRC_Team/Harsh.jpg" },
  { name: "Vishnu", image: "/IRC_Team/Vishnu.jpg" },
];

const captain: Person = { name: "Prateek", image: "/IRC_Team/Prateek.jpg" };

const subCaptains: Person[] = [
  { name: "Jayant", role: "Software", image: "/IRC_Team/Jayant.jpg" },
  { name: "Arjun Kori", role: "Chassis & Assembly", image: "/IRC_Team/Arjun_Kori.jpg" },
  { name: "Yashwant", role: "Electronics", image: "/IRC_Team/Yashwant.jpg" },
  { name: "Sarwesh", role: "Electronics", image: "/IRC_Team/Sarwesh.jpg" },
  { name: "Konark", role: "Arm & Gripper", image: "/IRC_Team/Konark.jpg" },
  { name: "Tanmay", role: "AbEx", image: "/IRC_Team/Tanmay.jpg" },
  { name: "Priyanka", role: "AbEx", image: "/IRC_Team/Priyanka.jpg" },
];

const members: Person[] = [
  { name: "Aryan", image: "/IRC_Team/Aryan.jpg" },
  { name: "Utkarsh", image: "/IRC_Team/Utkarsh.jpg" },
  { name: "Ayush", image: "/IRC_Team/Ayush_Tiwari.jpg" },
  { name: "Saanvi", image: "/IRC_Team/Saanvi.jpg" },
  { name: "Niharika", image: "/IRC_Team/Niharika.jpg" },
  { name: "Atharv", image: "/IRC_Team/Atharv.jpg" },
  { name: "Nishant", image: "/IRC_Team/Nishant.jpg" },
  { name: "Puspa", image: "/IRC_Team/Puspa.jpg" },
  { name: "Manish", image: "/IRC_Team/Manish.jpg" },
  { name: "Om", image: "/IRC_Team/Om.jpg" },
  { name: "Aarush Bhatt", image: "/IRC_Team/Aarush_Bhatt.jpg" },
  { name: "Krishna Sharma", image: "/IRC_Team/Krishna_Sharma.jpg" },
];

const partners = [
  { name: "Science and Technology Council IITK", logo: "/sponsors/snt-iitk.png" },
  { name: "Dwart Industries", logo: "/sponsors/dwart-industries.png" },
  { name: "SST Lasertek", logo: "/sponsors/sst-lasertek.jpg" },
  { name: "Bearing House", logo: "/sponsors/bearing-house.jpg" },
];

/* ------------------------------------------------------------------ */
/* UI                                                                  */
/* ------------------------------------------------------------------ */

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">{title}</h2>
      <div className="mt-3 h-1 w-12 rounded-full bg-blue-600 dark:bg-blue-400" />
    </div>
  );
}

function PersonCard({ person }: { person: Person }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="relative aspect-[4/5] w-full bg-slate-100 dark:bg-slate-800">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl font-semibold text-slate-300 dark:text-slate-600">{person.name.charAt(0)}</span>
        </div>
        {person.image && (
          <Image
            src={person.image}
            alt={person.name}
            fill
            sizes="(max-width: 640px) 50vw, 20vw"
            className="object-cover object-top"
          />
        )}
      </div>
      <div className="p-4 text-center">
        <p className="font-semibold text-slate-900 dark:text-white">{person.name}</p>
        {person.role && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{person.role}</p>}
      </div>
    </div>
  );
}

function PersonGrid({
  people,
  cols = "grid-cols-2 md:grid-cols-4 lg:grid-cols-6",
}: {
  people: Person[];
  cols?: string;
}) {
  return (
    <div className={`mx-auto grid max-w-7xl gap-4 ${cols}`}>
      {people.map((p) => (
        <PersonCard key={p.name} person={p} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function IRC2027Page() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const openSys = openIdx === null ? null : missions[openIdx];

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-300"
      style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }}
    >
      <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
        {/* HERO */}
        <section className="mb-16 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              International Rover Challenge 2027 · Robotics Club IIT Kanpur
            </p>
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-slate-900 dark:text-white md:text-7xl">
              Pegasus Mk2
            </h1>
            <p className="mb-5 max-w-xl text-xl leading-relaxed text-slate-700 dark:text-slate-300 md:text-2xl">
              Designed and built entirely by students for the International Rover Challenge 2027.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#team"
                className="inline-flex items-center gap-2 border border-slate-300 px-6 py-3 font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Meet the team
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="border border-slate-300 p-2 dark:border-slate-700">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <Image
                  src="/rover.jpg"
                  alt="Pegasus Mk2 rover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <span className="absolute -bottom-3 left-6 bg-blue-600 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-white">
              Field test
            </span>
          </div>
        </section>

        <section className="mb-16">
          <SectionHeader title="About the rover" />
          <p className="max-w-5xl text-justify text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg"> Pegasus Mk2 is the Robotics Club IIT Kanpur team entry for the International Rover Challenge 2027. Built to operate across challenging terrain, the rover brings together mobility, manipulation and onboard sensing in a single platform. Every stage of the project, from concept and design through fabrication and testing, has been carried out by the team, with an emphasis on reliability and on a platform that future members can build upon. </p>
        </section>

        {/* MISSIONS */}
        <section className="mb-16">
          <div className="mb-10 flex items-end justify-between border-b border-slate-300 pb-4 dark:border-slate-700">
            <h2 className="text-3xl font-bold uppercase tracking-tight text-slate-900 dark:text-white">Missions</h2>
          </div>

          <div className="grid border-l border-t border-slate-300 dark:border-slate-700 sm:grid-cols-2 lg:grid-cols-3">
            {missions.map((s, i) => {
              const Icon = s.icon;
              const open = openIdx === i;
              return (
                <button
                  key={s.area}
                  type="button"
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                  className={`group relative flex flex-col border-b border-r border-slate-300 p-8 text-left transition-colors duration-300 dark:border-slate-700 ${
                    open ? "bg-blue-600/10 dark:bg-blue-500/15" : "hover:bg-blue-600/5 dark:hover:bg-blue-500/10"
                  }`}
                >
                  <div className="mb-10 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-blue-600 dark:text-blue-400">
                      {s.code}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                    {s.area}
                  </h3>
                  <p className="mb-10 flex-grow text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                    {open ? "Close −" : "Details +"}
                  </span>
                </button>
              );
            })}
          </div>

          {openSys && (
            <div className="border border-t-0 border-slate-300 bg-white p-8 md:p-10 dark:border-slate-700 dark:bg-slate-950">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                  {openSys.area}
                </h3>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Key features
                </span>
              </div>
              <ul className="grid gap-5 md:grid-cols-2">
                {openSys.features.map((f) => (
                  <li key={f} className="flex gap-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    <span className="mt-2.5 h-2 w-2 shrink-0 bg-blue-600 dark:bg-blue-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* PARTNERS */}
        <section className="mb-16">
          <SectionHeader title="Partners" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex h-28 items-center justify-center rounded-lg bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={`${p.name} logo`} className="max-h-full max-w-full object-contain" />
                </div>
                <p className="mt-4 text-center text-sm font-medium text-slate-700 dark:text-slate-300">{p.name}</p>
              </div>
            ))}
          </div>
        </section>
        {/* FACULTY ADVISOR */}
        <section className="mb-16">
          <SectionHeader title="Faculty Advisor" />
          <div className="w-44">
            <PersonCard person={{ name: "Prof. Abhilash Patel", role: "Faculty Advisor", image: "/faculty-advisor.jpg" }} />
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className="mb-16 scroll-mt-24">
          <SectionHeader title="Team" />

          <div className="mb-10">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Team captain
            </h3>
            <div className="w-44">
              <PersonCard person={captain} />
            </div>
          </div>

          <div className="mb-10">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Management
            </h3>
            <PersonGrid people={managementLeads} cols="grid-cols-2 md:grid-cols-4" />
          </div>

          <div className="mb-10">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Subsystem leads
            </h3>
            <PersonGrid people={subCaptains} cols="grid-cols-2 md:grid-cols-4 lg:grid-cols-7" />
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Members
            </h3>
            <PersonGrid people={members} />
          </div>
        </section>

      </main>
    </div>
  );
}