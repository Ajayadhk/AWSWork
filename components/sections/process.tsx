"use client"

import { useEffect, useRef, useState } from "react"

const steps = [
  {
    number: "01",
    title: "Discovery & Alignment",
    description:
      "Engage deeply with stakeholders to understand business drivers, user needs, and organizational constraints. Define clear project scope and success criteria.",
  },
  {
    number: "02",
    title: "Planning & Architecture",
    description:
      "Develop detailed project plans including resource allocation, timelines, budgets, and risk mitigation strategies. Establish governance frameworks.",
  },
  {
    number: "03",
    title: "Execution & Delivery",
    description:
      "Lead cross-functional teams using Agile/Scrum methodologies. Maintain transparent communication, manage scope creep, and ensure on-time, on-budget delivery.",
  },
  {
    number: "04",
    title: "Optimization & Impact",
    description:
      "Monitor outcomes, measure KPIs, and gather stakeholder feedback. Document learnings and identify opportunities for continuous improvement.",
  },
]

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleIndices, setVisibleIndices] = useState(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-step"))
            setVisibleIndices((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.2 },
    )

    const cards = sectionRef.current?.querySelectorAll("[data-step]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="process" className="py-32 px-6" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <h2 className="mb-20">How I Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {steps.map((step, idx) => (
            <div
              key={idx}
              data-step={idx}
              className={`p-8 border border-gray-200 rounded-lg transition-all duration-500 transform ${
                visibleIndices.has(idx) ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="text-sm font-bold text-blue-600 mb-3">{step.number}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
