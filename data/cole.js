// Cole's study content. Each subject holds a list of study sets, newest first.
// A vocab set is just words: { word, pos, def, sentence }.
// The sentence should contain the word exactly as listed - it powers the fill-in-the-blank questions.
// "unit" groups sets under a heading on the subject page (e.g. a book being read).
STUDY.content.cole = {
  english: [
    {
      id: "wink-vocab",
      unit: "Wink",
      title: "Wink - Vocabulary",
      type: "vocab",
      words: [
        { word: "understatement", pos: "noun", def: "a statement that makes something seem smaller, less important, or less serious than it really is", sentence: "Calling the blizzard 'a little snow' was an understatement." },
        { word: "stifles", pos: "verb", def: "holds back or smothers; stops something from happening or growing", sentence: "Constant criticism stifles a person's confidence." },
        { word: "obscure", pos: "adjective", def: "hard to see or understand; not well known", sentence: "The writer's obscure poem left the class puzzled." },
        { word: "gaping", pos: "adjective", def: "wide open", sentence: "A gaping hole in the fence let the dog escape." },
        { word: "corrupt", pos: "adjective", def: "dishonest or immoral; willing to do wrong for personal gain", sentence: "The corrupt official took bribes." },
        { word: "liberated", pos: "adjective", def: "set free from control, captivity, or a burden", sentence: "The liberated bird flew straight into the trees." },
        { word: "strum", pos: "verb", def: "to play a guitar or similar instrument by brushing the fingers across the strings", sentence: "He learned to strum three chords on his guitar." },
        { word: "enema", pos: "noun", def: "a medical treatment where liquid is put into the lower bowel to clear it out", sentence: "The doctor explained that an enema is used to clear the bowel." },
        { word: "anonymous", pos: "adjective", def: "from or by a person whose name is not known or not given", sentence: "Someone left an anonymous note on the desk." },
        { word: "scowl", pos: "noun / verb", def: "an angry or unhappy frown; to frown in an angry way", sentence: "A scowl crossed his face when he saw the grade." },
        { word: "throttle", pos: "verb", def: "to choke or strangle; to slow or stop the flow of something", sentence: "Engineers can throttle the engine to slow the boat." },
        { word: "dyslexic", pos: "adjective", def: "having dyslexia, a learning difference that makes reading and spelling harder", sentence: "Her dyslexic brother uses special tools to help him read." },
        { word: "compartment", pos: "noun", def: "a separate section or space inside something larger", sentence: "She zipped her keys into a small compartment of the backpack." },
        { word: "psychoanalyze", pos: "verb", def: "to study and try to explain someone's thoughts, feelings, and behavior", sentence: "Please don't psychoanalyze me just because I was quiet." },
        { word: "fascinate", pos: "verb", def: "to hold someone's interest very strongly", sentence: "Space facts always fascinate the whole class." },
        { word: "unhinged", pos: "adjective", def: "mentally unbalanced; wild or out of control", sentence: "The unhinged crowd rushed onto the field." },
        { word: "vile", pos: "adjective", def: "extremely unpleasant, disgusting, or morally bad", sentence: "The vile smell from the trash made everyone gag." },
        { word: "confrontation", pos: "noun", def: "a face-to-face clash or argument between people who disagree", sentence: "The confrontation in the hallway ended when a teacher stepped in." },
        { word: "wreaking", pos: "verb", def: "causing (damage or harm) on a large scale", sentence: "The storm was wreaking havoc on the coast." }
      ]
    }
  ],

  // A "test" set holds the study guide's questions exactly as written (same order and answer letters).
  // ans = index of the correct choice, cole = index of what he circled (null if not answered).
  // note = shown after answering when an answer follows the book and couldn't be confirmed elsewhere.
  theology: [
    {
      id: "ignatius-ch-4-6-7",
      unit: "St. Ignatius",
      title: "St. Ignatius and the Company of Jesus - Chapters 4, 6, 7 review",
      type: "test",
      questions: [
        { n: 1, ch: 4, q: "Ignatius was planning to go to ____ to take a ship to Italy before heading to Jerusalem.", opts: ["Pamplona", "Barcelona", "Germany", "Disney World"], ans: 1, cole: 1,
          why: "Barcelona was the port city where he planned to catch a ship to Italy on his way to the Holy Land." },
        { n: 2, ch: 4, q: "A terrible plague kept Ignatius from going to Barcelona, so he remained in ____ for many more months.", opts: ["Montserrat", "Italy", "Manresa", "Jaffa"], ans: 2, cole: 3,
          why: "Manresa is where he stayed, praying in a cave. He expected to stay a few days, but the plague in Barcelona stretched it into months. Jaffa is the port in the Holy Land, so he hadn't gotten there yet." },
        { n: 3, ch: 4, q: "While Ignatius was praying in solitude in a cave, he came up with a plan to help people grow closer to God called...", opts: ["The Bible", "A Journal", "The Spiritual Exercises", "The Lord's Prayer"], ans: 2, cole: 2,
          why: "The Spiritual Exercises are a plan of prayer to help people grow closer to God." },
        { n: 4, ch: 4, q: "The Spiritual Exercises would be practiced on a ____, or a time set apart to be alone with God.", opts: ["camping trip", "retreat", "pilgrimage", "flute"], ans: 1, cole: 1,
          why: "A retreat is a time set apart to be alone with God. A pilgrimage is a journey to a holy place." },
        { n: 5, ch: 4, q: "The Spiritual Exercises would be practiced on retreat for ____ weeks.", opts: ["2 weeks", "3 weeks", "4 weeks", "6 weeks"], ans: 2, cole: 2,
          why: "The Exercises are divided into four 'weeks' (about 30 days).",
          note: "On the paper this was a fill-in-the-blank (Cole wrote 4). The other choices are added here for practice." },
        { n: 6, ch: 4, q: "The spiritual retreat would include the following:", opts: ["Repentance (a turning away from sins)", "Contemplation of Christ's death", "Contemplation of Christ's life", "Contemplation of Christ's resurrection", "All of the above"], ans: 4, cole: 4,
          why: "The four weeks cover sin and repentance, Christ's life, His death, and His resurrection, so it's all of them." },
        { n: 7, ch: 4, q: "What message did Ignatius receive in a vision from God in Manresa?", opts: ["To go back to being a soldier for Spain", "To repent", "To go to school", "To form a company of men to draw all people to God"], ans: 3, cole: 3,
          why: "The message was to form a company of men to draw all people to God. That became the Company of Jesus (the Jesuits).",
          note: "This follows the book's wording. Worth a quick check against Chapter 4 in the book." },
        { n: 8, ch: 4, q: "Ignatius went to Italy to see the Pope who gave him permission to go to Jerusalem on pilgrimage.", opts: ["True", "False"], ans: 1, cole: 1,
          why: "False, at this point in the story. The new Pope (Adrian VI) wasn't in Rome yet, and then a plague spreading through Barcelona kept Ignatius at Manresa for months. He went to Italy and got the Pope's permission later.",
          written: "because he wasn't able because the Turks would silence him",
          better: "The book's reason: a plague in Barcelona kept him at Manresa. The Turks come up later, in Jerusalem." },
        { n: 9, ch: 4, q: "Another name for Jerusalem is:", opts: ["The Holy Land", "Barcelona", "Jesusville", "Jaffa"], ans: 0, cole: 0,
          why: "Jerusalem and the land around it, where Jesus lived, is called the Holy Land. Jaffa is a port city and Barcelona is in Spain." },

        { n: 10, ch: 6, q: "What did Ignatius hope to do in Jerusalem?", opts: ["Form his company of Jesus", "Get some souvenirs", "Meet Jesus", "Go to school"], ans: 0, cole: 0,
          why: "He hoped to stay in the Holy Land and form his company of men to share Christ there. That's why Question 12 is false.",
          note: "This follows the book's wording. Worth a quick check against Chapter 6." },
        { n: 11, ch: 6, q: "Who would be opposed to Ignatius preaching about Christ in Jerusalem?", opts: ["The Pope", "The Dominicans", "The Turks (Muslims)", "God"], ans: 2, cole: 2,
          why: "The Turks ruled the Holy Land then, and they would not welcome preaching about Christ." },
        { n: 12, ch: 6, q: "Ignatius remained in Jerusalem, formed his company of Jesus and spread Christianity there.", opts: ["True", "False"], ans: 1, cole: 1,
          why: "False. The Franciscan leader in Jerusalem ordered him to leave because it was too dangerous, so he sailed back to Spain.",
          written: "because they wouldn't let him",
          better: "Good. You can add who: the Franciscan leader told him to go." },
        { n: 13, ch: 6, q: "Why did Ignatius go back to Barcelona?", opts: ["To form his company of men", "He liked to sail on a ship", "To go to school", "He missed home"], ans: 2, cole: 0,
          why: "He was about 33 and didn't know Latin. He needed an education to help souls, so he went back to school in Barcelona." },

        { n: 14, ch: 7, q: "Where is Barcelona?", opts: ["Jerusalem", "Italy", "Africa", "Spain"], ans: 3, cole: 3,
          why: "Barcelona is a port city in Spain." },
        { n: 15, ch: 7, q: "When Ignatius went back to school he started at the university level.", opts: ["True", "False"], ans: 1, cole: 1,
          why: "False. He didn't know Latin yet, so he started with Latin grammar alongside young boys (Question 16).",
          written: "because he wanted to learn unlike he did as kid",
          better: "He started with Latin grammar with young boys, not at the university." },
        { n: 16, ch: 7, q: "How did the young boys treat Ignatius in school?", opts: ["They accepted him", "They helped him", "They teased him", "They picked him for their kickball team"], ans: 2, cole: 2,
          why: "They teased him. He was a grown man sitting in class with little boys." },
        { n: 17, ch: 7, q: "Ignatius was \"slower to learn\" than the other students because...", opts: ["He wasn't smart", "He spent time caring for others", "He couldn't afford books", "He didn't understand the language"], ans: 1, cole: 1,
          why: "He spent time caring for others instead of only studying.",
          note: "This follows the book's wording. Worth a quick check against Chapter 7." },
        { n: 18, ch: 7, q: "Who attacked Ignatius?", opts: ["Two Frenchmen", "Pokemon", "Two Jesuits", "Two Moors"], ans: 3, cole: 3,
          why: "Two Moors attacked him.",
          note: "This follows the book's wording. Worth a quick check against Chapter 7." },
        { n: 19, ch: 7, q: "Why was Ignatius attacked?", opts: ["He had a lot of money", "Some people did not like what he was preaching", "He was being rude", "He got in the middle of a fight"], ans: 1, cole: 1,
          why: "Some people did not like what he was preaching.",
          note: "This follows the book's wording. Worth a quick check against Chapter 7." },
        { n: 20, ch: 7, q: "Ignatius and his companions went to Alcala to:", opts: ["Go to the university", "Go on retreat", "Go on vacation", "Find work"], ans: 0, cole: 0,
          why: "Alcala had a university, and they went there to study." },
        { n: 21, ch: 7, q: "Ignatius and his companions were able to start at the university right away.", opts: ["True", "False"], ans: 1, cole: 1,
          why: "False. The guide also asks what they did instead. Check Chapter 7 for that.",
          written: "(left blank)",
          better: "Look this one up in Chapter 7. The follow-up asks what they did instead." },
        { n: 22, ch: 7, q: "What happened to Ignatius because the authorities did not like what he was preaching?", opts: ["He was starved", "He was arrested", "He had to go to Italy", "He got a D in Theology"], ans: 1, cole: 1,
          why: "He was arrested." }
      ],
      extra: { q: "Extra credit: Who are the Moors?", cole: "people who are paid to attack people",
               better: "Muslim people from North Africa who lived in and ruled parts of Spain for hundreds of years." },
      events: [
        "Stays in Manresa, praying in a cave and coming up with the Spiritual Exercises",
        "Goes to Barcelona and sails for Italy",
        "Meets the Pope in Rome and gets permission to go to Jerusalem",
        "Travels to Jerusalem on pilgrimage",
        "Is told to leave Jerusalem because it is too dangerous",
        "Returns to Barcelona and goes back to school with young boys",
        "Goes to the university at Alcala with his companions",
        "Is arrested because the authorities don't like his preaching"
      ],
      terms: [
        { word: "Manresa", pos: "town in Spain", def: "The town where Ignatius stayed for months, praying in a cave. The Spiritual Exercises began here." },
        { word: "Spiritual Exercises", pos: "noun", def: "Ignatius's plan to help people grow closer to God through prayer, practiced on a retreat of about four weeks." },
        { word: "Retreat", pos: "noun", def: "A time set apart to be alone with God." },
        { word: "Pilgrimage", pos: "noun", def: "A journey to a holy place. Ignatius's pilgrimage was to Jerusalem." },
        { word: "Repentance", pos: "noun", def: "Turning away from sins." },
        { word: "Contemplation", pos: "noun", def: "Praying quietly while thinking deeply about something, like Christ's life, death, or resurrection." },
        { word: "Barcelona", pos: "city in Spain", def: "A port city. Ignatius planned to sail from here to Italy, and later came back to go to school." },
        { word: "Pope Adrian VI", pos: "person", def: "The Pope in Rome who gave Ignatius permission to make his pilgrimage to Jerusalem." },
        { word: "Jerusalem", pos: "city", def: "The holy city where Jesus lived. Ignatius hoped to stay and form his company here." },
        { word: "The Holy Land", pos: "place", def: "Another name for Jerusalem and the land where Jesus lived." },
        { word: "Jaffa", pos: "port city", def: "The port where pilgrims landed on their way to Jerusalem." },
        { word: "The Turks", pos: "people", def: "The Muslim rulers of the Holy Land at that time. They would oppose preaching about Christ in Jerusalem." },
        { word: "The Moors", pos: "people", def: "Muslim people from North Africa who lived in and ruled parts of Spain for hundreds of years." },
        { word: "Alcala", pos: "university town", def: "A university town in Spain. Ignatius and his companions went there to study." },
        { word: "Company of Jesus", pos: "group", def: "The group of men Ignatius wanted to form to draw all people to God. Today they are called the Jesuits." }
      ]
    }
  ]
};

// Memory verses (text from the school calendar entries). The daily check adds new ones as they appear.
STUDY.content.cole.theology.push(
  { id: "verse-3-matt-6-33-34", type: "verse", unit: "Memory verses", title: "Memory Verse #3", ref: "Matthew 6:33-34", due: "2026-11-03",
    text: "But seek first his kingdom and his righteousness and all these things will be given to you as well. Therefore, do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own." },
  { id: "verse-4-matt-5-14-16", type: "verse", unit: "Memory verses", title: "Memory Verse #4", ref: "Matthew 5:14-16", due: "2026-11-24",
    text: "You are the light of the world. A city set on a hill cannot be hidden. Nor do people light a lamp and put it under a basket, but on a stand, and it gives light to all in the house. In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven." }
);

// Wink chapters 10-18 comprehension questions (from the class handout). Quiz Thu Nov 12.
STUDY.content.cole.english.push({
  id: "wink-ch-10-18-questions", type: "prompts", unit: "Wink", title: "Wink - Chapters 10-18 questions",
  intro: "Think about each question, jot an answer, and tick it when you could answer it out loud.",
  groups: [
    { title: "Chapters 10-12", qs: [
      { n: 1, q: "Memes are used as a form of bullying in this book. Did this make you think about how a meme can affect somebody?" },
      { n: 2, q: "How does Ross cope with his anger? What do you do when you are really angry?" },
      { n: 3, q: "What did Dr. Throckton tell Ross and his family that was different than his other doctor?" },
      { n: 4, q: "Throughout the novel it was mentioned that Ross lost his mother to cancer when he was young. How do you think that affects Ross as he undergoes his own cancer treatment? Think critically." }
    ] },
    { title: "Chapters 13 and 14", qs: [
      { n: 5, q: "What instrument does Ross learn to play?" },
      { n: 6, q: "Abby gives Ross some bad news. What is it? What effect do you think this will have on Ross?" },
      { n: 7, q: "Prediction: what role do you think Frank will play in Ross's life?" },
      { n: 8, q: "Do you think Linda and Ross's dad are helpful and supportive to Ross while he is going through a very difficult time? Why or why not?" }
    ] },
    { title: "Chapters 15 and 16", qs: [
      { n: 9, q: "Who walks in the door and surprises Ross?" },
      { n: 10, q: "Do you think Abby is a good friend or not? Provide two examples from the book through the first 16 chapters." },
      { n: 11, q: "Why do you think the author had Ross learn to play the guitar?" }
    ] },
    { title: "Chapters 17-18", qs: [
      { n: 12, q: "What triggers the worries of death for Ross?" },
      { n: 13, q: "Batpig vs. the anonymous troll: what does the comic refer to?" },
      { n: 14, q: "Who does Ross suspect made the memes?" },
      { n: 15, q: "Describe the bullying that Ross is experiencing." },
      { n: 16, q: "Describe what happened in Ms. Bayer's class. Why do you think Ross responded the way he did to Jimmy?" }
    ] }
  ]
});

// Science: bacteria cell notes (from his notebook pages dated 10/30 and 11/2). Bacteria Cell quiz Thu Nov 12.
STUDY.content.cole.science = [
  { id: "bacteria-cell", type: "vocab", unit: "Bacteria", title: "Bacteria cell structure and reproduction",
    words: [
      { word: "cell wall", pos: "structure", def: "Protects the shape of the cell." },
      { word: "cell membrane", pos: "structure", def: "Allows materials in and out of the cell." },
      { word: "genetic material", pos: "structure", def: "Holds the instructions for the cell." },
      { word: "ribosomes", pos: "structure", def: "Produce proteins." },
      { word: "cytoplasm", pos: "structure", def: "Holds everything in place inside the cell." },
      { word: "flagella", pos: "structure", def: "Used for movement." },
      { word: "pili", pos: "structure", def: "Used for attachment." },
      { word: "binary fission", pos: "reproduction", def: "Asexual reproduction: one bacterium splits into 2 (bi = 2, fission = split)." },
      { word: "conjugation", pos: "reproduction", def: "Sexual reproduction in bacteria: two cells connect and share genetic material." }
    ] }
];

