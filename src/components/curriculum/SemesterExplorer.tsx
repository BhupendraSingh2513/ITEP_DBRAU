"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type StreamType = "B.A. B.Ed." | "B.Sc. B.Ed." | "B.Com. B.Ed.";

interface CourseItem {
  category:
    | "Core Discipline"
    | "Education Foundation"
    | "Pedagogy"
    | "AEC/VAC/IKS"
    | "Internship";
  title: string;
  credits: number;
}

const STREAM_CORE_PAPERS: Record<StreamType, Record<number, string[]>> = {
  "B.A. B.Ed.": {
    1: ["History / Political Science Major I", "Hindi / English Minor I"],
    2: ["Sociology / Geography Major II", "Economics / Sanskrit Minor II"],
    3: ["Modern Indian History & Polity III", "Social Science Inquiry Lab"],
    4: ["Constitutional Studies & Economics IV", "Language & Literature Elective"],
    5: ["Advanced Humanities Specialization V", "Pedagogy of Social Sciences & Languages I"],
    6: ["Advanced Humanities Specialization VI", "Pedagogy of Social Sciences & Languages II"],
    7: ["16-Week Supervised School Teaching Internship (Agra)"],
    8: ["Contemporary Humanities & Policy Seminar"],
  },
  "B.Sc. B.Ed.": {
    1: ["Physics / Chemistry / Botany Major I", "Mathematics / Zoology Minor I"],
    2: ["Mechanics, Optics & Lab Instrumentation II", "Applied Calculus / Genetics Minor II"],
    3: ["Thermodynamics & Organic Chemistry III", "Computational & STEM Lab"],
    4: ["Quantum Basics & Analytical Chemistry IV", "Statistical Methods in Science"],
    5: ["Advanced Science Specialization V", "Pedagogy of Physical & Biological Sciences I"],
    6: ["Advanced Science Specialization VI", "Pedagogy of Mathematics & Science II"],
    7: ["16-Week Supervised STEM Teaching Internship (Agra)"],
    8: ["Modern Scientific Inquiry & Lab Research Seminar"],
  },
  "B.Com. B.Ed.": {
    1: ["Financial Accounting & Business Organization I", "Microeconomics Minor I"],
    2: ["Corporate Accounting & Business Law II", "Business Statistics Minor II"],
    3: ["Cost Accounting & Macro Economics III", "E-Commerce & Tally Lab"],
    4: ["Income Tax & Financial Management IV", "Entrepreneurship Development"],
    5: ["Auditing & Corporate Governance V", "Pedagogy of Commerce & Accountancy I"],
    6: ["International Business & Banking VI", "Pedagogy of Economics & Business Studies II"],
    7: ["16-Week Supervised Commerce Teaching Internship (Agra)"],
    8: ["Financial Literacy & Enterprise Education Seminar"],
  },
};

const SEMESTER_META: Record<
  number,
  {
    yearLabel: string;
    theme: string;
    totalCredits: number;
    courses: (stream: StreamType) => CourseItem[];
  }
