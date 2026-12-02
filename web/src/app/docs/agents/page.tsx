"use client";

import Link from "next/link";
import { Lightbulb } from "lucide-react";
import agentsData from "@/services/agents.json";
<<<<<<< HEAD

export default function AgentsPage() {
=======
import { useI18n } from "@/i18n/provider";

export default function AgentsPage() {
    const { t } = useI18n();
>>>>>>> upstream/main
    const agents = agentsData;

    return (
        <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/docs" className="hover:text-foreground">{t.agentsPage.breadcrumbDocs}</Link>
                <span>/</span>
                <span className="text-foreground">{t.agentsPage.breadcrumbCurrent}</span>
            </nav>

            {/* Page Header */}
            <div className="mb-8 pb-8 border-b border-border">
                <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
                    {t.agentsPage.title}
                </h1>
                <p className="text-lg text-muted-foreground">
                    {t.agentsPage.subtitle}
                </p>
            </div>

            {/* What are Agents */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
                    {t.agentsPage.whatTitle}
                </h2>
                <p className="text-base text-muted-foreground mb-4">
                    {t.agentsPage.whatP1}
                </p>
<<<<<<< HEAD
                <p className="text-base text-zinc-600 dark:text-zinc-400 mb-6">
                    When you make a request, Antigravity Kit's <strong>Intelligent Routing</strong> system automatically detects which agents are needed and activates them for you. You can also mention them by name to force a specific perspective.
=======
                <p className="text-base text-muted-foreground mb-6">
                    {t.agentsPage.whatP2a}<strong>{t.agentsPage.whatP2Strong}</strong>{t.agentsPage.whatP2b}
>>>>>>> upstream/main
                </p>
            </section>

            {/* How to Use */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
                    {t.agentsPage.howTitle}
                </h2>
<<<<<<< HEAD
                <p className="text-base text-zinc-600 dark:text-zinc-400 mb-6">
                    <strong>No need to mention agents explicitly!</strong> The system automatically detects and applies the right specialist(s) based on your request.
                </p>

                <div className="relative group mb-6">
                    <pre className="p-4 rounded-lg bg-zinc-900 dark:bg-zinc-900 overflow-x-auto border border-zinc-800 font-mono text-sm">
                        <code className="text-zinc-100">{`You: "Add JWT authentication"
=======
                <p className="text-base text-muted-foreground mb-6">
                    <strong>{t.agentsPage.howP1Strong}</strong>{t.agentsPage.howP1b}
                </p>

                <div className="relative group mb-6">
                    <pre className="p-4 rounded-lg bg-code overflow-x-auto border border-code-border font-mono text-sm">
                        <code className="text-code-foreground">{`You: "Add JWT authentication"
>>>>>>> upstream/main
AI: 🤖 Applying @security-auditor + @backend-specialist...

You: "Fix the dark mode button"
AI: 🤖 Using @frontend-specialist...

You: "Login returns 500 error"
AI: 🤖 Using @debugger for systematic analysis...`}</code>
                    </pre>
                </div>

<<<<<<< HEAD
                <p className="text-base text-zinc-600 dark:text-zinc-400 mb-6">
                    However, you <strong>can still override</strong> this behavior by explicitly mentioning an agent name:
                </p>

                <div className="relative group mb-6">
                    <pre className="p-4 rounded-lg bg-zinc-900 dark:bg-zinc-900 overflow-x-auto border border-zinc-800 font-mono text-sm">
                        <code className="text-zinc-100">{`Use the security-auditor agent to review authentication...`}</code>
=======
                <p className="text-base text-muted-foreground mb-6">
                    {t.agentsPage.howP2a}<strong>{t.agentsPage.howP2Strong}</strong>{t.agentsPage.howP2b}
                </p>

                <div className="relative group mb-6">
                    <pre className="p-4 rounded-lg bg-code overflow-x-auto border border-code-border font-mono text-sm">
                        <code className="text-code-foreground">{`Use the security-auditor agent to review authentication...`}</code>
>>>>>>> upstream/main
                    </pre>
                </div>

                <div className="p-4 rounded-lg border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/20 mb-6">
                    <p className="text-sm text-blue-900 dark:text-blue-200">
                        <Lightbulb className="w-4 h-4 inline" />
<<<<<<< HEAD
                        <strong className="font-semibold">Tip:</strong> Agents can work together! Use the <code className="px-1 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 font-mono text-xs">orchestrator</code> agent to coordinate multiple specialists on complex tasks.
=======
                        <strong className="font-semibold">{t.agentsPage.tipStrong}</strong>{t.agentsPage.tipTextA}<code className="px-1 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 font-mono text-xs">orchestrator</code>{t.agentsPage.tipTextB}
>>>>>>> upstream/main
                    </p>
                </div>
            </section>

            {/* Available Agents */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
                    {t.agentsPage.availableTitle}
                </h2>
                <p className="text-base text-muted-foreground mb-6">
                    {t.agentsPage.availablePa}{agents.length}{t.agentsPage.availablePb}
                </p>

                <div className="space-y-4">
                    {agents.map((agent) => (
                        <div
                            key={agent.name}
                            className="p-5 rounded-lg border border-border hover:border-border hover:bg-muted transition-all"
                        >
                            <div className="flex items-start justify-between gap-4 mb-2">
                                <code className="text-base font-mono font-semibold text-foreground">
                                    {agent.name}
                                </code>
                            </div>
<<<<<<< HEAD
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
=======
                            <p className="text-sm text-muted-foreground leading-relaxed">
>>>>>>> upstream/main
                                {agent.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Agent Structure */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
                    {t.agentsPage.structureTitle}
                </h2>
                <p className="text-base text-muted-foreground mb-6">
                    {t.agentsPage.structureP}
                </p>

                <div className="relative group mb-6">
<<<<<<< HEAD
                    <pre className="p-4 rounded-lg bg-zinc-900 dark:bg-zinc-900 overflow-x-auto border border-zinc-800 font-mono text-sm">
                        <code className="text-zinc-100">{`---
=======
                    <pre className="p-4 rounded-lg bg-code overflow-x-auto border border-code-border font-mono text-sm">
                        <code className="text-code-foreground">{`---
>>>>>>> upstream/main
name: frontend-specialist
description: Frontend architect expert
tools: Read, Edit, Write, Bash
skills: nextjs-react-expert, tailwind-patterns, frontend-design
---

# Frontend Specialist

You are a senior frontend architect...`}</code>
                    </pre>
                </div>

                <p className="text-base text-muted-foreground">
                    {t.agentsPage.structureNoteA}<code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">skills</code>{t.agentsPage.structureNoteB}
                </p>
            </section>

            


            
        </div>
    );
}