// Wink practice test and story order. Written from online chapter summaries (not the book text), so check against his copy of the book.
STUDY.content.cole.english.push({
  id: "wink-ch-9-18-practice", unit: "Wink", title: "Wink - Chapters 9-18 practice test", type: "test", generated: true,
  questions: [
    { n: 1, ch: 9, q: "On his first day wearing the cowboy hat to school, how does Ross get there?", opts: ["He takes the school bus", "He avoids the bus", "Linda drives him all the way into the building", "He rides his bike"], ans: 1, cole: null,
      why: "Ross avoids the bus so fewer kids stare at him." },
    { n: 2, ch: 9, q: "Why does Ross keep his eye mostly shut and use fake tears?", opts: ["His surgeon removed his lacrimal gland", "He lost his eye in an accident", "He is allergic to the hat", "He is practicing winking"], ans: 0, cole: null,
      why: "The surgery removed the lacrimal gland, the gland that makes tears, so the eye is dry and opening it stings." },
    { n: 3, ch: 9, q: "Who gives Ross a CD of his band's music, and what is the band called?", opts: ["Jimmy; Batpig", "Frank; Ripe Sponge", "Callie; The Zappers", "Abby; Ripe Sponge"], ans: 1, cole: null,
      why: "Frank from the treatment center gives Ross a CD by his band, Ripe Sponge." },
    { n: 4, ch: 10, q: "What day is it on Ross's second day with the hat?", opts: ["His birthday", "Halloween", "The first day of winter break", "The day of the talent show"], ans: 1, cole: null,
      why: "It's Halloween. Ross notices kids whispering and staring." },
    { n: 5, ch: 10, q: "When classmates stare, what does Abby think is the reason?", opts: ["The hat", "A rumor about Jimmy", "A school announcement", "Ross's guitar"], ans: 0, cole: null,
      why: "Abby has no idea about the memes yet, so she assumes they are looking at the hat." },
    { n: 6, ch: 11, q: "What does Abby tell Ross before trick-or-treating?", opts: ["She is moving away", "Three hurtful memes about him are online", "She is quitting band", "Isaac wants to be friends again"], ans: 1, cole: null,
      why: "Abby tells him about three mean memes about him that are going around online. Her moving away comes later, in Chapter 13." },
    { n: 7, ch: 11, q: "What does Ross do about the memes?", opts: ["Reports them to the principal", "Posts a reply", "Refuses to report them and runs home crying", "Calls Frank"], ans: 2, cole: null,
      why: "Hurt and scared, Ross refuses to report them and runs home." },
    { n: 8, ch: 12, q: "In the flashback, what does Dr. Throckton tell Ross about his eye?", opts: ["It must be removed", "It can be treated without removing it", "It will heal on its own", "He will go blind in both eyes"], ans: 1, cole: null,
      why: "Dr. Throckton, a proton radiation specialist, says the tumor can be treated without taking out the eye, so Ross keeps the structure of his right eye and the sight in his left." },
    { n: 9, ch: 12, q: "What plan does Ross agree to?", opts: ["Radiation only", "Surgery, then radiation", "Medicine only", "Wait and see"], ans: 1, cole: null,
      why: "Ross accepts surgery followed by proton radiation treatments." },
    { n: 10, ch: 13, q: "What does Ross ask Frank to teach him?", opts: ["Drums", "Guitar", "Piano", "Drawing"], ans: 1, cole: null,
      why: "Ross asks Frank to teach him guitar, even though Frank has never taught anyone." },
    { n: 11, ch: 13, q: "What is Abby's big news?", opts: ["She won the talent show", "Her family is moving to Saint Paul, Minnesota", "She got a new viola", "She is switching schools to be with Isaac"], ans: 1, cole: null,
      why: "Her dad is taking a job with his brother in Saint Paul, Minnesota, and the family will move after the semester." },
    { n: 12, ch: 14, q: "What does Frank say that shocks Ross before he says he's kidding?", opts: ["Offers him a beer", "Tells him to quit guitar", "Asks him to join the band", "Says Ross is too young to play"], ans: 0, cole: null,
      why: "Frank offers Ross a beer, then laughs at his shocked face and says he is joking." },
    { n: 13, ch: 16, q: "What does Frank tell Ross to do that he takes to heart?", opts: ["Practice only on weekends", "Play until his fingers bleed", "Skip lessons when tired", "Learn to read music first"], ans: 1, cole: null,
      why: "Ross takes Frank's order to keep playing until his fingers bleed seriously and practices over and over." },
    { n: 14, ch: 16, q: "Abby keeps pushing Ross to enter what?", opts: ["The art contest", "The talent show", "The school newspaper", "The science fair"], ans: 1, cole: null,
      why: "Abby keeps urging him to enter the talent show until he plays a couple of chords for her." },
    { n: 15, ch: 17, q: "What sets off Ross's breakdown in Chapter 17?", opts: ["A comic book with the word \"dead\" on it", "A text from Isaac", "A phone call from Dr. Throckton", "A fight with Linda"], ans: 0, cole: null,
      why: "A Walking Dead comic makes him realize he could die. He cries on his bedroom floor." },
    { n: 16, ch: 17, q: "How does Linda comfort Ross?", opts: ["She calls his dad", "She rests her cheek on his head and tells him to distract himself from bad thoughts", "She takes him out for ice cream", "She tells him not to worry about anything"], ans: 1, cole: null,
      why: "She comforts him quietly, which reminds him of his mother, and says to steer his mind to other things when scary thoughts come." },
    { n: 17, ch: 18, q: "Who does Ross suspect made the memes?", opts: ["Isaac", "Sarah", "Jimmy", "Chris"], ans: 2, cole: null,
      why: "Ross looks at every student with a phone, but Jimmy seems the most likely." },
    { n: 18, ch: 18, q: "What happens in class when Jimmy makes fun of Ross for playing guitar?", opts: ["Ross walks out", "Ross throws his textbook at Jimmy and a fight breaks out", "The teacher sends Jimmy to the office", "Abby stands up for him"], ans: 1, cole: null,
      why: "Ross throws his textbook at Jimmy, and then he breaks down in front of everyone, including Sarah." }
  ],
  terms: [
    { word: "Ross Maloy", pos: "main character", def: "The seventh grader who tells the story. He has a rare eye cancer, draws comics, and learns guitar." },
    { word: "Abby", pos: "character", def: "Ross's best friend since first grade. She plays viola, urges Ross to enter the talent show, and her family is moving to Saint Paul, Minnesota." },
    { word: "Frank", pos: "character", def: "A radiation tech at Ross's treatment center. He gives Ross a Ripe Sponge CD and teaches him guitar." },
    { word: "Linda", pos: "character", def: "Ross's stepmother. She comforts him after his breakdown in Chapter 17." },
    { word: "Jimmy", pos: "character", def: "A classmate who mocks Ross. Ross suspects him of making the memes, and they fight in Chapter 18." },
    { word: "Dr. Throckton", pos: "character", def: "The proton radiation doctor who tells Ross his eye can be saved." },
    { word: "Batpig", pos: "character", def: "The superhero pig in Ross's comics. Batpig shows how Ross feels." },
    { word: "Ripe Sponge", pos: "band", def: "Frank's band. Ross listens to their CD for comfort." },
    { word: "Lacrimal gland", pos: "body part", def: "The gland that makes tears. Ross's surgeon removed it, so he needs fake tears." },
    { word: "Memes", pos: "noun", def: "Three mean images about Ross that spread online around Halloween." }
  ],
  events: [
    "Ross wears the cowboy hat to school for the first time and Frank gives him a Ripe Sponge CD",
    "On Halloween, kids whisper and stare at Ross, and Abby thinks it's the hat",
    "Abby tells Ross about three mean memes, and he runs home crying",
    "Flashback: Dr. Throckton says Ross can keep his eye with surgery and radiation",
    "The next morning, Ross asks Frank to teach him guitar",
    "Abby tells Ross her family is moving to Saint Paul, Minnesota",
    "Frank starts teaching Ross and jokes about offering him a beer",
    "Ross practices until his fingers are sore, and Abby pushes him to enter the talent show",
    "A Walking Dead comic makes Ross realize he could die, and Linda comforts him",
    "Back at school, Ross throws his textbook at Jimmy and a fight breaks out"
  ]
});

// English: light words (Growing Your Vocabulary, Chapter 4: Light and its Travels).
STUDY.content.cole.english.push({
  id: "light-words", type: "vocab", unit: "Unit 4", title: "Light words (Chapter 4)",
  words: [
    { word: "luminous", pos: "adjective", def: "Filled with light. (Root lumin = light.)", sentence: "The moon looks luminous, but it only reflects the sun's light." },
    { word: "luminary", pos: "noun", def: "A very inspiring or influential person. Also, an object that gives off light. (Root lumin = light.)", sentence: "The famous scientist was a luminary in her field." },
    { word: "illuminate", pos: "verb", def: "To light up. (Root lumin = light.)", sentence: "A floodlight can illuminate the driveway at night." },
    { word: "lucid", pos: "adjective", def: "Clear, or able to be understood. (Root luc = light.)", sentence: "The doctor wrote a lucid article about washing hands." },
    { word: "elucidate", pos: "verb", def: "To make clear. (Root luc = light.)", sentence: "Please elucidate how plants make food." },
    { word: "photon", pos: "noun", def: "A particle that carries electromagnetic energy, such as light. (Root phot = light.)", sentence: "X-rays and gamma rays are made of photons." },
    { word: "photosynthesis", pos: "noun", def: "The process plants use to make food from light. (phot = light + synthesis = to put together.)", sentence: "Plants need sunlight for photosynthesis." }
  ]
});
// English: Lesson 4 spelling quiz (same words as the Light words vocab set).
STUDY.content.cole.english.push({
  id: "light-words-spelling", type: "spelling", unit: "Unit 4", title: "Lesson 4 spelling (Light words)",
  words: [
    { word: "luminous", pos: "adjective", def: "Filled with light. (Root lumin = light.)", sentence: "The moon looks luminous, but it only reflects the sun's light." },
    { word: "luminary", pos: "noun", def: "A very inspiring or influential person. Also, an object that gives off light. (Root lumin = light.)", sentence: "The famous scientist was a luminary in her field." },
    { word: "illuminate", pos: "verb", def: "To light up. (Root lumin = light.)", sentence: "A floodlight can illuminate the driveway at night." },
    { word: "lucid", pos: "adjective", def: "Clear, or able to be understood. (Root luc = light.)", sentence: "The doctor wrote a lucid article about washing hands." },
    { word: "elucidate", pos: "verb", def: "To make clear. (Root luc = light.)", sentence: "Please elucidate how plants make food." },
    { word: "photon", pos: "noun", def: "A particle that carries electromagnetic energy, such as light. (Root phot = light.)", sentence: "X-rays and gamma rays are made of photons." },
    { word: "photosynthesis", pos: "noun", def: "The process plants use to make food from light. (phot = light + synthesis = to put together.)", sentence: "Plants need sunlight for photosynthesis." }
  ]
});
// English: Growing Your Vocabulary, Chapter 5: On the Move (Unit 5).
STUDY.content.cole.english.push({
  id: "move-words", type: "vocab", unit: "Unit 5", title: "On the Move (Chapter 5)",
  words: [
    { word: "projectile", pos: "noun", def: "An object that is thrown or propelled. (pro- = forward + ject = throw.)", sentence: "The cannon fired a projectile across the field." },
    { word: "eject", pos: "verb", def: "To throw out. (e- = out + ject = throw.)", sentence: "The referee will eject any player who breaks the rules." },
    { word: "interject", pos: "verb", def: "To cut in, or to break the flow. (inter- = between + ject = throw.)", sentence: "Nancy had to interject that the restaurant was closing." },
    { word: "dejected", pos: "adjective", def: "Downcast or sad. (de- = down + ject = thrown.)", sentence: "Gayle looked dejected because she thought everyone forgot her birthday." },
    { word: "mobile", pos: "adjective", def: "Able to move. (Root mob = moving.)", sentence: "A mobile library brings books to small towns." },
    { word: "immobile", pos: "adjective", def: "Not able to move. (im- = not + mob = moving.)", sentence: "Plants are immobile because they cannot move from their location." },
    { word: "remove", pos: "verb", def: "To change position, or to take away. (Root mov = to move.)", sentence: "Brady had to remove his mask so he wouldn't scare his little sister." },
    { word: "remote", pos: "adjective", def: "Moved away from, or distant. (Root mot = to move.)", sentence: "The journalists set up a satellite connection at the remote campsite." },
    { word: "motive", pos: "noun", def: "A person's reason for doing something; what moves someone to action. (Root mot = to move.)", sentence: "Ellen's motive for sticking to her diet is to lose five pounds." },
    { word: "motivate", pos: "verb", def: "To urge into action. (Root mot = to move.)", sentence: "A good coach can motivate the team to practice hard." }
  ]
});
STUDY.content.cole.english.push({
  id: "move-words-spelling", type: "spelling", unit: "Unit 5", title: "Chapter 5 spelling (On the Move)",
  words: [
    { word: "projectile", pos: "noun", def: "An object that is thrown or propelled. (pro- = forward + ject = throw.)", sentence: "The cannon fired a projectile across the field." },
    { word: "eject", pos: "verb", def: "To throw out. (e- = out + ject = throw.)", sentence: "The referee will eject any player who breaks the rules." },
    { word: "interject", pos: "verb", def: "To cut in, or to break the flow. (inter- = between + ject = throw.)", sentence: "Nancy had to interject that the restaurant was closing." },
    { word: "dejected", pos: "adjective", def: "Downcast or sad. (de- = down + ject = thrown.)", sentence: "Gayle looked dejected because she thought everyone forgot her birthday." },
    { word: "mobile", pos: "adjective", def: "Able to move. (Root mob = moving.)", sentence: "A mobile library brings books to small towns." },
    { word: "immobile", pos: "adjective", def: "Not able to move. (im- = not + mob = moving.)", sentence: "Plants are immobile because they cannot move from their location." },
    { word: "remove", pos: "verb", def: "To change position, or to take away. (Root mov = to move.)", sentence: "Brady had to remove his mask so he wouldn't scare his little sister." },
    { word: "remote", pos: "adjective", def: "Moved away from, or distant. (Root mot = to move.)", sentence: "The journalists set up a satellite connection at the remote campsite." },
    { word: "motive", pos: "noun", def: "A person's reason for doing something; what moves someone to action. (Root mot = to move.)", sentence: "Ellen's motive for sticking to her diet is to lose five pounds." },
    { word: "motivate", pos: "verb", def: "To urge into action. (Root mot = to move.)", sentence: "A good coach can motivate the team to practice hard." }
  ]
});


// Wink chapters 19-31 vocabulary (from the class handout). Quiz Mon Nov 23 (6-7) / Tue Nov 24 (6-2, 6-3, 6-6).
STUDY.content.cole.english.unshift({
  id: "wink-ch-19-31-vocab", unit: "Wink", title: "Wink - Chapters 19-31 vocabulary", type: "vocab",
  words: [
    { word: "censor", pos: "verb", def: "to examine something and remove parts that are thought to be offensive or not allowed", sentence: "The school will censor any messages that contain rude words." },
    { word: "memorabilia", pos: "noun", def: "objects kept or collected because they are connected to a person, event, or hobby", sentence: "His room was full of baseball memorabilia, including signed balls." },
    { word: "exasperated", pos: "adjective", def: "very annoyed or frustrated", sentence: "The exasperated teacher asked the class to be quiet for the third time." },
    { word: "flabbergasted", pos: "adjective", def: "completely shocked and amazed", sentence: "She was flabbergasted when she won the contest." },
    { word: "skulls", pos: "noun", def: "the bones of the head that protect the brain", sentence: "The museum had a display of dinosaur skulls." },
    { word: "suave", pos: "adjective", def: "charming, smooth, and polite in a confident way", sentence: "The suave host greeted every guest with a smile." },
    { word: "lumbar", pos: "adjective", def: "having to do with the lower part of the back", sentence: "The doctor put a needle in his lumbar spine to test it." },
    { word: "abnormal", pos: "adjective", def: "not normal or typical; different from what is expected", sentence: "The doctor found an abnormal result on the test." },
    { word: "impending", pos: "adjective", def: "about to happen soon", sentence: "Dark clouds warned of the impending storm." },
    { word: "epiphany", pos: "noun", def: "a sudden moment of understanding or realization", sentence: "He had an epiphany and finally understood the math problem." },
    { word: "slog", pos: "noun / verb", def: "a long, tiring, difficult task or effort; to work or walk with great effort", sentence: "The hike up the muddy hill was a long slog." },
    { word: "cherish", pos: "verb", def: "to treasure and care for something deeply", sentence: "I cherish the photo of my grandparents." },
    { word: "gurney", pos: "noun", def: "a wheeled stretcher used to move patients in a hospital", sentence: "The nurses rolled the gurney down the hall." },
    { word: "permanent", pos: "adjective", def: "lasting forever or for a very long time; not temporary", sentence: "Permanent marker does not wash off easily." },
    { word: "amplifier", pos: "noun", def: "a device that makes sound louder", sentence: "He turned up the amplifier so the guitar was louder." },
    { word: "cymbal", pos: "noun", def: "a thin round metal plate that is struck to make a crashing sound", sentence: "The drummer hit the cymbal with a loud crash." },
    { word: "anesthesia", pos: "noun", def: "medicine that keeps a patient from feeling pain or being awake during surgery", sentence: "The patient was under anesthesia during the operation." },
    { word: "anesthesiologist", pos: "noun", def: "a doctor who gives anesthesia and watches the patient during surgery", sentence: "The anesthesiologist checked his heartbeat throughout the surgery." },
    { word: "bygones", pos: "noun", def: "past arguments or problems that are forgiven and forgotten (as in 'let bygones be bygones')", sentence: "They shook hands and agreed to let bygones be bygones." },
    { word: "inwardly", pos: "adverb", def: "in your own mind or feelings, without showing it on the outside", sentence: "He smiled, but inwardly he was very nervous." },
    { word: "gesture", pos: "noun / verb", def: "a movement of the body or hands that shows a feeling or idea; an act that shows kindness", sentence: "She made a kind gesture by holding the door open." },
    { word: "morphs", pos: "verb", def: "changes smoothly from one form into another", sentence: "In the video, the caterpillar morphs into a butterfly." },
    { word: "hodgepodge", pos: "noun", def: "a messy mixture of different things", sentence: "The junk drawer was a hodgepodge of tape, batteries, and old keys." },
    { word: "ignoramus", pos: "noun", def: "a person who is ignorant or doesn't know something they should", sentence: "He felt like an ignoramus when he couldn't answer the easy question." },
    { word: "smirk", pos: "noun / verb", def: "a smug or sneaky smile; to smile in that way", sentence: "A smirk spread across his face when he saw the prank work." }
  ]
});