> = {
  1: {
    yearLabel: "Year 1 • Foundations & Disciplinary Core",
    theme: "Introduction to Education & Core Disciplines",
    totalCredits: 20,
    courses: (s) => [
      { category: "Education Foundation", title: "Introduction to Education & Constitutional Values", credits: 4 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][1][0], credits: 6 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][1][1], credits: 4 },
      { category: "AEC/VAC/IKS", title: "Language & Communication (AEC) + Indian Knowledge Systems (IKS)", credits: 6 },
    ],
  },
  2: {
    yearLabel: "Year 1 • Foundations & Disciplinary Core",
    theme: "Learner Psychology & Early School Observation",
    totalCredits: 20,
    courses: (s) => [
      { category: "Education Foundation", title: "Learner & Learning Process (Educational Psychology)", credits: 4 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][2][0], credits: 6 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][2][1], credits: 4 },
      { category: "Internship", title: "Early School Observation Visits (2 Weeks)", credits: 2 },
      { category: "AEC/VAC/IKS", title: "Environmental Education & Yoga Wellness (VAC)", credits: 4 },
    ],
  },
  3: {
    yearLabel: "Year 2 • Pedagogy & Classroom Dynamics",
    theme: "Contemporary India & Core Pedagogical Bases",
    totalCredits: 20,
    courses: (s) => [
      { category: "Education Foundation", title: "Contemporary India & Education", credits: 4 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][3][0], credits: 6 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][3][1], credits: 4 },
      { category: "Pedagogy", title: "Pedagogy of School Subject-I (Stage-Specific)", credits: 4 },
      { category: "AEC/VAC/IKS", title: "Academic Writing & Digital Literacy (AEC)", credits: 2 },
    ],
  },
  4: {
    yearLabel: "Year 2 • Pedagogy & Classroom Dynamics",
    theme: "Educational Technology, ICT & Micro-Teaching",
    totalCredits: 20,
    courses: (s) => [
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][4][0], credits: 6 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][4][1], credits: 4 },
      { category: "Pedagogy", title: "Educational Technology & ICT Smart Classroom Lab", credits: 4 },
      { category: "Internship", title: "Simulated Micro-Teaching Practicum", credits: 2 },
      { category: "AEC/VAC/IKS", title: "Art, Drama & Theatre in Education (VAC)", credits: 4 },
    ],
  },
  5: {
    yearLabel: "Year 3 • Advanced Discipline & Pre-Internship",
    theme: "Curriculum Design & Inclusive Classrooms",
    totalCredits: 20,
    courses: (s) => [
      { category: "Education Foundation", title: "Curriculum, Assessment & Learning Analytics", credits: 4 },
      { category: "Education Foundation", title: "Inclusive Classroom Practices & CwSN Support", credits: 4 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][5][0], credits: 6 },
      { category: "Pedagogy", title: STREAM_CORE_PAPERS[s][5][1], credits: 4 },
      { category: "Internship", title: "Community Engagement & Fieldwork", credits: 2 },
    ],
  },
  6: {
    yearLabel: "Year 3 • Advanced Discipline & Pre-Internship",
    theme: "Pedagogical Mastery & 4-Week School Attachment",
    totalCredits: 20,
    courses: (s) => [
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][6][0], credits: 6 },
      { category: "Pedagogy", title: STREAM_CORE_PAPERS[s][6][1], credits: 4 },
      { category: "Internship", title: "4-Week Pre-Internship School Attachment & TLM Design", credits: 6 },
      { category: "AEC/VAC/IKS", title: "Indian Pedagogical Heritage & Ethics (IKS)", credits: 4 },
    ],
  },
  7: {
    yearLabel: "Year 4 • Intensive 16-Week Internship & Research",
    theme: "16-Week Full-Time School Teaching Internship",
    totalCredits: 20,
    courses: (s) => [
      { category: "Internship", title: STREAM_CORE_PAPERS[s][7][0], credits: 14 },
      { category: "Education Foundation", title: "Action Research Project & Reflective Teaching Portfolio", credits: 4 },
      { category: "Pedagogy", title: "Peer Observation & School Administration Exposure", credits: 2 },
    ],
  },
  8: {
    yearLabel: "Year 4 • Intensive 16-Week Internship & Research",
    theme: "Educational Leadership, Research & Capstone Viva",
    totalCredits: 20,
    courses: (s) => [
      { category: "Education Foundation", title: "Post-Internship Reflective Seminar & School Leadership", credits: 4 },
      { category: "Education Foundation", title: "Guidance, Counselling & Career Mentorship", credits: 4 },
      { category: "Core Discipline", title: STREAM_CORE_PAPERS[s][8][0], credits: 4 },
      { category: "Education Foundation", title: "Dissertation / Action Research Viva & Comprehensive Viva-Voce", credits: 8 },
    ],
  },
};

const CATEGORY_COLORS: Record<CourseItem["category"], string> = {
  "Core Discipline": "bg-navy-50 text-[#0B1F3A] border-[#0B1F3A]/20",
  "Education Foundation": "bg-maroon-50 text-[#7A1C1C] border-[#7A1C1C]/20",
  Pedagogy: "bg-gold-50 text-[#0B1F3A] border-[#C59B27]/50",
  "AEC/VAC/IKS": "bg-emerald-50 text-emerald-900 border-emerald-200",
  Internship: "bg-amber-100/70 text-[#7A1C1C] border-[#C59B27]/60",
};

