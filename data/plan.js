// Cole's week plan. The daily check keeps "due" and "coming" up to date from his assignments calendar.
// The study sessions are worked out by the site from the due items (see weekPlan in app.js).
// kind: test | quiz | verse | task (tasks get no study sessions).
// setId: a built study set (makes the item green and tappable); leave it out while waiting on material.
window.STUDY = window.STUDY || { content: {} };
STUDY.plan = {
  cole: {
    updated: "2026-12-05",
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
      { date: "2026-12-01", subject: "latin", subj: "Latin", kind: "task", title: "Ch. 3: gods and goddesses, picture description (places, emotions)" },
      { date: "2026-12-02", subject: "english", subj: "English", kind: "task", title: "Nouns and pronouns usage homework (OneNote, review for the test)" },
      { date: "2026-12-02", subject: "science", subj: "Science", kind: "task", title: "Bacteria and virus review (OneNote homework section)" },
      { date: "2026-12-03", subject: "math", subj: "Math", kind: "task", title: "Rates and unit rates (worksheet 3.5 extra practice #1-8: write the rate, then the unit rate)" },
      { date: "2026-12-03", subject: "english", subj: "English", kind: "test", title: "Unit 3 test: nouns and pronouns (grammar and writing application)", unit: "Unit 3", ready: "Grammar practice test (63 questions) and writing practice ready", setId: "nouns-pronouns-unit-3", studyLabel: "Nouns and pronouns", studyKey: "np-unit-3", practice: "practice test" },
      { date: "2026-12-03", subject: "pe", subj: "PE", kind: "task", title: "Wear PE uniform" },
      { date: "2026-12-04", subject: "math", subj: "Math", kind: "task", title: "Rate and unit rate applications (textbook 3.5, pp. 139-140 #24, 25, 30, 33, 34, 35, 37)" },
      { date: "2026-12-04", subject: "math", subj: "Math", kind: "quiz", title: "Math quiz: rates and unit rates", needs: "needs study guide", send: "Rates and unit rates notes", studyLabel: "Rates and unit rates", studyNeeds: "needs notes" },
      { date: "2026-12-07", subject: "latin", subj: "Latin", kind: "quiz", title: "Latin Ch. 3 closed note quiz (Hands Up Latin Ch 3 stories 1-4, Greek letters, emotion words, numbers 1-20, question words, place words, Greek words)", ready: "Sample quiz practice, 147 questions ready", setId: "latin-ch3-practice", studyLabel: "Latin Ch. 3", practice: "practice test" },
      { date: "2026-12-07", subject: "civics", subj: "Civics", kind: "task", title: "American values brainstorm sheet check" },
      { date: "2026-12-07", subject: "science", subj: "Science", kind: "task", title: "Viruses and Bacteria test extra credit", needs: "no details on the calendar", send: "Extra credit instructions for the Viruses and Bacteria test" },
      { date: "2026-12-07", subject: "science", subj: "Science", kind: "test", title: "Viruses and Bacteria test", needs: "needs virus notes (bacteria cell set is ready)", send: "Virus notes or study guide for the Viruses and Bacteria test", studyLabel: "Viruses and Bacteria", studyNeeds: "needs virus notes" },
      { date: "2026-12-08", subject: "science", subj: "Science", kind: "task", title: "CDC Outbreak (OneNote labs and activities section)" },
      { date: "2026-12-10", subject: "civics", subj: "Civics", kind: "task", title: "American values poster (assignment in OneNote)" },
      { date: "2026-12-10", subject: "math", subj: "Math", kind: "quiz", title: "Math quiz: proportions (do the ratios form a proportion; solve by scaling and cross-products)", needs: "needs study guide", send: "Proportions notes", studyLabel: "Proportions", studyNeeds: "needs notes" },
      { date: "2026-12-16", subject: "math", subj: "Math", kind: "test", title: "Math Chapter 3 test (ratios, rates and unit rates, proportions)", needs: "needs study guide", send: "Chapter 3 review or study guide", studyLabel: "Math Chapter 3", studyNeeds: "needs study guide" },
      { date: "2026-12-17", subject: "theology", subj: "Theology", kind: "verse", title: "Memory Verse Recitation #5 (Isaiah 9:6)", needs: "no Memory Verse #5 entry on the calendar yet", send: "Memory Verse #5 text (Isaiah 9:6), or OK to build it from the recitation entry", studyLabel: "Memory Verse #5", studyNeeds: "needs verse set" }
    ],
    coming: [
      { date: "2026-11-30", text: "No classes (Thanksgiving holiday)" },
      { date: "2026-12-05", text: "Robotics: Hereford Zone Stampede" },
      { date: "2026-12-12", text: "Robotics: Knight's Melee MS Open Tournament" },
      { date: "2026-12-18", text: "Christmas break (all day)" },
      { date: "2026-12-21", text: "Christmas break" },
      { date: "2026-12-22", text: "Christmas break" },
      { date: "2026-12-23", text: "Christmas break" },
      { date: "2026-12-24", text: "Christmas break" },
      { date: "2026-12-25", text: "Christmas break" }
    ]
  }
};