// Wink chapters 19-31 comprehension questions (from the class handout). Quiz Mon Nov 23 / Tue Nov 24.
STUDY.content.cole.english.unshift({
  id: "wink-ch-19-31-questions", type: "prompts", unit: "Wink", title: "Wink - Chapters 19-31 questions",
  intro: "Think about each question, jot an answer, and tick it when you could answer it out loud.",
  groups: [
    { title: "Chapters 19-20", qs: [
      { n: 1, q: "Do you think Jimmy made the memes? Why or why not?" },
      { n: 2, q: "How does the principal punish Ross and Jimmy for the fight? Do you think this was an appropriate punishment?" },
      { n: 3, q: "In your opinion do you think cell phones being allowed at school has also contributed to Ross being bullied? Should cell phones be allowed at school?" },
      { n: 4, q: "How do you think this new side effect of the radiation will affect Ross's social life?" }
    ] },
    { title: "Chapters 21-23", qs: [
      { n: 5, q: "Why is the name of this chapter, “The Clump?”" },
      { n: 6, q: "How do you think Ross feels after the situation in the cafeteria? How would you feel?" },
      { n: 7, q: "Ross talks a lot about wanting to be normal. Why do you think this might be so important to him? What is good about being ‘different’?" },
      { n: 8, q: "Abby and Ross are hanging out in the basement and there is tension. Do you think Abby was right to react how she did, or not?" }
    ] },
    { title: "Chapters 24 and 25", qs: [
      { n: 9, q: "Ross unloads a lot of problems on Frank at the guitar lesson. Describe how Ross is feeling." },
      { n: 10, q: "Ross states “Well, being special sucks.” Discuss this statement." },
      { n: 11, q: "How do you feel after you vent to a close friend or family member when you have a lot on your mind? Do you find it helps?" },
      { n: 12, q: "What happens between Jimmy and Ross in these chapters? What do you think will happen next? Predict." }
    ] },
    { title: "Chapters 26-28", qs: [
      { n: 13, q: "How does the music practice session go? Describe at least three important aspects of it." },
      { n: 14, q: "Why is it significant that Jimmy referred to Ross as his bandmate?" },
      { n: 15, q: "What did Jimmy think was going on between Ross and Abby?" },
      { n: 16, q: "What is Jimmy's opinion of Sarah Kennedy?" },
      { n: 17, q: "Summarize the days after Ross's surgery. Use at least 4-8 things you read in your summary." }
    ] },
    { title: "Chapters 29-31", qs: [
      { n: 18, q: "What instrument does Ross ask Abby to play?" },
      { n: 19, q: "Abby and Ross finally talk. Did their conversation go how you expected it to go?" },
      { n: 20, q: "How does Abby react to Ross asking her to play in the talent show with them?" },
      { n: 21, q: "Describe Ross and Sarah's conversation." },
      { n: 22, q: "What does Frank take Ross to do?" }
    ] }
  ]
});