const YEAR_LABELS_HI: Record<string, string> = {
  "Year 1 • Foundations & Disciplinary Core": "प्रथम वर्ष • आधारभूत एवं अनुशासनात्मक कोर",
  "Year 2 • Pedagogy & Classroom Dynamics": "द्वितीय वर्ष • शिक्षणशास्त्र एवं कक्षा गतिकी",
  "Year 3 • Advanced Discipline & Pre-Internship": "तृतीय वर्ष • उन्नत विषय एवं पूर्व-इंटर्नशिप",
  "Year 4 • Intensive 16-Week Internship & Research": "चतुर्थ वर्ष • गहन 16-सप्ताह इंटर्नशिप एवं शोध",
};

const THEMES_HI: Record<number, string> = {
  1: "शिक्षा का परिचय एवं मुख्य विषय",
  2: "शिक्षार्थी मनोविज्ञान एवं प्रारंभिक विद्यालय अवलोकन",
  3: "समकालीन भारत एवं मुख्य शिक्षणशास्त्रीय आधार",
  4: "शैक्षिक प्रौद्योगिकी, ICT एवं सूक्ष्म-शिक्षण",
  5: "पाठ्यचर्या निर्माण एवं समावेशी कक्षाएँ",
  6: "शिक्षणशास्त्रीय दक्षता एवं 4-सप्ताह विद्यालय संलग्नता",
  7: "16-सप्ताह पूर्णकालिक विद्यालय शिक्षण इंटर्नशिप",
  8: "शैक्षिक नेतृत्व, शोध एवं कैपस्टोन मौखिकी",
};

const CATEGORY_HI: Record<CourseItem["category"], string> = {
  "Core Discipline": "मुख्य विषय",
  "Education Foundation": "शिक्षा आधार",
  Pedagogy: "शिक्षणशास्त्र",
  "AEC/VAC/IKS": "AEC / VAC / IKS",
  Internship: "इंटर्नशिप",
};

