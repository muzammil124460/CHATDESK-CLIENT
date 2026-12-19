
import React, { useState } from "react";
import {
  FaGoogle,
  FaGithub,
  FaCalendarAlt,
  FaGoogleDrive,
  FaEnvelope,
} from "react-icons/fa";
import {
  HiArrowRight,
  HiSparkles,
  HiBars3,
  HiXMark,
  HiOutlineCommandLine,
  HiOutlineCpuChip,
  HiOutlineShieldCheck,
  HiOutlineBolt,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCircleStack,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { SiNotion } from "react-icons/si";
import { MdOutlineAccountTree } from "react-icons/md";
import { authLogin } from "../auth/auth.js";

const integrations = [
  { name: "Gmail", icon: <FaEnvelope />, color: "text-red-400", desc: "Email management" },
  { name: "GitHub", icon: <FaGithub />, color: "text-white", desc: "Developer workflows" },
  { name: "Notion", icon: <SiNotion />, color: "text-white", desc: "Knowledge management" },
  { name: "Google Drive", icon: <FaGoogleDrive />, color: "text-green-400", desc: "File management" },
  { name: "Calendar", icon: <FaCalendarAlt />, color: "text-blue-400", desc: "Schedule management" },
];

const features = [
  {
    icon: <HiOutlineCpuChip />,
    title: "Multi-Agent Intelligence",
    desc: "Multiple specialized AI agents collaborate to understand and execute your requests.",
  },
  {
    icon: <MdOutlineAccountTree />,
    title: "Intelligent Planning",
    desc: "Complex requests are broken into smaller tasks with dependencies and execution order.",
  },
  {
    icon: <HiOutlineCommandLine />,
    title: "Tool Execution",
    desc: "Agents interact with your connected applications to perform real-world tasks.",
  },
  {
    icon: <HiOutlineChatBubbleLeftRight />,
    title: "Natural Conversations",
    desc: "Simply describe what you need. ChatDesk understands your intent and takes action.",
  },
  {
    icon: <HiOutlineCircleStack />,
    title: "Persistent Memory",
    desc: "Keep your conversations and useful context available across sessions.",
  },
  {
    icon: <HiOutlineShieldCheck />,
    title: "Human Approval",
    desc: "Keep control of important actions with approval-based execution workflows.",
  },
];

const workflow = [
  {
    number: "01",
    title: "You Ask",
    desc: "Describe your task naturally through the ChatDesk interface.",
    icon: <HiOutlineChatBubbleLeftRight />,
  },
  {
    number: "02",
    title: "Planner Creates Tasks",
    desc: "The planner understands your request and creates an execution plan.",
    icon: <HiOutlineCommandLine />,
  },
  {
    number: "03",
    title: "Agents Collaborate",
    desc: "The supervisor assigns tasks to specialized agents and manages execution.",
    icon: <HiOutlineCpuChip />,
  },
  {
    number: "04",
    title: "Results Delivered",
    desc: "ChatDesk combines the results into one clear response.",
    icon: <HiOutlineBolt />,
  },
];

function LoginButton({ className = "" }) {
  return (
    <button
      onClick={()=>authLogin.google()}
      className={`flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 font-semibold text-gray-900 transition hover:bg-gray-200 active:scale-[0.98] ${className}`}
    >
      <FaGoogle className="text-lg" />
      Continue with Google
      <HiArrowRight className="text-lg" />
    </button>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Features", "#features"],
    ["How it works", "#workflow"],
    ["Integrations", "#integrations"],
    ["About", "#about"],
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#0B1120]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#818CF8] to-[#4F46E5] shadow-lg shadow-indigo-500/20">
            <HiOutlineCpuChip className="text-2xl text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Chat<span className="text-[#818CF8]">Desk</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-gray-400 transition hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <LoginButton className="px-5 py-2.5 text-sm" />
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-2xl text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <HiXMark /> : <HiBars3 />}
        </button>
      </div>

      {open && (
        <div className="space-y-5 border-t border-white/10 bg-[#151E32] px-6 py-6 md:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-white"
            >
              {label}
            </a>
          ))}
          <LoginButton className="w-full" />
        </div>
      )}
    </nav>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#A5B4FC]">
      <HiSparkles />
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-28 pt-24 lg:pb-36 lg:pt-32">
      <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-indigo-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionLabel>Introducing ChatDesk AI</SectionLabel>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Your Work.
            <br />
            Your Tools.
            <br />
            <span className="bg-gradient-to-r from-[#818CF8] to-[#C4B5FD] bg-clip-text text-transparent">
              One AI.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            Meet your intelligent productivity workspace. ChatDesk brings
            multiple AI agents and your favorite applications together
            to turn conversations into completed tasks.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <LoginButton />
            <a
              href="#workflow"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3.5 font-semibold text-white transition hover:border-[#818CF8]/50 hover:bg-white/5"
            >
              Explore ChatDesk
              <HiArrowRight />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-5 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <HiOutlineShieldCheck className="text-[#818CF8]" />
              Google Authentication
            </span>
            <span className="flex items-center gap-2">
              <HiOutlineBolt className="text-[#818CF8]" />
              Multi-Agent Workflow
            </span>
          </div>
        </div>

        {/* ChatDesk product preview */}
        <div className="relative">
          <div className="absolute inset-10 rounded-full bg-indigo-500/20 blur-[100px]" />

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#151E32] shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#6366F1] p-2.5">
                  <HiOutlineCpuChip className="text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold">ChatDesk Assistant</h3>
                  <p className="text-xs text-gray-500">AI Workspace</p>
                </div>
              </div>
              <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                ● Online
              </span>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#6366F1] p-4 text-sm leading-6 text-white">
                  Check my latest emails, organize my tasks and prepare a
                  summary for today.
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/20 text-xl text-[#A5B4FC]">
                  <HiSparkles />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">Planning your request</p>
                  <p className="mt-1 text-sm text-gray-400">
                    Breaking down your tasks...
                  </p>

                  <div className="mt-5 space-y-3">
                    {[
                      ["Gmail Agent", "Analyzing your emails", "mail"],
                      ["Planner Agent", "Organizing tasks", "calendar"],
                      ["Supervisor", "Managing execution", "cpu"],
                    ].map(([name, desc, type]) => (
                      <div
                        key={name}
                        className="flex items-center gap-3 rounded-xl border border-white/5 bg-[#0B1120] p-3"
                      >
                        <div className="rounded-lg bg-[#6366F1]/15 p-2 text-[#818CF8]">
                          {type === "mail" ? (
                            <FaEnvelope />
                          ) : type === "calendar" ? (
                            <FaCalendarAlt />
                          ) : (
                            <HiOutlineCpuChip />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">{name}</p>
                          <p className="text-xs text-gray-500">{desc}</p>
                        </div>
                        <span className="text-xs text-green-400">Ready</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-[#6366F1]/20 bg-[#6366F1]/10 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#A5B4FC]">
                      <HiSparkles />
                      ChatDesk is working
                    </div>
                    <p className="mt-2 text-xs leading-5 text-gray-400">
                      Your agents collaborate to complete your request
                      and deliver a unified response.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 p-4">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1120] px-4 py-3">
                <span className="text-sm text-gray-600">
                  Ask ChatDesk anything...
                </span>
                <span className="rounded-lg bg-[#6366F1] p-2">
                  <HiArrowRight />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-7xl border-t border-white/10 pt-9">
        <p className="mb-7 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
          Connected to your productivity ecosystem
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-7">
          {integrations.map((item) => (
            <div key={item.name} className="flex items-center gap-2 text-gray-400">
              <span className={`text-xl ${item.color}`}>{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="border-y border-white/5 bg-[#10192B] px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <SectionLabel>Powerful capabilities</SectionLabel>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            More than a chatbot.
            <span className="block text-[#818CF8]">A complete AI workspace.</span>
          </h2>
          <p className="mt-5 leading-7 text-gray-400">
            ChatDesk combines intelligent planning, specialized agents
            and connected tools into one seamless experience.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-white/[0.07] bg-[#151E32] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#6366F1]/50 hover:bg-[#192540]"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6366F1]/15 text-3xl text-[#818CF8] transition group-hover:bg-[#6366F1] group-hover:text-white">
                {feature.icon}
              </div>
              <span className="text-xs font-semibold tracking-widest text-[#818CF8]">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section id="workflow" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="text-4xl font-bold sm:text-5xl">
            From conversation to <span className="text-[#818CF8]">completion.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            A structured multi-agent architecture that turns your
            instructions into coordinated actions.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {workflow.map((item, index) => (
            <div key={item.number} className="relative">
              <div className="h-full rounded-2xl border border-white/10 bg-[#151E32] p-7 transition hover:border-[#6366F1]/50">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-[#818CF8]">
                    {item.number}
                  </span>
                  <span className="text-3xl text-[#818CF8]">{item.icon}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {item.desc}
                </p>
              </div>
              {index !== 3 && (
                <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-xl text-[#818CF8] lg:block">
                  <HiArrowRight />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Architecture diagram */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-[#151E32] p-7 md:p-12">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#818CF8]">
              Multi-agent architecture
            </p>
            <h3 className="mt-3 text-2xl font-bold">
              Intelligent orchestration
            </h3>
          </div>

          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
            <div className="w-full max-w-sm rounded-xl border border-[#818CF8]/40 bg-[#6366F1]/15 p-4 text-center">
              <p className="font-semibold">User Request</p>
              <p className="mt-1 text-xs text-gray-400">Natural language input</p>
            </div>

            <div className="text-2xl text-[#818CF8]">↓</div>

            <div className="w-full max-w-sm rounded-xl border border-[#818CF8]/40 bg-[#6366F1]/15 p-4 text-center">
              <p className="font-semibold">Planner Agent</p>
              <p className="mt-1 text-xs text-gray-400">Task decomposition and dependencies</p>
            </div>

            <div className="text-2xl text-[#818CF8]">↓</div>

            <div className="w-full max-w-sm rounded-xl border border-[#818CF8]/40 bg-[#6366F1]/15 p-4 text-center">
              <p className="font-semibold">Supervisor</p>
              <p className="mt-1 text-xs text-gray-400">Routing and execution management</p>
            </div>

            <div className="text-2xl text-[#818CF8]">↓</div>

            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
              {["Gmail Agent", "GitHub Agent", "Notion Agent", "Drive Agent", "Calendar Agent", "Research Agent"].map((agent) => (
                <div key={agent} className="rounded-xl border border-white/10 bg-[#0B1120] p-4 text-center">
                  <HiOutlineCpuChip className="mx-auto mb-2 text-xl text-[#818CF8]" />
                  <p className="text-xs font-medium">{agent}</p>
                </div>
              ))}
            </div>

            <div className="text-2xl text-[#818CF8]">↓</div>

            <div className="w-full max-w-sm rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-center">
              <p className="font-semibold text-green-400">Final Response</p>
              <p className="mt-1 text-xs text-gray-400">Unified results delivered to the user</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section id="integrations" className="border-y border-white/5 bg-[#10192B] px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionLabel>Your connected ecosystem</SectionLabel>
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              All your tools.
              <span className="block text-[#818CF8]">One conversation.</span>
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-gray-400">
              Stop switching between applications. ChatDesk brings
              your productivity tools into one intelligent interface,
              allowing AI agents to work across your connected services.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-gray-300">
              {[
                "Manage emails through natural language",
                "Interact with repositories and developer tools",
                "Organize your notes and workspace",
                "Manage files and calendar activities",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="rounded-full bg-[#6366F1]/20 p-1 text-[#818CF8]">
                    <HiArrowRight />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {integrations.map((item) => (
              <div
                key={item.name}
                className="group flex min-h-40 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#151E32] p-5 transition hover:-translate-y-1 hover:border-[#6366F1]/50"
              >
                <span className={`mb-4 text-4xl ${item.color}`}>
                  {item.icon}
                </span>
                <p className="font-semibold">{item.name}</p>
                <p className="mt-2 text-center text-xs text-gray-500">
                  {item.desc}
                </p>
              </div>
            ))}
            <div className="flex min-h-40 flex-col items-center justify-center rounded-2xl border border-dashed border-[#6366F1]/40 bg-[#6366F1]/5 p-5">
              <HiOutlineGlobeAlt className="mb-3 text-4xl text-[#818CF8]" />
              <p className="font-semibold">More Tools</p>
              <p className="mt-2 text-xs text-gray-500">Growing ecosystem</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#6366F1]/30 bg-gradient-to-br from-[#151E32] via-[#182344] to-[#24205A] px-7 py-20 text-center md:px-16">
          <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-indigo-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-violet-500/20 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6366F1] text-3xl shadow-xl shadow-indigo-500/30">
              <HiSparkles />
            </div>

            <SectionLabel>The future of productivity</SectionLabel>

            <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Let AI handle the work.
              <span className="block text-[#A5B4FC]">
                You focus on what matters.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-300">
              Bring your applications, conversations and workflows
              together. Start your intelligent workspace with ChatDesk.
            </p>

            <LoginButton className="mx-auto mt-9" />

            <p className="mt-5 text-xs text-gray-400">
              One secure sign-in. Your AI workspace starts here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080E1A] px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 md:flex-row">
        <a href="#home" className="flex items-center gap-3">
          <div className="rounded-xl bg-[#6366F1] p-2">
            <HiOutlineCpuChip className="text-xl" />
          </div>
          <span className="text-xl font-bold">
            Chat<span className="text-[#818CF8]">Desk</span>
          </span>
        </a>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#workflow" className="hover:text-white">Workflow</a>
          <a href="#integrations" className="hover:text-white">Integrations</a>
          <a href="#home" className="hover:text-white">Back to top ↑</a>
        </div>

        <p className="text-xs text-gray-600">
          © 2026 ChatDesk. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B1120] text-[#F8FAFC] selection:bg-[#6366F1] selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <Workflow />
      <Integrations />
      <About />
      <Footer />
    </main>
  );
}
