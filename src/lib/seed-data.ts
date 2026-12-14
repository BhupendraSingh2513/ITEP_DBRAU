export const SEED_NOTICES = [
  {
    title:
      "NCET-2026 Counseling & Registration Schedule for ITEP (B.A. B.Ed. / B.Sc. B.Ed. / B.Com. B.Ed.)",
    category: "Admission",
    date: new Date("2026-07-12"),
    isNew: true,
    isPinned: true,
    pdfUrl: "/sample-docs/ncet-counseling-schedule-2026.pdf",
    description:
      "Candidates who have appeared in NTA NCET-2026 are invited to register on the DBRAU Samarth Admission Portal for Phase-I counseling and document verification at Paliwal Park Campus.",
  },
  {
    title:
      "Approved Seat Matrix & Reservation Roster for Academic Session 2026–27 (NCTE Unit Norms)",
    category: "Admission",
    date: new Date("2026-07-08"),
    isNew: true,
    isPinned: true,
    pdfUrl: "/sample-docs/itep-seat-matrix-2026.pdf",
    description:
      "University notification detailing unit-wise intake for B.A. B.Ed. (100 seats), B.Sc. B.Ed. (50 seats), and B.Com. B.Ed. (50 seats) with UP State vertical and horizontal reservation.",
  },
  {
    title:
      "End-Semester Examination Timetable (Semester I & III) — November/December 2026",
    category: "Exam & Timetable",
    date: new Date("2026-11-18"),
    isNew: true,
    isPinned: true,
    pdfUrl: "/sample-docs/itep-sem-exam-timetable.pdf",
    description:
      "Official examination schedule for Foundation of Education, Stage-Specific Pedagogy, and Disciplinary papers at Khandari Examination Centre.",
  },
  {
    title:
      "UP State Post-Matric Scholarship & National Scholarship Portal (NSP) Renewal Circular",
    category: "Scholarship",
    date: new Date("2026-10-25"),
    isNew: true,
    isPinned: false,
    pdfUrl: "/sample-docs/up-scholarship-circular-2026.pdf",
    description:
      "All eligible ITEP students are directed to submit hard copies of their UP Scholarship / NSP verification forms along with fee receipts at the Department Office.",
  },
  {
    title:
      "16-Week School Internship Orientation & Partner School Allotment List (Agra District)",
    category: "General",
    date: new Date("2026-10-14"),
    isNew: false,
    isPinned: false,
    pdfUrl: "/sample-docs/internship-allotment-agra.pdf",
    description:
      "Final-year ITEP trainees are informed of their allotment across Kendriya Vidyalayas, Rajkiya Inter Colleges, and CBSE-affiliated partner schools in Agra.",
  },
  {
    title:
      "Mandatory UGC Anti-Ragging Online Undertaking Submission for All Newly Admitted Students",
    category: "General",
    date: new Date("2026-09-02"),
    isNew: false,
    isPinned: false,
    pdfUrl: "/sample-docs/anti-ragging-undertaking.pdf",
    description:
      "In compliance with UGC Regulations, every student must submit the signed Anti-Ragging affidavit at antiragging.in and deposit the reference slip.",
  },
  {
    title:
      "Two-Day National Workshop on Indian Knowledge Systems (IKS) & Inclusive Pedagogy",
    category: "General",
    date: new Date("2026-08-22"),
    isNew: false,
    isPinned: false,
    pdfUrl: "/sample-docs/iks-workshop-brochure.pdf",
    description:
      "Department of Education, DBRAU Agra invites paper abstracts and participation from ITEP teacher-trainees for the NEP 2020 IKS colloquium.",
  },
  {
    title:
      "Academic Calendar for 4-Year ITEP (Odd & Even Semesters 2026–27)",
    category: "Exam & Timetable",
    date: new Date("2026-08-01"),
    isNew: false,
    isPinned: false,
    pdfUrl: "/sample-docs/itep-academic-calendar-2026.pdf",
    description:
      "Complete academic schedule covering induction, micro-teaching labs, community engagement camps, mid-term assessments, and semester breaks.",
  },
];