const TITLE_HI: Record<string, string> = {
  "History / Political Science Major I": "इतिहास / राजनीति विज्ञान प्रमुख I",
  "Hindi / English Minor I": "हिंदी / अंग्रेज़ी गौण विषय I",
  "Sociology / Geography Major II": "समाजशास्त्र / भूगोल प्रमुख II",
  "Economics / Sanskrit Minor II": "अर्थशास्त्र / संस्कृत गौण II",
  "Modern Indian History & Polity III": "आधुनिक भारतीय इतिहास एवं राजव्यवस्था III",
  "Social Science Inquiry Lab": "सामाजिक विज्ञान अन्वेषण प्रयोगशाला",
  "Constitutional Studies & Economics IV": "संवैधानिक अध्ययन एवं अर्थशास्त्र IV",
  "Language & Literature Elective": "भाषा एवं साहित्य वैकल्पिक",
  "Advanced Humanities Specialization V": "उन्नत मानविकी विशेषज्ञता V",
  "Pedagogy of Social Sciences & Languages I": "सामाजिक विज्ञान एवं भाषा शिक्षणशास्त्र I",
  "Advanced Humanities Specialization VI": "उन्नत मानविकी विशेषज्ञता VI",
  "Pedagogy of Social Sciences & Languages II": "सामाजिक विज्ञान एवं भाषा शिक्षणशास्त्र II",
  "16-Week Supervised School Teaching Internship (Agra)": "16-सप्ताह पर्यवेक्षित विद्यालय शिक्षण इंटर्नशिप (आगरा)",
  "Contemporary Humanities & Policy Seminar": "समकालीन मानविकी एवं नीति सेमिनार",
  "Physics / Chemistry / Botany Major I": "भौतिकी / रसायन विज्ञान / वनस्पति विज्ञान प्रमुख I",
  "Mathematics / Zoology Minor I": "गणित / प्राणी विज्ञान गौण I",
  "Mechanics, Optics & Lab Instrumentation II": "यांत्रिकी, प्रकाशिकी एवं प्रयोगशाला उपकरण II",
  "Applied Calculus / Genetics Minor II": "अनुप्रयुक्त कलन / आनुवंशिकी गौण II",
  "Thermodynamics & Organic Chemistry III": "ऊष्मागतिकी एवं कार्बनिक रसायन III",
  "Computational & STEM Lab": "कम्प्यूटेशनल एवं STEM प्रयोगशाला",
  "Quantum Basics & Analytical Chemistry IV": "क्वांटम आधार एवं विश्लेषणात्मक रसायन IV",
  "Statistical Methods in Science": "विज्ञान में सांख्यिकीय विधियाँ",
  "Advanced Science Specialization V": "उन्नत विज्ञान विशेषज्ञता V",
  "Pedagogy of Physical & Biological Sciences I": "भौतिक एवं जीव विज्ञान शिक्षणशास्त्र I",
  "Advanced Science Specialization VI": "उन्नत विज्ञान विशेषज्ञता VI",
  "Pedagogy of Mathematics & Science II": "गणित एवं विज्ञान शिक्षणशास्त्र II",
  "16-Week Supervised STEM Teaching Internship (Agra)": "16-सप्ताह पर्यवेक्षित STEM शिक्षण इंटर्नशिप (आगरा)",
  "Modern Scientific Inquiry & Lab Research Seminar": "आधुनिक वैज्ञानिक अन्वेषण एवं शोध सेमिनार",
  "Financial Accounting & Business Organization I": "वित्तीय लेखांकन एवं व्यवसाय संगठन I",
  "Microeconomics Minor I": "व्यष्टि अर्थशास्त्र गौण I",
  "Corporate Accounting & Business Law II": "निगमित लेखांकन एवं व्यापार विधि II",
  "Business Statistics Minor II": "व्यावसायिक सांख्यिकी गौण II",
  "Cost Accounting & Macro Economics III": "लागत लेखांकन एवं समष्टि अर्थशास्त्र III",
  "E-Commerce & Tally Lab": "ई-कॉमर्स एवं टैली प्रयोगशाला",
  "Income Tax & Financial Management IV": "आयकर एवं वित्तीय प्रबंधन IV",
  "Entrepreneurship Development": "उद्यमिता विकास",
  "Auditing & Corporate Governance V": "अंकेक्षण एवं कॉर्पोरेट प्रशासन V",
  "Pedagogy of Commerce & Accountancy I": "वाणिज्य एवं लेखाशास्त्र शिक्षणशास्त्र I",
  "International Business & Banking VI": "अंतर्राष्ट्रीय व्यापार एवं बैंकिंग VI",
  "Pedagogy of Economics & Business Studies II": "अर्थशास्त्र एवं व्यावसायिक अध्ययन शिक्षणशास्त्र II",
  "16-Week Supervised Commerce Teaching Internship (Agra)": "16-सप्ताह पर्यवेक्षित वाणिज्य शिक्षण इंटर्नशिप (आगरा)",
  "Financial Literacy & Enterprise Education Seminar": "वित्तीय साक्षरता एवं उद्यम शिक्षा सेमिनार",
  "Introduction to Education & Constitutional Values": "शिक्षा का परिचय एवं संवैधानिक मूल्य",
  "Language & Communication (AEC) + Indian Knowledge Systems (IKS)": "भाषा एवं संप्रेषण (AEC) + भारतीय ज्ञान परंपरा (IKS)",
  "Learner & Learning Process (Educational Psychology)": "शिक्षार्थी एवं अधिगम प्रक्रिया (शैक्षिक मनोविज्ञान)",
  "Early School Observation Visits (2 Weeks)": "प्रारंभिक विद्यालय अवलोकन भ्रमण (2 सप्ताह)",
  "Environmental Education & Yoga Wellness (VAC)": "पर्यावरण शिक्षा एवं योग स्वास्थ्य (VAC)",
  "Contemporary India & Education": "समकालीन भारत एवं शिक्षा",
  "Pedagogy of School Subject-I (Stage-Specific)": "विद्यालयी विषय-I का शिक्षणशास्त्र (स्तर-विशिष्ट)",
  "Academic Writing & Digital Literacy (AEC)": "अकादमिक लेखन एवं डिजिटल साक्षरता (AEC)",
  "Educational Technology & ICT Smart Classroom Lab": "शैक्षिक प्रौद्योगिकी एवं ICT स्मार्ट कक्षा प्रयोगशाला",
  "Simulated Micro-Teaching Practicum": "सिमुलेटेड सूक्ष्म-शिक्षण अभ्यास",
  "Art, Drama & Theatre in Education (VAC)": "शिक्षा में कला, नाटक एवं रंगमंच (VAC)",
  "Curriculum, Assessment & Learning Analytics": "पाठ्यचर्या, मूल्यांकन एवं अधिगम विश्लेषण",
  "Inclusive Classroom Practices & CwSN Support": "समावेशी कक्षा अभ्यास एवं CwSN सहायता",
  "Community Engagement & Fieldwork": "सामुदायिक सहभागिता एवं क्षेत्रकार्य",
  "4-Week Pre-Internship School Attachment & TLM Design": "4-सप्ताह पूर्व-इंटर्नशिप विद्यालय संलग्नता एवं TLM निर्माण",
  "Indian Pedagogical Heritage & Ethics (IKS)": "भारतीय शिक्षणशास्त्रीय विरासत एवं नीतिशास्त्र (IKS)",
  "Action Research Project & Reflective Teaching Portfolio": "क्रियात्मक अनुसंधान परियोजना एवं चिंतनशील शिक्षण पोर्टफोलियो",
  "Peer Observation & School Administration Exposure": "सहकर्मी अवलोकन एवं विद्यालय प्रशासन अनुभव",
  "Post-Internship Reflective Seminar & School Leadership": "इंटर्नशिप-पश्चात चिंतनशील सेमिनार एवं विद्यालय नेतृत्व",
  "Guidance, Counselling & Career Mentorship": "मार्गदर्शन, परामर्श एवं करियर मेंटरशिप",
  "Dissertation / Action Research Viva & Comprehensive Viva-Voce": "लघु शोध प्रबंध / क्रियात्मक अनुसंधान मौखिकी एवं समग्र मौखिकी",
};

