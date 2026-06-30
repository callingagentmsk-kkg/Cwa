/* ============================================================
   CWA SCIENCE CLASSES — Website Data
   Yahan se aap aasani se content edit kar sakte hain:
   - Batches (videos + PDFs)
   - Notices (marquee)
   - Weekly Test Results
   ============================================================ */

/* ---------- NOTICES (scrolling marquee) ---------- */
const NOTICES = [
  "🎉 Naye session ki admission shuru ho chuki hai — Class 9 se 12 (PCM)!",
  "📹 Class 10 Physics ke naye Video Lectures upload ho gaye hain.",
  "📝 Is Sunday ko Weekly Test hai — sabhi students taiyaar rahein!",
  "📚 Naye PDF Notes har batch ke andar uplabdh hain.",
  "☎️ Admission Helpline (24/7): +91 6207434940"
];

/* ---------- BATCHES ----------
   Har batch ke andar 'videos' aur 'pdfs' arrays hain.
   video.url me YouTube video / playlist link daalein.
   pdf.url me PDF ka direct link / Google Drive link daalein.
*/
const BATCHES = [
  {
    id: "class9",
    title: "Class 9 — PCM",
    sub: "Bihar Board • Foundation",
    icon: "fa-atom",
    desc: "Physics, Chemistry aur Maths ki strong foundation Class 9 ke liye.",
    videos: [
      { title: "Physics — Motion (Ch 8)", dur: "42 min", url: "https://www.youtube.com/results?search_query=class+9+physics+motion" },
      { title: "Chemistry — Matter Around Us", dur: "38 min", url: "https://www.youtube.com/results?search_query=class+9+chemistry+matter" },
      { title: "Maths — Number System", dur: "51 min", url: "https://www.youtube.com/results?search_query=class+9+maths+number+system" }
    ],
    pdfs: [
      { title: "Physics Notes — Motion", size: "1.2 MB", url: "#" },
      { title: "Chemistry Notes — Matter", size: "0.9 MB", url: "#" },
      { title: "Maths Practice Sheet", size: "1.5 MB", url: "#" }
    ]
  },
  {
    id: "class10",
    title: "Class 10 — PCM",
    sub: "Bihar Board • Board Exam",
    icon: "fa-flask",
    desc: "Board exam ke liye complete Physics, Chemistry & Maths preparation.",
    videos: [
      { title: "Physics — Light: Reflection", dur: "47 min", url: "https://www.youtube.com/results?search_query=class+10+physics+light" },
      { title: "Chemistry — Acids, Bases & Salts", dur: "44 min", url: "https://www.youtube.com/results?search_query=class+10+chemistry+acids+bases" },
      { title: "Maths — Quadratic Equations", dur: "55 min", url: "https://www.youtube.com/results?search_query=class+10+maths+quadratic" }
    ],
    pdfs: [
      { title: "Physics — Light Full Notes", size: "1.8 MB", url: "#" },
      { title: "Chemistry — Full Chapter PDF", size: "2.1 MB", url: "#" },
      { title: "Maths — Important Questions", size: "1.7 MB", url: "#" }
    ]
  },
  {
    id: "class11",
    title: "Class 11 — PCM",
    sub: "Bihar Board • Senior Secondary",
    icon: "fa-square-root-variable",
    desc: "Advanced concepts Physics, Chemistry & Maths Class 11 ke liye.",
    videos: [
      { title: "Physics — Kinematics", dur: "58 min", url: "https://www.youtube.com/results?search_query=class+11+physics+kinematics" },
      { title: "Chemistry — Mole Concept", dur: "49 min", url: "https://www.youtube.com/results?search_query=class+11+chemistry+mole+concept" },
      { title: "Maths — Trigonometry", dur: "1h 02m", url: "https://www.youtube.com/results?search_query=class+11+maths+trigonometry" }
    ],
    pdfs: [
      { title: "Physics — Kinematics Notes", size: "2.4 MB", url: "#" },
      { title: "Chemistry — Mole Concept PDF", size: "1.9 MB", url: "#" },
      { title: "Maths — Trigonometry Formula Sheet", size: "1.1 MB", url: "#" }
    ]
  },
  {
    id: "class12",
    title: "Class 12 — PCM",
    sub: "Bihar Board • Board + Competitive",
    icon: "fa-bolt",
    desc: "Board exam aur competitive level ke liye Physics, Chemistry & Maths.",
    videos: [
      { title: "Physics — Electrostatics", dur: "1h 05m", url: "https://www.youtube.com/results?search_query=class+12+physics+electrostatics" },
      { title: "Chemistry — Electrochemistry", dur: "52 min", url: "https://www.youtube.com/results?search_query=class+12+chemistry+electrochemistry" },
      { title: "Maths — Integration", dur: "1h 11m", url: "https://www.youtube.com/results?search_query=class+12+maths+integration" }
    ],
    pdfs: [
      { title: "Physics — Electrostatics Notes", size: "2.8 MB", url: "#" },
      { title: "Chemistry — Full Notes PDF", size: "3.0 MB", url: "#" },
      { title: "Maths — Integration Practice", size: "2.2 MB", url: "#" }
    ]
  }
];

/* ---------- WEEKLY TEST RESULTS ----------
   Student enters CLASS + MOBILE NUMBER → result shows.
   Key format: "class-mobile"  (e.g. "10-9876543210")
   Yahan apne actual students ke result add karein.
*/
const RESULTS = {
  "9-1234567890": {
    name: "Rahul Kumar", roll: "CWA-9-01", testName: "Weekly Test #5",
    marks: { Physics: 28, Chemistry: 25, Maths: 30 }, max: 30
  },
  "10-9876543210": {
    name: "Priya Singh", roll: "CWA-10-07", testName: "Weekly Test #5",
    marks: { Physics: 27, Chemistry: 29, Maths: 26 }, max: 30
  },
  "11-9999999999": {
    name: "Aman Raj", roll: "CWA-11-03", testName: "Weekly Test #5",
    marks: { Physics: 24, Chemistry: 22, Maths: 28 }, max: 30
  },
  "12-8888888888": {
    name: "Sneha Gupta", roll: "CWA-12-12", testName: "Weekly Test #5",
    marks: { Physics: 29, Chemistry: 28, Maths: 30 }, max: 30
  },
  // DEMO: koi bhi class ke saath ye mobile try karein
  "10-0000000000": {
    name: "Demo Student", roll: "CWA-DEMO", testName: "Weekly Test (Demo)",
    marks: { Physics: 26, Chemistry: 24, Maths: 27 }, max: 30
  }
};