export const SEED_FACULTY = [
  {
    name: "Prof. (Dr.) Arvind Kumar Mishra",
    designation: "Head of Department",
    stream: "Education",
    qualifications: "M.A. (Education), M.Ed., NET-JRF, Ph.D. (BHU)",
    specialization: "Educational Philosophy, NEP 2020 & Teacher Education",
    email: "hod.education@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    order: 1,
  },
  {
    name: "Prof. (Dr.) Sunita Sharma",
    designation: "Professor",
    stream: "Education",
    qualifications: "M.Sc. (Botany), M.Ed., NET, Ph.D.",
    specialization: "Curriculum Design, Science Pedagogy & Assessment",
    email: "sunita.sharma@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    order: 2,
  },
  {
    name: "Dr. Rajeshwar Prasad Tiwari",
    designation: "Associate Professor",
    stream: "Education",
    qualifications: "M.A. (Psychology), M.Ed., UGC-NET, Ph.D.",
    specialization: "Educational Psychology, Guidance & Counselling",
    email: "rp.tiwari@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    order: 3,
  },
  {
    name: "Dr. Meenakshi Verma",
    designation: "Assistant Professor",
    stream: "Education",
    qualifications: "M.A., M.Ed., UGC-NET, Ph.D.",
    specialization: "ICT in Education, Micro-Teaching & Inclusive Classrooms",
    email: "meenakshi.verma@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    order: 4,
  },
  {
    name: "Dr. Vivek Vardhan Singh",
    designation: "Associate Professor",
    stream: "Liberal Arts",
    qualifications: "M.A. (History), NET-JRF, Ph.D. (JNU)",
    specialization: "Modern Indian History & Social Science Pedagogy",
    email: "vivek.history@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    order: 5,
  },
  {
    name: "Dr. Ananya Chaturvedi",
    designation: "Assistant Professor",
    stream: "Liberal Arts",
    qualifications: "M.A. (English Literature), UGC-NET, Ph.D.",
    specialization: "ELT, Language Acquisition & Indian Knowledge Systems",
    email: "ananya.english@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80",
    order: 6,
  },
  {
    name: "Prof. (Dr.) Devendra Pratap Gupta",
    designation: "Professor",
    stream: "Sciences",
    qualifications: "M.Sc. (Physics), CSIR-NET, Ph.D. (IIT Roorkee)",
    specialization: "Experimental Physics & STEM Pedagogy",
    email: "dp.gupta@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    order: 7,
  },
  {
    name: "Dr. Shalini Agarwal",
    designation: "Assistant Professor",
    stream: "Sciences",
    qualifications: "M.Sc. (Mathematics), CSIR-NET, Ph.D.",
    specialization: "Applied Mathematics & Computational Thinking",
    email: "shalini.maths@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
    order: 8,
  },
  {
    name: "Dr. Pradeep Kumar Bansal",
    designation: "Associate Professor",
    stream: "Commerce",
    qualifications: "M.Com., MBA, UGC-NET, Ph.D.",
    specialization: "Financial Accounting & Commerce Pedagogy",
    email: "pk.bansal@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    order: 9,
  },
  {
    name: "Dr. Rituja Saxena",
    designation: "Assistant Professor",
    stream: "Commerce",
    qualifications: "M.Com., M.Ed., UGC-NET, Ph.D.",
    specialization: "Business Economics & Entrepreneurship Education",
    email: "rituja.saxena@dbrau.ac.in",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    order: 10,
  },
];