export function SemesterExplorer() {
  const { lang, t } = useLanguage();
  const se = t.curriculum.semesterExplorer;
  const [stream, setStream] = useState<StreamType>("B.A. B.Ed.");
  const [activeSem, setActiveSem] = useState<number>(1);

  const meta = SEMESTER_META[activeSem];
  const courses = meta.courses(stream);

  return (
    <section id="semester-explorer" className="space-y-6 scroll-mt-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
            {se.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
            {se.heading}
          </h2>
        </div>

        {/* Stream Selector */}
        <div
          className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-navy/10 shadow-sm"
          role="tablist"
          aria-label="Select stream for semester explorer"
        >
          {(["B.A. B.Ed.", "B.Sc. B.Ed.", "B.Com. B.Ed."] as StreamType[]).map(
            (s) => (
              <button
                key={s}
                type="button"
                role="tab"
                aria-selected={stream === s}
                onClick={() => setStream(s)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  stream === s
                    ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
                    : "text-[#0B1F3A] hover:bg-navy-50"
                }`}
              >
                {s}
              </button>
            )
          )}
        </div>
      </div>

      {/* Semester Tabs */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Select Semester I to VIII"
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
          <button
            key={sem}
            type="button"
            role="tab"
            aria-selected={activeSem === sem}
            onClick={() => setActiveSem(sem)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeSem === sem
                ? "bg-[#7A1C1C] text-white shadow-sm border border-[#C59B27]/50"
                : "bg-white text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
            }`}
            >
              {se.semPrefix} {sem}
            </button>
          ))}
        </div>

        {/* Active Semester Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-institutional">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
                {stream} • {lang === "hi" ? (YEAR_LABELS_HI[meta.yearLabel] ?? meta.yearLabel) : meta.yearLabel}
              </p>
              <h3 className="font-serif text-xl font-bold text-[#0B1F3A] mt-0.5">
                {se.semesterWord} {activeSem}: {lang === "hi" ? (THEMES_HI[activeSem] ?? meta.theme) : meta.theme}
              </h3>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-gold-50 text-[#0B1F3A] text-xs font-bold border border-[#C59B27]/50">
              {meta.totalCredits} {se.creditsWord}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((course) => (
              <div
                key={course.title}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-navy/10 flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      CATEGORY_COLORS[course.category]
                    }`}
                  >
                    {lang === "hi" ? CATEGORY_HI[course.category] : course.category}
                  </span>
                  <p className="text-sm font-semibold text-[#0B1F3A] leading-snug">
                    {lang === "hi" ? (TITLE_HI[course.title] ?? course.title) : course.title}
                  </p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white border border-navy/15 text-[#0B1F3A] shrink-0">
                  {course.credits} {se.crShort}
                </span>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
}