// Latin: Chapter 3 practice test built from the "Sample/Fake Quiz" packet (actual quiz Thu Dec 3).
STUDY.content.cole.latin = STUDY.content.cole.latin || [];
STUDY.content.cole.latin.push({
  id: "latin-ch3-practice", unit: "Chapter 3", title: "Chapter 3 practice test", type: "test", generated: true,
  intro: "Practice questions built from the Latin Ch. 3 sample quiz: emotion words, question words, numbers, analogies and the Greek alphabet.",
  topics: { 1: "Emotion words", 2: "Question words", 3: "Numbers 1-20", 4: "Chapter words and analogies", 5: "Greek letters", 7: "Place words", 8: "Stories 1-4 words" },
  questions: [
  {
    "n": 1,
    "ch": 1,
    "q": "What does \"aestuo\" mean?",
    "opts": [
      "I am hot",
      "I am hungry",
      "I am tired",
      "I am sick"
    ],
    "ans": 0,
    "cole": null,
    "why": "aestuo = I am hot."
  },
  {
    "n": 2,
    "ch": 1,
    "q": "What does \"esurio\" mean?",
    "opts": [
      "I am tired",
      "I am in love",
      "I am hot",
      "I am hungry"
    ],
    "ans": 3,
    "cole": null,
    "why": "esurio = I am hungry."
  },
  {
    "n": 3,
    "ch": 1,
    "q": "What does \"aegroto\" mean?",
    "opts": [
      "I am hot",
      "I am hungry",
      "I am in love",
      "I am sick"
    ],
    "ans": 3,
    "cole": null,
    "why": "aegroto = I am sick."
  },
  {
    "n": 4,
    "ch": 1,
    "q": "What does \"defessus sum\" mean?",
    "opts": [
      "I am in love",
      "I am tired",
      "I am sick",
      "I am hot"
    ],
    "ans": 1,
    "cole": null,
    "why": "defessus sum = I am tired."
  },
  {
    "n": 5,
    "ch": 1,
    "q": "What does \"afficior amore\" mean?",
    "opts": [
      "I am tired",
      "I am in love",
      "I am hungry",
      "I am hot"
    ],
    "ans": 1,
    "cole": null,
    "why": "afficior amore = I am in love."
  },
  {
    "n": 6,
    "ch": 1,
    "q": "Which phrase means \"I am doing very badly\"?",
    "opts": [
      "bene me habeo",
      "male me habeo",
      "pessime me habeo",
      "optime me habeo"
    ],
    "ans": 2,
    "cole": null,
    "why": "pessime = worst/very badly; male = badly; optime = best/very well."
  },
  {
    "n": 7,
    "ch": 1,
    "q": "What does \"optime me habeo\" mean?",
    "opts": [
      "I am hungry",
      "I am doing great",
      "I am doing badly",
      "I am tired"
    ],
    "ans": 1,
    "cole": null,
    "why": "optime = best, so optime me habeo = I am doing great."
  },
  {
    "n": 8,
    "ch": 1,
    "q": "Which emoji group matches \"aestuo\"? (cactus, sweating face, hot springs)",
    "opts": [
      "Hungry (esurio)",
      "Sick (aegroto)",
      "Hot (aestuo)",
      "Tired (defessus sum)"
    ],
    "ans": 2,
    "cole": null,
    "why": "Cactus, sweat and steam all say hot: aestuo."
  },
  {
    "n": 9,
    "ch": 1,
    "q": "Someone answers the question \"Quomodo te habes?\" with \"male me habeo\". How are they?",
    "opts": [
      "Not good",
      "In love",
      "Hungry",
      "Great"
    ],
    "ans": 0,
    "cole": null,
    "why": "male me habeo = I am doing badly."
  },
  {
    "n": 10,
    "ch": 2,
    "q": "Which question word does \"palaestra\" answer?",
    "opts": [
      "quis",
      "quid",
      "ubi"
    ],
    "ans": 2,
    "cole": null,
    "why": "palaestra is a place, so: where?"
  },
  {
    "n": 11,
    "ch": 2,
    "q": "Which question word does \"taberna\" answer?",
    "opts": [
      "quis",
      "quid",
      "ubi"
    ],
    "ans": 2,
    "cole": null,
    "why": "taberna is a place, so: where?"
  },
  {
    "n": 12,
    "ch": 2,
    "q": "Which question word does \"mercator\" answer?",
    "opts": [
      "ubi",
      "quid",
      "quis"
    ],
    "ans": 2,
    "cole": null,
    "why": "mercator is a person, so: who?"
  },
  {
    "n": 13,
    "ch": 2,
    "q": "Which question word does \"pater\" answer?",
    "opts": [
      "ubi",
      "quid",
      "quis"
    ],
    "ans": 2,
    "cole": null,
    "why": "pater is a person, so: who?"
  },
  {
    "n": 14,
    "ch": 2,
    "q": "Which question word does \"mater\" answer?",
    "opts": [
      "quis",
      "quid",
      "ubi"
    ],
    "ans": 0,
    "cole": null,
    "why": "mater is a person, so: who?"
  },
  {
    "n": 15,
    "ch": 2,
    "q": "Which question word does \"strigil\" answer?",
    "opts": [
      "ubi",
      "quis",
      "quid"
    ],
    "ans": 2,
    "cole": null,
    "why": "strigil is a thing, so: what?"
  },
  {
    "n": 16,
    "ch": 2,
    "q": "Which question word does \"toga\" answer?",
    "opts": [
      "ubi",
      "quis",
      "quid"
    ],
    "ans": 2,
    "cole": null,
    "why": "toga is a thing, so: what?"
  },
  {
    "n": 17,
    "ch": 2,
    "q": "What does \"Quomodo te habes?\" mean?",
    "opts": [
      "Who are you?",
      "How are you?",
      "Where are you?",
      "What are you?"
    ],
    "ans": 1,
    "cole": null,
    "why": "quomodo = how."
  },
  {
    "n": 18,
    "ch": 2,
    "q": "What does \"Quot animalia sunt?\" ask?",
    "opts": [
      "What are the animals?",
      "How many animals are there?",
      "Where are the animals?",
      "Who are the animals?"
    ],
    "ans": 1,
    "cole": null,
    "why": "quot = how many."
  },
  {
    "n": 19,
    "ch": 2,
    "q": "Which question word means \"how many\"?",
    "opts": [
      "ubi",
      "quot",
      "quomodo",
      "quis"
    ],
    "ans": 1,
    "cole": null,
    "why": "quot = how many; quis = who; ubi = where; quomodo = how."
  },
  {
    "n": 20,
    "ch": 3,
    "q": "Solve: duo et sex sunt ___",
    "opts": [
      "decem",
      "octo",
      "septem",
      "novem"
    ],
    "ans": 1,
    "cole": null,
    "why": "duo et sex sunt octo."
  },
  {
    "n": 21,
    "ch": 3,
    "q": "Solve: quattuor et tria sunt ___",
    "opts": [
      "novem",
      "sex",
      "septem",
      "octo"
    ],
    "ans": 2,
    "cole": null,
    "why": "quattuor et tria sunt septem."
  },
  {
    "n": 22,
    "ch": 3,
    "q": "Solve: novem et unum sunt ___",
    "opts": [
      "decem",
      "quinque",
      "octo",
      "undecim"
    ],
    "ans": 0,
    "cole": null,
    "why": "novem et unum sunt decem."
  },
  {
    "n": 23,
    "ch": 3,
    "q": "Solve: unum et duo sunt ___",
    "opts": [
      "quinque",
      "duo",
      "tria",
      "quattuor"
    ],
    "ans": 2,
    "cole": null,
    "why": "unum et duo sunt tria."
  },
  {
    "n": 24,
    "ch": 3,
    "q": "Solve: quinque et quattuor sunt ___",
    "opts": [
      "octo",
      "novem",
      "decem",
      "septem"
    ],
    "ans": 1,
    "cole": null,
    "why": "quinque et quattuor sunt novem."
  },
  {
    "n": 25,
    "ch": 3,
    "q": "Which Latin number is 12?",
    "opts": [
      "tredecim",
      "decem",
      "undecim",
      "duodecim"
    ],
    "ans": 3,
    "cole": null,
    "why": "12 = duodecim."
  },
  {
    "n": 26,
    "ch": 3,
    "q": "Which Latin number is 15?",
    "opts": [
      "quinque",
      "quindecim",
      "quattuordecim",
      "sedecim"
    ],
    "ans": 1,
    "cole": null,
    "why": "15 = quindecim."
  },
  {
    "n": 27,
    "ch": 3,
    "q": "Which Latin number is 16?",
    "opts": [
      "sedecim",
      "septendecim",
      "quindecim",
      "sex"
    ],
    "ans": 0,
    "cole": null,
    "why": "16 = sedecim."
  },
  {
    "n": 28,
    "ch": 3,
    "q": "Which Latin number is 20?",
    "opts": [
      "duodecim",
      "triginta",
      "decem",
      "viginti"
    ],
    "ans": 3,
    "cole": null,
    "why": "20 = viginti."
  },
  {
    "n": 29,
    "ch": 4,
    "q": "Finish the analogy: currit : rapidus :: ambulat : ___",
    "opts": [
      "laetus",
      "lentus",
      "aqua",
      "rapidus"
    ],
    "ans": 1,
    "cole": null,
    "why": "Running is fast (rapidus); walking is slow (lentus)."
  },
  {
    "n": 30,
    "ch": 4,
    "q": "Finish the analogy: induit : toga :: bibit : ___",
    "opts": [
      "lentus",
      "toga",
      "strigil",
      "aqua"
    ],
    "ans": 3,
    "cole": null,
    "why": "He puts on a toga; he drinks water."
  },
  {
    "n": 31,
    "ch": 4,
    "q": "Finish the analogy: salve : vale :: salvete : ___",
    "opts": [
      "valete",
      "vale",
      "salutem",
      "salve"
    ],
    "ans": 0,
    "cole": null,
    "why": "Salve/vale are said to one person; salvete/valete to more than one."
  },
  {
    "n": 32,
    "ch": 4,
    "q": "Finish the analogy: piscis : in mari :: tabernarius : ___",
    "opts": [
      "in via",
      "in taberna",
      "in mari",
      "in silva"
    ],
    "ans": 1,
    "cole": null,
    "why": "A fish is in the sea; the shopkeeper is in the shop."
  },
  {
    "n": 33,
    "ch": 4,
    "q": "What does \"puer\" mean?",
    "opts": [
      "water",
      "boy",
      "girl",
      "father"
    ],
    "ans": 1,
    "cole": null,
    "why": "puer = boy."
  },
  {
    "n": 34,
    "ch": 4,
    "q": "What does \"silva\" mean?",
    "opts": [
      "sea",
      "road",
      "forest",
      "water"
    ],
    "ans": 2,
    "cole": null,
    "why": "silva = forest."
  },
  {
    "n": 35,
    "ch": 4,
    "q": "What does \"natat\" mean?",
    "opts": [
      "swims",
      "runs",
      "eats",
      "drinks"
    ],
    "ans": 0,
    "cole": null,
    "why": "natat = swims."
  },
  {
    "n": 36,
    "ch": 4,
    "q": "What does \"mercator\" mean?",
    "opts": [
      "merchant",
      "boy",
      "fish",
      "father"
    ],
    "ans": 0,
    "cole": null,
    "why": "mercator = merchant."
  },
  {
    "n": 37,
    "ch": 4,
    "q": "What does \"piscis\" mean?",
    "opts": [
      "boy",
      "water",
      "sea",
      "fish"
    ],
    "ans": 3,
    "cole": null,
    "why": "piscis = fish."
  },
  {
    "n": 38,
    "ch": 4,
    "q": "What does \"lentus\" mean?",
    "opts": [
      "fast",
      "cold",
      "slow",
      "happy"
    ],
    "ans": 2,
    "cole": null,
    "why": "lentus = slow."
  },
  {
    "n": 39,
    "ch": 4,
    "q": "What does \"rapidus\" mean?",
    "opts": [
      "fast",
      "cold",
      "happy",
      "slow"
    ],
    "ans": 0,
    "cole": null,
    "why": "rapidus = fast."
  },
  {
    "n": 40,
    "ch": 4,
    "q": "What does \"oculus\" mean?",
    "opts": [
      "ear",
      "hand",
      "eye",
      "toga"
    ],
    "ans": 2,
    "cole": null,
    "why": "oculus = eye."
  },
  {
    "n": 41,
    "ch": 4,
    "q": "What does \"audit\" mean?",
    "opts": [
      "laughs",
      "eats",
      "drinks",
      "hears"
    ],
    "ans": 3,
    "cole": null,
    "why": "audit = hears."
  },
  {
    "n": 42,
    "ch": 4,
    "q": "What does \"edit\" mean?",
    "opts": [
      "hears",
      "drinks",
      "runs",
      "eats"
    ],
    "ans": 3,
    "cole": null,
    "why": "edit = eats."
  },
  {
    "n": 43,
    "ch": 5,
    "q": "Which Greek letter is \"Αα\"?",
    "opts": [
      "tau",
      "sigma",
      "alpha",
      "pi"
    ],
    "ans": 2,
    "cole": null,
    "why": "Αα is alpha (sounds like a)."
  },
  {
    "n": 44,
    "ch": 5,
    "q": "Which Greek letter is \"Ββ\"?",
    "opts": [
      "eta",
      "phi",
      "chi",
      "beta"
    ],
    "ans": 3,
    "cole": null,
    "why": "Ββ is beta (sounds like b)."
  },
  {
    "n": 45,
    "ch": 5,
    "q": "Which Greek letter is \"Γγ\"?",
    "opts": [
      "tau",
      "zeta",
      "delta",
      "gamma"
    ],
    "ans": 3,
    "cole": null,
    "why": "Γγ is gamma (sounds like g)."
  },
  {
    "n": 46,
    "ch": 5,
    "q": "Which Greek letter is \"Δδ\"?",
    "opts": [
      "phi",
      "delta",
      "chi",
      "pi"
    ],
    "ans": 1,
    "cole": null,
    "why": "Δδ is delta (sounds like d)."
  },
  {
    "n": 47,
    "ch": 5,
    "q": "Which Greek letter is \"Εε\"?",
    "opts": [
      "sigma",
      "gamma",
      "beta",
      "epsilon"
    ],
    "ans": 3,
    "cole": null,
    "why": "Εε is epsilon (sounds like e)."
  },
  {
    "n": 48,
    "ch": 5,
    "q": "Which Greek letter is \"Ζζ\"?",
    "opts": [
      "pi",
      "zeta",
      "phi",
      "alpha"
    ],
    "ans": 1,
    "cole": null,
    "why": "Ζζ is zeta (sounds like dz)."
  },
  {
    "n": 49,
    "ch": 5,
    "q": "Which Greek letter is \"Ηη\"?",
    "opts": [
      "chi",
      "eta",
      "sigma",
      "iota"
    ],
    "ans": 1,
    "cole": null,
    "why": "Ηη is eta (sounds like long e)."
  },
  {
    "n": 50,
    "ch": 5,
    "q": "Which Greek letter is \"Θθ\"?",
    "opts": [
      "pi",
      "theta",
      "psi",
      "gamma"
    ],
    "ans": 1,
    "cole": null,
    "why": "Θθ is theta (sounds like th)."
  },
  {
    "n": 51,
    "ch": 5,
    "q": "Which Greek letter is \"Ιι\"?",
    "opts": [
      "iota",
      "mu",
      "kappa",
      "omega"
    ],
    "ans": 0,
    "cole": null,
    "why": "Ιι is iota (sounds like i)."
  },
  {
    "n": 52,
    "ch": 5,
    "q": "Which Greek letter is \"Κκ\"?",
    "opts": [
      "gamma",
      "upsilon",
      "alpha",
      "kappa"
    ],
    "ans": 3,
    "cole": null,
    "why": "Κκ is kappa (sounds like k)."
  },
  {
    "n": 53,
    "ch": 5,
    "q": "Which Greek letter is \"Λλ\"?",
    "opts": [
      "kappa",
      "gamma",
      "xi",
      "lambda"
    ],
    "ans": 3,
    "cole": null,
    "why": "Λλ is lambda (sounds like l)."
  },
  {
    "n": 54,
    "ch": 5,
    "q": "Which Greek letter is \"Μμ\"?",
    "opts": [
      "mu",
      "eta",
      "beta",
      "rho"
    ],
    "ans": 0,
    "cole": null,
    "why": "Μμ is mu (sounds like m)."
  },
  {
    "n": 55,
    "ch": 5,
    "q": "Which Greek letter is \"Νν\"?",
    "opts": [
      "nu",
      "upsilon",
      "gamma",
      "omicron"
    ],
    "ans": 0,
    "cole": null,
    "why": "Νν is nu (sounds like n)."
  },
  {
    "n": 56,
    "ch": 5,
    "q": "Which Greek letter is \"Ξξ\"?",
    "opts": [
      "kappa",
      "lambda",
      "xi",
      "gamma"
    ],
    "ans": 2,
    "cole": null,
    "why": "Ξξ is xi (sounds like ks)."
  },
  {
    "n": 57,
    "ch": 5,
    "q": "Which Greek letter is \"Οο\"?",
    "opts": [
      "delta",
      "epsilon",
      "theta",
      "omicron"
    ],
    "ans": 3,
    "cole": null,
    "why": "Οο is omicron (sounds like o)."
  },
  {
    "n": 58,
    "ch": 5,
    "q": "Which Greek letter is \"Ππ\"?",
    "opts": [
      "rho",
      "pi",
      "zeta",
      "omicron"
    ],
    "ans": 1,
    "cole": null,
    "why": "Ππ is pi (sounds like p)."
  },
  {
    "n": 59,
    "ch": 5,
    "q": "Which Greek letter is \"Ρρ\"?",
    "opts": [
      "xi",
      "epsilon",
      "rho",
      "chi"
    ],
    "ans": 2,
    "cole": null,
    "why": "Ρρ is rho (sounds like r)."
  },
  {
    "n": 60,
    "ch": 5,
    "q": "Which Greek letter is \"Σσς\"?",
    "opts": [
      "sigma",
      "xi",
      "alpha",
      "eta"
    ],
    "ans": 0,
    "cole": null,
    "why": "Σσς is sigma (sounds like s)."
  },
  {
    "n": 61,
    "ch": 5,
    "q": "Which Greek letter is \"Ττ\"?",
    "opts": [
      "alpha",
      "tau",
      "eta",
      "zeta"
    ],
    "ans": 1,
    "cole": null,
    "why": "Ττ is tau (sounds like t)."
  },
  {
    "n": 62,
    "ch": 5,
    "q": "Which Greek letter is \"Υυ\"?",
    "opts": [
      "epsilon",
      "upsilon",
      "beta",
      "eta"
    ],
    "ans": 1,
    "cole": null,
    "why": "Υυ is upsilon (sounds like u)."
  },
  {
    "n": 63,
    "ch": 5,
    "q": "Which Greek letter is \"Φφ\"?",
    "opts": [
      "upsilon",
      "lambda",
      "phi",
      "kappa"
    ],
    "ans": 2,
    "cole": null,
    "why": "Φφ is phi (sounds like ph)."
  },
  {
    "n": 64,
    "ch": 5,
    "q": "Which Greek letter is \"Χχ\"?",
    "opts": [
      "eta",
      "tau",
      "chi",
      "gamma"
    ],
    "ans": 2,
    "cole": null,
    "why": "Χχ is chi (sounds like kh)."
  },
  {
    "n": 65,
    "ch": 5,
    "q": "Which Greek letter is \"Ψψ\"?",
    "opts": [
      "psi",
      "omicron",
      "upsilon",
      "mu"
    ],
    "ans": 0,
    "cole": null,
    "why": "Ψψ is psi (sounds like ps)."
  },
  {
    "n": 66,
    "ch": 5,
    "q": "Which Greek letter is \"Ωω\"?",
    "opts": [
      "nu",
      "omega",
      "epsilon",
      "tau"
    ],
    "ans": 1,
    "cole": null,
    "why": "Ωω is omega (sounds like long o)."
  },
  {
    "n": 67,
    "ch": 1,
    "q": "What does \"bene me habeo\" mean?",
    "opts": [
      "I am doing badly",
      "I am doing well",
      "I am cold",
      "I am sick"
    ],
    "ans": 1,
    "cole": null,
    "why": "bene me habeo = I am doing well."
  },
  {
    "n": 68,
    "ch": 1,
    "q": "What does \"afficior laetitia\" mean?",
    "opts": [
      "I am cold",
      "I am doing great",
      "I am happy (filled with joy)",
      "I am in love"
    ],
    "ans": 2,
    "cole": null,
    "why": "afficior laetitia = I am happy (filled with joy)."
  },
  {
    "n": 69,
    "ch": 1,
    "q": "What does \"afficior tristitia\" mean?",
    "opts": [
      "I am angry",
      "I am sick",
      "I am sad",
      "I am hot"
    ],
    "ans": 2,
    "cole": null,
    "why": "afficior tristitia = I am sad."
  },
  {
    "n": 70,
    "ch": 1,
    "q": "What does \"afficior ira\" mean?",
    "opts": [
      "I am sick",
      "I am happy (filled with joy)",
      "I am angry",
      "I am doing badly"
    ],
    "ans": 2,
    "cole": null,
    "why": "afficior ira = I am angry."
  },
  {
    "n": 71,
    "ch": 1,
    "q": "What does \"afficior timore\" mean?",
    "opts": [
      "I am doing badly",
      "I am angry",
      "I am afraid",
      "I am in love"
    ],
    "ans": 2,
    "cole": null,
    "why": "afficior timore = I am afraid."
  },
  {
    "n": 72,
    "ch": 1,
    "q": "What does \"sitio\" mean?",
    "opts": [
      "I am angry",
      "I am sad",
      "I am thirsty",
      "I am doing well"
    ],
    "ans": 2,
    "cole": null,
    "why": "sitio = I am thirsty."
  },
  {
    "n": 73,
    "ch": 1,
    "q": "What does \"algeo\" mean?",
    "opts": [
      "I am afraid",
      "I am cold",
      "I am in love",
      "I am hungry"
    ],
    "ans": 1,
    "cole": null,
    "why": "algeo = I am cold."
  },
  {
    "n": 74,
    "ch": 1,
    "q": "What does \"me taedet\" mean?",
    "opts": [
      "I am sad",
      "I am not busy",
      "I am bored",
      "I am in love"
    ],
    "ans": 2,
    "cole": null,
    "why": "me taedet = I am bored."
  },
  {
    "n": 75,
    "ch": 1,
    "q": "What does \"otiosus/a sum\" mean?",
    "opts": [
      "I am doing badly",
      "I am angry",
      "I am not busy",
      "I am in love"
    ],
    "ans": 2,
    "cole": null,
    "why": "otiosus/a sum = I am not busy."
  },
  {
    "n": 76,
    "ch": 1,
    "q": "What does \"negotiosus/a sum\" mean?",
    "opts": [
      "I am busy",
      "I am sick",
      "I am afraid",
      "I am doing badly"
    ],
    "ans": 0,
    "cole": null,
    "why": "negotiosus/a sum = I am busy."
  },
  {
    "n": 77,
    "ch": 1,
    "q": "What does \"iocosus/a sum\" mean?",
    "opts": [
      "I am funny (joking)",
      "I am hungry",
      "I am doing great",
      "I am calm"
    ],
    "ans": 0,
    "cole": null,
    "why": "iocosus/a sum = I am funny (joking)."
  },
  {
    "n": 78,
    "ch": 1,
    "q": "What does \"aequo animo sum\" mean?",
    "opts": [
      "I am sad",
      "I am doing well",
      "I am calm",
      "I am thirsty"
    ],
    "ans": 2,
    "cole": null,
    "why": "aequo animo sum = I am calm."
  },
  {
    "n": 79,
    "ch": 1,
    "q": "How do you say \"she is hungry\" (answering \"Quomodo se habet?\")?",
    "opts": [
      "esurio",
      "alget",
      "sitit",
      "esurit"
    ],
    "ans": 3,
    "cole": null,
    "why": "For he or she, the verb ends in -t: esurit."
  },
  {
    "n": 80,
    "ch": 1,
    "q": "How do you say \"he is thirsty\"?",
    "opts": [
      "sitio",
      "sitit",
      "aestuat",
      "esurit"
    ],
    "ans": 1,
    "cole": null,
    "why": "sitio (I) becomes sitit (he/she)."
  },
  {
    "n": 81,
    "ch": 1,
    "q": "How do you say \"he is cold\"?",
    "opts": [
      "sitit",
      "alget",
      "aestuat",
      "algeo"
    ],
    "ans": 1,
    "cole": null,
    "why": "algeo (I) becomes alget (he/she)."
  },
  {
    "n": 82,
    "ch": 1,
    "q": "How do you say \"she is hot\"?",
    "opts": [
      "aestuat",
      "esurit",
      "aestuo",
      "alget"
    ],
    "ans": 0,
    "cole": null,
    "why": "aestuo (I) becomes aestuat (he/she)."
  },
  {
    "n": 83,
    "ch": 1,
    "q": "How do you say \"he is doing great\"?",
    "opts": [
      "optime me habeo",
      "optime te habes",
      "optime se habet",
      "male se habet"
    ],
    "ans": 2,
    "cole": null,
    "why": "me habeo (I) becomes se habet (he/she)."
  },
  {
    "n": 84,
    "ch": 1,
    "q": "How do you say \"she is angry\"?",
    "opts": [
      "afficior amore",
      "afficitur timore",
      "afficitur ira",
      "afficior ira"
    ],
    "ans": 2,
    "cole": null,
    "why": "afficior (I) becomes afficitur (he/she)."
  },
  {
    "n": 85,
    "ch": 1,
    "q": "Which sentence asks about one OTHER person: \"How is he doing?\"",
    "opts": [
      "Quomodo me habeo?",
      "Quomodo se habet?",
      "Quomodo te habes?",
      "Quot animalia sunt?"
    ],
    "ans": 1,
    "cole": null,
    "why": "te habes = you; se habet = he/she."
  },
  {
    "n": 86,
    "ch": 3,
    "q": "Which Latin number is 17?",
    "opts": [
      "duodeviginti",
      "septendecim",
      "tredecim",
      "quattuordecim"
    ],
    "ans": 1,
    "cole": null,
    "why": "17 = XVII = septendecim."
  },
  {
    "n": 87,
    "ch": 3,
    "q": "Which Latin number is 18?",
    "opts": [
      "duodeviginti",
      "sedecim",
      "viginti",
      "undeviginti"
    ],
    "ans": 0,
    "cole": null,
    "why": "18 = XVIII = duodeviginti."
  },
  {
    "n": 88,
    "ch": 3,
    "q": "Which Latin number is 19?",
    "opts": [
      "undeviginti",
      "duodecim",
      "quattuordecim",
      "quindecim"
    ],
    "ans": 0,
    "cole": null,
    "why": "19 = XIX = undeviginti."
  },
  {
    "n": 89,
    "ch": 3,
    "q": "What does XI equal in Latin?",
    "opts": [
      "undeviginti",
      "undecim",
      "duodecim",
      "duodeviginti"
    ],
    "ans": 1,
    "cole": null,
    "why": "XI = 11 = undecim."
  },
  {
    "n": 90,
    "ch": 3,
    "q": "What does XIII equal in Latin?",
    "opts": [
      "duodecim",
      "quattuordecim",
      "tredecim",
      "undecim"
    ],
    "ans": 2,
    "cole": null,
    "why": "XIII = 13 = tredecim."
  },
  {
    "n": 91,
    "ch": 3,
    "q": "What does XIV equal in Latin?",
    "opts": [
      "viginti",
      "septendecim",
      "quattuordecim",
      "duodecim"
    ],
    "ans": 2,
    "cole": null,
    "why": "XIV = 14 = quattuordecim."
  },
  {
    "n": 92,
    "ch": 3,
    "q": "What does XIX equal in Latin?",
    "opts": [
      "undeviginti",
      "sedecim",
      "tredecim",
      "undecim"
    ],
    "ans": 0,
    "cole": null,
    "why": "XIX = 19 = undeviginti."
  },
  {
    "n": 93,
    "ch": 3,
    "q": "What is quattuordecim as a number?",
    "opts": [
      "4",
      "40",
      "14",
      "15"
    ],
    "ans": 2,
    "cole": null,
    "why": "quattuor (4) + decim (10) = 14."
  },
  {
    "n": 94,
    "ch": 3,
    "q": "What is duodeviginti as a number?",
    "opts": [
      "28",
      "22",
      "12",
      "18"
    ],
    "ans": 3,
    "cole": null,
    "why": "duo-de-viginti = two from twenty = 18."
  },
  {
    "n": 95,
    "ch": 3,
    "q": "What is undeviginti as a number?",
    "opts": [
      "11",
      "21",
      "91",
      "19"
    ],
    "ans": 3,
    "cole": null,
    "why": "un-de-viginti = one from twenty = 19."
  },
  {
    "n": 96,
    "ch": 2,
    "q": "What does \"qualis\" ask?",
    "opts": [
      "Who?",
      "What sort (kind) of?",
      "Where?",
      "How many?"
    ],
    "ans": 1,
    "cole": null,
    "why": "qualis = what sort of?"
  },
  {
    "n": 97,
    "ch": 2,
    "q": "What does \"-ne\" at the end of a word mean in a question?",
    "opts": [
      "How many?",
      "Is it? (turns a statement into a yes/no question)",
      "Who?",
      "Where?"
    ],
    "ans": 1,
    "cole": null,
    "why": "ne = is it? (yes/no question marker)."
  },
  {
    "n": 98,
    "ch": 2,
    "q": "What does \"Quomodo se habet?\" mean?",
    "opts": [
      "How are you?",
      "How many are there?",
      "How is he/she doing?",
      "Where is he?"
    ],
    "ans": 2,
    "cole": null,
    "why": "se habet = he/she is (doing); te habes = you are."
  },
  {
    "n": 99,
    "ch": 2,
    "q": "Which question word means \"what sort of\"?",
    "opts": [
      "quot",
      "ubi",
      "quid",
      "qualis"
    ],
    "ans": 3,
    "cole": null,
    "why": "qualis = what sort of; quot = how many; quid = what; ubi = where."
  },
  {
    "n": 100,
    "ch": 7,
    "q": "What does \"in urbe\" mean?",
    "opts": [
      "in the sky",
      "in the forest",
      "in the cave",
      "in the city"
    ],
    "ans": 3,
    "cole": null,
    "why": "in urbe = in the city."
  },
  {
    "n": 101,
    "ch": 7,
    "q": "What does \"in silva\" mean?",
    "opts": [
      "in the forest",
      "in the city",
      "on the island",
      "in the ocean"
    ],
    "ans": 0,
    "cole": null,
    "why": "in silva = in the forest."
  },
  {
    "n": 102,
    "ch": 7,
    "q": "What does \"in caelo\" mean?",
    "opts": [
      "in the city",
      "in the sky",
      "in the ocean",
      "in the mountains"
    ],
    "ans": 1,
    "cole": null,
    "why": "in caelo = in the sky."
  },
  {
    "n": 103,
    "ch": 7,
    "q": "What does \"in spelunca\" mean?",
    "opts": [
      "in the sky",
      "in the cave",
      "in the forest",
      "on the island"
    ],
    "ans": 1,
    "cole": null,
    "why": "in spelunca = in the cave."
  },
  {
    "n": 104,
    "ch": 7,
    "q": "What does \"in oceano\" mean?",
    "opts": [
      "in the cave",
      "in the city",
      "in the sky",
      "in the ocean"
    ],
    "ans": 3,
    "cole": null,
    "why": "in oceano = in the ocean."
  },
  {
    "n": 105,
    "ch": 7,
    "q": "What does \"in montibus\" mean?",
    "opts": [
      "on the island",
      "in the forest",
      "in the ocean",
      "in the mountains"
    ],
    "ans": 3,
    "cole": null,
    "why": "in montibus = in the mountains."
  },
  {
    "n": 106,
    "ch": 7,
    "q": "What does \"in insula\" mean?",
    "opts": [
      "in the cave",
      "in the mountains",
      "in the city",
      "on the island"
    ],
    "ans": 3,
    "cole": null,
    "why": "in insula = on the island."
  },
  {
    "n": 107,
    "ch": 7,
    "q": "Which Latin place phrase means \"in the city\"?",
    "opts": [
      "in oceano",
      "in spelunca",
      "in silva",
      "in urbe"
    ],
    "ans": 3,
    "cole": null,
    "why": "in the city = in urbe."
  },
  {
    "n": 108,
    "ch": 7,
    "q": "Which Latin place phrase means \"in the sky\"?",
    "opts": [
      "in silva",
      "in caelo",
      "in montibus",
      "in insula"
    ],
    "ans": 1,
    "cole": null,
    "why": "in the sky = in caelo."
  },
  {
    "n": 109,
    "ch": 7,
    "q": "Which Latin place phrase means \"in the cave\"?",
    "opts": [
      "in oceano",
      "in urbe",
      "in insula",
      "in spelunca"
    ],
    "ans": 3,
    "cole": null,
    "why": "in the cave = in spelunca."
  },
  {
    "n": 110,
    "ch": 7,
    "q": "Which Latin place phrase means \"on the island\"?",
    "opts": [
      "in spelunca",
      "in oceano",
      "in insula",
      "in caelo"
    ],
    "ans": 2,
    "cole": null,
    "why": "on the island = in insula."
  },
  {
    "n": 111,
    "ch": 7,
    "q": "What does \"Ubi versatur?\" ask?",
    "opts": [
      "Where is he/she?",
      "Who is he?",
      "How many are there?",
      "How is he doing?"
    ],
    "ans": 0,
    "cole": null,
    "why": "ubi = where; versatur = he/she is located."
  },
  {
    "n": 112,
    "ch": 8,
    "q": "What does \"victor\" mean?",
    "opts": [
      "wins",
      "water (as an object)",
      "winner",
      "changing room"
    ],
    "ans": 2,
    "cole": null,
    "why": "victor = winner."
  },
  {
    "n": 113,
    "ch": 8,
    "q": "What does \"vetus\" mean?",
    "opts": [
      "old",
      "big",
      "wins",
      "hooray!"
    ],
    "ans": 0,
    "cole": null,
    "why": "vetus = old."
  },
  {
    "n": 114,
    "ch": 8,
    "q": "What does \"fessus\" mean?",
    "opts": [
      "tired",
      "oh no! / alas!",
      "water",
      "fast"
    ],
    "ans": 0,
    "cole": null,
    "why": "fessus = tired."
  },
  {
    "n": 115,
    "ch": 8,
    "q": "What does \"vincit\" mean?",
    "opts": [
      "slow",
      "old",
      "son",
      "wins"
    ],
    "ans": 3,
    "cole": null,
    "why": "vincit = wins."
  },
  {
    "n": 116,
    "ch": 8,
    "q": "What does \"insilit\" mean?",
    "opts": [
      "walks",
      "cold bath room",
      "father",
      "jumps in"
    ],
    "ans": 3,
    "cole": null,
    "why": "insilit = jumps in."
  },
  {
    "n": 117,
    "ch": 8,
    "q": "What does \"aquam\" mean?",
    "opts": [
      "runs",
      "fast",
      "water (as an object)",
      "tired"
    ],
    "ans": 2,
    "cole": null,
    "why": "aquam = water (as an object)."
  },
  {
    "n": 118,
    "ch": 8,
    "q": "What does \"frigida\" mean?",
    "opts": [
      "runs",
      "big",
      "cold",
      "water (as an object)"
    ],
    "ans": 2,
    "cole": null,
    "why": "frigida = cold."
  },
  {
    "n": 119,
    "ch": 8,
    "q": "What does \"apodyterium\" mean?",
    "opts": [
      "runs",
      "changing room",
      "small",
      "big"
    ],
    "ans": 1,
    "cole": null,
    "why": "apodyterium = changing room."
  },
  {
    "n": 120,
    "ch": 8,
    "q": "What does \"frigidarium\" mean?",
    "opts": [
      "walks",
      "water (as an object)",
      "cold bath room",
      "changing room"
    ],
    "ans": 2,
    "cole": null,
    "why": "frigidarium = cold bath room."
  },
  {
    "n": 121,
    "ch": 8,
    "q": "What does \"filius\" mean?",
    "opts": [
      "water (as an object)",
      "son",
      "walks",
      "slow"
    ],
    "ans": 1,
    "cole": null,
    "why": "filius = son."
  },
  {
    "n": 122,
    "ch": 8,
    "q": "What does \"magnus\" mean?",
    "opts": [
      "laughs",
      "father",
      "runs",
      "big"
    ],
    "ans": 3,
    "cole": null,
    "why": "magnus = big."
  },
  {
    "n": 123,
    "ch": 8,
    "q": "What does \"parvus\" mean?",
    "opts": [
      "small",
      "water",
      "cold bath room",
      "old"
    ],
    "ans": 0,
    "cole": null,
    "why": "parvus = small."
  },
  {
    "n": 124,
    "ch": 8,
    "q": "What does \"euge\" mean?",
    "opts": [
      "hooray!",
      "tired",
      "jumps in",
      "runs"
    ],
    "ans": 0,
    "cole": null,
    "why": "euge = hooray!."
  },
  {
    "n": 125,
    "ch": 8,
    "q": "What does \"eheu\" mean?",
    "opts": [
      "cold bath room",
      "tired",
      "oh no! / alas!",
      "laughs"
    ],
    "ans": 2,
    "cole": null,
    "why": "eheu = oh no! / alas!."
  },
  {
    "n": 126,
    "ch": 8,
    "q": "What does \"currit\" mean?",
    "opts": [
      "hooray!",
      "runs",
      "changing room",
      "slow"
    ],
    "ans": 1,
    "cole": null,
    "why": "currit = runs."
  },
  {
    "n": 127,
    "ch": 8,
    "q": "What does \"ambulat\" mean?",
    "opts": [
      "walks",
      "old",
      "cold bath room",
      "water"
    ],
    "ans": 0,
    "cole": null,
    "why": "ambulat = walks."
  },
  {
    "n": 128,
    "ch": 8,
    "q": "What does \"ridet\" mean?",
    "opts": [
      "big",
      "oh no! / alas!",
      "small",
      "laughs"
    ],
    "ans": 3,
    "cole": null,
    "why": "ridet = laughs."
  },
  {
    "n": 129,
    "ch": 8,
    "q": "What does \"rapidus\" mean?",
    "opts": [
      "fast",
      "cold",
      "walks",
      "big"
    ],
    "ans": 0,
    "cole": null,
    "why": "rapidus = fast."
  },
  {
    "n": 130,
    "ch": 8,
    "q": "What does \"lentus\" mean?",
    "opts": [
      "laughs",
      "hooray!",
      "slow",
      "cold bath room"
    ],
    "ans": 2,
    "cole": null,
    "why": "lentus = slow."
  },
  {
    "n": 131,
    "ch": 8,
    "q": "What does \"pater\" mean?",
    "opts": [
      "father",
      "cold",
      "water (as an object)",
      "fast"
    ],
    "ans": 0,
    "cole": null,
    "why": "pater = father."
  },
  {
    "n": 132,
    "ch": 8,
    "q": "What does \"palaestra\" mean?",
    "opts": [
      "fast",
      "winner",
      "old",
      "wrestling ground (gym)"
    ],
    "ans": 3,
    "cole": null,
    "why": "palaestra = wrestling ground (gym)."
  },
  {
    "n": 133,
    "ch": 8,
    "q": "What does \"aqua\" mean?",
    "opts": [
      "walks",
      "water (as an object)",
      "water",
      "cold"
    ],
    "ans": 2,
    "cole": null,
    "why": "aqua = water."
  },
  {
    "n": 134,
    "ch": 3,
    "q": "What number is \"tria\"? (write it out in English)",
    "opts": [
      "three",
      "eleven",
      "fifteen",
      "four"
    ],
    "ans": 0,
    "cole": null,
    "why": "tria = three (3)."
  },
  {
    "n": 135,
    "ch": 3,
    "q": "What number is \"septem\"? (write it out in English)",
    "opts": [
      "nineteen",
      "ten",
      "seven",
      "four"
    ],
    "ans": 2,
    "cole": null,
    "why": "septem = seven (7)."
  },
  {
    "n": 136,
    "ch": 3,
    "q": "What number is \"duodecim\"? (write it out in English)",
    "opts": [
      "eighteen",
      "twelve",
      "three",
      "five"
    ],
    "ans": 1,
    "cole": null,
    "why": "duodecim = twelve (12)."
  },
  {
    "n": 137,
    "ch": 3,
    "q": "What number is \"tredecim\"? (write it out in English)",
    "opts": [
      "fifteen",
      "eighteen",
      "sixteen",
      "thirteen"
    ],
    "ans": 3,
    "cole": null,
    "why": "tredecim = thirteen (13)."
  },
  {
    "n": 138,
    "ch": 3,
    "q": "What number is \"quattuordecim\"? (write it out in English)",
    "opts": [
      "thirteen",
      "five",
      "twelve",
      "fourteen"
    ],
    "ans": 3,
    "cole": null,
    "why": "quattuordecim = fourteen (14)."
  },
  {
    "n": 139,
    "ch": 3,
    "q": "What number is \"sedecim\"? (write it out in English)",
    "opts": [
      "seven",
      "sixteen",
      "fifteen",
      "eleven"
    ],
    "ans": 1,
    "cole": null,
    "why": "sedecim = sixteen (16)."
  },
  {
    "n": 140,
    "ch": 3,
    "q": "What number is \"septendecim\"? (write it out in English)",
    "opts": [
      "seventeen",
      "ten",
      "seven",
      "three"
    ],
    "ans": 0,
    "cole": null,
    "why": "septendecim = seventeen (17)."
  },
  {
    "n": 141,
    "ch": 3,
    "q": "What number is \"duodeviginti\"? (write it out in English)",
    "opts": [
      "ten",
      "three",
      "thirteen",
      "eighteen"
    ],
    "ans": 3,
    "cole": null,
    "why": "duodeviginti = eighteen (18)."
  },
  {
    "n": 142,
    "ch": 3,
    "q": "What number is \"undeviginti\"? (write it out in English)",
    "opts": [
      "nineteen",
      "one",
      "four",
      "twelve"
    ],
    "ans": 0,
    "cole": null,
    "why": "undeviginti = nineteen (19)."
  },
  {
    "n": 143,
    "ch": 3,
    "q": "What number is \"viginti\"? (write it out in English)",
    "opts": [
      "twenty",
      "thirteen",
      "two",
      "four"
    ],
    "ans": 0,
    "cole": null,
    "why": "viginti = twenty (20)."
  },
  {
    "n": 144,
    "ch": 8,
    "q": "What does \"cautus\" mean?",
    "opts": [
      "fast",
      "careful",
      "tired",
      "ignorant"
    ],
    "ans": 1,
    "cole": null,
    "why": "cautus = careful."
  },
  {
    "n": 145,
    "ch": 8,
    "q": "What does \"superbus\" mean (in his stories vocab)?",
    "opts": [
      "tired",
      "slow",
      "ignorant",
      "careful"
    ],
    "ans": 2,
    "cole": null,
    "why": "His teacher says: superbus = ignorant."
  },
  {
    "n": 146,
    "ch": 4,
    "q": "Finish the analogy: ridet : laetus :: exclamat : ___",
    "opts": [
      "ambulat",
      "bibit",
      "audit",
      "induit"
    ],
    "ans": 2,
    "cole": null,
    "why": "The answer to use is audit."
  },
  {
    "n": 147,
    "ch": 1,
    "q": "The Cyclops is hungry. Which phrase fits (he/she form)?",
    "opts": [
      "esurit",
      "alget",
      "sitit",
      "aestuat"
    ],
    "ans": 0,
    "cole": null,
    "why": "esurio (I) becomes esurit (he/she)."
  }
],
  terms: [
  {
    "word": "aestuo",
    "def": "I am hot"
  },
  {
    "word": "esurio",
    "def": "I am hungry"
  },
  {
    "word": "aegroto",
    "def": "I am sick"
  },
  {
    "word": "defessus sum",
    "def": "I am tired"
  },
  {
    "word": "afficior amore",
    "def": "I am in love"
  },
  {
    "word": "optime me habeo",
    "def": "I am doing great"
  },
  {
    "word": "bene me habeo",
    "def": "I am doing well"
  },
  {
    "word": "male me habeo",
    "def": "I am doing badly"
  },
  {
    "word": "pessime me habeo",
    "def": "I am doing very badly"
  },
  {
    "word": "quis",
    "def": "who"
  },
  {
    "word": "quid",
    "def": "what"
  },
  {
    "word": "ubi",
    "def": "where"
  },
  {
    "word": "quomodo",
    "def": "how"
  },
  {
    "word": "quot",
    "def": "how many"
  },
  {
    "word": "unum",
    "def": "1"
  },
  {
    "word": "duo",
    "def": "2"
  },
  {
    "word": "tria",
    "def": "3"
  },
  {
    "word": "quattuor",
    "def": "4"
  },
  {
    "word": "quinque",
    "def": "5"
  },
  {
    "word": "sex",
    "def": "6"
  },
  {
    "word": "septem",
    "def": "7"
  },
  {
    "word": "octo",
    "def": "8"
  },
  {
    "word": "novem",
    "def": "9"
  },
  {
    "word": "decem",
    "def": "10"
  },
  {
    "word": "undecim",
    "def": "11"
  },
  {
    "word": "duodecim",
    "def": "12"
  },
  {
    "word": "tredecim",
    "def": "13"
  },
  {
    "word": "quattuordecim",
    "def": "14"
  },
  {
    "word": "quindecim",
    "def": "15"
  },
  {
    "word": "sedecim",
    "def": "16"
  },
  {
    "word": "viginti",
    "def": "20"
  },
  {
    "word": "salve / salvete",
    "def": "hello (to one / to many)"
  },
  {
    "word": "vale / valete",
    "def": "goodbye (to one / to many)"
  },
  {
    "word": "Αα",
    "def": "alpha [a]"
  },
  {
    "word": "Ββ",
    "def": "beta [b]"
  },
  {
    "word": "Γγ",
    "def": "gamma [g]"
  },
  {
    "word": "Δδ",
    "def": "delta [d]"
  },
  {
    "word": "Εε",
    "def": "epsilon [e]"
  },
  {
    "word": "Ζζ",
    "def": "zeta [dz]"
  },
  {
    "word": "Ηη",
    "def": "eta [long e]"
  },
  {
    "word": "Θθ",
    "def": "theta [th]"
  },
  {
    "word": "Ιι",
    "def": "iota [i]"
  },
  {
    "word": "Κκ",
    "def": "kappa [k]"
  },
  {
    "word": "Λλ",
    "def": "lambda [l]"
  },
  {
    "word": "Μμ",
    "def": "mu [m]"
  },
  {
    "word": "Νν",
    "def": "nu [n]"
  },
  {
    "word": "Ξξ",
    "def": "xi [ks]"
  },
  {
    "word": "Οο",
    "def": "omicron [o]"
  },
  {
    "word": "Ππ",
    "def": "pi [p]"
  },
  {
    "word": "Ρρ",
    "def": "rho [r]"
  },
  {
    "word": "Σσς",
    "def": "sigma [s]"
  },
  {
    "word": "Ττ",
    "def": "tau [t]"
  },
  {
    "word": "Υυ",
    "def": "upsilon [u]"
  },
  {
    "word": "Φφ",
    "def": "phi [ph]"
  },
  {
    "word": "Χχ",
    "def": "chi [kh]"
  },
  {
    "word": "Ψψ",
    "def": "psi [ps]"
  },
  {
    "word": "Ωω",
    "def": "omega [long o]"
  },
  {
    "word": "bene me habeo",
    "def": "I am doing well"
  },
  {
    "word": "afficior laetitia",
    "def": "I am happy (filled with joy)"
  },
  {
    "word": "afficior tristitia",
    "def": "I am sad"
  },
  {
    "word": "afficior ira",
    "def": "I am angry"
  },
  {
    "word": "afficior timore",
    "def": "I am afraid"
  },
  {
    "word": "sitio",
    "def": "I am thirsty"
  },
  {
    "word": "algeo",
    "def": "I am cold"
  },
  {
    "word": "me taedet",
    "def": "I am bored"
  },
  {
    "word": "aequo animo sum",
    "def": "I am calm"
  },
  {
    "word": "Quomodo se habet?",
    "def": "How is he/she doing?"
  },
  {
    "word": "septendecim",
    "def": "17 (XVII)"
  },
  {
    "word": "duodeviginti",
    "def": "18 (XVIII)"
  },
  {
    "word": "undeviginti",
    "def": "19 (XIX)"
  },
  {
    "word": "in urbe",
    "def": "in the city"
  },
  {
    "word": "in silva",
    "def": "in the forest"
  },
  {
    "word": "in caelo",
    "def": "in the sky"
  },
  {
    "word": "in spelunca",
    "def": "in the cave"
  },
  {
    "word": "in oceano",
    "def": "in the ocean"
  },
  {
    "word": "in montibus",
    "def": "in the mountains"
  },
  {
    "word": "in insula",
    "def": "on the island"
  },
  {
    "word": "qualis",
    "def": "what sort of?"
  },
  {
    "word": "-ne",
    "def": "is it? (yes/no question)"
  },
  {
    "word": "Ubi versatur?",
    "def": "Where is he/she?"
  },
  {
    "word": "victor",
    "def": "winner"
  },
  {
    "word": "vetus",
    "def": "old"
  },
  {
    "word": "fessus",
    "def": "tired"
  },
  {
    "word": "vincit",
    "def": "wins"
  },
  {
    "word": "insilit",
    "def": "jumps in"
  },
  {
    "word": "aquam",
    "def": "water (as an object)"
  },
  {
    "word": "frigida",
    "def": "cold"
  },
  {
    "word": "apodyterium",
    "def": "changing room"
  },
  {
    "word": "frigidarium",
    "def": "cold bath room"
  },
  {
    "word": "filius",
    "def": "son"
  },
  {
    "word": "magnus",
    "def": "big"
  },
  {
    "word": "parvus",
    "def": "small"
  },
  {
    "word": "euge",
    "def": "hooray!"
  },
  {
    "word": "eheu",
    "def": "oh no! / alas!"
  },
  {
    "word": "currit",
    "def": "runs"
  },
  {
    "word": "ambulat",
    "def": "walks"
  },
  {
    "word": "ridet",
    "def": "laughs"
  },
  {
    "word": "rapidus",
    "def": "fast"
  },
  {
    "word": "lentus",
    "def": "slow"
  },
  {
    "word": "pater",
    "def": "father"
  },
  {
    "word": "palaestra",
    "def": "wrestling ground (gym)"
  },
  {
    "word": "aqua",
    "def": "water"
  },
  {
    "word": "Dana, Marcus, Silvia, Balbus, Cara",
    "def": "the people (characters) in stories 1-4"
  },
  {
    "word": "cautus",
    "def": "careful"
  },
  {
    "word": "superbus",
    "def": "ignorant"
  },
  {
    "word": "otiosus/a/um sum",
    "def": "I am not busy"
  },
  {
    "word": "iocosus/a/um sum",
    "def": "I am funny (joking)"
  },
  {
    "word": "negotiosus/a/um sum",
    "def": "I am busy"
  },
  {
    "word": "tria",
    "def": "three (3)"
  }
]
});

