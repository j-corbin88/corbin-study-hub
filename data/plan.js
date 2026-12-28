// Cole's week plan. The daily check keeps "due" and "coming" up to date from his assignments calendar.
// The study sessions are worked out by the site from the due items (see weekPlan in app.js).
// kind: test | quiz | verse | task (tasks get no study sessions).
// setId: a built study set (makes the item green and tappable); leave it out while waiting on material.
window.STUDY = window.STUDY || { content: {} };
STUDY.plan = {
  cole: {
    updated: "2026-12-27",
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
    due: [],
    coming: [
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
      { date: "2027-01-04", text: "Classes resume after Christmas break" },
      { date: "2027-01-14", text: "Grade 6-12 exams" },
      { date: "2027-01-15", text: "Make-up exams / professional day, no classes" },
      { date: "2027-01-16", text: "Cardinal Classic robotics tournament at Calvert Hall (skills evening of Jan 15, main competition Jan 16)" }
    ]
  }
};
