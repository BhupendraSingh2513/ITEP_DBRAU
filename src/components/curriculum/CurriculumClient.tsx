"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, Download, ExternalLink, Filter } from "lucide-react";

export interface SyllabusRecord {
  _id: string;
  programme: "B.A. B.Ed." | "B.Sc. B.Ed." | "B.Com. B.Ed.";
  semester: number;
  title: string;
  nepCategory: string;
  credits: number;
  pdfUrl: string;
}

const SEMESTER_ARCHITECTURE: Record<
  number,
  {
    theme: string;
    totalCredits: number;
    courses: { category: string; title: string; credits: number }[];
  }
> = {
  1: {
    theme: "Foundations, Language & Disciplinary Initiation",
    totalCredits: 20,
    courses: [
      {
        category: "Foundations of Education",
        title: "Evolution of Indian Education & Constitutional Values",
        credits: 4,
      },
      {
        category: "Disciplinary / Interdisciplinary",
        title: "Core Major Discipline I & Minor Elective I",
        credits: 8,
      },
      {
        category: "Ability Enhancement (AEC)",
        title: "Multilingual Academic Communication (Hindi / English)",
        credits: 4,
      },
      {
        category: "Value-Added & IKS (VAC)",
        title: "Indian Knowledge Systems (IKS), Yoga & Ethics",
        credits: 4,
      },
    ],
  },
  2: {
    theme: "Learner Psychology, Disciplinary Depth & ICT",
    totalCredits: 20,
    courses: [
      {
        category: "Foundations of Education",
        title: "Child Development, Learning & Inclusive Classrooms",
        credits: 4,
      },
      {
        category: "Disciplinary / Interdisciplinary",
        title: "Core Major Discipline II & Minor Elective II",
        credits: 8,
      },
      {
        category: "Skill Enhancement (SEC)",
        title: "Art, Drama & Theatre in Education",
        credits: 4,
      },
      {
        category: "Value-Added & IKS (VAC)",
        title: "Environmental Education & Sustainable Development",
        credits: 4,
      },
    ],
  },
  3: {
    theme: "Curriculum Theory & Pre-Internship Observations",
    totalCredits: 20,
    courses: [
      {
        category: "Foundations of Education",
        title: "Sociological Perspectives & Contemporary Indian Society",
        credits: 4,
      },
      {
        category: "Disciplinary / Interdisciplinary",
        title: "Core Major Discipline III & Interdisciplinary Lab",
        credits: 8,
      },
      {
        category: "Skill Enhancement (SEC)",
        title: "Pre-Internship School Observation & Community Fieldwork",
        credits: 4,
      },
      {
        category: "Ability Enhancement (AEC)",
        title: "Academic Writing & Research Literacy",
        credits: 4,
      },
    ],
  },
  4: {
    theme: "Educational Technology & Assessment Design",
    totalCredits: 20,
    courses: [
      {
        category: "Foundations of Education",
        title: "Assessment for Learning & Psychological Testing",
        credits: 4,
      },
      {
        category: "Disciplinary / Interdisciplinary",
        title: "Core Major Discipline IV & Minor Elective III",
        credits: 8,
      },
      {
        category: "Skill Enhancement (SEC)",
        title: "Educational Technology, Smart Classrooms & Digital Pedagogy",
        credits: 4,
      },
      {
        category: "Value-Added & IKS (VAC)",
        title: "Health, Wellness & Physical Education",
        credits: 4,
      },
    ],
  },
  5: {
    theme: "Stage-Specific Pedagogy & Micro-Teaching",
    totalCredits: 20,
    courses: [
      {
        category: "Stage-Specific Pedagogy",
        title: "Pedagogy of Major School Subject I (Foundational/Middle/Secondary)",
        credits: 4,
      },
      {
        category: "Stage-Specific Pedagogy",
        title: "Pedagogy of School Subject II & Lesson Planning",
        credits: 4,
      },
      {
        category: "Disciplinary / Interdisciplinary",
        title: "Advanced Disciplinary Specialization V",
        credits: 8,
      },
      {
        category: "Skill Enhancement (SEC)",
        title: "Micro-Teaching & Simulated Classroom Practicum",
        credits: 4,
      },
    ],
  },
  6: {
    theme: "Pedagogical Mastery & Inclusive Curriculum",
    totalCredits: 20,
    courses: [
      {
        category: "Stage-Specific Pedagogy",
        title: "Advanced Subject Pedagogy & Diagnostic Remediation",
        credits: 4,
      },
      {
        category: "Foundations of Education",
        title: "Inclusive Education & Special Needs Adaptation",
        credits: 4,
      },
      {
        category: "Disciplinary / Interdisciplinary",
        title: "Advanced Disciplinary Specialization VI",
        credits: 8,
      },
      {
        category: "Skill Enhancement (SEC)",
        title: "Teaching-Learning Material (TLM) Design Workshop",
        credits: 4,
      },
    ],
  },
  7: {
    theme: "16-Week Intensive School Internship",
    totalCredits: 20,
    courses: [
      {
        category: "School Experience & Internship",
        title: "16-Week Supervised Teaching Internship in Agra Partner Schools",
        credits: 12,
      },
      {
        category: "School Experience & Internship",
        title: "Action Research Project & Reflective Teaching Portfolio",
        credits: 4,
      },
      {
        category: "Foundations of Education",
        title: "School Leadership, Management & Community Engagement",
        credits: 4,
      },
    ],
  },
  8: {
    theme: "Educational Research, Policy & Capstone",
    totalCredits: 20,
    courses: [
      {
        category: "Foundations of Education",
        title: "Educational Research Methodology & Dissertation Capstone",
        credits: 8,
      },
      {
        category: "Disciplinary / Interdisciplinary",
        title: "Seminar in Contemporary Disciplinary Advances",
        credits: 4,
      },
      {
        category: "Foundations of Education",
        title: "Guidance, Counselling & Career Mentorship",
        credits: 4,
      },
      {
        category: "Value-Added & IKS (VAC)",
        title: "Professional Ethics & Teacher Identity",
        credits: 4,
      },
    ],
  },
};