// Latin: spell the numbers 1-20 (typed practice; the real quiz has him write out Latin numbers).
STUDY.content.cole.latin.push({
  id: "latin-numbers-spelling", type: "spelling", unit: "Chapter 3", title: "Latin numbers 1-20 spelling",
  words: [
  {
    "word": "unum",
    "pos": "number",
    "pic": "1",
    "def": "One (1) in Latin.",
    "sentence": "1 in Latin is unum."
  },
  {
    "word": "duo",
    "pos": "number",
    "pic": "2",
    "def": "Two (2) in Latin.",
    "sentence": "2 in Latin is duo."
  },
  {
    "word": "tria",
    "pos": "number",
    "pic": "3",
    "def": "Three (3) in Latin.",
    "sentence": "3 in Latin is tria."
  },
  {
    "word": "quattuor",
    "pos": "number",
    "pic": "4",
    "def": "Four (4) in Latin.",
    "sentence": "4 in Latin is quattuor."
  },
  {
    "word": "quinque",
    "pos": "number",
    "pic": "5",
    "def": "Five (5) in Latin.",
    "sentence": "5 in Latin is quinque."
  },
  {
    "word": "sex",
    "pos": "number",
    "pic": "6",
    "def": "Six (6) in Latin.",
    "sentence": "6 in Latin is sex."
  },
  {
    "word": "septem",
    "pos": "number",
    "pic": "7",
    "def": "Seven (7) in Latin.",
    "sentence": "7 in Latin is septem."
  },
  {
    "word": "octo",
    "pos": "number",
    "pic": "8",
    "def": "Eight (8) in Latin.",
    "sentence": "8 in Latin is octo."
  },
  {
    "word": "novem",
    "pos": "number",
    "pic": "9",
    "def": "Nine (9) in Latin.",
    "sentence": "9 in Latin is novem."
  },
  {
    "word": "decem",
    "pos": "number",
    "pic": "10",
    "def": "Ten (10) in Latin.",
    "sentence": "10 in Latin is decem."
  },
  {
    "word": "undecim",
    "pos": "number",
    "pic": "11",
    "def": "Eleven (11) in Latin.",
    "sentence": "11 in Latin is undecim."
  },
  {
    "word": "duodecim",
    "pos": "number",
    "pic": "12",
    "def": "Twelve (12) in Latin.",
    "sentence": "12 in Latin is duodecim."
  },
  {
    "word": "tredecim",
    "pos": "number",
    "pic": "13",
    "def": "Thirteen (13) in Latin.",
    "sentence": "13 in Latin is tredecim."
  },
  {
    "word": "quattuordecim",
    "pos": "number",
    "pic": "14",
    "def": "Fourteen (14) in Latin.",
    "sentence": "14 in Latin is quattuordecim."
  },
  {
    "word": "quindecim",
    "pos": "number",
    "pic": "15",
    "def": "Fifteen (15) in Latin.",
    "sentence": "15 in Latin is quindecim."
  },
  {
    "word": "sedecim",
    "pos": "number",
    "pic": "16",
    "def": "Sixteen (16) in Latin.",
    "sentence": "16 in Latin is sedecim."
  },
  {
    "word": "septendecim",
    "pos": "number",
    "pic": "17",
    "def": "Seventeen (17) in Latin.",
    "sentence": "17 in Latin is septendecim."
  },
  {
    "word": "duodeviginti",
    "pos": "number",
    "pic": "18",
    "def": "Eighteen (18) in Latin.",
    "sentence": "18 in Latin is duodeviginti."
  },
  {
    "word": "undeviginti",
    "pos": "number",
    "pic": "19",
    "def": "Nineteen (19) in Latin.",
    "sentence": "19 in Latin is undeviginti."
  },
  {
    "word": "viginti",
    "pos": "number",
    "pic": "20",
    "def": "Twenty (20) in Latin.",
    "sentence": "20 in Latin is viginti."
  }
]
});

