// Cole's week plan. The daily check keeps "due" and "coming" up to date from his assignments calendar.
// The study sessions are worked out by the site from the due items (see weekPlan in app.js).
// kind: test | quiz | verse | task (tasks get no study sessions).
// setId: a built study set (makes the item green and tappable); leave it out while waiting on material.
window.STUDY = window.STUDY || { content: {} };
STUDY.plan = {
  cole: {
    updated: "2026-12-12",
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
      { date: "2026-12-07", subject: "latin", subj: "Latin", kind: "quiz", title: "Latin Ch. 3 closed note quiz (Hands Up Latin Ch 3 stories 1-4, Greek letters, emotion words, numbers 1-20, question words, place words, Greek words)", ready: "Sample quiz practice, 147 questions ready", setId: "latin-ch3-practice", studyLabel: "Latin Ch. 3", practice: "practice test" },
      { date: "2026-12-07", subject: "civics", subj: "Civics", kind: "task", title: "American values brainstorm sheet check" },
      { date: "2026-12-07", subject: "science", subj: "Science", kind: "task", title: "Viruses and Bacteria test extra credit", needs: "no details on the calendar", send: "Extra credit instructions for the Viruses and Bacteria test" },
      { date: "2026-12-07", subject: "science", subj: "Science", kind: "test", title: "Viruses and Bacteria test", needs: "needs virus notes (bacteria cell set is ready)", send: "Virus notes or study guide for the Viruses and Bacteria test", studyLabel: "Viruses and Bacteria", studyNeeds: "needs virus notes" },
      { date: "2026-12-08", subject: "science", subj: "Science", kind: "task", title: "CDC Outbreak (OneNote labs and activities section)" },
      { date: "2026-12-09", subject: "english", subj: "English", kind: "task", title: "Lesson 6 vocabulary worksheet (roots, definitions, parts of speech, sentence completions)" },
      { date: "2026-12-09", subject: "english", subj: "English", kind: "task", title: "Miss Awful comprehension questions (classwork grade)" },
      { date: "2026-12-11", subject: "science", subj: "Science", kind: "task", title: "The Amazing Way Plants Defend Themselves" },
      { date: "2026-12-11", subject: "latin", subj: "Latin", kind: "task", title: "Latin Ch. 3: Hercules and the Twelve Labors" },
      { date: "2026-12-11", subject: "english", subj: "English", kind: "quiz", title: "English vocab quiz: Chapter 6 definitions (Gravity Is Good for Everyone)", setId: "gravity-words", ready: true, studyLabel: "Chapter 6 words", studyKey: "english-ch6", practice: "spelling, meanings, parts of speech, sentences" },
      { date: "2026-12-11", subject: "english", subj: "English", kind: "quiz", title: "Chapter 6 spelling quiz", setId: "gravity-words-spelling", ready: "Chapter 6 spelling, 8 words ready", studyLabel: "Chapter 6 words", studyKey: "english-ch6", practice: "spelling, meanings, parts of speech, sentences" },
      { date: "2026-12-14", subject: "math", subj: "Math", kind: "quiz", title: "Math quiz: proportions (do the ratios form a proportion; solve by scaling and cross-products)", needs: "needs study guide", send: "Proportions notes", studyLabel: "Proportions", studyNeeds: "needs notes" },
      { date: "2026-12-14", subject: "english", subj: "English", kind: "test", title: "Wink comprehension test", setId: "wink-ch-9-18-practice", ready: "Wink chapters 9-18 practice test, 18 questions, plus chapters 19-31 sets ready", studyLabel: "Wink", studyKey: "english-wink", practice: "practice test" },
      { date: "2026-12-14", subject: "civics", subj: "Civics", kind: "task", title: "American values poster (assignment in OneNote)" },
      { date: "2026-12-14", subject: "latin", subj: "Latin", kind: "task", title: "Latin Ch. 4: \"Archaeology\" and \"Civilization\" reading comprehension questions" },
      { date: "2026-12-14", subject: "pe", subj: "PE", kind: "task", title: "PE uniform" },
      { date: "2026-12-15", subject: "english", subj: "English", kind: "test", title: "Wink writing test (short answers and paragraph)", setId: "wink-ch-19-31-questions", ready: "Wink discussion questions ready", studyLabel: "Wink", studyKey: "english-wink", practice: "answer questions out loud" },
      { date: "2026-12-15", subject: "theology", subj: "Theology", kind: "task", title: "Independent World Changer planning page" },
      { date: "2026-12-16", subject: "math", subj: "Math", kind: "test", title: "Math Chapter 3 test (ratios, rates and unit rates, proportions)", needs: "needs study guide", send: "Chapter 3 review or study guide", studyLabel: "Math Chapter 3", studyNeeds: "needs study guide" },
      { date: "2026-12-17", subject: "theology", subj: "Theology", kind: "verse", title: "Memory Verse Recitation #5 (Isaiah 9:6)", needs: "no Memory Verse #5 entry on the calendar yet", send: "Memory Verse #5 text (Isaiah 9:6), or OK to build it from the recitation entry", studyLabel: "Memory Verse #5", studyNeeds: "needs verse set" }
    ],
    coming: [
      { date: "2026-12-12", text: "Robotics: Knight's Melee MS Open Tournament" },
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
      { date: "2027-01-01", text: "New Year's Day holiday" }
    ]
  }
};
