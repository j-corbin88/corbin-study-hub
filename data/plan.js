// Cole's week plan. The daily check keeps "due" and "coming" up to date from his assignments calendar.
// The study sessions are worked out by the site from the due items (see weekPlan in app.js).
// kind: test | quiz | verse | task (tasks get no study sessions).
// setId: a built study set (makes the item green and tappable); leave it out while waiting on material.
window.STUDY = window.STUDY || { content: {} };
STUDY.plan = {
  cole: {
    updated: "2026-12-18",
    // evening capacity in minutes by weekday number (0 = Sun). free: true marks evenings used for head starts.
    evenings: {
      1: { label: "Soccer night", cap: 40 },
      2: { label: "Free evening", cap: 70, free: true },
      3: { label: "Soccer night", cap: 40 },
      4: { label: "Free evening", cap: 70, free: true },
      5: { label: "No homework", cap: 0 }
    },
    fillers: [
      { subject: "english", label: "English mixed review", setId: "__review", practice: "keep words fresh" },
      { subject: "theology", label: "Theology review", setId: "ignatius-ch-4-6-7", practice: "missed questions" }
    ],
    due: [
      { date: "2026-12-14", subject: "math", subj: "Math", kind: "quiz", title: "Math quiz: proportions (do the ratios form a proportion; solve by scaling and cross-products)", needs: "needs study guide", send: "Proportions notes", studyLabel: "Proportions", studyNeeds: "needs notes" },
      { date: "2026-12-14", subject: "english", subj: "English", kind: "test", title: "Wink comprehension test", setId: "wink-ch-9-18-practice", ready: "Wink chapters 9-18 practice test, 18 questions, plus chapters 19-31 sets ready", studyLabel: "Wink", studyKey: "english-wink", practice: "practice test" },
      { date: "2026-12-14", subject: "latin", subj: "Latin", kind: "task", title: "Latin Ch. 4: \"Archaeology\" and \"Civilization\" reading comprehension questions" },
      { date: "2026-12-14", subject: "pe", subj: "PE", kind: "task", title: "PE uniform" },
      { date: "2026-12-15", subject: "english", subj: "English", kind: "test", title: "Wink writing test (short answers and paragraph)", setId: "wink-ch-19-31-questions", ready: "Wink discussion questions ready", studyLabel: "Wink", studyKey: "english-wink", practice: "answer questions out loud" },
      { date: "2026-12-15", subject: "latin", subj: "Latin", kind: "task", title: "Latin Colores presentation (say 7 colors in Latin from memory, with props)" },
      { date: "2026-12-15", subject: "math", subj: "Math", kind: "task", title: "Math Chapter 3 review worksheet" },
      { date: "2026-12-15", subject: "pe", subj: "PE", kind: "task", title: "PE uniform" },
      { date: "2026-12-15", subject: "theology", subj: "Theology", kind: "task", title: "Independent World Changer planning page" },
      { date: "2026-12-16", subject: "math", subj: "Math", kind: "test", title: "Math Chapter 3 test (ratios, rates and unit rates, proportions)", needs: "needs study guide", send: "Chapter 3 review or study guide", studyLabel: "Math Chapter 3", studyNeeds: "needs study guide" },
      { date: "2026-12-16", subject: "science", subj: "Science", kind: "quiz", title: "Plant quiz (extra credit also posted)", needs: "needs plant notes", send: "Plant unit notes or study guide", studyLabel: "Plant quiz", studyNeeds: "needs notes" },
      { date: "2026-12-17", subject: "civics", subj: "Civics", kind: "task", title: "American values poster (assignment in OneNote) and Warm-Up Check #1-15" },
      { date: "2026-12-17", subject: "english", subj: "English", kind: "task", title: "Q2 Cumulative Test review homework: Vocabulary and Verbs (OneNote, Grammar folder)" },
      { date: "2026-12-17", subject: "theology", subj: "Theology", kind: "verse", title: "Memory Verse Recitation #5 (Isaiah 9:6)", needs: "no Memory Verse #5 entry on the calendar yet", send: "Memory Verse #5 text (Isaiah 9:6), or OK to build it from the recitation entry", studyLabel: "Memory Verse #5", studyNeeds: "needs verse set" }
    ],
    coming: [
      { date: "2026-12-18", text: "Christmas break (all day)" },
      { date: "2026-12-21", text: "Christmas break" },
      { date: "2026-12-22", text: "Christmas break" },
      { date: "2026-12-23", text: "Christmas break" },
      { date: "2026-12-24", text: "Christmas break" },
      { date: "2026-12-25", text: "Christmas break" },
      { date: "2026-12-28", text: "Christmas break" },
      { date: "2026-12-29", text: "Christmas break" },
      { date: "2026-12-30", text: "Christmas break" },
      { date: "2026-12-31", text: "New Year's Eve holiday" },
      { date: "2027-01-01", text: "New Year's Day holiday" },
      { date: "2027-01-04", text: "Sugar Rush robotics tournament in Hershey (Jan 3-4)" },
      { date: "2027-01-04", text: "Classes resume after Christmas break" }
    ]
  }
};