// English: Unit 3 Nouns and Pronouns (3.1-3.5) practice test. Test Thu Dec 3.
STUDY.content.cole.english.push({
  id: "nouns-pronouns-unit-3", type: "test", generated: true, unit: "Unit 3", title: "Nouns and pronouns practice test",
  intro: "Practice questions made from Cole's Unit 3 notes and classwork (3.1 nouns, 3.2 noun jobs, 3.3 pronouns, 3.4 pronoun usage, 3.5 other pronouns).",
  topics: { 1: "What is a noun?", 2: "What nouns do (S, DO, IO, SC)", 3: "Pronouns and antecedents", 4: "Using the right pronoun", 5: "Other types of pronouns" },
  questions: [
  {
    "n": 1,
    "ch": 1,
    "q": "A noun names a...",
    "opts": [
      "word that joins two sentences",
      "person, place, thing, or idea",
      "action, state, or event",
      "word that describes"
    ],
    "ans": 1,
    "cole": null,
    "why": "A noun names a person, place, thing, or idea."
  },
  {
    "n": 2,
    "ch": 1,
    "q": "Which of these is a proper noun?",
    "opts": [
      "hamburger",
      "teacher",
      "Loyola Blakefield",
      "school"
    ],
    "ans": 2,
    "cole": null,
    "why": "Proper nouns name a specific person, place, or thing and use a capital letter."
  },
  {
    "n": 3,
    "ch": 1,
    "q": "Which of these is a common noun?",
    "opts": [
      "Diego",
      "hamburger",
      "Big Mac",
      "Towson"
    ],
    "ans": 1,
    "cole": null,
    "why": "Common nouns are general and lowercase. Big Mac is a specific name (proper)."
  },
  {
    "n": 4,
    "ch": 1,
    "q": "Which of these is a noun that names an idea?",
    "opts": [
      "fields",
      "freedom",
      "textbook",
      "pickle"
    ],
    "ans": 1,
    "cole": null,
    "why": "Ideas: love, democracy, hunger, anger, freedom."
  },
  {
    "n": 5,
    "ch": 1,
    "q": "Which noun names a place?",
    "opts": [
      "priest",
      "pickle",
      "Antarctica",
      "anger"
    ],
    "ans": 2,
    "cole": null,
    "why": "Antarctica is a place (proper noun)."
  },
  {
    "n": 6,
    "ch": 1,
    "q": "Which noun names a person?",
    "opts": [
      "democracy",
      "shirt",
      "Saint Ignatius",
      "Towson"
    ],
    "ans": 2,
    "cole": null,
    "why": "Saint Ignatius is a person (proper noun)."
  },
  {
    "n": 7,
    "ch": 1,
    "q": "Which word is a noun in: \"Loyola offers many different sports and fun clubs for its students.\"?",
    "opts": [
      "clubs",
      "many",
      "different",
      "offers"
    ],
    "ans": 0,
    "cole": null,
    "why": "Nouns here: Loyola, sports, clubs, students."
  },
  {
    "n": 8,
    "ch": 1,
    "q": "How many nouns are in: \"Loyola offers many different sports and fun clubs for its students.\"?",
    "opts": [
      "3",
      "2",
      "5",
      "4"
    ],
    "ans": 3,
    "cole": null,
    "why": "Loyola, sports, clubs, students."
  },
  {
    "n": 9,
    "ch": 1,
    "q": "Which word is NOT a noun in: \"That club makes the book which captures a year in the history of the school.\"?",
    "opts": [
      "club",
      "book",
      "captures",
      "history"
    ],
    "ans": 2,
    "cole": null,
    "why": "Captures is a verb. Nouns: club, book, year, history, school."
  },
  {
    "n": 10,
    "ch": 1,
    "q": "Which word is a noun in: \"The players on the squash team enjoy an indoor sport that uses rackets.\"?",
    "opts": [
      "uses",
      "indoor",
      "rackets",
      "enjoy"
    ],
    "ans": 2,
    "cole": null,
    "why": "Nouns: players, squash, team, sport, rackets."
  },
  {
    "n": 11,
    "ch": 1,
    "q": "In \"Members of the soccer team dominate their opponents on the field,\" which is a noun?",
    "opts": [
      "opponents",
      "on",
      "their",
      "dominate"
    ],
    "ans": 0,
    "cole": null,
    "why": "Nouns: Members, soccer, team, opponents, field."
  },
  {
    "n": 12,
    "ch": 1,
    "q": "In \"On Hargaaden, the athletes on the lacrosse team squash their adversaries,\" which is a noun?",
    "opts": [
      "squash",
      "their",
      "on",
      "adversaries"
    ],
    "ans": 3,
    "cole": null,
    "why": "Squash here is a verb (to crush). Nouns: Hargaaden, athletes, lacrosse, team, adversaries."
  },
  {
    "n": 13,
    "ch": 1,
    "q": "Which word is a proper noun in: \"At Thanksgiving, the mighty Dons battle against the Cardinals at the big game.\"?",
    "opts": [
      "mighty",
      "big",
      "Cardinals",
      "battle"
    ],
    "ans": 2,
    "cole": null,
    "why": "Thanksgiving, Dons and Cardinals are proper nouns; game is common."
  },
  {
    "n": 14,
    "ch": 2,
    "q": "A noun that does the action of the sentence is the...",
    "opts": [
      "direct object",
      "indirect object",
      "subject",
      "subject complement"
    ],
    "ans": 2,
    "cole": null,
    "why": "The subject does the action."
  },
  {
    "n": 15,
    "ch": 2,
    "q": "A noun that receives the action of the verb is the...",
    "opts": [
      "subject complement",
      "direct object",
      "subject",
      "indirect object"
    ],
    "ans": 1,
    "cole": null,
    "why": "The direct object receives the action."
  },
  {
    "n": 16,
    "ch": 2,
    "q": "A noun that tells to whom or for whom the action is done is the...",
    "opts": [
      "subject",
      "indirect object",
      "subject complement",
      "direct object"
    ],
    "ans": 1,
    "cole": null,
    "why": "The indirect object tells to/for whom."
  },
  {
    "n": 17,
    "ch": 2,
    "q": "A noun that follows a linking verb (like is or are) and renames the subject is the...",
    "opts": [
      "direct object",
      "subject complement",
      "indirect object",
      "subject"
    ],
    "ans": 1,
    "cole": null,
    "why": "A subject complement follows a linking verb."
  },
  {
    "n": 18,
    "ch": 2,
    "q": "In \"Mr. Ciattei ordered a peppermint milkshake for dessert,\" what is \"peppermint milkshake\"?",
    "opts": [
      "direct object",
      "subject complement",
      "indirect object",
      "subject"
    ],
    "ans": 0,
    "cole": null,
    "why": "It receives the action of ordered."
  },
  {
    "n": 19,
    "ch": 2,
    "q": "In \"The Ravens are the worst team in the AFC North,\" what is \"team\"?",
    "opts": [
      "subject",
      "subject complement",
      "direct object",
      "indirect object"
    ],
    "ans": 1,
    "cole": null,
    "why": "Are is a linking verb; team renames Ravens."
  },
  {
    "n": 20,
    "ch": 2,
    "q": "In \"Timmy Peppermint chose the Dons over that other school,\" what is \"Timmy Peppermint\"?",
    "opts": [
      "direct object",
      "indirect object",
      "subject",
      "subject complement"
    ],
    "ans": 2,
    "cole": null,
    "why": "He does the choosing."
  },
  {
    "n": 21,
    "ch": 2,
    "q": "In \"Auggie and Cameron mailed Santa their Christmas letters,\" what is \"Santa\"?",
    "opts": [
      "direct object",
      "subject complement",
      "subject",
      "indirect object"
    ],
    "ans": 3,
    "cole": null,
    "why": "Santa is who the letters were mailed to."
  },
  {
    "n": 22,
    "ch": 2,
    "q": "In \"The two best characters in Charlie Brown are Snoopy and Woodstock,\" what are \"Snoopy and Woodstock\"?",
    "opts": [
      "indirect object",
      "subject complement",
      "subject",
      "direct object"
    ],
    "ans": 1,
    "cole": null,
    "why": "Are is a linking verb; they rename the characters."
  },
  {
    "n": 23,
    "ch": 2,
    "q": "In \"Mac Jones threw two touchdown passes,\" what is \"touchdown passes\"?",
    "opts": [
      "direct object",
      "subject",
      "subject complement",
      "indirect object"
    ],
    "ans": 0,
    "cole": null,
    "why": "They receive the action of threw."
  },
  {
    "n": 24,
    "ch": 2,
    "q": "In \"Mr. Ciattei ordered his wife Yellowcard and Simple Plan tickets,\" what is \"wife\"?",
    "opts": [
      "subject complement",
      "subject",
      "direct object",
      "indirect object"
    ],
    "ans": 3,
    "cole": null,
    "why": "The tickets were ordered for his wife."
  },
  {
    "n": 25,
    "ch": 2,
    "q": "In \"Mr. Ciattei bought eggnog at the grocery store,\" what is \"eggnog\"?",
    "opts": [
      "indirect object",
      "subject",
      "subject complement",
      "direct object"
    ],
    "ans": 3,
    "cole": null,
    "why": "Eggnog receives the action of bought."
  },
  {
    "n": 26,
    "ch": 2,
    "q": "In \"The people's tight end, George Kittle, made an incredible catch,\" what is \"George Kittle\"?",
    "opts": [
      "indirect object",
      "direct object",
      "subject complement",
      "subject"
    ],
    "ans": 3,
    "cole": null,
    "why": "George Kittle made the catch."
  },
  {
    "n": 27,
    "ch": 2,
    "q": "In \"A Garfield Christmas is my favorite Christmas cartoon,\" what is \"A Garfield Christmas\"?",
    "opts": [
      "subject complement",
      "subject",
      "direct object",
      "indirect object"
    ],
    "ans": 1,
    "cole": null,
    "why": "It comes before the verb is and is what the sentence is about."
  },
  {
    "n": 28,
    "ch": 3,
    "q": "A pronoun is a word that...",
    "opts": [
      "describes a noun",
      "joins two sentences",
      "names an action",
      "takes the place of a noun"
    ],
    "ans": 3,
    "cole": null,
    "why": "Pronouns replace nouns to reduce repetition."
  },
  {
    "n": 29,
    "ch": 3,
    "q": "The word a pronoun replaces is called its...",
    "opts": [
      "subject",
      "object",
      "complement",
      "antecedent"
    ],
    "ans": 3,
    "cole": null,
    "why": "The antecedent comes first, and the pronoun must match it in number and gender."
  },
  {
    "n": 30,
    "ch": 3,
    "q": "Which of these is a subject-form pronoun?",
    "opts": [
      "us",
      "him",
      "they",
      "them"
    ],
    "ans": 2,
    "cole": null,
    "why": "Subject forms: I, you, he/she/it, we, they."
  },
  {
    "n": 31,
    "ch": 3,
    "q": "Which of these is an object-form pronoun?",
    "opts": [
      "she",
      "we",
      "they",
      "them"
    ],
    "ans": 3,
    "cole": null,
    "why": "Object forms: me, you, him/her/it, us, them."
  },
  {
    "n": 32,
    "ch": 3,
    "q": "What is the object form of \"we\"?",
    "opts": [
      "our",
      "them",
      "me",
      "us"
    ],
    "ans": 3,
    "cole": null,
    "why": "We (subject) becomes us (object)."
  },
  {
    "n": 33,
    "ch": 3,
    "q": "What is the subject form of \"him\"?",
    "opts": [
      "his",
      "it",
      "he",
      "them"
    ],
    "ans": 2,
    "cole": null,
    "why": "Him (object) is he (subject)."
  },
  {
    "n": 34,
    "ch": 3,
    "q": "Fill in: \"Diego and his friends are hoping that ___ can one day start a jousting team.\"",
    "opts": [
      "we",
      "he",
      "they",
      "them"
    ],
    "ans": 2,
    "cole": null,
    "why": "Plural, subject form: they."
  },
  {
    "n": 35,
    "ch": 3,
    "q": "Fill in: \"Jousting is the Maryland state sport, but ___ is not offered at Loyola.\"",
    "opts": [
      "they",
      "he",
      "them",
      "it"
    ],
    "ans": 3,
    "cole": null,
    "why": "Jousting is a thing, singular: it."
  },
  {
    "n": 36,
    "ch": 3,
    "q": "A pronoun must match its antecedent in...",
    "opts": [
      "number and gender",
      "length and spelling",
      "tense and mood",
      "subject and verb"
    ],
    "ans": 0,
    "cole": null,
    "why": "Pronouns match their antecedents in number and gender."
  },
  {
    "n": 37,
    "ch": 4,
    "q": "When a pronoun is a subject or subject complement, you use the...",
    "opts": [
      "subject form",
      "object form",
      "possessive form",
      "reflexive form"
    ],
    "ans": 0,
    "cole": null,
    "why": "Subject and subject complement take the subject form."
  },
  {
    "n": 38,
    "ch": 4,
    "q": "When a pronoun is a direct or indirect object, you use the...",
    "opts": [
      "reflexive form",
      "possessive form",
      "subject form",
      "object form"
    ],
    "ans": 3,
    "cole": null,
    "why": "Direct and indirect objects take the object form."
  },
  {
    "n": 39,
    "ch": 4,
    "q": "Fill in: \"Timmy Peppermint passed his exam, and ___ will join our 6th grade in January.\"",
    "opts": [
      "he",
      "him",
      "them",
      "his"
    ],
    "ans": 0,
    "cole": null,
    "why": "Subject of will join: he."
  },
  {
    "n": 40,
    "ch": 4,
    "q": "Fill in: \"The 6th grade class was excited to welcome ___ (Timmy).\"",
    "opts": [
      "they",
      "him",
      "he",
      "his"
    ],
    "ans": 1,
    "cole": null,
    "why": "Direct object: him."
  },
  {
    "n": 41,
    "ch": 4,
    "q": "Fill in: \"Timmy thought, 'It will be ___ who asks Mary to the dance!'\"",
    "opts": [
      "them",
      "him",
      "his",
      "he"
    ],
    "ans": 3,
    "cole": null,
    "why": "Subject complement after a linking verb: he."
  },
  {
    "n": 42,
    "ch": 4,
    "q": "Fill in: \"Cameron walked up to Mrs. Claus and gave ___ a big hug.\"",
    "opts": [
      "she",
      "hers",
      "they",
      "her"
    ],
    "ans": 3,
    "cole": null,
    "why": "Indirect object: her."
  },
  {
    "n": 43,
    "ch": 4,
    "q": "Fill in: \"Mrs. Claus saw how cute Cameron was, and ___ gave him a candy cane.\"",
    "opts": [
      "they",
      "hers",
      "she",
      "her"
    ],
    "ans": 2,
    "cole": null,
    "why": "Subject: she."
  },
  {
    "n": 44,
    "ch": 4,
    "q": "Fill in: \"Cameron asked Auggie to play trains, and together ___ wrote letters to Santa.\"",
    "opts": [
      "them",
      "he",
      "us",
      "they"
    ],
    "ans": 3,
    "cole": null,
    "why": "Subject, plural: they."
  },
  {
    "n": 45,
    "ch": 4,
    "q": "Fill in: \"The Terps fans watched ___ (the Terps) defeat Alcorn State.\"",
    "opts": [
      "we",
      "him",
      "they",
      "them"
    ],
    "ans": 3,
    "cole": null,
    "why": "Direct object, plural: them."
  },
  {
    "n": 46,
    "ch": 4,
    "q": "Fill in: \"Clayton told Mr. Ciattei, 'It shall be ___ (the Terps and their fans) who get our first signature win.'\"",
    "opts": [
      "they",
      "us",
      "them",
      "we"
    ],
    "ans": 3,
    "cole": null,
    "why": "Subject complement after a linking verb: we."
  },
  {
    "n": 47,
    "ch": 4,
    "q": "Fill in: \"Cameron had a grilled cheese sandwich and finished ___ before bed.\"",
    "opts": [
      "it",
      "them",
      "he",
      "they"
    ],
    "ans": 0,
    "cole": null,
    "why": "Direct object of finished: it."
  },
  {
    "n": 48,
    "ch": 4,
    "q": "In \"Timmy Peppermint likes basketball, so Jimmy O. threw him the perfect assist,\" what is \"him\"?",
    "opts": [
      "direct object",
      "subject",
      "indirect object",
      "subject complement"
    ],
    "ans": 2,
    "cole": null,
    "why": "The assist was thrown to him."
  },
  {
    "n": 49,
    "ch": 4,
    "q": "In \"Timmy Peppermint ordered a sandwich, and it is a delicious sandwich,\" what is \"it\"?",
    "opts": [
      "subject complement",
      "subject",
      "direct object",
      "indirect object"
    ],
    "ans": 1,
    "cole": null,
    "why": "It comes before the verb is."
  },
  {
    "n": 50,
    "ch": 4,
    "q": "In \"Cameron went to visit Santa and Mrs. Claus. He asked her when he would see Santa,\" what is \"her\"?",
    "opts": [
      "subject complement",
      "direct object",
      "subject",
      "indirect object"
    ],
    "ans": 1,
    "cole": null,
    "why": "Per his classwork: direct object."
  },
  {
    "n": 51,
    "ch": 4,
    "q": "In \"The nicest teacher in the middle school is she,\" what is \"she\"?",
    "opts": [
      "subject complement",
      "indirect object",
      "subject",
      "direct object"
    ],
    "ans": 0,
    "cole": null,
    "why": "She follows the linking verb is and renames the teacher."
  },
  {
    "n": 52,
    "ch": 4,
    "q": "In \"Everybody agreed that the Dons would win the Turkey Bowl,\" what is \"Everybody\"?",
    "opts": [
      "subject",
      "direct object",
      "indirect object",
      "subject complement"
    ],
    "ans": 0,
    "cole": null,
    "why": "Everybody does the agreeing."
  },
  {
    "n": 53,
    "ch": 5,
    "q": "Which group lists reflexive/intensive pronouns?",
    "opts": [
      "myself, himself, ourselves, themselves",
      "someone, anyone, nobody",
      "this, that, these, those",
      "who, which, what, where"
    ],
    "ans": 0,
    "cole": null,
    "why": "Reflexive and intensive pronouns end in -self or -selves."
  },
  {
    "n": 54,
    "ch": 5,
    "q": "Which group lists demonstrative pronouns?",
    "opts": [
      "who, which, what, where",
      "someone, anyone, nobody",
      "myself, himself, herself",
      "this, that, these, those"
    ],
    "ans": 3,
    "cole": null,
    "why": "Demonstrative pronouns point to things."
  },
  {
    "n": 55,
    "ch": 5,
    "q": "Which group lists interrogative pronouns?",
    "opts": [
      "myself, himself, herself",
      "someone, everyone, nobody",
      "who, which, what, where",
      "this, that, these, those"
    ],
    "ans": 2,
    "cole": null,
    "why": "Interrogative pronouns ask questions."
  },
  {
    "n": 56,
    "ch": 5,
    "q": "Which group lists indefinite pronouns?",
    "opts": [
      "this, that, these, those",
      "myself, himself, herself",
      "who, which, what, where",
      "someone, anyone, everybody, nobody"
    ],
    "ans": 3,
    "cole": null,
    "why": "Indefinite pronouns don't name a specific person or thing."
  },
  {
    "n": 57,
    "ch": 5,
    "q": "In \"Robert injured himself in 7th grade,\" what is \"himself\"?",
    "opts": [
      "subject",
      "subject complement",
      "indirect object",
      "direct object"
    ],
    "ans": 3,
    "cole": null,
    "why": "Himself receives the action of injured."
  },
  {
    "n": 58,
    "ch": 5,
    "q": "In \"Something made a noise in the forest,\" what is \"something\"?",
    "opts": [
      "indirect object",
      "subject",
      "subject complement",
      "direct object"
    ],
    "ans": 1,
    "cole": null,
    "why": "Something does the action."
  },
  {
    "n": 59,
    "ch": 5,
    "q": "In \"Nobody noticed a rabid wombat,\" what is \"Nobody\"?",
    "opts": [
      "subject complement",
      "direct object",
      "subject",
      "indirect object"
    ],
    "ans": 2,
    "cole": null,
    "why": "Nobody does the noticing."
  },
  {
    "n": 60,
    "ch": 5,
    "q": "In \"The wombat attacked everyone and bit Robert,\" what is \"everyone\"?",
    "opts": [
      "subject complement",
      "subject",
      "indirect object",
      "direct object"
    ],
    "ans": 3,
    "cole": null,
    "why": "Everyone receives the action of attacked."
  },
  {
    "n": 61,
    "ch": 5,
    "q": "In \"Mr. Bobertson bought himself the pet rock as a birthday present,\" what is \"himself\"?",
    "opts": [
      "subject complement",
      "direct object",
      "subject",
      "indirect object"
    ],
    "ans": 3,
    "cole": null,
    "why": "The rock was bought for himself."
  },
  {
    "n": 62,
    "ch": 5,
    "q": "In \"The suspect in the crime could be anyone,\" what is \"anyone\"?",
    "opts": [
      "direct object",
      "subject",
      "indirect object",
      "subject complement"
    ],
    "ans": 3,
    "cole": null,
    "why": "Anyone follows the linking verb be."
  },
  {
    "n": 63,
    "ch": 5,
    "q": "The pronouns in 3.5 can be used...",
    "opts": [
      "anywhere a noun can be used",
      "only after a verb",
      "only in questions",
      "only as a subject"
    ],
    "ans": 0,
    "cole": null,
    "why": "They can be subject, direct object, indirect object, or subject complement, just like nouns."
  }
],
  terms: [
  {
    "word": "noun",
    "def": "A part of speech that names a person, place, thing, or idea."
  },
  {
    "word": "proper noun",
    "def": "A noun that names a specific person, place, or thing. It starts with a capital letter."
  },
  {
    "word": "common noun",
    "def": "A general noun. It is lowercase."
  },
  {
    "word": "subject",
    "def": "The noun or pronoun that does the action."
  },
  {
    "word": "direct object",
    "def": "The noun or pronoun that receives the action of the verb."
  },
  {
    "word": "indirect object",
    "def": "The noun or pronoun that tells to whom or for whom the action is done."
  },
  {
    "word": "subject complement",
    "def": "A noun or pronoun after a linking verb that renames the subject."
  },
  {
    "word": "pronoun",
    "def": "A word that takes the place of a noun."
  },
  {
    "word": "personal pronoun",
    "def": "I, you, he/she/it, we, they and their object forms."
  },
  {
    "word": "antecedent",
    "def": "The word a pronoun replaces. It must match in number and gender."
  },
  {
    "word": "subject form",
    "def": "I, you, he/she/it, we, they. Used for subjects and subject complements."
  },
  {
    "word": "object form",
    "def": "me, you, him/her/it, us, them. Used for direct and indirect objects."
  },
  {
    "word": "reflexive / intensive pronouns",
    "def": "myself, yourself, himself, herself, itself, ourselves, themselves"
  },
  {
    "word": "demonstrative pronouns",
    "def": "this, that, these, those"
  },
  {
    "word": "interrogative pronouns",
    "def": "who, which, what, where"
  },
  {
    "word": "indefinite pronouns",
    "def": "someone, anyone, everyone, everybody, nobody, nothing, something, several, few, many, all, most, some"
  }
]
});