export const SEED_SYLLABUS = [
  {
    programme: "B.A. B.Ed.",
    semester: 1,
    title: "Evolution of Indian Education & Constitutional Values",
    nepCategory: "Foundations of Education",
    credits: 4,
    pdfUrl: "/sample-docs/ba-bed-sem1-foundations.pdf",
  },
  {
    programme: "B.A. B.Ed.",
    semester: 2,
    title: "Child Development, Learning & Inclusive Classrooms",
    nepCategory: "Foundations of Education",
    credits: 4,
    pdfUrl: "/sample-docs/ba-bed-sem2-psychology.pdf",
  },
  {
    programme: "B.A. B.Ed.",
    semester: 3,
    title: "History & Political Science — Disciplinary Major I",
    nepCategory: "Disciplinary / Interdisciplinary",
    credits: 6,
    pdfUrl: "/sample-docs/ba-bed-sem3-social-science.pdf",
  },
  {
    programme: "B.A. B.Ed.",
    semester: 5,
    title: "Stage-Specific Pedagogy of Social Sciences & Languages",
    nepCategory: "Stage-Specific Pedagogy",
    credits: 4,
    pdfUrl: "/sample-docs/ba-bed-sem5-pedagogy.pdf",
  },
  {
    programme: "B.A. B.Ed.",
    semester: 7,
    title: "16-Week School Internship & Action Research Practicum",
    nepCategory: "School Experience & Internship",
    credits: 12,
    pdfUrl: "/sample-docs/ba-bed-sem7-internship.pdf",
  },
  {
    programme: "B.Sc. B.Ed.",
    semester: 1,
    title: "Foundations of Science Education & Indian Knowledge Systems",
    nepCategory: "VAC / IKS",
    credits: 4,
    pdfUrl: "/sample-docs/bsc-bed-sem1-iks.pdf",
  },
  {
    programme: "B.Sc. B.Ed.",
    semester: 2,
    title: "Mechanics, Optics & Laboratory Instrumentation",
    nepCategory: "Disciplinary / Interdisciplinary",
    credits: 6,
    pdfUrl: "/sample-docs/bsc-bed-sem2-physics.pdf",
  },
  {
    programme: "B.Sc. B.Ed.",
    semester: 4,
    title: "Educational Technology, ICT Tools & Digital Lab Design",
    nepCategory: "Skill Enhancement (SEC)",
    credits: 4,
    pdfUrl: "/sample-docs/bsc-bed-sem4-ict.pdf",
  },
  {
    programme: "B.Sc. B.Ed.",
    semester: 6,
    title: "Pedagogy of Physical & Biological Sciences (Secondary)",
    nepCategory: "Stage-Specific Pedagogy",
    credits: 4,
    pdfUrl: "/sample-docs/bsc-bed-sem6-pedagogy.pdf",
  },
  {
    programme: "B.Com. B.Ed.",
    semester: 1,
    title: "Financial Accounting & Business Organization",
    nepCategory: "Disciplinary / Interdisciplinary",
    credits: 6,
    pdfUrl: "/sample-docs/bcom-bed-sem1-accounting.pdf",
  },
  {
    programme: "B.Com. B.Ed.",
    semester: 3,
    title: "Academic Writing, Communication & Multilingual Proficiency",
    nepCategory: "Ability Enhancement (AEC)",
    credits: 3,
    pdfUrl: "/sample-docs/bcom-bed-sem3-aec.pdf",
  },
  {
    programme: "B.Com. B.Ed.",
    semester: 6,
    title: "Pedagogy of Commerce & Accountancy (Secondary Stage)",
    nepCategory: "Stage-Specific Pedagogy",
    credits: 4,
    pdfUrl: "/sample-docs/bcom-bed-sem6-pedagogy.pdf",
  },
];

export const SEED_DISCLOSURES = [
  {
    title:
      "NCTE Recognition Order for 4-Year Integrated Teacher Education Programme (ITEP)",
    category: "NCTE Recognition",
    referenceNo: "NCTE/NRC/UP-ITEP/2025-26/4418",
    issueDate: new Date("2025-05-14"),
    pdfUrl: "/sample-docs/ncte-recognition-order.pdf",
  },
  {
    title:
      "NCTE Intake Approval Letter — B.A. B.Ed. (2 Units), B.Sc. B.Ed. (1 Unit), B.Com. B.Ed. (1 Unit)",
    category: "NCTE Recognition",
    referenceNo: "NCTE/ITEP/DBRAU/INTAKE-2026",
    issueDate: new Date("2026-03-10"),
    pdfUrl: "/sample-docs/ncte-intake-approval.pdf",
  },
  {
    title:
      "Notarized Faculty Appointment & Qualification Affidavit (As per NCTE Appendix-13)",
    category: "Faculty Affidavit",
    referenceNo: "DBRAU/REG/EDU-AFF/2026/109",
    issueDate: new Date("2026-06-01"),
    pdfUrl: "/sample-docs/faculty-affidavit-2026.pdf",
  },
  {
    title:
      "Land Ownership & Built-Up Area Compliance Certificate (Paliwal Park & Khandari Campus)",
    category: "Land & Building",
    referenceNo: "AGRA/PWD/EDU-BLDG/2025/882",
    issueDate: new Date("2025-04-20"),
    pdfUrl: "/sample-docs/land-building-certificate.pdf",
  },
  {
    title:
      "Fire Safety & Building Structural Stability Certificate (Khandari Academic Block)",
    category: "Land & Building",
    referenceNo: "UPFS/AGRA/NOC-2026/312",
    issueDate: new Date("2026-01-19"),
    pdfUrl: "/sample-docs/fire-structural-noc.pdf",
  },
  {
    title:
      "Audited Income & Expenditure Statement and Balance Sheet (FY 2025–26)",
    category: "Financial Audit",
    referenceNo: "DBRAU/FIN/AUDIT-2026/045",
    issueDate: new Date("2026-06-28"),
    pdfUrl: "/sample-docs/audited-balance-sheet-2025-26.pdf",
  },
];