export function CurriculumClient({ syllabi }: { syllabi: SyllabusRecord[] }) {
  const [activeSem, setActiveSem] = useState<number>(1);
  const [programmeFilter, setProgrammeFilter] = useState<string>("All");
  const [semFilter, setSemFilter] = useState<string>("All");

  const currentSemData = SEMESTER_ARCHITECTURE[activeSem];

  const filteredSyllabi = useMemo(() => {
    return syllabi.filter((s) => {
      const matchProg =
        programmeFilter === "All" || s.programme === programmeFilter;
      const matchSem =
        semFilter === "All" || s.semester === Number(semFilter);
      return matchProg && matchSem;
    });
  }, [syllabi, programmeFilter, semFilter]);

  return (
    <div className="space-y-16">
      {/* 8-Semester Course Architecture */}
      <section>
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon">
            NEP 2020 Credit Architecture
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy mt-1">
            8-Semester Course Structure
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-2 mb-6"
          role="tablist"
          aria-label="Select Semester"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
            <button
              key={sem}
              type="button"
              role="tab"
              aria-selected={activeSem === sem}
              onClick={() => setActiveSem(sem)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeSem === sem
                  ? "bg-navy text-gold shadow-sm"
                  : "bg-white text-navy border border-navy/15 hover:bg-navy-50"
              }`}
            >
              Semester {sem}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-maroon">
                Semester {activeSem} Focus
              </p>
              <h3 className="font-serif text-xl font-bold text-navy">
                {currentSemData.theme}
              </h3>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-gold/15 text-navy text-xs font-bold border border-gold/40">
              {currentSemData.totalCredits} Credits
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentSemData.courses.map((course) => (
              <div
                key={course.title}
                className="p-4 rounded-xl bg-alabaster border border-navy/10 flex items-start justify-between gap-4"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wide text-maroon mb-1">
                    {course.category}
                  </span>
                  <p className="text-sm font-semibold text-navy">
                    {course.title}
                  </p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white border border-navy/15 text-navy shrink-0">
                  {course.credits} Cr
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable Syllabi Hub */}
      <section id="syllabus-hub">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-maroon">
              Syllabi Repository
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy mt-1">
              Downloadable Syllabi Hub
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy">
              <Filter className="w-4 h-4 text-maroon" />
              <span>Filter:</span>
            </div>
            <select
              aria-label="Filter by programme stream"
              value={programmeFilter}
              onChange={(e) => setProgrammeFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-sm text-navy font-medium"
            >
              <option value="All">All Programmes</option>
              <option value="B.A. B.Ed.">B.A. B.Ed.</option>
              <option value="B.Sc. B.Ed.">B.Sc. B.Ed.</option>
              <option value="B.Com. B.Ed.">B.Com. B.Ed.</option>
            </select>

            <select
              aria-label="Filter by semester"
              value={semFilter}
              onChange={(e) => setSemFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-navy/15 bg-white text-sm text-navy font-medium"
            >
              <option value="All">All Semesters (1–8)</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <option key={s} value={s}>
                  Semester {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSyllabi.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl p-10 text-center border border-navy/10 text-slate-500 text-sm">
              No syllabus PDFs match the selected filters.
            </div>
          ) : (
            filteredSyllabi.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl p-5 border border-navy/10 shadow-card flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-navy text-gold">
                      {item.programme}
                    </span>
                    <span className="text-xs font-semibold text-maroon">
                      Semester {item.semester} • {item.credits} Credits
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-base text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{item.nepCategory}</span>
                  </p>
                </div>

                <a
                  href={item.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-navy-50 hover:bg-navy hover:text-white text-navy text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Syllabus PDF</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