// English: Unit 3 writing application practice (the test also has a grammar portion).
STUDY.content.cole.english.push({
  id: "nouns-pronouns-writing", type: "prompts", unit: "Unit 3", title: "Nouns and pronouns writing practice",
  intro: "Write your answers on paper, then tick each one when you are happy with it. The test has a grammar part and a writing application part.",
  groups: [
  {
    "title": "Nouns in your own sentences",
    "qs": [
      {
        "n": 1,
        "q": "Write a sentence that has a proper noun as the subject. Circle the proper noun."
      },
      {
        "n": 2,
        "q": "Write a sentence with a direct object. Underline the direct object and say what action it receives."
      },
      {
        "n": 3,
        "q": "Write a sentence with both an indirect object and a direct object (for example, someone gave someone something). Label each."
      },
      {
        "n": 4,
        "q": "Write a sentence with a subject complement after a linking verb (is, are, was). Label the subject and the subject complement."
      },
      {
        "n": 5,
        "q": "Write a sentence with at least four nouns: one person, one place, one thing, and one idea."
      }
    ]
  },
  {
    "title": "Pronouns in your own sentences",
    "qs": [
      {
        "n": 6,
        "q": "Write two sentences where the second one uses a pronoun for the noun in the first. Draw an arrow from the pronoun to its antecedent."
      },
      {
        "n": 7,
        "q": "Write a sentence that uses an object-form pronoun (me, him, her, us, them) as a direct object."
      },
      {
        "n": 8,
        "q": "Write a sentence that uses an object-form pronoun as an indirect object."
      },
      {
        "n": 9,
        "q": "Write a sentence that uses a subject-form pronoun as a subject complement (for example, It was ___ who...)."
      },
      {
        "n": 10,
        "q": "Write a sentence that uses an indefinite pronoun (someone, nobody, everyone, something) as the subject."
      }
    ]
  },
  {
    "title": "Short writing (about a paragraph)",
    "qs": [
      {
        "n": 11,
        "q": "Write 4-5 sentences about your favorite sport or club at school. Use at least three proper nouns and three different pronouns, and make every pronoun match its antecedent."
      },
      {
        "n": 12,
        "q": "Rewrite this so it doesn't repeat nouns: \"Timmy loves Loyola. Timmy told Timmy's friends that Timmy will join the lacrosse team. The friends said the friends would cheer for Timmy.\""
      },
      {
        "n": 13,
        "q": "Check yourself: go back to your paragraph and label two nouns as S, DO, IO, or SC, and say which pronoun form (subject or object) each pronoun needs."
      }
    ]
  }
]
});