export const SEED_GALLERY = [
  {
    title: "NEP 2020 Teacher Education National Seminar",
    category: "Workshops",
    date: new Date("2026-09-15"),
    imageUrl:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
    caption:
      "Faculty and ITEP scholars during the National Seminar on Multidisciplinary Pedagogy at Paliwal Park Auditorium.",
  },
  {
    title: "Micro-Teaching & Peer Feedback Lab",
    category: "Micro-Teaching",
    date: new Date("2026-10-03"),
    imageUrl:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
    caption:
      "B.A. B.Ed. Semester III trainees practicing stimulus variation and questioning skills in the smart micro-teaching studio.",
  },
  {
    title: "Partner School Observation Visit — Agra",
    category: "School Visits",
    date: new Date("2026-10-18"),
    imageUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    caption:
      "Pre-internship classroom observation and lesson study with mentor teachers at Kendriya Vidyalaya No. 1, Agra.",
  },
  {
    title: "Shikshak Parv Cultural & Theatre Showcase",
    category: "Cultural",
    date: new Date("2026-09-05"),
    imageUrl:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80",
    caption:
      "Teachers' Day celebration featuring street theatre on inclusive education and Braj heritage folk performances.",
  },
  {
    title: "ICT & Smart Classroom Simulation Workshop",
    category: "Workshops",
    date: new Date("2026-08-29"),
    imageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    caption:
      "Hands-on training on interactive flat panels, GeoGebra, and virtual science labs for B.Sc. B.Ed. students.",
  },
  {
    title: "STEM Pedagogy Demonstration Session",
    category: "Micro-Teaching",
    date: new Date("2026-10-28"),
    imageUrl:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    caption:
      "Inquiry-based science demonstration prepared by B.Sc. B.Ed. students in the Curriculum & Pedagogy Lab.",
  },
  {
    title: "Community Engagement & Rural School Outreach",
    category: "School Visits",
    date: new Date("2026-11-04"),
    imageUrl:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=80",
    caption:
      "Foundational literacy and numeracy (FLN) activity camp conducted by ITEP students in Fatehabad block schools.",
  },
  {
    title: "Annual Convocation & Heritage March",
    category: "Cultural",
    date: new Date("2026-11-12"),
    imageUrl:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    caption:
      "Academic procession at Dr. Bhimrao Ambedkar University, Paliwal Park heritage campus.",
  },
];

export const SEED_GRIEVANCES = [
  {
    ticketId: "DBRAU-ITEP-2026-1042",
    studentName: "Aarav Kulshreshtha",
    enrollmentOrRollNo: "DBRAU2026ITEP018",
    email: "aarav.k@student.dbrau.ac.in",
    phone: "9837011223",
    category: "Scholarship",
    message:
      "Requesting verification status update for UP Post-Matric Scholarship renewal application submitted on 28 October.",
    status: "In Review",
    createdAt: new Date("2026-11-10"),
  },
  {
    ticketId: "DBRAU-ITEP-2026-1089",
    studentName: "Priya Chauhan",
    enrollmentOrRollNo: "DBRAU2025ITEP064",
    email: "priya.c@student.dbrau.ac.in",
    phone: "9758044556",
    category: "Academic",
    message:
      "Seeking correction in elective pedagogy subject code reflected on provisional Semester III registration slip.",
    status: "Resolved",
    createdAt: new Date("2026-11-02"),
  },
  {
    ticketId: "DBRAU-ITEP-2026-1105",
    studentName: "Rohan Pachauri",
    enrollmentOrRollNo: "DBRAU2026ITEP091",
    email: "rohan.p@student.dbrau.ac.in",
    phone: "9412277889",
    category: "Infrastructure",
    message:
      "Requesting extended evening hours for the Departmental Psychology & Resource Library during internal assessment week.",
    status: "Pending",
    createdAt: new Date("2026-11-21"),
  },
];