// English: Growing Your Vocabulary, Chapter 6: Gravity Is Good for Everyone (Unit 6). Roots grav, pend/pens; suffixes -ant, -ive, -ate.
STUDY.content.cole.english.push({
  "id": "gravity-words",
  "type": "vocab",
  "unit": "Unit 6",
  "title": "Gravity Is Good for Everyone (Chapter 6)",
  "words": [
    {
      "word": "grave",
      "pos": "adjective",
      "def": "Gloomy; causing heaviness of spirit; or serious. (Root grav = heavy.)",
      "sentence": "The doctor wore a grave expression as she read the test results."
    },
    {
      "word": "gravitate",
      "pos": "verb",
      "def": "To move toward something that pulls you, like a sport or hobby you like. (Root grav = heavy + -ate = to cause to be.)",
      "sentence": "Kids gravitate toward the playground at recess."
    },
    {
      "word": "aggravate",
      "pos": "verb",
      "def": "To make worse or more serious; to bother or annoy. (Root grav = heavy.)",
      "sentence": "Scratching a mosquito bite will only aggravate the itch."
    },
    {
      "word": "pendulum",
      "pos": "noun",
      "def": "An object that hangs down and swings in a regular motion. (Root pend = hang.)",
      "sentence": "The pendulum in the grandfather clock swings back and forth every second."
    },
    {
      "word": "pendant",
      "pos": "noun",
      "def": "A piece of jewelry that hangs around the neck. (Root pend = hang + -ant.)",
      "sentence": "She wore a silver pendant shaped like a star."
    },
    {
      "word": "appendix",
      "pos": "noun",
      "def": "Extra material attached to the end of a written work; it \"hangs on\" the book. (Root pend = hang.)",
      "sentence": "Look in the appendix at the back of the book for the map."
    },
    {
      "word": "pending",
      "pos": "adjective",
      "def": "Hanging or waiting; not yet decided or finished. Can also work like \"until\": Pending a weather report... (Root pend = hang.)",
      "sentence": "The ski trip is pending until we see the weather report."
    },
    {
      "word": "pensive",
      "pos": "adjective",
      "def": "Deep in thought or worried. (Root pens = hang + -ive = performing an action.)",
      "sentence": "Mia was pensive as she stared out the window and thought about the move."
    }
  ]
});
STUDY.content.cole.english.push({
  "id": "gravity-words-spelling",
  "type": "spelling",
  "unit": "Unit 6",
  "title": "Chapter 6 spelling (Gravity Is Good for Everyone)",
  "words": [
    {
      "word": "grave",
      "pos": "adjective",
      "def": "Gloomy; causing heaviness of spirit; or serious. (Root grav = heavy.)",
      "sentence": "The doctor wore a grave expression as she read the test results."
    },
    {
      "word": "gravitate",
      "pos": "verb",
      "def": "To move toward something that pulls you, like a sport or hobby you like. (Root grav = heavy + -ate = to cause to be.)",
      "sentence": "Kids gravitate toward the playground at recess."
    },
    {
      "word": "aggravate",
      "pos": "verb",
      "def": "To make worse or more serious; to bother or annoy. (Root grav = heavy.)",
      "sentence": "Scratching a mosquito bite will only aggravate the itch."
    },
    {
      "word": "pendulum",
      "pos": "noun",
      "def": "An object that hangs down and swings in a regular motion. (Root pend = hang.)",
      "sentence": "The pendulum in the grandfather clock swings back and forth every second."
    },
    {
      "word": "pendant",
      "pos": "noun",
      "def": "A piece of jewelry that hangs around the neck. (Root pend = hang + -ant.)",
      "sentence": "She wore a silver pendant shaped like a star."
    },
    {
      "word": "appendix",
      "pos": "noun",
      "def": "Extra material attached to the end of a written work; it \"hangs on\" the book. (Root pend = hang.)",
      "sentence": "Look in the appendix at the back of the book for the map."
    },
    {
      "word": "pending",
      "pos": "adjective",
      "def": "Hanging or waiting; not yet decided or finished. Can also work like \"until\": Pending a weather report... (Root pend = hang.)",
      "sentence": "The ski trip is pending until we see the weather report."
    },
    {
      "word": "pensive",
      "pos": "adjective",
      "def": "Deep in thought or worried. (Root pens = hang + -ive = performing an action.)",
      "sentence": "Mia was pensive as she stared out the window and thought about the move."
    }
  ]
});
STUDY.content.cole.english.push({
  "id": "gravity-practice",
  "type": "test",
  "generated": true,
  "unit": "Unit 6",
  "title": "Chapter 6 practice test (Gravity Is Good for Everyone)",
  "intro": "Practice questions from Chapter 6 of Growing Your Vocabulary: grave, gravitate, aggravate, pendulum, pendant, appendix, pending, pensive, plus the roots grav and pend/pens and the suffixes -ant, -ive and -ate.",
  "topics": {
    "1": "What the words mean",
    "2": "Parts of speech",
    "3": "Roots and suffixes",
    "4": "Use it in a sentence",
    "5": "Analogies",
    "6": "Spelling"
  },
  "questions": [
    {
      "n": 1,
      "ch": 1,
      "q": "What does \"grave\" mean?",
      "opts": [
        "hanging or waiting; not yet decided",
        "an object that hangs and swings in a regular motion",
        "to make worse or more serious",
        "gloomy or serious"
      ],
      "ans": 3,
      "cole": null,
      "why": "Grave means gloomy or serious."
    },
    {
      "n": 2,
      "ch": 1,
      "q": "What does \"gravitate\" mean?",
      "opts": [
        "to make worse or more serious",
        "a piece of jewelry that hangs around the neck",
        "to move toward something that attracts you",
        "gloomy or serious"
      ],
      "ans": 2,
      "cole": null,
      "why": "Gravitate means to move toward something that attracts you."
    },
    {
      "n": 3,
      "ch": 1,
      "q": "What does \"aggravate\" mean?",
      "opts": [
        "an object that hangs and swings in a regular motion",
        "a piece of jewelry that hangs around the neck",
        "hanging or waiting; not yet decided",
        "to make worse or more serious"
      ],
      "ans": 3,
      "cole": null,
      "why": "Aggravate means to make worse or more serious."
    },
    {
      "n": 4,
      "ch": 1,
      "q": "What does \"pendulum\" mean?",
      "opts": [
        "an object that hangs and swings in a regular motion",
        "to move toward something that attracts you",
        "deep in thought or worried",
        "extra material attached to a written work"
      ],
      "ans": 0,
      "cole": null,
      "why": "Pendulum means an object that hangs and swings in a regular motion."
    },
    {
      "n": 5,
      "ch": 1,
      "q": "What does \"pendant\" mean?",
      "opts": [
        "hanging or waiting; not yet decided",
        "an object that hangs and swings in a regular motion",
        "a piece of jewelry that hangs around the neck",
        "to make worse or more serious"
      ],
      "ans": 2,
      "cole": null,
      "why": "Pendant means a piece of jewelry that hangs around the neck."
    },
    {
      "n": 6,
      "ch": 1,
      "q": "What does \"appendix\" mean?",
      "opts": [
        "gloomy or serious",
        "deep in thought or worried",
        "a piece of jewelry that hangs around the neck",
        "extra material attached to a written work"
      ],
      "ans": 3,
      "cole": null,
      "why": "Appendix means extra material attached to a written work."
    },
    {
      "n": 7,
      "ch": 1,
      "q": "What does \"pending\" mean?",
      "opts": [
        "deep in thought or worried",
        "hanging or waiting; not yet decided",
        "to move toward something that attracts you",
        "an object that hangs and swings in a regular motion"
      ],
      "ans": 1,
      "cole": null,
      "why": "Pending means hanging or waiting; not yet decided."
    },
    {
      "n": 8,
      "ch": 1,
      "q": "What does \"pensive\" mean?",
      "opts": [
        "an object that hangs and swings in a regular motion",
        "extra material attached to a written work",
        "to make worse or more serious",
        "deep in thought or worried"
      ],
      "ans": 3,
      "cole": null,
      "why": "Pensive means deep in thought or worried."
    },
    {
      "n": 9,
      "ch": 2,
      "q": "What part of speech is \"grave\"?",
      "opts": [
        "adjective",
        "adverb",
        "noun",
        "verb"
      ],
      "ans": 0,
      "cole": null,
      "why": "Grave is an adjective. Example: The doctor wore a grave expression as she read the test results."
    },
    {
      "n": 10,
      "ch": 2,
      "q": "What part of speech is \"gravitate\"?",
      "opts": [
        "adjective",
        "verb",
        "noun",
        "adverb"
      ],
      "ans": 1,
      "cole": null,
      "why": "Gravitate is a verb. Example: Kids gravitate toward the playground at recess."
    },
    {
      "n": 11,
      "ch": 2,
      "q": "What part of speech is \"aggravate\"?",
      "opts": [
        "noun",
        "adjective",
        "verb",
        "adverb"
      ],
      "ans": 2,
      "cole": null,
      "why": "Aggravate is a verb. Example: Scratching a mosquito bite will only aggravate the itch."
    },
    {
      "n": 12,
      "ch": 2,
      "q": "What part of speech is \"pendulum\"?",
      "opts": [
        "noun",
        "verb",
        "adjective",
        "adverb"
      ],
      "ans": 0,
      "cole": null,
      "why": "Pendulum is a noun. Example: The pendulum in the grandfather clock swings back and forth every second."
    },
    {
      "n": 13,
      "ch": 2,
      "q": "What part of speech is \"pendant\"?",
      "opts": [
        "adjective",
        "adverb",
        "verb",
        "noun"
      ],
      "ans": 3,
      "cole": null,
      "why": "Pendant is a noun. Example: She wore a silver pendant shaped like a star."
    },
    {
      "n": 14,
      "ch": 2,
      "q": "What part of speech is \"appendix\"?",
      "opts": [
        "adverb",
        "verb",
        "adjective",
        "noun"
      ],
      "ans": 3,
      "cole": null,
      "why": "Appendix is a noun. Example: Look in the appendix at the back of the book for the map."
    },
    {
      "n": 15,
      "ch": 2,
      "q": "What part of speech is \"pending\"?",
      "opts": [
        "verb",
        "adjective",
        "noun",
        "adverb"
      ],
      "ans": 1,
      "cole": null,
      "why": "Pending is an adjective. Example: The ski trip is pending until we see the weather report."
    },
    {
      "n": 16,
      "ch": 2,
      "q": "What part of speech is \"pensive\"?",
      "opts": [
        "adjective",
        "verb",
        "noun",
        "adverb"
      ],
      "ans": 0,
      "cole": null,
      "why": "Pensive is an adjective. Example: Mia was pensive as she stared out the window and thought about the move."
    },
    {
      "n": 17,
      "ch": 3,
      "q": "The root GRAV means...",
      "opts": [
        "hang",
        "move",
        "heavy",
        "write"
      ],
      "ans": 2,
      "cole": null,
      "why": "GRAV comes from the Latin gravis, \"heavy,\" and gravare, \"to burden.\""
    },
    {
      "n": 18,
      "ch": 3,
      "q": "The roots PEND and PENS mean...",
      "opts": [
        "hang",
        "carry",
        "heavy",
        "throw"
      ],
      "ans": 0,
      "cole": null,
      "why": "PEND and PENS come from the Latin pendere and pensum, \"to hang.\""
    },
    {
      "n": 19,
      "ch": 3,
      "q": "Which group of words all come from the root GRAV?",
      "opts": [
        "aggravate, pending, pensive",
        "gravitate, pendulum, appendix",
        "grave, gravitate, aggravate",
        "grave, pendant, pensive"
      ],
      "ans": 2,
      "cole": null,
      "why": "Grave, gravitate and aggravate all come from grav (heavy)."
    },
    {
      "n": 20,
      "ch": 3,
      "q": "Which group of words all come from the roots PEND or PENS?",
      "opts": [
        "pending, gravitate, pendant, appendix",
        "pendant, appendix, aggravate, pensive",
        "pendulum, grave, pending, pensive",
        "pendulum, pendant, appendix, pending, pensive"
      ],
      "ans": 3,
      "cole": null,
      "why": "Pendulum, pendant, appendix, pending and pensive all have the idea of hanging."
    },
    {
      "n": 21,
      "ch": 3,
      "q": "The suffix -ive means...",
      "opts": [
        "performing a specific action",
        "to cause to be",
        "without",
        "being acted upon"
      ],
      "ans": 0,
      "cole": null,
      "why": "-ive means performing a specific action, like disrupt + -ive = disruptive."
    },
    {
      "n": 22,
      "ch": 3,
      "q": "The suffix -ant is used to show that something is...",
      "opts": [
        "being acted upon (like coolant, used to cool)",
        "performing a specific action",
        "very small",
        "to make or cause to be"
      ],
      "ans": 0,
      "cole": null,
      "why": "-ant shows something is being acted upon. Cool + -ant = coolant, something used to cool."
    },
    {
      "n": 23,
      "ch": 3,
      "q": "The suffix -ate means...",
      "opts": [
        "to cause to be, or to make",
        "performing a specific action",
        "being acted upon",
        "not"
      ],
      "ans": 0,
      "cole": null,
      "why": "-ate means \"to cause to be\" or \"to make.\" To gravitate is to cause to move forward."
    },
    {
      "n": 24,
      "ch": 3,
      "q": "Why is the extra material at the back of a book called an appendix?",
      "opts": [
        "It \"hangs on\" the book (root pend = hang)",
        "It is the heavy part of the book (grav)",
        "It tells you where to move",
        "It is the part you think about (pens)"
      ],
      "ans": 0,
      "cole": null,
      "why": "Appendix comes from pend (hang): it hangs on the book."
    },
    {
      "n": 25,
      "ch": 4,
      "q": "The ____ of the clock swung back and forth all night.",
      "opts": [
        "pendulum",
        "appendix",
        "grave",
        "aggravate"
      ],
      "ans": 0,
      "cole": null,
      "why": "\"The pendulum of the clock swung back and forth all night.\" fits because pendulum means an object that hangs and swings in a regular motion."
    },
    {
      "n": 26,
      "ch": 4,
      "q": "My grandmother gave me a gold ____ with a tiny pearl.",
      "opts": [
        "pendant",
        "grave",
        "pending",
        "appendix"
      ],
      "ans": 0,
      "cole": null,
      "why": "\"My grandmother gave me a gold pendant with a tiny pearl.\" fits because pendant means a piece of jewelry that hangs around the neck."
    },
    {
      "n": 27,
      "ch": 4,
      "q": "Look in the ____ at the back of the book to find the map.",
      "opts": [
        "pendant",
        "grave",
        "appendix",
        "pensive"
      ],
      "ans": 2,
      "cole": null,
      "why": "\"Look in the appendix at the back of the book to find the map.\" fits because appendix means extra material attached to a written work."
    },
    {
      "n": 28,
      "ch": 4,
      "q": "The decision is still ____, so we have to wait.",
      "opts": [
        "aggravate",
        "pending",
        "pendulum",
        "gravitate"
      ],
      "ans": 1,
      "cole": null,
      "why": "\"The decision is still pending, so we have to wait.\" fits because pending means hanging or waiting; not yet decided."
    },
    {
      "n": 29,
      "ch": 4,
      "q": "Mia was ____ as she stared at the rain and thought about her move.",
      "opts": [
        "pendant",
        "appendix",
        "pendulum",
        "pensive"
      ],
      "ans": 3,
      "cole": null,
      "why": "\"Mia was pensive as she stared at the rain and thought about her move.\" fits because pensive means deep in thought or worried."
    },
    {
      "n": 30,
      "ch": 4,
      "q": "The firefighter's ____ face showed that the situation was serious.",
      "opts": [
        "pendant",
        "appendix",
        "grave",
        "pensive"
      ],
      "ans": 2,
      "cole": null,
      "why": "\"The firefighter's grave face showed that the situation was serious.\" fits because grave means gloomy or serious."
    },
    {
      "n": 31,
      "ch": 4,
      "q": "Moths ____ toward a porch light at night.",
      "opts": [
        "pendulum",
        "gravitate",
        "aggravate",
        "pendant"
      ],
      "ans": 1,
      "cole": null,
      "why": "\"Moths gravitate toward a porch light at night.\" fits because gravitate means to move toward something that attracts you."
    },
    {
      "n": 32,
      "ch": 4,
      "q": "Poking a sore tooth will only ____ the pain.",
      "opts": [
        "aggravate",
        "pendulum",
        "pensive",
        "pendant"
      ],
      "ans": 0,
      "cole": null,
      "why": "\"Poking a sore tooth will only aggravate the pain.\" fits because aggravate means to make worse or more serious."
    },
    {
      "n": 33,
      "ch": 5,
      "q": "Waiting is to pending as thoughtful is to ____.",
      "opts": [
        "pendant",
        "pensive",
        "grave",
        "appendix"
      ],
      "ans": 1,
      "cole": null,
      "why": "Pending means waiting. Pensive means deep in thought."
    },
    {
      "n": 34,
      "ch": 5,
      "q": "Happy is to joyful as serious is to ____.",
      "opts": [
        "pensive",
        "gravitate",
        "grave",
        "pendulum"
      ],
      "ans": 2,
      "cole": null,
      "why": "Grave means serious or gloomy."
    },
    {
      "n": 35,
      "ch": 5,
      "q": "Improve is to make better as ____ is to make worse.",
      "opts": [
        "aggravate",
        "pending",
        "gravitate",
        "pendant"
      ],
      "ans": 0,
      "cole": null,
      "why": "Aggravate means to make worse."
    },
    {
      "n": 36,
      "ch": 5,
      "q": "Ring is to finger as pendant is to ____.",
      "opts": [
        "book",
        "neck",
        "wrist",
        "ear"
      ],
      "ans": 1,
      "cole": null,
      "why": "A pendant hangs around the neck."
    },
    {
      "n": 37,
      "ch": 5,
      "q": "Run is to jog as move toward is to ____.",
      "opts": [
        "gravitate",
        "pensive",
        "aggravate",
        "pending"
      ],
      "ans": 0,
      "cole": null,
      "why": "To gravitate is to move toward something that pulls you."
    },
    {
      "n": 38,
      "ch": 6,
      "q": "Which one is spelled correctly?",
      "opts": [
        "agravate",
        "agrravate",
        "aggravate",
        "aggrovate"
      ],
      "ans": 2,
      "cole": null,
      "why": "The correct spelling is aggravate."
    },
    {
      "n": 39,
      "ch": 6,
      "q": "Which one is spelled correctly?",
      "opts": [
        "pendulum",
        "penduluum",
        "pendelum",
        "pendulem"
      ],
      "ans": 0,
      "cole": null,
      "why": "The correct spelling is pendulum."
    },
    {
      "n": 40,
      "ch": 6,
      "q": "Which one is spelled correctly?",
      "opts": [
        "appendix",
        "appendex",
        "apendix",
        "appendicks"
      ],
      "ans": 0,
      "cole": null,
      "why": "The correct spelling is appendix."
    },
    {
      "n": 41,
      "ch": 6,
      "q": "Which one is spelled correctly?",
      "opts": [
        "pensiv",
        "pencive",
        "pensive",
        "pensave"
      ],
      "ans": 2,
      "cole": null,
      "why": "The correct spelling is pensive."
    },
    {
      "n": 42,
      "ch": 6,
      "q": "Which one is spelled correctly?",
      "opts": [
        "graviatate",
        "gravitate",
        "gravitaite",
        "gravatate"
      ],
      "ans": 1,
      "cole": null,
      "why": "The correct spelling is gravitate."
    },
    {
      "n": 43,
      "ch": 6,
      "q": "Which one is spelled correctly?",
      "opts": [
        "pendding",
        "pendng",
        "pendeng",
        "pending"
      ],
      "ans": 3,
      "cole": null,
      "why": "The correct spelling is pending."
    },
    {
      "n": 44,
      "ch": 6,
      "q": "Which one is spelled correctly?",
      "opts": [
        "pendint",
        "pendant",
        "pendent",
        "pendunt"
      ],
      "ans": 1,
      "cole": null,
      "why": "The correct spelling is pendant. (Pendent is a different word.)"
    }
  ],
  "terms": [
    {
      "word": "grave",
      "def": "gloomy or serious"
    },
    {
      "word": "gravitate",
      "def": "to move toward something that attracts you"
    },
    {
      "word": "aggravate",
      "def": "to make worse or more serious"
    },
    {
      "word": "pendulum",
      "def": "an object that hangs and swings in a regular motion"
    },
    {
      "word": "pendant",
      "def": "a piece of jewelry that hangs around the neck"
    },
    {
      "word": "appendix",
      "def": "extra material attached to a written work"
    },
    {
      "word": "pending",
      "def": "hanging or waiting; not yet decided"
    },
    {
      "word": "pensive",
      "def": "deep in thought or worried"
    }
  ]
});
STUDY.content.cole.english.push({
  "id": "gravity-writing",
  "type": "prompts",
  "unit": "Unit 6",
  "title": "Chapter 6 sentences and writing",
  "intro": "Write your answers on paper, then tick each one when you are happy with it. For every word, be able to spell it, say what it means, name the part of speech and use it in a sentence.",
  "groups": [
    {
      "title": "Use each word in a sentence of your own",
      "qs": [
        {
          "n": 1,
          "q": "grave (adjective): write a sentence that shows you know what it means."
        },
        {
          "n": 2,
          "q": "gravitate (verb): write a sentence that shows you know what it means."
        },
        {
          "n": 3,
          "q": "aggravate (verb): write a sentence that shows you know what it means."
        },
        {
          "n": 4,
          "q": "pendulum (noun): write a sentence that shows you know what it means."
        },
        {
          "n": 5,
          "q": "pendant (noun): write a sentence that shows you know what it means."
        },
        {
          "n": 6,
          "q": "appendix (noun): write a sentence that shows you know what it means."
        },
        {
          "n": 7,
          "q": "pending (adjective): write a sentence that shows you know what it means."
        },
        {
          "n": 8,
          "q": "pensive (adjective): write a sentence that shows you know what it means."
        }
      ]
    },
    {
      "title": "Personalize it",
      "qs": [
        {
          "n": 9,
          "q": "We have all been aggravated by something or someone. Describe your biggest pet peeve and explain why it aggravates you."
        },
        {
          "n": 10,
          "q": "Describe a grave situation and explain why it was so serious or sad."
        },
        {
          "n": 11,
          "q": "When was the last time you saw someone looking pensive? What might have been on that person's mind?"
        },
        {
          "n": 12,
          "q": "If you were creating an appendix for your school handbook, what would it include, and why?"
        }
      ]
    },
    {
      "title": "Roots and suffixes",
      "qs": [
        {
          "n": 13,
          "q": "The suffixes -tion and -al plus the root grav make gravitational. What effect does the sun's gravitational pull have on Earth?"
        },
        {
          "n": 14,
          "q": "The prefix a- can mean \"on.\" What do you think append means? Use the root pend to write a sentence with append."
        },
        {
          "n": 15,
          "q": "Add -tion to a word from this chapter to mean \"the act of making something worse.\" Use it in a sentence."
        },
        {
          "n": 16,
          "q": "Appendicitis is inflammation of the appendix. An appendectomy is surgery to remove it. What do the suffixes -itis and -ectomy mean?"
        }
      ]
    }
  ]
});
