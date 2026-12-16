const topics = [
  { id: "math", name: "Mathematics", group: "Science", color: "blue", desc: "The language behind patterns, structure, and change.", x: 220, y: 170 },
  { id: "physics", name: "Physics", group: "Science", color: "blue", desc: "Explore the fundamental laws that shape our universe.", x: 430, y: 125 },
  { id: "biology", name: "Biology", group: "Nature", color: "green", desc: "Understand life, from cells to entire ecosystems.", x: 660, y: 230 },
  { id: "chemistry", name: "Chemistry", group: "Nature", color: "green", desc: "Discover how matter transforms and interacts.", x: 490, y: 335 },
  { id: "programming", name: "Programming", group: "Technology", color: "purple", desc: "Turn ideas into instructions computers can run.", x: 220, y: 405 },
  { id: "ai", name: "Artificial intelligence", group: "Technology", color: "purple", desc: "Explore systems that learn, reason, and create.", x: 85, y: 300 },
  { id: "psychology", name: "Psychology", group: "Humanities", color: "violet", desc: "Study the mind, behavior, and human experience.", x: 740, y: 405 },
  { id: "music", name: "Music theory", group: "Arts", color: "orange", desc: "Find the patterns, structures, and ideas in music.", x: 895, y: 300 },
  { id: "languages", name: "Languages", group: "Languages", color: "teal", desc: "Build fluency and connect across cultures.", x: 890, y: 115 },
  { id: "history", name: "World history", group: "Humanities", color: "orange", desc: "Connect people, events, and ideas across time.", x: 440, y: 510 },
  { id: "logic", name: "Logic", group: "Humanities", color: "violet", desc: "Learn to reason clearly and evaluate arguments.", x: 95, y: 500 },
  { id: "neuroscience", name: "Neuroscience", group: "Science", color: "blue", desc: "Discover how the brain and nervous system work.", x: 700, y: 70 },
  { id: "europe-countries", name: "Countries & flags of Europe", group: "Geography", color: "teal", desc: "Recognize European flags and locate countries on a rotating globe.", x: 690, y: 520 },
];
const edges = [["math","physics"],["math","programming"],["math","music"],["math","logic"],["physics","chemistry"],["physics","biology"],["physics","programming"],["biology","chemistry"],["biology","psychology"],["biology","neuroscience"],["programming","ai"],["ai","psychology"],["psychology","neuroscience"],["history","psychology"],["history","languages"],["logic","psychology"],["languages","music"],["physics","neuroscience"],["europe-countries","history"],["europe-countries","languages"]];
const categories = [
  { number: "01", name: "Mathematics", topics: ["Arithmetic", "Algebra", "Geometry", "Trigonometry", "Calculus", "Statistics", "Probability", "Number theory", "Linear algebra", "Discrete mathematics", "Logic", "Financial mathematics"] },
  { number: "02", name: "Natural sciences", topics: ["Physics", "Chemistry", "Biology", "Astronomy", "Neuroscience", "Ecology", "Genetics", "Quantum physics", "Thermodynamics", "Geology", "Climate science", "Cell biology"] },
  { number: "03", name: "Technology & computing", topics: ["Computer science", "Programming", "Web development", "Artificial intelligence", "Machine learning", "Cybersecurity", "Robotics", "Electronics", "Databases", "Software engineering", "Computer hardware", "Data science"] },
  { number: "04", name: "Languages", topics: ["English", "Dutch", "Spanish", "French", "German", "Italian", "Japanese", "Chinese", "Korean", "Arabic", "Portuguese", "Linguistics"] },
  { number: "05", name: "History & geography", topics: ["Ancient history", "World history", "European history", "World geography", "Countries of Europe", "Country flags", "Geopolitics", "Archaeology", "Maps & navigation", "Human geography", "Cultural history", "Cartography"] },
  { number: "06", name: "Philosophy & psychology", topics: ["Philosophy", "Ethics", "Logic", "Psychology", "Cognitive science", "Human behavior", "Critical thinking", "Philosophy of science", "Social psychology", "Memory & learning"] },
  { number: "07", name: "Business & economics", topics: ["Economics", "Personal finance", "Entrepreneurship", "Accounting", "Marketing", "Business strategy", "Investing", "Microeconomics", "Macroeconomics", "Negotiation"] },
  { number: "08", name: "Arts & creativity", topics: ["Drawing", "Music theory", "Piano", "Graphic design", "Photography", "Film", "Creative writing", "Architecture", "Art history", "Visual communication"] },
  { number: "09", name: "Sports & physical skills", topics: ["Fitness", "Strength training", "Running", "Swimming", "Martial arts", "Self-defence", "Yoga", "Coordination", "Sports science", "Mobility"] },
  { number: "10", name: "Survival & practical skills", topics: ["First aid", "Cooking", "Home repair", "Gardening", "Wilderness navigation", "Emergency preparedness", "Knots", "Tool safety", "Food preservation", "Basic sewing"] },
  { number: "11", name: "Engineering & applied sciences", topics: ["Mechanical engineering", "Civil engineering", "Electrical engineering", "Materials science", "Aerospace engineering", "Renewable energy", "Manufacturing", "Structural design", "Control systems"] },
  { number: "12", name: "Everyday life", topics: ["Communication", "Public speaking", "Productivity", "Learning how to learn", "Social skills", "Decision-making", "Time management", "Conflict resolution", "Digital literacy"] },
  { number: "13", name: "Medicine & health sciences", topics: ["Human anatomy", "Nutrition", "Public health", "Medical history", "Human physiology", "Epidemiology", "Health literacy", "First aid principles"] },
  { number: "14", name: "Law & society", topics: ["Legal systems", "Human rights", "Sociology", "Public policy", "Political science", "Civics", "Criminology", "International relations"] },
  { number: "15", name: "Advanced knowledge", topics: ["Research methods", "Academic writing", "Scientific reasoning", "Systems thinking", "Complexity science", "Interdisciplinary study", "Philosophy of mathematics", "Quantum information"] },
];
const catalogAliases = {
  "programming": "programming", "computer science": "programming", "web development": "programming",
  "artificial intelligence": "ai", "psychology": "psychology", "memory & learning": "psychology",
  "cognitive science": "psychology", "cell biology": "biology", "biology": "biology",
  "mathematics": "math", "statistics": "math", "arithmetic": "math", "physics": "physics",
  "chemistry": "chemistry", "neuroscience": "neuroscience", "music theory": "music",
  "languages": "languages", "world history": "history", "logic": "logic",
  "countries of europe": "europe-countries", "country flags": "europe-countries",
  "piano": "catalog:piano", "european history": "history",
};
const catalogItems = categories.flatMap((category) => category.topics.map((name) => ({ name, category: category.name })))
  .filter((item, index, items) => items.findIndex((other) => other.name.toLowerCase() === item.name.toLowerCase()) === index);
function searchWords(value) {
  const stopWords = new Set(["of","the","and","for","van","de","het","een"]);
  const equivalents = { vlag:"flag", vlaggen:"flags", land:"country", landen:"countries", programmeren:"programming" };
  return String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").split(/[^a-z0-9]+/).map((word)=>equivalents[word]||word).filter((word)=>word&&!stopWords.has(word)).map((word)=>word.replace(/ies$/,"y").replace(/s$/,""));
}
function searchMatches(text, query) {
  const terms = searchWords(query);
  if (!terms.length) return true;
  const words = searchWords(text);
  return terms.every((term)=>words.some((word)=>word.includes(term)));
}
function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}
const countryFlags = [
  ["Russia","RU"],["Norway","NO"],["France","FR"],["Sweden","SE"],["Belarus","BY"],["Ukraine","UA"],["Poland","PL"],["Austria","AT"],["Hungary","HU"],["Moldova","MD"],["Romania","RO"],["Lithuania","LT"],["Latvia","LV"],["Estonia","EE"],["Germany","DE"],["Bulgaria","BG"],["Greece","GR"],["Albania","AL"],["Croatia","HR"],["Switzerland","CH"],["Luxembourg","LU"],["Belgium","BE"],["Netherlands","NL"],["Portugal","PT"],["Spain","ES"],["Ireland","IE"],["Italy","IT"],["Denmark","DK"],["United Kingdom","GB"],["Iceland","IS"],["Slovenia","SI"],["Finland","FI"],["Slovakia","SK"],["Czechia","CZ"],["Bosnia and Herzegovina","BA"],["North Macedonia","MK"],["Serbia","RS"],["Montenegro","ME"],["Kosovo","XK"],
].map(([name, code]) => ({ name, code, flag: String.fromCodePoint(...[...code].map((letter) => 127397 + letter.charCodeAt(0))) }));
const lessons = {
  programming: {
    title: "What is a program?",
    subtitle: "Instructions, sequence, and state — the building blocks behind every app.",
    objectives: ["Describe what a program does", "Trace a short sequence of instructions", "Explain why order changes a result"],
    sections: [
      { title: "A program is a recipe for a computer", body: "A computer program is a set of instructions that a computer can execute. The computer follows those instructions in a defined order; it does not guess what you meant. A browser, a calculator, and a game are all running programs.", example: "Think of a recipe: ingredients are the input, steps are the instructions, and the finished meal is the output. A computer needs the steps to be precise enough to follow." },
      { title: "Sequence changes the result", body: "Instructions are usually carried out one after another. If a program first adds a tax and then calculates a discount, its result can differ from one that applies the discount first. Programmers make these steps explicit and test what happens.", example: "Start with 10. Add 2, then multiply by 3: (10 + 2) × 3 = 36. Multiply first, then add 2: 10 × 3 + 2 = 32." },
      { title: "Programs work with state", body: "State is the information a program currently remembers, such as a score, a name, or whether a light is on. An instruction can read or change that state. A variable is a named place to keep a value while a program runs.", example: "If score starts at 0 and an instruction adds 10, the updated score becomes 10. The next instruction can use that new value." },
    ],
    question: "A program starts with score = 4. It adds 3, then doubles the result. What is the final score?",
    answers: ["11", "14", "17", "24"],
    correct: 1,
    explanation: "First the program updates the score from 4 to 7. It then doubles the updated value: 7 × 2 = 14. The order and the intermediate state matter.",
    source: ["MDN, What is JavaScript?", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript"],
    sourceNote: "Original introductory explanation; consult MDN for an introduction to JavaScript.",
    lab: { prompt: "Write one line of JavaScript that prints the result of 2 + 3.", starter: 'console.log("your answer")', expected: "console.log(2 + 3)", output: "5", hint: "Use console.log(...) and put the expression 2 + 3 inside the parentheses." }
  },
  variables: {
    title: "Variables and values",
    subtitle: "Give information a name so a program can use and update it.",
    objectives: ["Explain the role of a variable", "Read a simple assignment", "Trace a reassignment"],
    sections: [
      { title: "A name for a value", body: "A variable is a name a program uses to refer to a value. In JavaScript, let score = 4 creates a binding named score whose current value is 4. The equals sign here assigns a value; it does not ask a question.", example: "let score = 4; gives the name score the value 4. Later instructions can refer to score instead of repeating the number." },
      { title: "Values can change", body: "A program can assign a new value to a variable. After score = score + 3 runs, the program reads the old value (4), adds 3, then stores 7 as the new value of score.", example: "Start: score is 4. Run score = score + 3. Finish: score is 7. The right side is calculated before the assignment updates the name." },
      { title: "Choose names that explain intent", body: "Clear names help people understand what information a program is tracking. Names such as totalPrice or learnerName reveal more than arbitrary single letters in most everyday code.", example: "A shopping program might keep let itemCount = 2; and let pricePerItem = 5; so the names communicate what the values represent." },
    ],
    question: "If score is 4, what value does score have after score = score + 3?",
    answers: ["3", "4", "7", "12"],
    correct: 2,
    explanation: "The old value, 4, is read first. Three is added, and the result, 7, is assigned back to score.",
    source: ["MDN, Storing the information you need — Variables", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables"],
    sourceNote: "Original introductory explanation; consult MDN for further reading.",
    lab: { prompt: "Write a JavaScript statement that stores 7 in a variable named score.", starter: "let score = 0;", expected: "let score = 7;", output: "score → 7", hint: "Use let, the name score, an equals sign, and the value 7." }
  },
  conditionals: {
    title: "Making decisions with conditionals",
    subtitle: "Let a program choose what to do when a condition is true or false.",
    objectives: ["Recognize a condition", "Describe the if/else branches", "Trace which branch runs"],
    sections: [
      { title: "A condition is a question", body: "A conditional lets a program choose between actions. In JavaScript, an if statement checks a condition. When the condition is true, the code in its block runs; otherwise, an optional else block can run.", example: "if (temperature < 0) { ... } asks whether the temperature is below zero. The program can choose one action for yes and another for no." },
      { title: "Comparisons produce true or false", body: "Operators such as <, >, and === compare values. A comparison produces a Boolean value: true or false. The program uses that result to decide which branch to follow.", example: "If score >= 10 is true, a program might show a congratulations message. If it is false, it might invite the player to keep trying." },
      { title: "Check both outcomes", body: "When writing a conditional, consider what happens when the test succeeds and when it does not. This makes behavior clearer and helps prevent cases where the program has no useful response.", example: "if (isLoggedIn) { showAccount(); } else { showSignIn(); } gives the program an action for either outcome." },
    ],
    question: "If score is 7, which branch runs in: if (score >= 10) show('Great'); else show('Keep going');?",
    answers: ["The first branch", "The else branch", "Both branches", "Neither branch can run"],
    correct: 1,
    explanation: "Seven is less than ten, so score >= 10 is false and the else branch runs.",
    source: ["MDN, Making decisions in your code — Conditionals", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals"],
    sourceNote: "Original introductory explanation; consult MDN for further reading.",
    lab: { prompt: "Complete the condition so the message prints when score is at least 10.", starter: "if (score ___ 10) show('Great');", expected: "if (score >= 10) show('Great');", output: "score = 10 → Great", hint: "Use the comparison operator >= to include ten and every larger number." }
  },
  loops: {
    title: "Repeating work with loops",
    subtitle: "Use a loop when a program needs to do a task more than once.",
    objectives: ["Explain why loops are useful", "Trace a loop counter", "Identify the loop’s stopping condition"],
    sections: [
      { title: "Repeat a clear instruction", body: "A loop repeats a block of instructions. This avoids copying the same code many times and makes it easier to change the repeated action in one place.", example: "Instead of writing the same greeting ten times, a loop can repeat a greeting instruction for each person in a list." },
      { title: "A counter can track repetitions", body: "A for loop commonly starts with a counter, checks a condition, runs its body, then updates the counter. The condition determines whether another repetition happens.", example: "for (let i = 0; i < 3; i++) repeats for i values 0, 1, and 2. Once i becomes 3, the condition i < 3 is false." },
      { title: "Make the stopping condition reachable", body: "A loop should have a clear way to stop. If its condition never becomes false and no other exit is reached, it can continue indefinitely. Checking how the counter changes helps reveal whether the loop will end.", example: "If i starts at 0 and increases by 1 while i < 3, it reaches 3 and stops. If i never changes, the condition may remain true." },
    ],
    question: "How many times does for (let i = 0; i < 3; i++) run its body?",
    answers: ["2 times", "3 times", "4 times", "It never stops"],
    correct: 1,
    explanation: "The loop body runs when i is 0, 1, and 2. When i becomes 3, i < 3 is false and the loop stops.",
    source: ["MDN, Looping code — Loops and iteration", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration"],
    sourceNote: "Original introductory explanation; consult MDN for further reading.",
    lab: { prompt: "A loop counter starts at 0 and stops before 3. How many times does the loop body run?", starter: "Choose the number of repetitions", expected: "3", output: "i = 0, i = 1, i = 2 → body runs 3 times", hint: "List the counter values that are still less than 3." }
  },
  biology: {
    title: "The cell: life’s basic unit",
    subtitle: "A first look at how cells organize the work that keeps living things alive.",
    objectives: ["Explain why cells are considered basic units of life", "Distinguish cell membrane, cytoplasm, and genetic material", "Connect cell structures to their functions"],
    sections: [
      { title: "Living things are made of cells", body: "A cell is the smallest unit that can carry out the processes associated with life. Some organisms consist of one cell; plants, animals, and fungi are made of many specialized cells working together. Cells are not identical, but they share core features.", example: "A bacterium is one cell carrying out all the tasks it needs. In your body, a muscle cell and a neuron are different kinds of cells with structures suited to different roles." },
      { title: "A boundary and an interior", body: "The cell membrane forms a boundary between a cell and its surroundings. It helps regulate what enters and leaves. Inside, the cytoplasm is the watery environment where many cell processes take place. A cell is organized, not simply a bag of chemicals.", example: "A membrane is more like a selective border than an open wall: some substances can cross more easily than others, helping the cell maintain conditions it needs." },
      { title: "Genetic instructions and specialized parts", body: "Cells use DNA to store hereditary information. In eukaryotic cells, most DNA is enclosed in a nucleus. Other structures carry out particular jobs: for example, mitochondria are involved in transferring energy from food into a form cells can use. Structures differ across cell types and organisms.", example: "A cell can be compared to a small workshop: genetic information is a set of instructions, while specialized structures perform different tasks. The analogy is useful, but a real cell is far more dynamic." },
    ],
    question: "Which structure most directly regulates what enters and leaves a cell?",
    answers: ["Cell membrane", "DNA", "Cytoplasm", "Ribosome"],
    correct: 0,
    explanation: "The cell membrane forms the boundary and helps regulate exchange with the surroundings. DNA stores genetic information; it does not act as the cell’s outer boundary.",
    source: ["OpenStax Biology 2e, 4.1 Studying Cells", "https://openstax.org/books/biology-2e/pages/4-1-studying-cells"],
    sourceNote: "Introductory lesson written for OMNIA; OpenStax is a free, openly licensed textbook for deeper study."
  },
  psychology: {
    title: "How memory is formed",
    subtitle: "Why noticing, making sense of, and retrieving information are different steps.",
    objectives: ["Describe encoding, storage, and retrieval", "Explain why attention affects what we remember", "Use retrieval practice as a learning strategy"],
    sections: [
      { title: "Remembering is a process", body: "Psychologists often describe memory using three interacting processes: encoding, storage, and retrieval. Encoding is how information is first processed; storage is how it is retained over time; retrieval is bringing it back when needed. These are useful distinctions, not separate boxes in the brain.", example: "To remember a new person’s name, you first need to notice and connect with it (encoding). The memory may persist (storage). Later, you try to bring the name to mind (retrieval)." },
      { title: "Attention and meaning help encoding", body: "Information that receives attention and is connected to what you already know is generally easier to learn than information you only glance at. Repeating words without thinking about their meaning can feel familiar without making recall reliable.", example: "Instead of rereading a definition several times, close the page and explain the idea in your own words. Then check which parts you missed." },
      { title: "Retrieval is also practice", body: "Trying to recall an idea strengthens learning more effectively than only reviewing it again. Spacing those attempts over time can make the learning more durable. A difficult retrieval attempt is not proof that you cannot learn; it shows what to practice next.", example: "After learning a concept today, try recalling it tomorrow, then again a few days later. If you cannot retrieve it, review the explanation and make another attempt." },
    ],
    question: "You close your notes and try to explain a concept from memory. Which memory process are you practicing most directly?",
    answers: ["Encoding", "Retrieval", "Sensory adaptation", "Storage only"],
    correct: 1,
    explanation: "You are practicing retrieval: bringing stored information back to mind. Checking the explanation afterwards helps correct gaps and supports further learning.",
    source: ["OpenStax Psychology 2e, 8.1 How Memory Functions", "https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions"],
    sourceNote: "Introductory educational content, not clinical or diagnostic advice."
  },
  math: {
    title: "The order of operations",
    subtitle: "A shared convention for reading and evaluating mathematical expressions.",
    objectives: ["Apply parentheses first", "Distinguish multiplication from addition priority", "Explain why conventions prevent ambiguous answers"],
    sections: [
      { title: "Expressions need shared rules", body: "The expression 2 + 3 × 4 can be read in more than one way unless we agree on an order. By convention, multiplication is performed before addition, so the expression means 2 + (3 × 4), which equals 14.", example: "If we instead want to add first, parentheses make that clear: (2 + 3) × 4 = 20." },
      { title: "A useful order to remember", body: "Evaluate grouping symbols first, then exponents, then multiplication and division from left to right, then addition and subtraction from left to right. Multiplication does not outrank division, nor addition subtraction; members of each pair share a level.", example: "For 18 ÷ 3 × 2, work left to right: 18 ÷ 3 = 6, then 6 × 2 = 12." },
      { title: "Show your steps", body: "Writing one operation per line makes reasoning easier to check. If an expression has nested parentheses, start with the innermost grouping. A calculator follows its own input rules, so parentheses can help make your intention explicit.", example: "For 5 + 2 × 3: multiply first (2 × 3 = 6), then add (5 + 6 = 11)." },
    ],
    question: "What is the value of 8 + 2 × 5?",
    answers: ["50", "18", "25", "40"],
    correct: 1,
    explanation: "Multiply first: 2 × 5 = 10. Then add 8: 8 + 10 = 18. Parentheses, (8 + 2) × 5, would produce a different expression.",
    source: ["OpenStax Prealgebra 2e, 1.1 Use the Language of Algebra", "https://openstax.org/books/prealgebra-2e/pages/1-1-use-the-language-of-algebra"],
    sourceNote: "Introductory lesson written for OMNIA; use the linked open textbook to continue practicing."
  },
  neuroscience: {
    title: "Why sleep matters",
    subtitle: "An introduction to sleep as an active biological process, not simply downtime.",
    objectives: ["Describe sleep as a biological process", "Name two ways sleep supports health", "Explain why sleep needs vary across people and ages"],
    sections: [
      { title: "Sleep is an active state", body: "Sleep is a recurring biological state with changes in brain activity and responsiveness to the environment. It is not simply a switch that turns the brain off. Sleep patterns are influenced by internal body clocks as well as time awake and individual circumstances.", example: "A familiar example is feeling sleepy at night and more alert during the day. Light and routine can influence the timing of the body's sleep-wake cycle." },
      { title: "Sleep supports the body and mind", body: "Healthy sleep is important for many aspects of health, including attention, learning, mood, and the body's normal functioning. One short night does not determine your health, and individual needs differ; sleep is one part of a broader picture.", example: "After a poor night, a person may find it harder to concentrate. That experience is a useful observation, but it does not by itself diagnose a sleep disorder." },
      { title: "Learning about sleep is not medical advice", body: "Sleep needs and sleep problems vary. Persistent difficulties, severe daytime sleepiness, or concerns about health are good reasons to speak with a qualified healthcare professional. General educational guidance cannot identify the cause of an individual's symptoms.", example: "A learning platform can explain sleep concepts, but it cannot assess your health or replace a clinician." },
    ],
    question: "Which statement best describes sleep?",
    answers: ["The brain is completely inactive", "A recurring biological state that supports health", "The same amount is required by every person", "A substitute for all other health habits"],
    correct: 1,
    explanation: "Sleep is an active, recurring biological state that supports many aspects of health. Needs vary, and sleep is not a substitute for other health practices.",
    source: ["National Heart, Lung, and Blood Institute, Why Is Sleep Important?", "https://www.nhlbi.nih.gov/health/sleep/why-sleep-important"],
    sourceNote: "General health education only; this lesson does not provide personal medical advice."
  }
};
const courseCurricula = {
  programming: ["programming", "variables", "conditionals", "loops"],
  biology: ["biology"],
  psychology: ["psychology"],
  math: ["math"],
  neuroscience: ["neuroscience"]
};
const localDateKey = () => { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; };
const todayKey = localDateKey();
const defaultState = { xp: 0, streak: 0, completed: 0, reviews: 0, notes: [], learned: [], goalMinutes: 15, todayMinutes: 0, studyMinutes: 0, completedLessons: [], completedActivities: [], lessonAttempts: {}, flagProgress: {}, challengeDate: "", targetLanguage: "es", languageLevel: "A0", languageGoal: "travel", languageMode: "choice", languageXP: 0, languageStreak: 0, languageActivities: 0, languageWords: [], customLanguages: [], languageProgress: {}, languagePlacement: null, lastLanguageDate: "", languageTodayDate: localDateKey() };
let state;
try {
  const savedState = JSON.parse(localStorage.getItem("omnia-state") || "{}");
  if (!Array.isArray(savedState.completedLessons)) Object.assign(savedState, { xp: 0, streak: 0, completed: 0, reviews: 0, learned: [], todayMinutes: 0, studyMinutes: 0, completedLessons: [], completedActivities: [], lessonAttempts: {}, challengeDate: "" });
  state = { ...defaultState, ...savedState };
} catch { state = { ...defaultState }; }
let currentView = "dashboard";
let selectedTopic = topics[0];
let currentLessonId = "programming";
let currentTopicName = "";
let currentCourseId = "programming";
let selectedLearningMode = "read";
let lessonAnswer = null;
let lessonFeedback = null;
let isReviewMode = false;
let flashcardQueue = [];
let flashcardCurrent = null;
let flashcardRevealed = false;
let flashcardsKnown = new Set();
let labAnswer = "";
let labResult = null;
let flagsMode = "overview";
let flagCards = [];
let flagCardIndex = 0;
let flagCardRevealed = false;
let flagGame = { targets: [], index: 0, feedback: null, pin: null };
let globeRotation = { longitude: 15, latitude: 50 };
let exploreFilter = "";
let languageFilter = "";
let selectedLanguageModule = "first-steps";
let languageSession = null;
let placementSession = null;
let sentenceBuild = [];
let sentenceTiles = [];
let quizDone = state.challengeDate === todayKey;
let searchIndex = 0;
const page = document.querySelector("#page-content");
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const countLabel = (count, singular, plural) => `${count} ${count === 1 ? singular : plural}`;
const save = () => { try { localStorage.setItem("omnia-state", JSON.stringify(state)); } catch { toast("Your browser could not save this update."); } };
if (!state.flagProgress || typeof state.flagProgress !== "object" || Array.isArray(state.flagProgress)) state.flagProgress = {};
if (!Array.isArray(state.languageWords)) state.languageWords = [];
if (!Array.isArray(state.customLanguages)) state.customLanguages = [];
if (!state.languageProgress || typeof state.languageProgress !== "object" || Array.isArray(state.languageProgress)) state.languageProgress = {};
if (!["15", "30", "45", "60"].includes(String(state.goalMinutes))) state.goalMinutes = 15;
if (state.languageTodayDate !== localDateKey()) {
  state.todayMinutes = 0;
  state.languageTodayDate = localDateKey();
}
const iconArrow = '<span class="arrow">↗</span>';
function toast(message) {
  const region = document.querySelector("#toast-region");
  const item = document.createElement("div"); item.className = "toast"; item.textContent = message; region.append(item);
  setTimeout(() => item.remove(), 2800);
}
function languageByCode(code = state.targetLanguage) {
  return (window.OMNIA_LANGUAGES || []).find((language) => language.code === code) || state.customLanguages.find((language)=>language.code===code) || window.OMNIA_LANGUAGES?.find((language) => language.code === "es");
}
function languageSpeechLocale() {
  const language = languageByCode();
  const locales = { es:"es-ES", fr:"fr-FR", de:"de-DE", it:"it-IT", pt:"pt-PT", ja:"ja-JP", nl:"nl-NL", en:"en-US", ko:"ko-KR", zh:"zh-CN", ar:"ar-SA", ru:"ru-RU", tr:"tr-TR", pl:"pl-PL" };
  return language?.speechLocale || locales[state.targetLanguage] || null;
}
function currentLanguageContent() {
  return window.OMNIA_LANGUAGE_CONTENT?.[state.targetLanguage] || null;
}
function languagePhrasePool(languageCode = state.targetLanguage) {
  const builtIn = window.OMNIA_LANGUAGE_CONTENT?.[languageCode]?.phrases || [];
  const personal = state.languageWords.filter((word) => word.languageCode === languageCode);
  return [...builtIn, ...personal];
}
function phraseProgress(phrase) {
  return state.languageProgress[`${state.targetLanguage}:${phrase.id}`] || { correct: 0, attempts: 0, due: 0 };
}
function phraseIsLearned(phrase) {
  return Number(phraseProgress(phrase).correct) >= 3;
}
function phraseDue(phrase) {
  const progress = phraseProgress(phrase);
  return Number(progress.attempts) > 0 && (Number(progress.due) || 0) <= Date.now();
}
function learnedPhraseCount(languageCode = state.targetLanguage) {
  return languagePhrasePool(languageCode).filter((phrase) => Number(state.languageProgress[`${languageCode}:${phrase.id}`]?.correct) >= 3).length;
}
function speakPhrase(phrase) {
  if (!("speechSynthesis" in window)) {
    toast("Voorlezen wordt niet ondersteund in deze browser.");
    return;
  }
  const locale = languageSpeechLocale();
  if (!locale) {
    toast("Voor deze taal is nog geen browserstem beschikbaar. Je kunt wel blijven typen en oefenen.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(phrase.target);
  utterance.lang=locale;
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}
function normalizeLanguageAnswer(value) {
  return String(value).toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[¿?¡!.,;:']/g,"").replace(/\s+/g," ").trim();
}
function beginLanguageSession(mode = "choice", options = {}) {
  const pool = languagePhrasePool();
  let items = options.items || pool;
  if (options.review) items = items.filter(phraseDue);
  if (options.module) {
    const module = spanishCurriculumLevels().flatMap((level)=>level.modules).find((item)=>item.id===options.module);
    if (options.module === "personal-vocabulary" && state.targetLanguage !== "es") items = pool;
    else items = pool.filter((phrase) => module?.ids.includes(phrase.id));
    if (!items.length) {
      toast("Deze missie heeft nog geen oefenmateriaal. Kies een andere missie.");
      return;
    }
  }
  if (!items.length) {
    toast("Voeg eerst een woord of zin toe aan je persoonlijke lesmateriaal.");
    return;
  }
  if (mode === "listen" && (!("speechSynthesis" in window) || !languageSpeechLocale())) {
    mode = "type";
    toast("Luisteren is niet beschikbaar voor deze taal in je browser. Je kunt de vertaling typen.");
  }
  if (mode === "speak" && (!(window.SpeechRecognition || window.webkitSpeechRecognition) || !languageSpeechLocale())) {
    mode = "type";
    toast("Spraakherkenning is niet beschikbaar. Je kunt je antwoord typen.");
  }
  if (items.length < 2 && (mode === "choice" || mode === "listen")) mode = "type";
  languageSession = { mode, items: shuffled(items), index: 0, correct: 0, answered: false, feedback: null, review: Boolean(options.review) };
  sentenceBuild = [];
  sentenceTiles = [];
  currentView = "lesson";
  document.querySelectorAll("[data-view]").forEach((el) => el.classList.remove("active"));
  document.querySelector("#breadcrumb-current").textContent = "Oefensessie";
  document.querySelector("#sidebar").classList.remove("mobile-open");
  render();
  window.scrollTo(0, 0);
}
function updatePhraseProgress(phrase, correct, mode = "cards") {
  const key = `${state.targetLanguage}:${phrase.id}`;
  const previous = state.languageProgress[key] || { correct: 0, attempts: 0 };
  const successes = Math.max(0, Number(previous.correct) || 0) + (correct ? 1 : 0);
  const interval = correct ? (successes === 1 ? 5 * 60_000 : successes === 2 ? 24 * 60 * 60_000 : 3 * 24 * 60 * 60_000) : 5 * 60_000;
  const modes = { ...(previous.modes||{}) };
  if (correct) modes[mode] = (Number(modes[mode])||0)+1;
  state.languageProgress[key] = { correct: successes, attempts: (Number(previous.attempts) || 0) + 1, due: Date.now() + interval, lastSeen: Date.now(), modes };
  if (correct && successes === 3) toast("Zin geleerd! Je krijgt deze later opnieuw te zien.");
}
function answerLanguageQuestion(phrase, correct) {
  if (languageSession.answered) return;
  const previousUnlocked = state.targetLanguage === "es" ? highestUnlockedLanguageLevel() : 0;
  languageSession.answered = true;
  languageSession.feedback = correct;
  if (correct) languageSession.correct++;
  updatePhraseProgress(phrase, correct, languageSession.mode);
  if (state.targetLanguage === "es") unlockLanguageLevelIfReady(previousUnlocked);
  save();
  render();
}
function finishLanguageSession() {
  const completionId = `language:${state.targetLanguage}:${localDateKey()}:${languageSession.mode}:${languageSession.review?"review":"lesson"}`;
  const rewarded = !state.completedActivities.includes(completionId);
  if (rewarded) {
    state.completedActivities.push(completionId);
    state.languageXP = (Number(state.languageXP) || 0) + 15;
    state.xp = (Number(state.xp) || 0) + 15;
    state.languageActivities = (Number(state.languageActivities) || 0) + 1;
    state.todayMinutes = (Number(state.todayMinutes) || 0) + 5;
    state.studyMinutes = (Number(state.studyMinutes) || 0) + 5;
    const today = localDateKey();
    const yesterday = localDateKeyFor(new Date(Date.now() - 24 * 60 * 60 * 1000));
    state.languageStreak = state.lastLanguageDate === today ? state.languageStreak : state.lastLanguageDate === yesterday ? state.languageStreak + 1 : 1;
    state.lastLanguageDate = today;
  }
  save();
  languageSession = null;
  setView("dashboard");
  window.scrollTo(0, 0);
  toast(rewarded?"Sessie afgerond · +15 XP":"Sessie afgerond · je dagbonus heb je al verdiend");
}
function localDateKeyFor(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function setView(view) {
  currentView = view;
  document.querySelectorAll("[data-view]").forEach((el) => el.classList.toggle("active", el.dataset.view === view));
  const labels = { dashboard: "Vandaag", explore: "Talen", graph: "Mijn taalreis", paths: "Mijn leerpad", skills: "Mijn voortgang", practice: "Oefenen", library: "Woordenboek", tutor: "Taalcoach", achievements: "Mijlpalen", profile: "Leerinstellingen", lesson: "Oefensessie", course: "Mijn leerpad", placement: "Starttoets", flags: "Taal leren" };
  document.querySelector("#breadcrumb-current").textContent = labels[view] || "Dashboard";
  document.querySelector("#sidebar").classList.remove("mobile-open");
  render();
}
function openLesson(topicId, topicName = "", review = false) {
  currentLessonId = topicId;
  currentCourseId = topicId;
  currentTopicName = topicName || topics.find((item) => item.id === topicId)?.name || "Knowledge topic";
  lessonAnswer = null;
  lessonFeedback = null;
  isReviewMode = review;
  if (!review) selectedLearningMode = "read";
  currentView = "lesson";
  document.querySelectorAll("[data-view]").forEach((el) => el.classList.remove("active"));
  document.querySelector("#breadcrumb-current").textContent = "Lesson";
  document.querySelector("#sidebar").classList.remove("mobile-open");
  render();
  window.scrollTo(0, 0);
}
function openCourse(topicId, topicName = "") {
  if ((window.OMNIA_LANGUAGES || []).some((language)=>language.code===topicId)) {
    state.targetLanguage = topicId;
    state.languageTodayDate = localDateKey();
    save();
  }
  currentCourseId = topicId;
  currentTopicName = topicName || topics.find((item) => item.id === topicId)?.name || "Knowledge topic";
  selectedLearningMode = "read";
  isReviewMode = false;
  currentView = "course";
  document.querySelectorAll("[data-view]").forEach((el) => el.classList.remove("active"));
  document.querySelector("#breadcrumb-current").textContent = "Course";
  document.querySelector("#sidebar").classList.remove("mobile-open");
  render();
  window.scrollTo(0, 0);
}
function openCatalogTopic(name) {
  const alias = catalogAliases[name.trim().toLowerCase()];
  if (alias === "europe-countries") return openFlags("overview");
  openCourse(alias || `catalog:${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, name);
}
function openFlags(mode = "overview") {
  flagsMode = mode;
  if (mode === "cards") {
    flagCards = [...countryFlags];
    flagCardIndex = 0;
    flagCardRevealed = false;
  }
  if (mode === "globe") flagGame = { targets: [], index: 0, feedback: null, pin: null };
  currentView = "flags";
  document.querySelectorAll("[data-view]").forEach((el) => el.classList.remove("active"));
  document.querySelector("#breadcrumb-current").textContent = "European flags";
  document.querySelector("#sidebar").classList.remove("mobile-open");
  render();
  window.scrollTo(0, 0);
}
function startCourseLesson(lessonId, mode = selectedLearningMode) {
  if (!lessons[lessonId]) {
    toast("This lesson is not available yet.");
    return;
  }
  currentLessonId = lessonId;
  currentTopicName = topics.find((item) => item.id === currentCourseId)?.name || currentTopicName;
  selectedLearningMode = mode;
  isReviewMode = false;
  lessonAnswer = null;
  lessonFeedback = null;
  labAnswer = "";
  labResult = null;
  flashcardsKnown = new Set();
  flashcardQueue = lessons[lessonId].sections.map((_, index) => index);
  flashcardCurrent = flashcardQueue.shift() ?? null;
  flashcardRevealed = false;
  currentView = "lesson";
  document.querySelectorAll("[data-view]").forEach((el) => el.classList.remove("active"));
  document.querySelector("#breadcrumb-current").textContent = "Lesson";
  render();
  window.scrollTo(0, 0);
}
function heading(kicker, title, description, action = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}
function progressRing(value, label) {
  return `<div class="progress-ring" style="--progress:${value * 3.6}deg"><div><b>${value}%</b><small>${label}</small></div></div>`;
}
function legacyCoursePage() {
  const topic = topics.find((item) => item.id === currentCourseId);
  const title = topic?.name || currentTopicName || "Knowledge topic";
  const ids = courseCurricula[currentCourseId] || [];
  const available = ids.filter((id) => lessons[id]);
  const completed = available.filter((id) => state.completedLessons.includes(id)).length;
  const percent = available.length ? Math.round(completed / available.length * 100) : 0;
  const modes = [
    ["read", "Read & understand", "Learn through clear explanations and worked examples.", "▤", true],
    ["quiz", "Quiz me", "Try recalling the idea before seeing the explanation.", "？", true],
    ["flashcards", "Flashcards", "Review key ideas one prompt at a time.", "▧", true],
    ["lab", currentCourseId === "programming" ? "Code lab" : "Guided practice", currentCourseId === "programming" ? "Write a small code snippet and check its result." : "Use the lesson knowledge check as guided practice.", "⌘", currentCourseId === "programming"],
  ];
  return `${heading("YOUR LEARNING SPACE", esc(title), `Choose how you want to learn ${esc(title.toLowerCase())}, then pick a lesson. Your progress is saved on this device.`, '<button class="button button-secondary" data-action="back-dashboard">← Dashboard</button>')}
    <section class="course-overview"><div class="course-overview-copy"><span class="course-overview-kicker"><i class="legend-dot ${topic?.color||"blue"}"></i>${esc(topic?.group||"KNOWLEDGE DOMAIN").toUpperCase()} · BEGINNER FRIENDLY</span><h2>${esc(title)}<br/><em>at your pace.</em></h2><p>${esc(topic?.desc||"Choose a learning method and start with one of the lessons currently available in OMNIA.")} This course starts with foundations and builds one idea at a time.</p><div class="course-overview-tags"><span>◷ Short lessons</span><span>◎ Recall practice</span><span>◇ Sources included</span></div></div><div class="course-progress-box"><span class="eyebrow">YOUR COURSE PROGRESS</span><b>${percent}%</b><div class="progress-bar"><i style="width:${percent}%"></i></div><small>${completed} of ${available.length} lessons complete</small></div></section>
    ${available.length ? `<section class="course-mode-section"><div class="section-heading"><div><div class="eyebrow">STEP 1 · CHOOSE YOUR METHOD</div><h2>How would you like to learn?</h2></div></div><div class="learning-mode-grid">${modes.map(([id,name,desc,glyph,enabled])=>`<button class="learning-mode-card ${selectedLearningMode===id?"selected":""} ${enabled?"":"unavailable"}" data-action="select-mode" data-mode="${id}" ${enabled?"":"disabled"}><span class="learning-mode-icon">${glyph}</span><span class="mode-selected-mark">${selectedLearningMode===id?"✓":""}</span><b>${esc(name)}</b><p>${esc(desc)}</p>${enabled?"":'<small>Not available for this subject yet</small>'}</button>`).join("")}</div></section>
    <section class="curriculum-section"><div class="section-heading"><div><div class="eyebrow">STEP 2 · PICK A LESSON</div><h2>Course outline</h2></div><span class="filter-pill">${available.length} ${available.length===1?"lesson":"lessons"} available</span></div><div class="curriculum-list">${available.map((id,index)=>{const lesson=lessons[id],done=state.completedLessons.includes(id);return `<article class="curriculum-item"><span class="curriculum-number ${done?"done":""}">${done?"✓":String(index+1).padStart(2,"0")}</span><span class="curriculum-copy"><b>${esc(lesson.title)}</b><small>${esc(lesson.subtitle)}</small><span>${lesson.sections.length} short sections · knowledge check${lesson.lab?" · hands-on code lab":""}</span></span><button class="button ${index===0||done?"button-primary":"button-secondary"}" data-action="start-course-lesson" data-id="${id}" data-mode="${selectedLearningMode}">${done?"Review":"Start"} <span>→</span></button></article>`}).join("")}</div></section>` : `<section class="lesson-not-ready"><span>◇</span><h2>Lessons are being developed</h2><p>${esc(title)} is part of the OMNIA knowledge catalogue, but authored lessons are not available yet. Choose a subject with published lessons to start learning now.</p><div class="available-lessons">${Object.entries(courseCurricula).map(([id,lessonIds])=>{const t=topics.find(x=>x.id===id);return `<button class="available-lesson" data-action="open-course" data-id="${id}"><span class="legend-dot ${t?.color||"blue"}"></span><span><b>${esc(t?.name||id)}</b><small>${lessonIds.filter(x=>lessons[x]).length} lessons available</small></span><span>→</span></button>`}).join("")}</div></section>`}`;
}
function countryRecord(code) {
  const record = state.flagProgress[code];
  return record && typeof record === "object" ? record : { correct: 0, attempts: 0 };
}
function masteredFlagCount() {
  return countryFlags.filter(({ code }) => Number(countryRecord(code).correct) >= 3).length;
}
function topicProgress(topicId) {
  if (topicId === "europe-countries") return Math.round(masteredFlagCount() / countryFlags.length * 100);
  const curriculum = courseCurricula[topicId] || [];
  if (!curriculum.length) return 0;
  return Math.round(curriculum.filter((id) => state.completedLessons.includes(id)).length / curriculum.length * 100);
}
function topicProgressDetail(topicId) {
  if (topicId === "europe-countries") return `${masteredFlagCount()} of ${countryFlags.length} countries learned`;
  const curriculum = courseCurricula[topicId] || [];
  const completed = curriculum.filter((id) => state.completedLessons.includes(id)).length;
  return curriculum.length ? `${completed} of ${curriculum.length} lessons complete` : "No published lessons yet";
}
function flagsPage() {
  const mastered = masteredFlagCount();
  const progress = Math.round(mastered / countryFlags.length * 100);
  if (flagsMode === "cards") {
    const country = flagCards[flagCardIndex];
    const finished = !country;
    return `${heading("GEOGRAPHY · ACTIVE RECALL", "Learn the flags", "Try to name each country from its flag before revealing the answer.", '<button class="button button-secondary" data-action="flags-mode" data-mode="overview">← Course overview</button>')}
      <div class="flag-learning-layout"><section class="flag-flashcard-panel"><div class="flag-card-progress"><span>${Math.min(flagCardIndex, countryFlags.length)} / ${countryFlags.length} flags</span><i><b style="width:${Math.round(flagCardIndex / countryFlags.length * 100)}%"></b></i><span>${mastered} learned</span></div>${finished ? `<div class="flashcard-complete"><span>✧</span><h2>You've reviewed every flag.</h2><p>Countries become learned after three successful recalls. Return for another pass or switch to the globe challenge.</p><button class="button button-primary" data-action="finish-flag-cards">Finish this session</button></div>` : `<button class="flag-memory-card ${flagCardRevealed?"revealed":""}" data-action="reveal-flag"><span class="eyebrow">${flagCardRevealed?"COUNTRY":"WHICH COUNTRY IS THIS?"}</span><strong aria-label="${flagCardRevealed?esc(country.name):"Flag"}">${country.flag}</strong>${flagCardRevealed?`<b>${esc(country.name)}</b><small>Recall it successfully three times to add it to your learned knowledge.</small>`:'<small>Think of the country, then reveal to check.</small>'}</button>${flagCardRevealed?`<div class="flag-card-actions"><button class="button button-secondary" data-action="flag-recall" data-result="again" data-code="${country.code}">↻ I need to review this</button><button class="button button-primary" data-action="flag-recall" data-result="known" data-code="${country.code}">✓ I remembered it</button></div>`:`<button class="button button-secondary flag-reveal-button" data-action="reveal-flag">Reveal answer</button>`}`}</section><aside class="flag-learning-aside"><div class="eyebrow">HOW LEARNING WORKS</div><h2>Recall builds memory.</h2><p>Look at the flag, pause to retrieve the country name, then reveal it. Be honest with yourself: a correct recall adds evidence; viewing a card alone does not.</p><div class="flag-progress-summary"><b>${mastered}</b><span>of ${countryFlags.length} countries learned</span></div><div class="progress-bar"><i style="width:${progress}%"></i></div><button class="text-link" data-action="flags-mode" data-mode="globe">Try the rotating globe →</button></aside></div>`;
  }
  if (flagsMode === "globe") {
    if (!window.OMNIA_COUNTRY_DATA?.features?.length) {
      console.error("OMNIA country map data could not be loaded.");
      return `${heading("INTERACTIVE GEOGRAPHY", "Globe map unavailable", "The map data did not load, but the flag recall cards are still available.", '<button class="button button-secondary" data-action="flags-mode" data-mode="overview">← Course overview</button>')}<section class="lesson-not-ready"><span>◇</span><h2>Try the flag cards instead</h2><p>Map-based practice is temporarily unavailable. Your flag-card progress is not affected.</p><button class="button button-primary" data-action="flags-mode" data-mode="cards">Learn the flags →</button></section>`;
    }
    if (!flagGame.targets.length) {
      flagGame.targets = shuffled(countryFlags).slice(0, 5);
      flagGame.index = 0;
    }
    const target = flagGame.targets[flagGame.index];
    const finished = !target;
      const feedback = flagGame.feedback;
    return `${heading("INTERACTIVE GEOGRAPHY · GLOBE CHALLENGE", "Pin the country", "Drag to rotate the globe, then click the country that matches the flag.", '<button class="button button-secondary" data-action="flags-mode" data-mode="overview">← Course overview</button>')}
      <section class="globe-game-layout"><div class="globe-panel"><div class="globe-panel-top"><span class="eyebrow">${finished?"ROUND COMPLETE":`FLAG ${flagGame.index+1} OF ${flagGame.targets.length}`}</span><span class="globe-score">${mastered} / ${countryFlags.length} learned</span></div><div class="globe-challenge">${finished?`<span class="challenge-flag">✧</span><div><b>Nice exploring.</b><small>Every correct pin adds a recall for that country. Three correct recalls mark it as learned.</small></div>`:`<span class="challenge-flag">${target.flag}</span><div><b>Where is this flag from?</b><small>Drag the sphere to find the country, then pin it with a click.</small></div>`}</div><div class="globe-canvas-wrap"><canvas id="europe-globe" aria-label="Interactive globe showing European country borders; drag to rotate and click a country to place a pin"></canvas><span class="globe-hint">DRAG TO ROTATE <i>·</i> CLICK TO PLACE PIN</span></div>${feedback?`<div class="globe-feedback ${feedback.correct?"success":"try-again"}" role="status"><b>${feedback.correct?`Correct — ${esc(feedback.country)}!`:feedback.water?"There is no country at that pin. Try again.":`That is ${esc(feedback.country)}. Try again.`}</b><span>${feedback.correct?`${countryRecord(target.code).correct} of 3 recalls toward learned status.`:"Rotate the globe and look for the matching country."}</span></div>`:""}<div class="globe-game-actions">${finished?`<button class="button button-secondary" data-action="flags-mode" data-mode="overview">Course overview</button><button class="button button-primary" data-action="flags-mode" data-mode="globe">Play another round →</button>`:feedback?.correct?`<button class="button button-primary" data-action="next-flag">${flagGame.index===flagGame.targets.length-1?"See round result":"Next flag"} →</button>`:`<span class="globe-round-progress">${flagGame.index} correct pins this round</span>`}</div></div><aside class="globe-side-panel"><div class="eyebrow">YOUR MAP MEMORY</div><h3>${mastered} countries learned</h3><div class="progress-bar"><i style="width:${progress}%"></i></div><p>A country joins your learned knowledge after three correct pins. Practice progress is saved on this device.</p><div class="globe-mastered-list">${countryFlags.filter(({code})=>Number(countryRecord(code).correct)>=3).map((country)=>`<span title="${esc(country.name)}">${country.flag}</span>`).join("")||'<span class="globe-empty">Your first learned countries will appear here.</span>'}</div><button class="text-link" data-action="flags-mode" data-mode="cards">Review all flags →</button></aside></section>`;
  }
  const lessonsAvailable = countryFlags.filter(({code}) => Number(countryRecord(code).correct) > 0).length;
  return `${heading("GEOGRAPHY · INTERACTIVE COURSE", "Countries & flags of Europe", "Learn the flags, find countries on a rotating globe, and build a map of what you can really recall.", '<button class="button button-secondary" data-view="explore">← Subject catalogue</button>')}
    <section class="flags-course-hero"><div><span class="eyebrow">A PERSONAL LEARNING PROGRAM · 39 COUNTRIES</span><h2>From a flag to a place<br/><em>you can find from memory.</em></h2><p>Start from zero. Learn one flag at a time, then test yourself by placing a pin on a globe. Your recall history and learned countries are saved on this device.</p><div class="course-overview-tags"><span>◎ Flag recall</span><span>◉ Rotatable globe</span><span>◇ Progress you can trust</span></div></div><div class="flags-course-progress"><div class="eyebrow">COUNTRIES LEARNED</div><b>${mastered}<small> / ${countryFlags.length}</small></b><div class="progress-bar"><i style="width:${progress}%"></i></div><span>${lessonsAvailable} countries practiced · three correct recalls to learn</span></div></section>
    <section class="flags-method-section"><div class="section-heading"><div><div class="eyebrow">CHOOSE HOW TO PRACTICE</div><h2>Two ways to build your map memory</h2></div></div><div class="flags-method-grid"><button class="flags-method-card" data-action="flags-mode" data-mode="cards"><span class="flags-method-icon">▧</span><b>Learn the flags</b><p>Use active-recall cards. Guess the country first, reveal the answer, and track what you can remember.</p><span>39 flags · self-paced <i>→</i></span></button><button class="flags-method-card globe-method" data-action="flags-mode" data-mode="globe"><span class="flags-method-icon">◎</span><b>Pin it on the globe</b><p>Rotate a 3D-style globe and click the country shown. Correct pins strengthen your country memory.</p><span>5-question rounds · interactive <i>→</i></span></button></div></section>
    <section class="flags-country-section"><div class="section-heading"><div><div class="eyebrow">YOUR COUNTRY MEMORY</div><h2>Europe, one country at a time</h2></div><span class="filter-pill">${mastered} learned · ${countryFlags.length-mastered} to learn</span></div><div class="country-memory-grid">${countryFlags.map((country)=>{const record=countryRecord(country.code),correct=Math.min(3,Number(record.correct)||0),isMastered=correct===3;return `<div class="country-memory-item ${isMastered?"learned":""}"><span>${country.flag}</span><b>${esc(country.name)}</b><i>${isMastered?"Learned":`${correct}/3 recalls`}</i></div>`}).join("")}</div></section><p class="content-note">Map boundaries use simplified Natural Earth country outlines (public domain). Flags use your device's emoji set. Learning progress is stored only in this browser.</p>`;
}
function flashcardsPage(topic, lesson) {
  const total = lesson.sections.length;
  const known = flashcardsKnown.size;
  const activityId = `${currentLessonId}:flashcards`;
  const finished = flashcardCurrent === null;
  const section = finished ? null : lesson.sections[flashcardCurrent];
  return `<div class="lesson-toolbar"><button class="text-link" data-action="back-course">← ${esc(topic.name)}</button><span>FLASHCARDS <i>·</i> ${esc(lesson.title)}</span><span>${finished ? "DECK COMPLETE" : `${known} OF ${total} KNOWN`}</span></div><div class="flashcard-stage"><div class="flashcard-heading"><div class="eyebrow">ACTIVE RECALL · ${esc(topic.name.toUpperCase())}</div><h1>Can you recall the idea?</h1><p>Try answering from memory before revealing the explanation. Cards you want to practice again return to the deck.</p><div class="flashcard-progress"><span>${known} known</span><i><b style="width:${Math.round(known/total*100)}%"></b></i><span>${flashcardQueue.length+(flashcardCurrent===null?0:1)} remaining</span></div></div>${finished ? `<div class="flashcard-complete"><span>✧</span><h2>You worked through the full deck.</h2><p>${known} of ${total} ideas were marked as known. Revisit the lesson or finish this practice session.</p><button class="button button-primary" data-action="finish-flashcards" data-id="${activityId}">Finish flashcards <span>→</span></button></div>` : `<button class="flashcard ${flashcardRevealed?"revealed":""}" data-action="flip-card"><span class="flashcard-side-label">${flashcardRevealed?"KEY IDEA":"PROMPT · CLICK TO REVEAL"}</span><b>${esc(flashcardRevealed?section.body:section.title)}</b><small>${flashcardRevealed?esc(section.example):"Think it through, then reveal the explanation."}</small><span class="flashcard-flip">${flashcardRevealed?"↻":"↕"} ${flashcardRevealed?"See prompt":"Reveal answer"}</span></button>${flashcardRevealed?`<div class="flashcard-actions"><button class="button button-secondary" data-action="flashcard-again">↻ Practice again</button><button class="button button-primary" data-action="flashcard-known">I knew this <span>→</span></button></div>`:""}`}</div><p class="flashcard-source">These cards summarize the lesson explanation. <button data-action="switch-mode" data-mode="read">Read the full lesson →</button></p>`;
}
function codeLabPage(topic, lesson) {
  const lab = lesson.lab;
  if (!lab) return `<div class="lesson-toolbar"><button class="text-link" data-action="back-course">← ${esc(topic.name)}</button><span>GUIDED PRACTICE · ${esc(lesson.title)}</span></div><section class="lesson-not-ready"><h2>No hands-on activity for this lesson yet</h2><p>Try the knowledge check, read the explanation, or use the flashcards instead.</p><button class="button button-primary" data-action="switch-mode" data-mode="quiz">Try the quiz <span>→</span></button></section>`;
  return `<div class="lesson-toolbar"><button class="text-link" data-action="back-course">← ${esc(topic.name)}</button><span>CODE LAB <i>·</i> ${esc(lesson.title)}</span><span>SAFE PRACTICE</span></div><section class="code-lab"><div class="eyebrow">HANDS-ON · NO CODE IS EXECUTED</div><h1>Try it yourself.</h1><p class="lesson-lede">${esc(lab.prompt)}</p><label class="code-editor-label" for="code-answer">YOUR CODE</label><textarea id="code-answer" class="code-editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="${esc(lab.starter)}">${esc(labAnswer)}</textarea><div class="code-lab-actions"><button class="button button-primary" data-action="run-code-check">Check my code <span>→</span></button><button class="text-link" data-action="show-code-hint">Need a hint?</button></div>${labResult?`<div class="code-output ${labResult.correct?"success":"try-again"}"><div><span class="live-dot"></span> ${labResult.correct?"SIMULATED OUTPUT":"NOT QUITE YET"}</div><pre>${esc(labResult.correct?lab.output:labResult.hint)}</pre>${labResult.correct?`<button class="button button-primary" data-action="complete-lab" data-id="${currentLessonId}">${state.completedActivities.includes(`${currentLessonId}:lab`)?"Back to course":"Finish code practice · +5 XP"} <span>→</span></button>`:""}</div>`:""}<p class="code-safety-note">This practice checks your answer against the lesson’s expected solution; it does not run arbitrary code. It is a learning simulation, not a production code editor.</p><button class="text-link" data-action="switch-mode" data-mode="read">Read the explanation first →</button></section>`;
}
function lessonPage() {
  const foundTopic = topics.find((item) => item.id === currentLessonId) || topics.find((item) => item.id === currentCourseId);
  const topic = foundTopic ? { ...foundTopic, name: currentTopicName || foundTopic.name } : { name: currentTopicName || "Knowledge topic", group: "Knowledge domain" };
  const lesson = lessons[currentLessonId];
  if (!lesson || !topic) {
    return `${heading("LESSON LIBRARY", "This lesson is not ready yet", `${esc(topic.name)} is in the OMNIA subject catalogue, but a reviewed lesson has not been published yet. We will not mark it as learned just because you opened it.`, '<button class="button button-secondary" data-view="explore">Back to Explore</button>')}<section class="lesson-not-ready"><span>◇</span><h2>Knowledge catalogue ≠ complete lesson library</h2><p>We are adding authored lessons with learning objectives, exercises, and traceable sources. Start with one of the lessons available now:</p><div class="available-lessons">${Object.entries(lessons).map(([id, item]) => `<button class="available-lesson" data-action="learn" data-id="${id}"><span class="legend-dot ${topics.find(t=>t.id===id)?.color || "blue"}"></span><span><b>${esc(item.title)}</b><small>${esc(topics.find(t=>t.id===id)?.name || "")} · ${item.sections.length} sections</small></span><span>→</span></button>`).join("")}</div></section>`;
  }
  const completed = state.completedLessons.includes(currentLessonId);
  const completedDisplay = completed && !isReviewMode && selectedLearningMode === "read";
  const isCorrect = lessonFeedback === true;
  const courseIds = courseCurricula[currentCourseId] || [currentLessonId];
  const courseIndex = Math.max(0, courseIds.indexOf(currentLessonId)) + 1;
  const completedInCourse = courseIds.filter((id) => state.completedLessons.includes(id)).length;
  if (selectedLearningMode === "flashcards" && !isReviewMode) return flashcardsPage(topic, lesson);
  if (selectedLearningMode === "lab" && !isReviewMode) return codeLabPage(topic, lesson);
  const lessonSections = selectedLearningMode === "quiz" || isReviewMode ? "" : lesson.sections.map((section, index) => `<section class="lesson-section"><span class="lesson-section-number">0${index+1}</span><div><h2>${esc(section.title)}</h2><p>${esc(section.body)}</p><div class="lesson-example"><span>AN EXAMPLE</span><p>${esc(section.example)}</p></div></div></section>`).join("");
  return `<div class="lesson-toolbar"><button class="text-link" data-action="back-course">← ${esc(topic.name)}</button><span>${isReviewMode ? "ACTIVE RECALL REVIEW" : selectedLearningMode==="quiz"?"QUIZ PRACTICE":selectedLearningMode==="flashcards"?"FLASHCARD PRACTICE":"LEARNING PATH"} <i>·</i> ${esc(topic.name)}</span><span>${completedDisplay ? "COMPLETED" : isReviewMode ? "RECALL PRACTICE" : `LESSON ${courseIndex} OF ${courseIds.length}`}</span></div>
    <div class="lesson-layout"><aside class="lesson-outline"><div class="eyebrow">YOUR COURSE</div><h3>${esc(topic.name)}</h3><div class="lesson-outline-list">${courseIds.map((id,index)=>`<button class="lesson-outline-item ${id===currentLessonId?"active":""}" data-action="start-course-lesson" data-id="${id}" data-mode="${selectedLearningMode}"><span>${state.completedLessons.includes(id)?"✓":String(index+1).padStart(2,"0")}</span><b>${esc(lessons[id]?.title||id)}</b></button>`).join("")}</div><div class="lesson-outline-progress"><span>Course progress</span><b>${completedInCourse} / ${courseIds.length}</b><div class="progress-bar"><i style="width:${Math.round(completedInCourse/courseIds.length*100)}%"></i></div></div><button class="lesson-outline-back" data-view="explore">Explore other subjects <span>↗</span></button></aside>
    <article class="lesson-article"><div class="lesson-meta"><span>${esc(topic.group.toUpperCase())}</span><i>·</i><span>${selectedLearningMode==="quiz"?"ACTIVE RECALL":"BEGINNER"}</span><i>·</i><span>ABOUT 10 MIN</span></div><h1>${esc(lesson.title)}</h1><p class="lesson-lede">${esc(lesson.subtitle)}</p>${selectedLearningMode==="quiz" ? `<div class="recall-prompt"><span>TRY FROM MEMORY FIRST</span><p>You can answer without rereading. If you get stuck, switch to <button data-action="switch-mode" data-mode="read">Read & understand</button>, then come back for another try.</p></div>` : `<div class="objectives-card"><div class="objectives-title"><span>◎</span><b>What you’ll learn</b></div><ul>${lesson.objectives.map((objective) => `<li>${esc(objective)}</li>`).join("")}</ul></div>`}
    ${lessonSections}
    <section class="knowledge-check" id="knowledge-check"><div class="eyebrow">${isReviewMode ? "RECALL WITHOUT LOOKING" : "CHECK YOUR UNDERSTANDING"}</div><h2>${esc(lesson.question)}</h2><div class="answer-options">${lesson.answers.map((answer,index)=>`<button class="answer-option ${lessonFeedback !== null && index === lesson.correct ? "correct" : ""} ${lessonFeedback === false && lessonAnswer === index ? "incorrect" : ""} ${lessonAnswer === index ? "selected" : ""}" data-answer="${index}" ${lessonFeedback === true || completedDisplay ? "disabled" : ""}><span class="answer-letter">${String.fromCharCode(65+index)}</span><span>${esc(answer)}</span>${lessonFeedback !== null && index===lesson.correct ? '<span class="answer-result">✓</span>' : lessonFeedback===false && lessonAnswer===index ? '<span class="answer-result">×</span>' : ""}</button>`).join("")}</div>
    ${lessonFeedback === false ? `<div class="lesson-feedback incorrect-feedback"><b>Not quite — take another look.</b><p>Review the explanation above, then try again. ${esc(lesson.explanation)}</p></div>` : ""}
    ${isCorrect || completedDisplay ? `<div class="lesson-feedback correct-feedback"><b>${isReviewMode ? "Good recall — review complete." : completedDisplay ? "Lesson complete — nice work." : "Correct. You’ve got the idea."}</b><p>${esc(lesson.explanation)}</p></div>` : ""}
    <div class="check-actions">${isReviewMode && lessonFeedback === true ? `<button class="button button-primary" data-action="finish-review">Finish review <span>→</span></button>` : completedDisplay ? `<button class="button button-primary" data-action="back-dashboard">Back to your dashboard <span>→</span></button>` : lessonFeedback === true ? `<button class="button button-primary" data-action="complete-lesson" data-id="${currentLessonId}">${completed ? "Back to course" : "Complete lesson · +20 XP"} <span>→</span></button>` : `<button class="button button-primary" data-action="check-lesson" ${lessonAnswer === null ? "disabled" : ""}>Check my answer <span>→</span></button>`}<span>Knowledge checked through retrieval, not page views.</span></div></section>
    <footer class="lesson-source"><div><span class="eyebrow">FURTHER READING</span><p><a href="${esc(lesson.source[1])}" target="_blank" rel="noopener noreferrer">${esc(lesson.source[0])} ↗</a></p><small>${esc(lesson.sourceNote)}</small></div><button class="text-link" data-action="save-lesson-note" data-id="${currentLessonId}">▤ Save a note</button></footer></article></div>`;
}
function legacyDashboard() {
  const level = Math.floor(state.xp / 500) + 1;
  const hasLearning = state.completedLessons.length > 0 || masteredFlagCount() > 0;
  const primaryAction = hasLearning
    ? '<button class="button button-primary" data-action="continue">Continue learning <span>→</span></button>'
    : '<button class="button button-primary" data-view="explore">Choose a subject <span>→</span></button>';
  return `${heading(new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric"}).format(new Date()).toUpperCase(), "Welcome back, Explorer <span class='wave'>✳</span>", "Every question opens a new door. Ready to see where curiosity takes you today?", primaryAction)}
    <section class="overview-grid">
      <article class="welcome-card"><div class="welcome-orbit orbit-one"></div><div class="welcome-orbit orbit-two"></div><div class="welcome-content"><span class="welcome-label"><i></i> YOUR KNOWLEDGE UNIVERSE</span><h2>Small steps.<br/><em>Infinite</em> possibilities.</h2><p>Your curiosity is building something remarkable.<br/>Keep exploring — one idea at a time.</p>      <button class="text-button" data-view="skills">Open your knowledge <span>→</span></button></div><div class="welcome-planet"><span></span><i></i><b></b></div><div class="welcome-foot"><span>LEVEL ${String(level).padStart(2, "0")} <b>· EXPLORER</b></span><span>${state.xp.toLocaleString()} / ${level * 500} XP</span></div><div class="welcome-progress"><i style="width:${Math.min(100, state.xp % 500 / 5)}%"></i></div></article>
      <article class="focus-card"><div class="card-topline"><span class="eyebrow">YOUR MOMENTUM</span><button class="subtle-icon" aria-label="More options">···</button></div><div class="momentum-main"><div class="streak-number">${state.streak}<span>✦</span></div><div><h3>Day streak</h3><p>${state.streak ? "You’re building a habit." : "Your learning streak starts with a lesson."}</p></div></div><div class="week-days">${["M","T","W","T","F","S","S"].map((day, i) => `<div class="week-day ${i < state.streak ? "done" : ""}"><span>${day}</span><b>${i < state.streak ? "✓" : "·"}</b></div>`).join("")}</div><div class="focus-divider"></div><div class="focus-goal"><div><span class="eyebrow">TODAY’S LEARNING GOAL</span><b>${state.todayMinutes} <small>/ ${state.goalMinutes} min</small></b></div><div class="goal-ring"><span>${Math.round(Math.min(100, state.todayMinutes / state.goalMinutes * 100))}%</span></div></div></article>
    </section>
    <section class="stat-strip"><div class="stat-item"><span class="stat-icon blue">◈</span><div><b>${state.xp.toLocaleString()}</b><small>Earned XP</small></div></div><div class="stat-item"><span class="stat-icon purple">◉</span><div><b>${topics.filter((topic)=>topicProgress(topic.id)>0).length}</b><small>Subjects in memory</small></div></div><div class="stat-item"><span class="stat-icon teal">⌁</span><div><b>${state.completedLessons.length}</b><small>Lessons completed</small></div></div><div class="stat-item"><span class="stat-icon orange">◷</span><div><b>${(state.studyMinutes / 60).toFixed(1)} <small>hrs</small></b><small>Learning time</small></div></div></section>
    <section class="section-block"><div class="section-heading"><div><div class="eyebrow">${hasLearning?"PICK UP WHERE YOU LEFT OFF":"A GOOD PLACE TO BEGIN"}</div><h2>${hasLearning?"Continue learning":"Choose your first subject"}</h2></div><button class="text-link" data-view="paths">All learning paths ${iconArrow}</button></div><div class="learning-grid">
      ${courseCard("programming", "Technology", "The foundations of programming", "Build your first mental models for writing code.", 64, "Lesson 08", "purple", "⌘")}
      ${courseCard("biology", "Natural sciences", "How life works", "From a single cell to the systems that sustain life.", 38, "Lesson 04", "green", "✧")}
      ${courseCard("psychology", "Humanities", "The thinking mind", "A field guide to attention, memory, and decisions.", 21, "Lesson 03", "violet", "◉")}
    </div></section>
    <section class="lower-grid"><article class="panel today-panel"><div class="section-heading compact"><div><div class="eyebrow">A LITTLE EVERY DAY</div><h2>Today’s learning</h2></div><span class="date-chip">${new Intl.DateTimeFormat("en-US",{day:"2-digit",month:"short"}).format(new Date()).toUpperCase()}</span></div><div class="today-list"><div class="today-row"><span class="task-marker review">◉</span><div><b>Learn: The cell</b><small>Intro lesson · about 10 min</small></div><button class="tiny-button" data-action="learn" data-id="biology">Start <span>→</span></button></div><div class="today-row"><span class="task-marker lesson">◉</span><div><b>Learn: Programming basics</b><small>Intro lesson · about 10 min</small></div><button class="tiny-button" data-action="continue">Start <span>→</span></button></div><div class="today-row"><span class="task-marker challenge">✧</span><div><b>Daily curiosity challenge</b><small>One question · 3 min · +15 XP</small></div><button class="tiny-button" data-action="challenge">Try <span>→</span></button></div></div></article><article class="panel discover-panel"><div class="section-heading compact"><div><div class="eyebrow">FOLLOW YOUR CURIOSITY</div><h2>Discover something new</h2></div><span class="sparkle">✳</span></div><button type="button" class="discover-item" data-topic="neuroscience"><span class="discover-art art-brain">◉</span><span class="discover-copy"><small>NEUROSCIENCE · 8 MIN READ</small><b>Why does your brain need sleep?</b><span>Memory · Biology · Psychology</span></span><span class="discover-arrow">↗</span></button><button type="button" class="discover-item" data-topic="music"><span class="discover-art art-wave">∿</span><span class="discover-copy"><small>MATHEMATICS × MUSIC</small><b>The hidden patterns in a melody</b><span>Patterns · Sound · Creativity</span></span><span class="discover-arrow">↗</span></button></article></section>`;
}
function dashboard() {
  const language = languageByCode();
  const content = currentLanguageContent();
  const pool = languagePhrasePool();
  const nextModule = nextLanguageModule();
  const mastered = learnedPhraseCount();
  const dueCount = pool.filter(phraseDue).length;
  const goalMinutes = Number(state.goalMinutes) || 15;
  const recallMinutes = Math.max(2, Math.round(goalMinutes * .2));
  const contextMinutes = Math.max(5, Math.round(goalMinutes * .53));
  const speakMinutes = Math.max(3, goalMinutes - recallMinutes - contextMinutes);
  const goalLabel = { travel: "Reizen", work: "Werk", culture: "Cultuur & vrienden", exam: "Examen", personal: "Voor mezelf" }[state.languageGoal] || "Reizen";
  const firstName = document.querySelector(".profile-copy b")?.textContent || "taalleerder";
  const nextStepButton = pool.length && nextModule
    ? `<button class="button button-primary" data-action="start-language-module" data-module="${esc(nextModule.id)}" data-mode="${state.languageMode}">${languageModuleComplete(nextModule)?"Herhaal je volgende les":"Start je volgende les"} <span>→</span></button>`
    : '<button class="button button-primary" data-view="course">Start met leren <span>→</span></button>';
  return `${heading(`JOUW TAALREIS · ${new Intl.DateTimeFormat("nl-NL",{weekday:"long",day:"numeric",month:"long"}).format(new Date()).toUpperCase()}`, `Welkom terug, ${esc(firstName)} <span class="wave">✳</span>`, "Een beetje taal, elke dag. Luister, probeer, maak fouten en merk hoe ver je komt.", nextStepButton)}
    <section class="language-hero"><div class="language-hero-copy"><span class="welcome-label"><i></i> JOUW HOOFDTAAL · ${esc(language?.name.toUpperCase() || "SPAANS")}</span><h2>${esc(language?.nativeName || "Español")}<br/><em>${content?"De wereld ligt open.":"Jouw taal. Jouw tempo."}</em></h2><p>${content?esc(content.subtitle):"Maak je eigen woordenschat en oefen die met luisteren, terughalen en herhalen."} Leren begint op nul; je voortgang groeit mee met wat je echt oefent.</p><div class="language-hero-actions"><button class="button button-primary" data-view="course">Ga verder leren <span>→</span></button><button class="button button-secondary" data-action="start-language-placement">Doe de starttoets</button><button class="button button-secondary" data-view="explore">Kies een andere taal</button></div><div class="language-level-line"><span>${esc(state.languageLevel)} · ${esc(goalLabel)}</span><span>${Number(state.languageXP)||0} XP · ${Number(state.languageStreak)||0} ${Number(state.languageStreak)===1?"dag":"dagen"} op rij</span></div></div><div class="language-orbit"><div class="language-orbit-ring r1"></div><div class="language-orbit-ring r2"></div><div class="language-orbit-ring r3"></div><span class="language-orbit-core">${esc(language?.code.toUpperCase() || "ES")}</span><i class="language-orbit-dot d1"></i><i class="language-orbit-dot d2"></i><i class="language-orbit-dot d3"></i></div></section>
    <section class="language-stat-strip"><article><span>◈</span><div><b>${mastered}</b><small>${countLabel(mastered,"leeritem","leeritems")} onthouden</small></div></article><article><span>◉</span><div><b>${pool.length}</b><small>${countLabel(pool.length,"leeritem","leeritems")} in je leerpad</small></div></article><article><span>⟳</span><div><b>${dueCount}</b><small>${countLabel(dueCount,"leeritem","leeritems")} klaar voor herhaling</small></div></article><article><span>◷</span><div><b>${Math.max(0,goalMinutes-(Number(state.todayMinutes)||0))}</b><small>minuten tot je dagdoel</small></div></article></section>
    <div class="language-dashboard-grid"><section class="language-panel daily-plan"><div class="section-heading compact"><div><div class="eyebrow">KLEINE STAPPEN, GROOT EFFECT</div><h2>Jouw ${goalMinutes} minuten vandaag</h2></div><span class="daily-plan-icon">✦</span></div><div class="daily-plan-steps"><div class="daily-step"><span>01</span><div><b>Haal woorden terug</b><small>${dueCount?`${countLabel(dueCount,"leeritem","leeritems")} wachten op herhaling`:"Korte oefening om je geheugen wakker te maken"}</small></div><span class="daily-step-time">${recallMinutes} min</span></div><div class="daily-step"><span>02</span><div><b>Leer in context</b><small>${content?"Een mini-les over alledaagse gesprekken":"Voeg woorden toe aan je eigen leerpad"}</small></div><span class="daily-step-time">${contextMinutes} min</span></div><div class="daily-step"><span>03</span><div><b>Luister en spreek</b><small>Hoor de uitspraak, zeg het hardop, probeer het opnieuw</small></div><span class="daily-step-time">${speakMinutes} min</span></div></div>${nextModule&&pool.length?`<button class="button button-primary" data-action="start-language-module" data-module="${esc(nextModule.id)}" data-mode="${state.languageMode}">Start je volgende les <span>→</span></button>`:'<button class="button button-primary" data-view="course">Start met leren <span>→</span></button>'}<div class="daily-goal"><span>VOORTGANG DAGDOEL</span><div class="progress-bar"><i style="width:${Math.min(100,Math.round((Number(state.todayMinutes)||0)/goalMinutes*100))}%"></i></div><b>${Number(state.todayMinutes)||0} / ${goalMinutes} min</b></div></section>
    <section class="language-panel daily-method"><div class="eyebrow">GEBASEERD OP HOE JE GEHEUGEN LEERT</div><h2>Niet alleen woorden stampen.</h2><p>Leer een zin in context. Luister naar de klank. Haal de betekenis uit je geheugen. Gebruik het antwoord later opnieuw op het juiste moment.</p><div class="method-chips"><span>1 · Begrijp</span><span>2 · Haal terug</span><span>3 · Gebruik</span><span>4 · Herhaal slim</span></div><button class="text-link" data-view="course">Bekijk jouw leerpad →</button></section></div>
    <section class="section-block"><div class="section-heading"><div><div class="eyebrow">JOUW VOLGENDE STAP</div><h2>${content?"Spaans in echte situaties":`${esc(language?.name||"Deze taal")} in jouw dagelijks leven`}</h2></div><button class="text-link" data-view="course">Bekijk het hele leerpad →</button></div>${nextModule&&pool.length?`<article class="language-next-lesson"><span class="language-module-symbol">${esc(nextModule.scene||"✳")}</span><div><small>${esc(nextModule.level||state.languageLevel)} · LES ${languageModules().indexOf(nextModule)+1} VAN ${languageModules().length}</small><b>${esc(nextModule.title)}</b><span>${esc(nextModule.description)}</span></div><button class="button button-primary" data-action="start-language-module" data-module="${esc(nextModule.id)}" data-mode="${state.languageMode}">${languageModuleComplete(nextModule)?"Herhalen":"Start les"} <span>→</span></button></article>`:'<div class="language-empty">Voeg je eerste woord toe aan je leerpad en OMNIA helpt je daarmee te oefenen.</div>'}</section>`;
}
function languageModules() {
  if (state.targetLanguage !== "es") return [{ id: "personal-vocabulary", label: "EIGEN LEERPAD", title: "Jouw woorden, jouw wereld", description: "Bouw een persoonlijke woordenlijst en oefen met kaarten, typen en luisteren.", ids: state.languageWords.filter((word)=>word.languageCode===state.targetLanguage).map((word)=>word.id) }];
  return window.OMNIA_LANGUAGE_CONTENT?.es?.curriculum?.find((level)=>level.id===state.languageLevel)?.modules || [];
}
function languageModulePhrases(module) {
  return languagePhrasePool().filter((phrase)=>module.ids.includes(phrase.id));
}
function languageModuleComplete(module) {
  const phrases = languageModulePhrases(module);
  return phrases.length > 0 && phrases.every((phrase)=>Number(phraseProgress(phrase).attempts) > 0);
}
function nextLanguageModule() {
  const modules = languageModules();
  return modules.find((module)=>!languageModuleComplete(module)) || modules[0];
}
function spanishCurriculumLevels() {
  return window.OMNIA_LANGUAGE_CONTENT?.es?.curriculum || [];
}
function languageLevelPhrases(levelId) {
  const moduleIds = spanishCurriculumLevels().find((level)=>level.id===levelId)?.modules.flatMap((module)=>module.ids) || [];
  return languagePhrasePool("es").filter((phrase)=>moduleIds.includes(phrase.id));
}
function languageLevelProgress(levelId) {
  const phrases = languageLevelPhrases(levelId);
  const learned = phrases.filter((phrase)=>Number(state.languageProgress[`es:${phrase.id}`]?.correct)>=3).length;
  const skills = new Set(phrases.flatMap((phrase)=>Object.entries(state.languageProgress[`es:${phrase.id}`]?.modes||{})
    .filter(([,count])=>Number(count)>0)
    .map(([mode])=>({read:"lezen",listen:"luisteren",visual:"kijken",speak:"spreken",type:"schrijven",build:"schrijven"}[mode]))
    .filter(Boolean)));
  return { learned, total: phrases.length, percent: phrases.length ? Math.round(learned / phrases.length * 100) : 0, skillCount: skills.size };
}
function languageLevelComplete(levelId) {
  const progress=languageLevelProgress(levelId);
  return progress.total>0&&progress.learned/progress.total>=.75&&progress.skillCount>=3;
}
function startLanguagePlacement() {
  const questions = currentLanguageContent()?.placementQuestions || [];
  if (!questions.length) {
    toast("Voor deze taal is nog geen niveautoets beschikbaar.");
    return;
  }
  placementSession = null;
  setView("placement");
}
function beginLanguagePlacement() {
  const questions=currentLanguageContent()?.placementQuestions||[];
  if (!questions.length) {
    toast("Voor deze taal is nog geen niveautoets beschikbaar.");
    return;
  }
  placementSession={questions,index:0,answers:[]};
  render();
}
function finishLanguagePlacement() {
  if (!placementSession) return;
  const levels = spanishCurriculumLevels();
  const scores = Object.fromEntries(levels.map((level)=>[level.id,0]));
  placementSession.questions.forEach((question,index)=>{
    if (placementSession.answers[index] === question.answer) scores[question.level] = (scores[question.level]||0)+1;
  });
  let placedIndex = 0;
  for (let index=0; index<levels.length; index++) {
    if ((scores[levels[index].id]||0) >= 2) placedIndex = index;
    else break;
  }
  const level = levels[placedIndex]?.id || "A0";
  state.languagePlacement = { level, scores, total: placementSession.questions.length, date: localDateKey() };
  state.languageLevel = level;
  placementSession = null;
  save();
  render();
}
function highestUnlockedLanguageLevel() {
  const levels = spanishCurriculumLevels();
  const placementIndex = levels.findIndex((level)=>level.id===state.languagePlacement?.level);
  let unlocked = Math.max(0,placementIndex);
  for (let index=0; index<levels.length-1; index++) {
    const progress = languageLevelProgress(levels[index].id);
    if (progress.total && progress.learned / progress.total >= .75 && progress.skillCount >= 3) unlocked = index + 1;
    else break;
  }
  return unlocked;
}
function unlockLanguageLevelIfReady(previousUnlocked) {
  const unlocked = highestUnlockedLanguageLevel();
  if (unlocked > previousUnlocked) {
    state.languageLevel = spanishCurriculumLevels()[unlocked].id;
    toast(`${state.languageLevel} ontgrendeld · Je kunt verder met je volgende leerdoelen.`);
  }
}
function languageCatalog() {
  const query = languageFilter.trim().toLowerCase();
  const allLanguages = [...(window.OMNIA_LANGUAGES || []), ...state.customLanguages];
  const languages = allLanguages.filter((language)=>!query||`${language.name} ${language.nativeName} ${language.code}`.toLowerCase().includes(query));
  const active = languageByCode();
  return `${heading("TAALUNIVERSUM · " + allLanguages.length + " TALEN", "Welke taal wil je leren?", "Van een eerste reiszin tot vloeiend spreken: kies een taal en maak een leerpad dat bij jouw leven past.", '<button class="button button-secondary" data-view="dashboard">← Terug naar vandaag</button>')}<section class="language-picker-hero"><div><span class="eyebrow">JOUW HUIDIGE LEERPAD</span><h2>${esc(active?.nativeName||"Kies een taal")} <span>${esc(active?.name||"")}</span></h2><p>Je voortgang en woordenschat worden per taal apart bijgehouden. Je kunt meerdere talen naast elkaar leren.</p></div><button class="button button-primary" data-view="course">Open deze taal <span>→</span></button></section><div class="language-catalog-toolbar"><label class="inline-search"><span>⌕</span><input id="language-filter" value="${esc(languageFilter)}" placeholder="Zoek op Nederlandse naam, eigen naam of code..." /><kbd>/</kbd></label><span>${languages.length} van ${allLanguages.length} talen gevonden</span></div><div class="language-catalog-grid">${languages.map((language)=>{const isCurrent=language.code===state.targetLanguage,learned=learnedPhraseCount(language.code),hasContent=Boolean(window.OMNIA_LANGUAGE_CONTENT?.[language.code]);return `<button class="language-choice ${isCurrent?"current":""}" data-language-code="${esc(language.code)}"><span class="language-choice-code">${esc(language.code.toUpperCase())}</span><span class="language-choice-name"><b>${esc(language.name)}</b><small>${esc(language.nativeName)} · ${esc(language.code)}</small></span><span class="language-choice-progress">${learned?`${learned} onthouden`:hasContent?"STARTERPAD":"Eigen leerpad"}</span><span class="language-choice-arrow">${isCurrent?"✓":"→"}</span></button>`}).join("")||'<div class="language-empty">Geen taal gevonden. Probeer de Nederlandse naam, de eigen schrijfwijze of een taalcode.</div>'}</div><form id="custom-language-form" class="custom-language-form"><div><span class="eyebrow">STAAT JOUW TAAL ER NIET TUSSEN?</span><b>Voeg zelf een taal toe</b><small>Ook dialecten, gebarentalen en talen met een ander schrift.</small></div><label>Naam van de taal<input name="name" placeholder="Bijv. Limburgs of Nederlandse Gebarentaal" required maxlength="80" /></label><label>Naam in de eigen taal<input name="nativeName" placeholder="Optioneel" maxlength="80" /></label><button class="button button-secondary">Toevoegen <span>＋</span></button></form><p class="content-note">De catalogus bevat ISO 639-1-talen en door jou toegevoegde talen. Een persoonlijke woordenlijst en oefenruimte zijn voor elke taal beschikbaar; voorbeeldlessen worden zorgvuldig taal voor taal uitgebreid.</p>`;
}
function placementPage() {
  if (!placementSession) {
    const placement=state.languagePlacement;
    return `${heading("STARTTOETS · SPAANS", "Ontdek waar je kunt beginnen", "Beantwoord korte vragen van beginner tot gevorderd. Je krijgt een praktisch startpunt, geen officieel CEFR-certificaat.", '<button class="button button-secondary" data-view="course">← Terug naar leerpad</button>')}<section class="placement-intro"><span class="placement-mark">A0 → C2</span><h2>${placement?`Je huidige startniveau is ${esc(placement.level)}`:"Nog geen startniveau bepaald"}</h2><p>De toets bevat 21 meerkeuzevragen over woordenschat en grammatica. Je kunt hem op elk moment opnieuw doen. Voor een betrouwbare CEFR-beoordeling zijn ook luisteren, spreken, lezen en schrijven nodig.</p>${placement?`<div class="placement-result-note">Laatst gedaan op ${esc(placement.date)} · gebruik de toets als indicatie, niet als examenresultaat.</div>`:""}<button class="button button-primary" data-action="start-language-placement">${placement?"Doe de toets opnieuw":"Begin de starttoets"} <span>→</span></button></section>`;
  }
  const question=placementSession.questions[placementSession.index];
  const selected=placementSession.answers[placementSession.index];
  return `${heading("STARTTOETS · SPAANS", "Wat betekent deze zin?", "Kies het beste antwoord. De vragen worden geleidelijk moeilijker.", '<button class="button button-secondary" data-action="cancel-language-placement">Stop toets</button>')}<section class="placement-test-card"><div class="placement-progress"><span>VRAAG ${placementSession.index+1} / ${placementSession.questions.length}</span><span>${esc(question.level)}-niveau</span></div><div class="progress-bar"><i style="width:${Math.round((placementSession.index+1)/placementSession.questions.length*100)}%"></i></div><h2>${esc(question.prompt)}</h2><div class="placement-choices">${question.choices.map((choice,index)=>`<button class="placement-choice ${selected===index?"selected":""}" data-action="answer-language-placement" data-answer="${index}" aria-pressed="${selected===index}"><span>${String.fromCharCode(65+index)}</span>${esc(choice)}</button>`).join("")}</div><button class="button button-primary" data-action="next-language-placement" ${selected===undefined?"disabled":""}>${placementSession.index===placementSession.questions.length-1?"Bekijk mijn startniveau":"Volgende vraag"} <span>→</span></button></section>`;
}
function coursePage() {
  const language = languageByCode();
  const content = currentLanguageContent();
  const pool = languagePhrasePool();
  const modules = languageModules();
  const learned = learnedPhraseCount();
  const options = ["read","listen","visual","speak","type","build","choice","cards"];
  const modeNames = { read:["Lezen","Begrijp Spaanse zinnen in context","Aa"], listen:["Luisteren","Herken klanken en betekenis","♫"], visual:["Kijken","Lees een visuele situatie","◉"], speak:["Spreken","Zeg het hardop en krijg feedback","◌"], type:["Schrijven","Vertaal zelf, zonder hints","⌨"], build:["Zin bouwen","Zet woorden in de juiste volgorde","⌁"], choice:["Woordenschat","Haal de juiste vertaling op","？"], cards:["Flitskaarten","Haal woorden actief terug","▧"] };
  const canListen = "speechSynthesis" in window && Boolean(languageSpeechLocale());
  const canSpeak = Boolean((window.SpeechRecognition || window.webkitSpeechRecognition) && languageSpeechLocale());
  const modeCards = options.map((mode)=>{const [title,description,glyph]=modeNames[mode],disabled=(mode==="listen"&&!canListen)||(mode==="speak"&&!canSpeak);return `<button class="language-mode-card ${state.languageMode===mode?"selected":""}" data-action="set-language-mode" data-mode="${mode}" ${disabled?"disabled":""}><span>${glyph}</span><b>${title}</b><small>${disabled?"Niet beschikbaar in deze browser":description}</small>${state.languageMode===mode?'<i>✓</i>':""}</button>`}).join("");
  const curriculum = state.targetLanguage==="es" ? spanishCurriculumLevels() : [];
  const unlockedIndex = state.targetLanguage==="es" ? highestUnlockedLanguageLevel() : 0;
  const currentLevel=curriculum.find((level)=>level.id===state.languageLevel);
  const levelProgress=currentLevel?languageLevelProgress(currentLevel.id):{learned:0,total:pool.length,percent:0};
  const nextModule=nextLanguageModule();
  const nextModuleIndex=nextModule?modules.indexOf(nextModule):-1;
  const completedLessons=modules.filter(languageModuleComplete).length;
  const levelRail = curriculum.length ? `<nav class="simple-level-map" aria-label="Taalniveaus">${curriculum.map((level,index)=>{const locked=index>unlockedIndex,complete=languageLevelComplete(level.id);return `<button class="simple-level-step ${level.id===state.languageLevel?"active":""} ${complete?"complete":""}" data-action="select-language-level" data-level="${level.id}" ${locked?"disabled":""} aria-current="${level.id===state.languageLevel?"step":"false"}"><span>${complete?"✓":level.id}</span><small>${esc(level.id)}</small></button>`}).join("")}</nav>` : "";
  const pathLessons=modules.map((module,index)=>{
    const phrases=languageModulePhrases(module);
    const complete=languageModuleComplete(module);
    const locked=nextModuleIndex>=0&&index>nextModuleIndex;
    const active=!complete&&!locked;
    const mastered=phrases.filter(phraseIsLearned).length;
    const status=complete?"Voltooid":locked?"Eerst vorige les":active?"Volgende les":"Klaar om te herhalen";
    const grammarNotes=module.grammarNotes||[];
    const skillLabels={read:"Lezen",listen:"Luisteren",speak:"Spreken",write:"Schrijven"};
    const lessonDetails=`<details class="path-lesson-details"><summary>Lesmateriaal · grammatica, ${phrases.length} leeritems en vier vaardigheden</summary><section><b>Grammatica</b><p>${esc(module.grammar||"Woordenschat en zinsbouw in context.")}</p></section>${grammarNotes.map((note)=>`<section><b>${esc(note.title)}</b><p>${esc(note.text)}</p><small>${esc(note.examples)}</small></section>`).join("")}<section><b>Leestekst · ${esc(module.title)}</b><p class="lesson-reading">${esc(module.reading||"Lees de voorbeeldzinnen en let op de grammaticale vormen in context.")}</p></section><section class="lesson-skills"><b>Oefen alle vier vaardigheden</b>${Object.entries(module.skillTasks||{}).map(([skill,task])=>`<div><strong>${esc(skillLabels[skill]||skill)}</strong><p>${esc(task)}</p></div>`).join("")}</section><section><b>Woorden en voorbeeldzinnen</b><ul>${phrases.map((phrase)=>`<li><span>${esc(phrase.nl)}</span><b>${esc(phrase.target)}</b></li>`).join("")}</ul></section></details>`;
    return `<article class="path-lesson ${complete?"complete":""} ${active?"current":""} ${locked?"locked":""}"><span class="path-lesson-marker">${complete?"✓":String(index+1).padStart(2,"0")}</span><div class="path-lesson-copy"><small>${esc(module.level||state.languageLevel)} · ${status}</small><b>${esc(module.title)}</b><span>${esc(module.description)}</span><div class="path-lesson-progress"><i style="width:${phrases.length?Math.round(mastered/phrases.length*100):0}%"></i></div><span>${phrases.length?`${mastered} van ${phrases.length} leeritems onthouden`:"Voeg eerst woorden toe aan je woordenlijst."}</span>${lessonDetails}</div><button class="button ${active?"button-primary":"button-secondary"}" data-action="start-language-module" data-module="${esc(module.id)}" data-mode="${esc(state.languageMode)}" ${locked||!phrases.length?"disabled":""}>${complete?"Opnieuw oefenen":active?"Start les":"Herhalen"} <span>→</span></button></article>`;
  }).join("");
  const nextAction=nextModule&&pool.length
    ? `<button class="button button-primary" data-action="start-language-module" data-module="${esc(nextModule.id)}" data-mode="${esc(state.languageMode)}">${languageModuleComplete(nextModule)?"Oefen deze les opnieuw":"Start les"} <span>→</span></button>`
    : '<button class="button button-primary" data-action="focus-add-word">＋ Voeg je eerste woord toe</button>';
  return `${heading("JOUW LEERPAD", `${esc(language?.name||"Taal leren")} in kleine stappen`, "Volg de route van boven naar beneden. Je hoeft alleen de volgende les te doen.", `<button class="button button-secondary" data-action="start-language-placement">Doe de starttoets</button><button class="button button-secondary" data-view="explore">← Kies een andere taal</button>`)}<section class="simple-course-hero"><div><span class="eyebrow">${esc(language?.nativeName||"")} · ${esc(state.languageLevel)} · ${state.languagePlacement?"STARTNIVEAU":"VANAF NUL"}</span><h2>${currentLevel?esc(currentLevel.title):"Jouw persoonlijke leerpad"}</h2><p>${currentLevel?esc(currentLevel.subtitle):"Voeg je eigen woorden toe en begin met oefenen."}</p><div class="simple-course-progress"><span>${completedLessons} van ${modules.length} lessen gedaan</span><span>${levelProgress.percent}% van dit niveau onthouden</span></div><div class="progress-bar"><i style="width:${levelProgress.percent}%"></i></div></div><div class="simple-course-next"><small>JOUW VOLGENDE STAP</small><b>${esc(nextModule?.title||"Klaar voor je eerste woord?")}</b>${nextAction}</div></section>${levelRail}
  ${currentLevel?`<section class="simple-path-section"><div class="simple-path-heading"><div><span class="eyebrow">JOUW ROUTE · ${esc(state.languageLevel)}</span><h2>Een les tegelijk</h2></div><span>${completedLessons} / ${modules.length}</span></div><div class="simple-path-list">${pathLessons}</div><p class="simple-path-note">Een les is klaar zodra je alle leeritems een keer hebt geoefend. Je blijft ze daarna herhalen tot je ze echt kent.</p></section>`:`<section class="language-path-empty"><span class="eyebrow">BEGIN MET JOUW EIGEN WOORDEN</span><h2>Maak je eerste les.</h2><p>Voeg een woord of zin toe. Je kunt daarna direct oefenen met lezen, luisteren, schrijven en herhalen.</p><button class="button button-primary" data-action="focus-add-word">＋ Voeg je eerste woord toe</button></section>`}
  <details class="path-more-options"><summary>Meer opties <span>Oefenvormen, doelen en eigen woorden</span></summary><div class="path-options-content"><section class="language-practice-section"><div class="section-heading"><div><div class="eyebrow">OEFEN OP JOUW MANIER</div><h2>Kies een oefenvorm</h2></div><span class="filter-pill">Je kunt altijd wisselen</span></div><div class="language-mode-grid">${modeCards}</div></section><section class="language-settings-row"><label>Mijn doel<select id="language-goal"><option value="travel" ${state.languageGoal==="travel"?"selected":""}>Reizen & vakantie</option><option value="work" ${state.languageGoal==="work"?"selected":""}>Werk & studie</option><option value="culture" ${state.languageGoal==="culture"?"selected":""}>Vrienden & cultuur</option><option value="exam" ${state.languageGoal==="exam"?"selected":""}>Een examen halen</option><option value="personal" ${state.languageGoal==="personal"?"selected":""}>Voor mezelf</option></select></label><label>Dagelijks doel<select id="language-daily-goal"><option value="15" ${Number(state.goalMinutes)===15?"selected":""}>15 minuten</option><option value="30" ${Number(state.goalMinutes)===30?"selected":""}>30 minuten</option><option value="45" ${Number(state.goalMinutes)===45?"selected":""}>45 minuten</option><option value="60" ${Number(state.goalMinutes)===60?"selected":""}>60 minuten</option></select></label><span class="language-settings-saved">✓ Automatisch opgeslagen</span></section><section class="language-add-section" id="add-language-word"><div class="section-heading"><div><div class="eyebrow">EIGEN WOORDEN</div><h2>Voeg een woord of zin toe</h2></div><span class="filter-pill">${state.languageWords.filter((word)=>word.languageCode===state.targetLanguage).length} eigen zinnen</span></div><form id="language-word-form" class="language-word-form"><label>In het Nederlands<input name="source" placeholder="Bijv. Waar is het station?" required maxlength="120" /></label><label>In ${esc(language?.name||"de taal die je leert")}<input name="target" placeholder="Vertaling of zin" required maxlength="120" /></label><label>Uitspraak <span>(optioneel)</span><input name="sound" placeholder="Fonetische hint" maxlength="80" /></label><button class="button button-primary">Toevoegen <span>＋</span></button></form></section></div></details>`;
}
function languageSessionPage() {
  if (!languageSession) return `${heading("TAALSESSIE","Klaar om te oefenen?","Kies een missie uit je leerpad om te beginnen.",'<button class="button button-primary" data-view="course">Open mijn leerpad →</button>')}`;
  const phrase = languageSession.items[languageSession.index];
  const total = languageSession.items.length;
  const complete = !phrase;
  const language = languageByCode();
  const completionId=`language:${state.targetLanguage}:${localDateKey()}:${languageSession.mode}:${languageSession.review?"review":"lesson"}`;
  const rewardLabel=state.completedActivities.includes(completionId)?"Dagbonus al verdiend":"+15 XP";
  if (complete) return `${heading("MISSIE VOLTOOID", "Lekker bezig!", "Elke poging maakt je taalgevoel sterker. Wat je nog lastig vindt, komt binnenkort terug.",'<button class="button button-secondary" data-view="course">Bekijk leerpad</button>')}<section class="language-session-complete"><div class="session-confetti">✦</div><span class="eyebrow">SESSIERESULTAAT</span><h2>${languageSession.correct} van ${total} goed</h2><p>${Math.round(languageSession.correct/total*100)}% goed · ${languageSession.mode==="listen"?"Luistervaardigheid geoefend":languageSession.mode==="build"?"Zinnen gebouwd":languageSession.mode==="cards"?"Woorden actief teruggehaald":"Nieuwe leeritems geoefend"}.</p><div class="session-result-bar"><i style="width:${Math.round(languageSession.correct/total*100)}%"></i></div><div class="session-result-stats"><span>${rewardLabel}</span><span>${total} leeritems gezien</span><span>${learnedPhraseCount()} leeritems onthouden</span></div><button class="button button-primary" data-action="finish-language-session">Bewaar mijn voortgang <span>→</span></button></section>`;
  const isListen = languageSession.mode === "listen";
  const isRead = languageSession.mode === "read";
  const isVisual = languageSession.mode === "visual";
  const isSpeak = languageSession.mode === "speak";
  const isBuild = languageSession.mode === "build";
  const isType = languageSession.mode === "type";
  const isCard = languageSession.mode === "cards";
  const canSpeak = "speechSynthesis" in window && Boolean(languageSpeechLocale());
  const canSpeakBack = Boolean((window.SpeechRecognition || window.webkitSpeechRecognition) && languageSpeechLocale());
  let choices = [];
  if (!isCard && !isBuild && !isType && !isSpeak) {
    choices = shuffled([phrase, ...languageSession.items.filter((item)=>item.id!==phrase.id)]).slice(0,4);
    if (!choices.includes(phrase)) choices[0] = phrase;
    choices = shuffled(choices);
  }
  if (isBuild && !sentenceTiles.length && !languageSession.answered) sentenceTiles = shuffled(phrase.target.trim().split(/\s+/).map((word,index)=>({word,index})));
  const displayPrompt = isListen ? `<div class="language-listen-prompt"><button class="listen-play" data-action="speak-language-phrase" aria-label="Luister naar de zin">♫</button><b>Wat hoor je?</b><small>Luister naar de klanken en kies de Nederlandse betekenis.</small><button class="text-link" data-action="speak-language-phrase">Luister opnieuw ↻</button></div>` :
    isRead ? `<span class="eyebrow">LEES EN BEGRIJP</span><h2 class="target-language-text">${esc(phrase.target)}</h2><p class="language-session-hint">Wat betekent deze zin in deze situatie?</p>` :
    isVisual ? `<div class="visual-language-scene" role="img" aria-label="Illustratie: ${esc(phrase.visual||"een alledaagse situatie")}"><span class="visual-scene-icons">${esc(phrase.visual||"🗣️ 💬")}</span><b>Bekijk de situatie</b><small>Welke Spaanse zin past hierbij?</small></div>` :
    `<span class="eyebrow">${isBuild?"BOUW DE ZIN":isSpeak?"ZEG HET IN HET SPAANS":isType?"SCHRIJF ZELF":"VERTAAL NAAR HET "+language?.name?.toUpperCase()}</span><h2>${esc(phrase.nl)}</h2><p class="language-session-hint">${isBuild?"Tik de woorden aan in de juiste volgorde.":isSpeak?"Zeg de Spaanse vertaling hardop.":isType?"Schrijf de vertaling uit je hoofd.":"Welke zin past hierbij?"}</p>`;
  const interaction = isCard ? `<div class="language-answer-card ${languageSession.answered?"revealed":""}"><span class="eyebrow">${languageSession.answered?"ANTWOORD":"ZEG HET EERST UIT JE HOOFD"}</span>${languageSession.answered?`<b>${esc(phrase.target)}</b><small>${esc(phrase.sound||"")}</small>${canSpeak?'<button class="text-link" data-action="speak-language-phrase">♫ Luister naar de uitspraak</button>':'<small>Geen browserstem beschikbaar</small>'}`:'<button class="button button-secondary" data-action="reveal-language-answer">Toon antwoord <span>→</span></button>'}</div>${languageSession.answered?`<div class="language-answer-actions"><button class="button button-secondary" data-action="rate-language-card" data-known="false">↻ Nog oefenen</button><button class="button button-primary" data-action="rate-language-card" data-known="true">✓ Ik wist het</button></div>`:""}` :
    isBuild ? `<div class="sentence-builder"><div class="sentence-dropzone ${languageSession.answered?"locked":""}">${sentenceBuild.map((index)=>`<button data-action="remove-language-tile" data-tile="${index}">${esc(phrase.target.trim().split(/\s+/)[index])} ×</button>`).join("")||'<span>Jouw zin verschijnt hier…</span>'}</div><div class="sentence-tiles">${sentenceTiles.map(({word,index})=>sentenceBuild.includes(index)?"":`<button data-action="select-language-tile" data-tile="${index}" ${languageSession.answered?"disabled":""}>${esc(word)}</button>`).join("")}</div><button class="button button-primary" data-action="check-language-build" ${languageSession.answered?"disabled":""}>Controleer zin <span>→</span></button></div>` :
    isType ? `<form class="language-type-answer" id="language-answer-form"><label for="language-answer">Jouw antwoord</label><div><input id="language-answer" name="answer" autocomplete="off" placeholder="Typ de Spaanse vertaling..." ${languageSession.answered?"disabled":""} /><button class="button button-primary" ${languageSession.answered?"disabled":""}>Controleer <span>→</span></button></div></form>` :
    isSpeak ? `<div class="language-speaking-task">${canSpeakBack?`<button class="listen-play" data-action="record-language-pronunciation" aria-label="Start spraakherkenning">◉</button><b>${languageSession.answered?(languageSession.feedback?"Goed verstaan!":"Probeer het nog eens"):"Tik om je antwoord uit te spreken"}</b><small>${languageSession.answered?esc(phrase.target):"Je browser vergelijkt je uitspraak met de voorbeeldzin."}</small>${languageSession.answered?'<button class="text-link" data-action="next-language-phrase">Volgende zin →</button>':""}`:`<p>Spraakherkenning is niet beschikbaar. Typ je antwoord in plaats daarvan.</p><form class="language-type-answer" id="language-answer-form"><label for="language-answer">Jouw antwoord</label><div><input id="language-answer" name="answer" autocomplete="off" placeholder="Typ de Spaanse vertaling..." /><button class="button button-primary">Controleer <span>→</span></button></div></form>`}</div>` :
    `<div class="language-answer-options">${choices.map((option)=>{const useDutch=isListen||isRead||isVisual;const text=useDutch?option.nl:option.target;const right=useDutch?option.nl===phrase.nl:option.target===phrase.target;const chosen=languageSession.feedback!==null&&right;const wrong=languageSession.feedback===false&&languageSession.chosen===text;return `<button class="language-answer-option ${chosen?"correct":""} ${wrong?"incorrect":""}" data-action="answer-language-choice" data-answer="${esc(text)}" data-correct="${right}" ${languageSession.answered?"disabled":""}><span>${esc(text)}</span><i>${chosen?"✓":wrong?"×":""}</i></button>`}).join("")}</div>`;
  const feedback = languageSession.answered ? `<div class="language-feedback ${languageSession.feedback?"success":"try-again"}"><b>${languageSession.feedback?"Goed gedaan!":"Nog niet helemaal."}</b><span>${languageSession.feedback?esc(phrase.target):`Het juiste antwoord is: ${esc(isListen?phrase.nl:phrase.target)}`}</span><button class="button button-primary" data-action="next-language-phrase">${languageSession.index===total-1?"Bekijk resultaat":"Volgende item"} <span>→</span></button></div>` : "";
  const micSupported = Boolean((window.SpeechRecognition || window.webkitSpeechRecognition) && languageSpeechLocale());
  const modeLabel={read:"Begrijpend lezen",listen:"Luistervaardigheid",visual:"Kijkvaardigheid",speak:"Spreekvaardigheid",type:"Schrijfvaardigheid",build:"Zinsbouw",choice:"Woordenschat ophalen",cards:"Actief herinneren"}[languageSession.mode]||"Korte oefening";
  return `<div class="language-session-top"><button class="text-link" data-action="exit-language-session">← Stop sessie</button><span>${esc(language?.nativeName||"")} · ${esc(state.languageLevel)} ${languageSession.review?"· HERHALEN":"· MISSIE"}</span>${canSpeak?'<button class="text-link" data-action="speak-language-phrase" aria-label="Luister naar uitspraak">♫ <span>Luister</span></button>':'<span class="speech-unavailable">Geen browserstem</span>'}</div><div class="language-session-wrap"><div class="language-session-progress"><span>ITEM ${languageSession.index+1} / ${total}</span><i><b style="width:${Math.round(languageSession.index/total*100)}%"></b></i><span>✦ ${Number(state.languageXP)||0} XP</span></div><section class="language-exercise-card"><div class="language-exercise-context"><span class="exercise-spark">✳</span><span><b>${esc(languageSession.review?"Herhaling met tussenpozen":modeLabel)}</b><small>${esc(language?.name||"Taal")} · ${esc(state.languageLevel)}</small></span><span class="exercise-points">+15 XP</span></div><div class="language-question">${displayPrompt}</div>${isCard||isListen||isBuild||isVisual||isRead||isSpeak?"":`<div class="language-sound-row">${canSpeak?`<button data-action="speak-language-phrase">♫ <span>Hoor de uitspraak</span></button>`:""}${micSupported?`<button data-action="record-language-pronunciation">◉ <span>Spreek na</span></button>`:""}<span>${esc(phrase.sound||(!canSpeak?"Geen browserstem beschikbaar":""))}</span></div>`}${interaction}${feedback}</section><p class="language-session-footnote">Probeer eerst zelf te herinneren. Daarna krijg je feedback en komt lastig materiaal eerder terug.</p></div>`;
}
function practice() {
  const pool = languagePhrasePool();
  const dueCount = pool.filter(phraseDue).length;
  const learned = pool.filter(phraseIsLearned);
  const sample = learned.slice(0,5).map((phrase)=>`<span class="review-word-chip">${esc(phrase.target)}</span>`).join("");
  const language=languageByCode();
  const canListen="speechSynthesis" in window&&Boolean(languageSpeechLocale());
  const canSpeak=Boolean((window.SpeechRecognition||window.webkitSpeechRecognition)&&languageSpeechLocale());
  return `${heading("OEFENEN · SLIM HERHALEN","Tijd om je geheugen te trainen",`Je ${esc(language?.name||"taal")} blijft beter hangen als je woorden actief ophaalt en later opnieuw tegenkomt.`, '<button class="button button-secondary" data-view="course">← Mijn leerpad</button>')}<section class="practice-language-hero"><div><span class="eyebrow">SLIM HERHALEN · ACTIEF OPHALEN</span><h2>${dueCount?`${countLabel(dueCount,"leeritem","leeritems")} ${dueCount===1?"is":"zijn"} klaar voor herhaling.`:"Je bent helemaal bij."}</h2><p>${dueCount?"Bekijk de Nederlandse hint, probeer de vertaling te herinneren en controleer daarna. Lastige leeritems komen eerder terug.":"Leer iets nieuws in je leerpad. Nieuwe woorden komen hier automatisch terug op het moment dat je ze bijna vergeet."}</p><button class="button button-primary" data-action="${dueCount?"start-language-review":"start-language-session"}" data-mode="${canListen?"listen":"cards"}">${dueCount?"Start herhaling":"Start een nieuwe oefensessie"} <span>→</span></button></div><div class="practice-memory-orbit"><span>${dueCount}</span><small>NU HERHALEN</small><i></i><b></b></div></section><div class="language-practice-tools"><article class="language-panel"><div class="eyebrow">KIES EEN TRAINING</div><h2>Verschillende spieren, één taal.</h2><div class="language-practice-tool-list"><button data-action="start-language-review" data-mode="cards"><span>▧</span><b>Flitskaarten</b><small>Actief ophalen uit je geheugen</small><i>→</i></button><button data-action="start-language-session" data-mode="read"><span>Aa</span><b>Lezen</b><small>Begrijp korte zinnen in context</small><i>→</i></button><button data-action="start-language-session" data-mode="listen"><span>♫</span><b>Luisteren</b><small>${canListen?"Hoor zinnen met de browserstem":"Typen blijft beschikbaar als audio ontbreekt"}</small><i>→</i></button><button data-action="start-language-session" data-mode="visual"><span>◉</span><b>Kijken</b><small>Lees een visuele scène en kies passend taalgebruik</small><i>→</i></button><button data-action="start-language-session" data-mode="speak"><span>◌</span><b>Spreken</b><small>${canSpeak?"Spreek na met browserherkenning":"Gebruik typen als spraakherkenning ontbreekt"}</small><i>→</i></button><button data-action="start-language-session" data-mode="build"><span>⌁</span><b>Zinnen bouwen</b><small>Oefen woordvolgorde in context</small><i>→</i></button><button data-action="start-language-session" data-mode="type"><span>⌨</span><b>Schrijven</b><small>Vertaal zonder meerkeuzehulp</small><i>→</i></button></div></article><article class="language-panel review-memory-list"><div class="eyebrow">DIT ZIT AL IN JE GEHEUGEN</div><h2>${learned.length} leeritems stevig geoefend</h2>${sample?`<div class="review-word-list">${sample}</div>`:'<p>Na drie goede herinneringen krijgt een leeritem hier de status “onthouden”. Er is nog geen voorkennis nodig.</p>'}<button class="text-link" data-view="skills">Bekijk je voortgang →</button></article></div>`;
}
function skills() {
  const language=languageByCode();
  const pool=languagePhrasePool();
  const learned=pool.filter(phraseIsLearned);
  const practiced=pool.filter((phrase)=>Number(phraseProgress(phrase).attempts)>0);
  const due=pool.filter(phraseDue);
  const masteredPercent=pool.length?Math.round(learned.length/pool.length*100):0;
  const monthBars=[8,18,14,32,28,48,42,62,54,76,68,92].map((height,index)=>`<i class="${index<Math.min(12,Number(state.languageActivities)||0)?"active":""}" style="height:${height}%"></i>`).join("");
  return `${heading("JOUW ONTWIKKELING","Mijn taalvoortgang",`Kijk wat je al kunt terughalen in ${esc(language?.name||"je nieuwe taal")} — en wat klaarstaat voor wat extra aandacht.`, '<button class="button button-primary" data-view="course">Verder leren <span>→</span></button>')}<section class="language-progress-hero"><div><span class="eyebrow">${esc(language?.nativeName||"")} · ${esc(state.languageLevel)}</span><h2>Een taal groeit<br/><em>item voor item.</em></h2><p>Je voortgang laat zien wat je geoefend hebt. Geen paginaweergaven, maar echte herinneringen en antwoorden.</p><div class="language-progress-meta"><span>✦ ${Number(state.languageXP)||0} XP verdiend</span><span>🔥 ${Number(state.languageStreak)||0} dagen geleerd</span><span>◷ ${Number(state.studyMinutes)||0} min geleerd</span></div></div><div class="language-progress-ring" style="--language-progress:${masteredPercent*3.6}deg"><div><b>${learned.length}</b><small>onthouden</small></div></div></section><section class="language-progress-stats"><article><small>LEERITEMS ONTHOUDEN</small><b>${learned.length}</b><span>3 keer correct teruggehaald</span></article><article><small>OOIT GEOEFEND</small><b>${practiced.length}</b><span>van ${pool.length} leeritems in je woordenlijst</span></article><article><small>KLAAR VOOR HERHALING</small><b>${due.length}</b><span>Komt terug op het juiste moment</span></article><article><small>LEERACTIVITEITEN</small><b>${Number(state.languageActivities)||0}</b><span>Voltooide sessies</span></article></section><div class="language-progress-grid"><article class="language-panel"><div class="section-heading compact"><div><div class="eyebrow">JE LEERACTIVITEIT</div><h2>Blijf in beweging</h2></div><span class="filter-pill">Afgelopen sessies</span></div><div class="language-activity-chart">${monthBars}</div><div class="language-chart-labels"><span>eerste sessie</span><span>nu</span></div><p>Elke voltooide sessie bouwt verder aan je persoonlijke leerhistorie.</p></article><article class="language-panel"><div class="eyebrow">JOUW VOLGENDE STAP</div><h2>${learned.length?`${due.length} leeritems opnieuw ophalen`:"Begin met je eerste leeritems"}</h2><p>${learned.length?"Korte herhaalmomenten helpen woorden langer in je actieve geheugen te houden.":"Kies een missie en oefen in context. Je start op niveau nul; er is niets dat je eerst moet weten."}</p><button class="text-link" data-action="${learned.length?"start-language-review":"start-language-module"}" data-mode="listen" data-module="first-steps">${learned.length?"Open herhaling →":"Open eerste missie →"}</button></article></div><section class="language-words-progress"><div class="section-heading"><div><div class="eyebrow">LEERITEMS DIE JE AL HEBT GEBRUIKT</div><h2>Je persoonlijke woordenschat</h2></div><span class="filter-pill">${pool.length} leeritems</span></div>${pool.length?`<div class="language-progress-word-grid">${pool.map((phrase)=>{const record=phraseProgress(phrase);return `<article><span class="language-word-state ${phraseIsLearned(phrase)?"known":record.attempts?"learning":"new"}">${phraseIsLearned(phrase)?"✓":record.attempts?"↻":"·"}</span><div><b>${esc(phrase.target)}</b><small>${esc(phrase.nl)}</small></div><span>${phraseIsLearned(phrase)?"Onthouden":record.attempts?`${record.correct||0} keer goed`:"Nieuw"}</span></article>`}).join("")}</div>`:'<div class="language-empty">Je woordenlijst is nog leeg. Kies een taal en voeg woorden toe die voor jou belangrijk zijn.</div>'}</section>`;
}
function library() {
  const language=languageByCode();
  const pool=languagePhrasePool();
  const canSpeak = "speechSynthesis" in window && Boolean(languageSpeechLocale());
  return `${heading("JOUW PERSOONLIJKE WOORDENBOEK","Woordenboek",`Alle woorden en zinnen voor ${esc(language?.name||"je taal")} op één plek. Voeg iets nieuws toe of oefen wat je al hebt verzameld.`, '<button class="button button-primary" data-view="course">＋ Woorden toevoegen</button>')}<div class="language-dictionary-toolbar"><label class="inline-search"><span>⌕</span><input id="language-word-filter" placeholder="Zoek in jouw woordenlijst..." /></label><span>${pool.length} ${pool.length===1?"leeritem":"leeritems"} · ${learnedPhraseCount()} onthouden</span></div><div class="language-dictionary-list">${pool.map((phrase)=>{const record=phraseProgress(phrase);return `<article class="language-dictionary-item"><span class="language-dictionary-audio">${canSpeak?`<button data-action="speak-dictionary-phrase" data-id="${esc(phrase.id)}" aria-label="Luister naar ${esc(phrase.target)}">♫</button>`:'<span aria-label="Geen browserstem beschikbaar">—</span>'}</span><div class="language-dictionary-copy"><b>${esc(phrase.target)}</b><span>${esc(phrase.nl)}</span><small>${esc(phrase.sound||language?.nativeName||"")}</small></div><div class="language-dictionary-status"><i class="${phraseIsLearned(phrase)?"known":record.attempts?"learning":"new"}"></i>${phraseIsLearned(phrase)?"Onthouden":record.attempts?"Aan het leren":"Nieuw"}</div><button class="text-link" data-action="practice-one-phrase" data-id="${esc(phrase.id)}">Oefen →</button></article>`}).join("")||'<div class="language-empty">Je woordenlijst is nog leeg. Voeg je eerste eigen woorden toe vanuit je leerpad.</div>'}</div>`;
}
function courseCard(id, category, title, desc, progress, lesson, color, glyph) {
  const curriculum = courseCurricula[id] || [];
  const completed = curriculum.filter((lessonId) => state.completedLessons.includes(lessonId)).length;
  progress = topicProgress(id);
  lesson = curriculum.length ? `${completed} of ${curriculum.length} lessons complete` : "Content coming soon";
  return `<article class="course-card ${color}"><div class="course-card-top"><span class="course-glyph">${glyph}</span><span class="course-category">${category}</span><button class="bookmark-button" data-action="bookmark" data-id="${id}" aria-label="Save topic">♡</button></div><h3>${title}</h3><p>${desc}</p><div class="course-meta"><span>${lesson}</span><b>${progress}%</b></div><div class="progress-bar"><i style="width:${progress}%"></i></div><button class="course-continue" data-action="learn" data-id="${id}">${progress===100 ? "Review course" : progress ? "Continue course" : curriculum.length ? "Start course" : "See availability"} <span>→</span></button></article>`;
}
function legacyExplore() {
  const filter = exploreFilter.trim().toLowerCase();
  const list = categories.map((category) => {
    const categoryMatches = searchMatches(category.name, filter);
    const matchingTopics = category.topics.filter((topic) => categoryMatches || searchMatches(topic, filter));
    return { ...category, matchingTopics };
  }).filter((category) => category.matchingTopics.length);
  const topicCount = catalogItems.length;
  const topicChip = (name) => {
    const alias = catalogAliases[name.toLowerCase()];
    const available = alias && ((courseCurricula[alias] || []).some((id) => lessons[id]) || alias === "europe-countries");
    const label = alias === "europe-countries" ? "Interactive" : available ? "Lessons" : "Planned";
    return `<button class="topic-chip" data-topic-name="${esc(name)}"><span>${esc(name)}</span><small class="${available?"published":""}">${label}</small><i>↗</i></button>`;
  };
  return `${heading("A WORLD OF IDEAS", "Explore the universe", "Follow a thread, find a new connection, or start with a question.", '<button class="button button-secondary" data-action="suggest">＋ Suggest a topic</button>')}
    <div class="explore-toolbar"><label class="inline-search"><span>⌕</span><input id="explore-filter" value="${esc(filter)}" placeholder="Search ${topicCount} subjects..." /><kbd>/</kbd></label><div class="explore-count"><span class="live-dot"></span>${topicCount} subjects <span class="count-divider">·</span>15 domains</div></div>
    <div class="explore-layout"><section class="category-list">${list.map((category) => `<details class="category-item" ${filter?"open":""}><summary><span class="category-number">${category.number}</span><span class="category-name">${esc(category.name)}</span><span class="category-summary">${category.matchingTopics.length} subjects · ${esc(category.matchingTopics.slice(0,4).join(" · "))}${category.matchingTopics.length>4?" · and more":""}</span><span class="category-chevron">⌄</span></summary><div class="category-topics">${category.matchingTopics.map(topicChip).join("")}</div></details>`).join("") || '<div class="empty-state">No subjects found. Try a broader search.</div>'}</section><aside class="explore-aside"><div class="panel aside-panel"><span class="aside-icon">◎</span><div class="eyebrow">YOUR KNOWLEDGE STARTS AT ZERO</div><h3>Choose a subject to begin.</h3><p>Every subject shows whether interactive lessons are available now or still being developed. Your personal progress only grows when you learn and practice.</p><button class="text-link" data-view="skills">Open my knowledge →</button></div><div class="panel aside-panel suggestion-panel"><span class="aside-icon accent">✳</span><div class="eyebrow">A STARTING POINT</div><h3>Try a hands-on course.</h3><p>Learn European flags, then locate the countries on a globe you can rotate.</p><button class="button button-secondary full-button" data-action="open-course" data-id="europe-countries">Explore European flags →</button></div><p class="content-note">Subjects marked Planned are catalog entries, not published lessons yet. Available lessons include sources and progress tracking.</p></aside></div>`;
}
function graphView() {
  const p = selectedTopic || topics[0];
  return `${heading("THE KNOWLEDGE NETWORK", "Knowledge graph", "Every subject is a doorway. Follow the connections to see where they lead.", '<div class="graph-mode"><button class="selected" data-graph-mode="all">All knowledge</button><button data-graph-mode="personal">My universe</button></div>')}
    <div class="graph-toolbar"><label class="graph-search"><span>⌕</span><input id="graph-filter" placeholder="Find a node..." /></label><div class="graph-legend"><span><i class="legend-dot blue"></i>Science</span><span><i class="legend-dot purple"></i>Technology</span><span><i class="legend-dot green"></i>Nature</span><span><i class="legend-dot orange"></i>Humanities & arts</span></div><button class="graph-control" id="graph-reset" title="Reset graph">⟲</button></div>
    <div class="graph-layout"><div class="graph-canvas-wrap"><svg id="knowledge-graph" class="knowledge-graph" viewBox="0 0 1000 600" role="img" aria-label="Interactive knowledge graph showing connected subjects"><defs><radialGradient id="graphGlow"><stop offset="0" stop-color="#648bff" stop-opacity=".12"/><stop offset="1" stop-color="#648bff" stop-opacity="0"/></radialGradient></defs><circle cx="480" cy="300" r="290" fill="url(#graphGlow)"/><g id="graph-viewport"></g></svg><div class="graph-hint"><span>Drag to explore</span><i>·</i><span>Scroll to zoom</span></div><div class="graph-zoom"><button data-zoom="in" aria-label="Zoom in">＋</button><button data-zoom="out" aria-label="Zoom out">−</button></div></div><aside class="graph-inspector" id="graph-inspector">${topicInspector(p)}</aside></div><div class="graph-foot"><span><i class="live-dot"></i> ${topics.length} topics connected</span><span>${edges.length} relationships</span><button data-graph-mode="personal" class="text-link">View your personal universe →</button></div>`;
}
function topicInspector(topic) {
  if (!topic) return `<div class="inspector-empty"><span>◎</span><p>Select a node to explore its connections.</p></div>`;
  const related = edges.filter(([a,b]) => a === topic.id || b === topic.id).map(([a,b]) => topics.find((t) => t.id === (a === topic.id ? b : a))).filter(Boolean);
  const progress = topicProgress(topic.id);
  const progressLabel = topic.id === "europe-countries" ? `${masteredFlagCount()} learned` : progress === 100 ? "course complete" : progress ? `${progress}% complete` : lessons[topic.id] ? "not started" : "no lesson yet";
  return `<button class="inspector-close" aria-label="Close topic details">×</button><div class="eyebrow">TOPIC OVERVIEW</div><span class="inspector-dot ${topic.color}"></span><h2>${esc(topic.name)}</h2><span class="inspector-group">${esc(topic.group)}</span><p class="inspector-desc">${esc(topic.desc)}</p><div class="inspector-divider"></div><div class="inspector-stat"><span>${topic.id==="europe-countries"?"Countries learned":"Lesson progress"}</span>${progressRing(progress, progressLabel)}</div><div class="inspector-divider"></div><div class="eyebrow">CONNECTED IDEAS <span class="connection-count">${related.length}</span></div><div class="related-list">${related.map((item) => `<button data-select-topic="${item.id}"><i class="legend-dot ${item.color}"></i>${esc(item.name)}<span>↗</span></button>`).join("")}</div><button class="button button-primary full-button" data-action="learn" data-id="${topic.id}">${topic.id==="europe-countries"?"Open interactive course":lessons[topic.id] ? "Start this lesson" : "See lesson availability"} <span>→</span></button>`;
}
function paths() {
  const availablePaths = [
    ["01", "Programming from first principles", "Technology", "Start with instructions, sequence, and how programs work.", "programming", "purple", "⌘"],
    ["02", "Understand the human brain", "Natural sciences", "Begin with memory, attention, and how we learn.", "psychology", "blue", "◉"],
    ["03", "Mathematics, made intuitive", "Mathematics", "Start with a clear convention for reading expressions.", "math", "teal", "∑"],
    ["04", "The cell: life’s basic unit", "Natural sciences", "Explore the structures that let cells carry out life.", "biology", "green", "✧"],
    ["05", "Why sleep matters", "Neuroscience", "Learn the basics of sleep and why it supports health.", "neuroscience", "violet", "◉"],
  ];
  return `${heading("A PATH THROUGH THE UNIVERSE", "Learning paths", "Choose a subject and follow its available lessons from the foundations upward.", '<button class="button button-secondary" data-action="personalize">✳ Build a personal path</button>')}<div class="path-feature"><div><span class="eyebrow">START LEARNING NOW</span><h2>One clear idea at a time.</h2><p>Every available lesson includes objectives, an explanation, a worked example, a knowledge check, and a source for further reading.</p><button class="text-button" data-action="learn" data-id="programming">Start a first lesson <span>→</span></button></div><div class="path-feature-art"><span>✳</span><i></i><b></b></div></div><div class="section-heading path-heading"><div><div class="eyebrow">AUTHORED STARTER LESSONS</div><h2>Available to study</h2></div><span class="filter-pill">${availablePaths.length} subjects</span></div><div class="paths-grid">${availablePaths.map(([num,title,cat,desc,id,color,glyph]) => {const progress=topicProgress(id),count=(courseCurricula[id]||[]).length,done=progress===100;return `<article class="path-card ${color}"><div class="path-card-top"><span class="path-number">${num}</span><span class="path-glyph">${glyph}</span><span class="path-category">${cat}</span></div><h3>${title}</h3><p>${desc}</p><div class="path-details"><span>▤ ${count} ${count===1?"lesson":"lessons"}</span><span>◷ About ${count*10} min</span></div><div class="path-progress-row"><div class="progress-bar"><i style="width:${progress}%"></i></div><span>${done?"Complete":progress?`${progress}% complete`:"Not started"}</span></div><button class="course-continue" data-action="learn" data-id="${id}">${done?"Review course":progress?"Continue learning":"Start learning"} <span>→</span></button></article>`}).join("")}</div><p class="content-note">These are the lessons currently written and sourced in this preview. The broader subject catalogue is a roadmap, not a claim that every subject is already taught.</p>`;
}
function legacySkills() {
  const visibleTopics = topics.filter((topic) => topicProgress(topic.id) > 0);
  const knownCountries = masteredFlagCount();
  const learnedCount = visibleTopics.length;
  const brainNodes = topics.map((topic, index) => {
    const points = [[91,55],[139,36],[183,54],[72,94],[119,87],[166,91],[210,89],[91,126],[139,126],[188,128],[115,164],[164,164],[208,148]];
    const [x,y] = points[index];
    return `<g class="memory-node ${topicProgress(topic.id)?"active":""}" transform="translate(${x} ${y})"><circle r="${topicProgress(topic.id)?7:4}"/><title>${esc(topic.name)} · ${esc(topicProgressDetail(topic.id))}</title></g>`;
  }).join("");
  const learnedList = visibleTopics.map((topic) => {
    const progress = topicProgress(topic.id);
    return `<button class="skill-row" data-topic="${topic.id}"><span class="skill-row-icon ${topic.color}">${topic.name.slice(0,1)}</span><span class="skill-row-title"><b>${esc(topic.name)}</b><small>${esc(topic.group)} · ${esc(topicProgressDetail(topic.id))}</small></span><span class="skill-level">${progress===100?"Complete":"In progress"}</span><span class="skill-row-progress"><i><b style="width:${progress}%"></b></i></span><span class="skill-percent">${progress}%</span><span class="skill-row-arrow">↗</span></button>`;
  }).join("");
  const countryMemory = knownCountries ? `<section class="memory-countries"><div class="eyebrow">GEOGRAPHY · ${knownCountries} COUNTRIES LEARNED</div><div>${countryFlags.filter(({code})=>Number(countryRecord(code).correct)>=3).map((country)=>`<span title="${esc(country.name)}">${country.flag}</span>`).join("")}</div><button class="text-link" data-action="open-course" data-id="europe-countries">Continue Europe flags →</button></section>` : "";
  return `${heading("YOUR PERSONAL KNOWLEDGE", "My knowledge", "A living map of what you have actually learned. New explorers begin with an empty map.", '<button class="button button-secondary" data-view="explore">＋ Choose a subject</button>')}<section class="memory-overview"><div class="memory-overview-copy"><div class="eyebrow">YOUR KNOWLEDGE UNIVERSE</div><h2>${learnedCount||knownCountries?"Your knowledge is taking shape.":"Every expert starts somewhere."}</h2><p>${learnedCount||knownCountries?"Completed lessons and learned countries appear here as evidence of what you know.":"Choose a topic, practice it, and watch your personal memory map grow."}</p><div class="memory-overview-stats"><span><b>${learnedCount}</b> subjects explored</span><span><b>${state.completedLessons.length}</b> lessons complete</span><span><b>${knownCountries}</b> countries learned</span></div></div><div class="memory-brain-wrap"><svg class="memory-brain" viewBox="0 0 280 205" role="img" aria-label="Your personal knowledge map, with learned subjects shown as lit nodes"><path class="brain-outline" d="M136 22c-16-16-49-12-58 7-22-9-44 8-41 30-22 8-29 34-15 51-14 17-5 43 14 49 1 24 24 38 46 27 15 15 39 13 52-2 17 13 41 8 50-8 22 5 41-13 36-35 19-14 16-43-4-52 7-23-9-44-31-45-8-22-33-29-49-13Z"/><path class="brain-fold" d="M138 25c-8 21-4 42 5 54-14 12-10 30 1 39-9 13-9 37 0 63M77 36c13 10 16 24 10 37-15 7-17 23-8 34-12 12-10 27 1 37M195 38c-12 12-10 26 0 35 13 10 12 23 0 31 16 13 14 29 3 39M111 62c10-4 19 2 22 13M89 116c11-8 23-5 29 6M174 80c-12-5-21 1-25 12M181 131c-11-8-24-4-29 7"/><g class="memory-brain-nodes">${brainNodes}</g></svg><span class="brain-legend"><i></i> learned knowledge</span></div></section>${countryMemory}<section class="memory-subjects"><div class="section-heading skill-list-heading"><div><div class="eyebrow">YOUR SUBJECTS</div><h2>${learnedCount?"Learning record":"Nothing learned yet"}</h2></div>${learnedCount?`<span class="filter-pill">${learnedCount} subjects</span>`:""}</div><div class="skills-list">${learnedList||`<div class="memory-empty"><span>◎</span><h3>Your map begins at zero.</h3><p>Lessons and countries appear here after you complete real recall practice. Browsing a topic will never pretend you already know it.</p><button class="button button-primary" data-view="explore">Browse the subject database →</button></div>`}</div></section><p class="content-note">Lesson progress tracks completion of the available starter course; it is not a claim of expert-level mastery. European country mastery requires three correct flag recalls.</p>`;
}
function legacyPractice() {
  const completedLessons = state.completedLessons.filter((id) => lessons[id]);
  const reviewCards = completedLessons.length
    ? completedLessons.map((id) => `<button class="available-lesson" data-action="review" data-id="${id}"><span class="legend-dot ${topics.find(t=>t.id===id)?.color || "blue"}"></span><span><b>${esc(lessons[id].title)}</b><small>${esc(topics.find(t=>t.id===id)?.name || "")} · Active recall</small></span><span>→</span></button>`).join("")
    : `<p class="review-empty">Complete a lesson first; it will appear here for an active-recall review.</p>`;
  return `${heading("ACTIVE RECALL · PRACTICE", "Practice center", "Answer a question from memory, check the explanation, and revisit lessons you’ve completed.", '<button class="button button-secondary" data-view="paths">Find a lesson <span>→</span></button>')}<div class="practice-top-grid"><article class="practice-feature"><div class="practice-feature-top"><span class="eyebrow">DAILY CURIOSITY PROMPT</span><span class="challenge-xp">✦ +15 XP</span></div><span class="challenge-icon">✳</span><h2>Make a connection.</h2><p>What do a musical scale and a mathematical pattern have in common?</p>${quizDone ? `<div class="answer-feedback"><span>✳</span><div><b>That’s a thoughtful connection.</b><p>Both use relationships between intervals. In music, ratios shape harmony; in mathematics, patterns reveal structure. Curiosity earns the first 15 XP.</p></div></div><button class="button button-secondary" data-action="reset-quiz">Try another challenge</button>` : `<div class="answer-input-row"><input id="challenge-answer" placeholder="Write what comes to mind..." /><button class="button button-primary" data-action="submit-challenge">Check answer <span>→</span></button></div><small class="practice-note">There’s more than one way to make a connection. Think it through in your own words.</small>`}</article><article class="practice-due"><div class="eyebrow">YOUR COMPLETED LESSONS</div><h3>Practice recalling</h3><p>Choose a completed lesson to answer its knowledge check again, without XP for simply repeating it.</p><div class="due-topics">${reviewCards}</div></article></div><div class="section-heading"><div><div class="eyebrow">HOW LEARNING WORKS HERE</div><h2>Understand, then retrieve</h2></div></div><div class="practice-types">${[["▤","Learn","Read an explanation with examples.","Lesson","blue"],["∑","Recall","Answer before looking at the explanation.","Knowledge check","purple"],["⌁","Review","Return to a completed lesson.","No repeat XP","teal"],["✧","Reflect","Save a useful idea in your library.","Personal note","orange"]].map(([i,t,d,m,c])=>`<button class="practice-type ${c}" data-action="${t==="Reflect"?"new-note":t==="Learn"?"learn":"review"}" ${t==="Learn"?'data-id="programming"':t==="Review"?'data-id="'+(completedLessons[0]||"")+'"':""}><span class="practice-type-icon">${i}</span><b>${t}</b><p>${d}</p><span class="practice-type-meta">${m} <i>→</i></span></button>`).join("")}</div>`;
}
function legacyLibrary() {
  const noteList = state.notes.map((note, i) => `<article class="note-card"><span class="note-icon">▤</span><div><b>${esc(note.title)}</b><p>${esc(note.body)}</p><small>PERSONAL NOTE · JUST NOW</small></div><button data-action="delete-note" data-index="${i}" aria-label="Delete note">×</button></article>`).join("");
  const collection = noteList || `<div class="memory-empty"><span>▤</span><h3>Your library starts empty.</h3><p>Save a note from a lesson or capture an idea of your own. Only your saved items appear here.</p><button class="button button-primary" data-action="new-note">＋ Create your first note</button></div>`;
  return `${heading("YOUR PERSONAL KNOWLEDGE BASE", "Library", "Collect ideas worth keeping. Connect your own notes to the wider universe.", '<button class="button button-primary" data-action="new-note">＋ New note</button>')}<div class="library-toolbar"><label class="inline-search"><span>⌕</span><input id="library-filter" placeholder="Search your library..." /></label><div class="library-tabs"><button class="active">All items <span>${state.notes.length}</span></button><button>Notes <span>${state.notes.length}</span></button><button>Bookmarks</button><button>Flashcards</button></div></div><div class="library-content"><section><div class="section-heading compact"><div><div class="eyebrow">RECENTLY SAVED</div><h2>Your collection</h2></div><button class="filter-pill">Recently added⌄</button></div><div id="note-list">${collection}</div></section><aside class="library-aside"><div class="panel aside-panel"><div class="eyebrow">YOUR KNOWLEDGE, CONNECTED</div><h3>Ideas grow together.</h3><p>As your library grows, see how notes link to topics and to each other.</p><button class="text-link" data-view="graph">Explore your graph →</button><div class="mini-graph">⌁ <span>○</span> · · <b>◎</b> · <i>○</i></div></div></aside></div>`;
}
function legacyTutor() {
  return `${heading("A LEARNING COMPANION", "AI tutor <span class='beta-inline'>BETA</span>", "Ask questions, get unstuck, and explore ideas at your own pace.", "")}<div class="tutor-layout"><section class="tutor-chat"><div class="tutor-chat-head"><span class="tutor-avatar">✳</span><div><b>OMNIA learning companion</b><small><i></i> Ready to explore with you</small></div><button class="subtle-icon">···</button></div><div class="tutor-messages" id="tutor-messages"><div class="message tutor-message"><span class="tutor-avatar small">✳</span><div><small>OMNIA COMPANION</small><p>Hi Alex. What are you curious about today? I can help unpack a concept, ask questions to test your understanding, or help you find a good next step.</p><span class="message-note">This preview uses sample responses. Connect an AI provider to enable personalized tutoring.</span></div></div></div><div class="prompt-suggestions"><span>TRY ASKING</span><button data-prompt="Explain spaced repetition simply">Explain this simply</button><button data-prompt="Quiz me on programming basics">Quiz me</button><button data-prompt="How is biology connected to psychology?">Find a connection</button></div><form class="tutor-input" id="tutor-form"><input id="tutor-prompt" placeholder="Ask anything you’re learning..." autocomplete="off" /><button aria-label="Send message">↑</button></form><div class="tutor-disclaimer">AI responses can be inaccurate. Verify important information with trusted sources.</div></section><aside class="tutor-aside"><div class="eyebrow">TEACHING MODE</div><h3>How should we learn?</h3><div class="mode-list">${[["✳","Explain","Clear, level-aware explanations"],["？","Socratic","Questions that guide your thinking"],["◉","Quiz","Recall what you already know"],["⌁","Practice","Learn by doing"],["↻","Revision","Revisit ideas at the right time"]].map(([i,n,d],idx)=>`<button class="mode-button ${idx===0?"active":""}" data-mode="${n}"><span>${i}</span><div><b>${n}</b><small>${d}</small></div><span class="mode-check">${idx===0?"✓":""}</span></button>`).join("")}</div><div class="source-note"><span>◇</span><p><b>Grounded in curiosity.</b><br/>Answers should cite reliable sources. No sources are connected in this preview.</p></div></aside></div>`;
}
function achievements() {
  const completedCourses = Object.values(courseCurricula).filter((curriculum) => curriculum.length && curriculum.every((id) => state.completedLessons.includes(id))).length;
  const awards = [
    ["✧","First lesson","Complete your first lesson.",state.completedLessons.length,1],
    ["◉","Curious mind","Complete five lessons.",state.completedLessons.length,5],
    ["⌁","Course finisher","Complete a full starter course.",completedCourses,1],
    ["↻","Steady practice","Finish three recall reviews.",state.reviews,3],
    ["◈","Map memory","Learn your first European country.",masteredFlagCount(),1],
    ["✦","Europe explorer","Learn ten European countries.",masteredFlagCount(),10],
  ];
  const unlocked = awards.filter(([, , , value, target]) => value >= target).length;
  return `${heading("MILESTONES ON YOUR JOURNEY", "Achievements", "Milestones unlock only after the learning or recall they represent.", `<span class="achievement-total">✧ <b>${unlocked}</b> of ${awards.length} unlocked</span>`)}<div class="achievement-hero"><span>✧</span><div><div class="eyebrow">YOUR JOURNEY SO FAR</div><h2>Progress worth celebrating.</h2><p>Every milestone reflects time spent understanding, practicing, and connecting ideas.</p></div><div class="achievement-progress"><b>${unlocked}<span>/${awards.length}</span></b><div class="progress-bar"><i style="width:${Math.round(unlocked/awards.length*100)}%"></i></div><small>ACHIEVEMENTS UNLOCKED</small></div></div><div class="section-heading"><div><div class="eyebrow">KEEP EXPLORING</div><h2>Your milestones</h2></div></div><div class="awards-grid">${awards.map(([icon,name,desc,value,target])=>{const earned=value>=target;const progress=Math.min(100,Math.round(value/target*100));return `<article class="award-card ${earned?"earned":""}"><span class="award-icon">${icon}</span><span class="award-status">${earned?"UNLOCKED":`${Math.min(value,target)} / ${target}`}</span><h3>${name}</h3><p>${desc}</p>${!earned?`<div class="award-progress"><i style="width:${progress}%"></i></div>`:""}</article>`}).join("")}</div><p class="content-note">Achievements encourage consistency — they are not a measure of your worth or expertise.</p>`;
}
function profile() {
  const language = languageByCode();
  const activities = Number(state.languageActivities)||0;
  return `${heading("JOUW OMNIA-ACCOUNT", "Profiel & instellingen", "Je taalvoortgang blijft privé en wordt op dit apparaat bewaard.", '<button class="button button-secondary" data-action="save-profile">Doel opslaan</button>')}<div class="profile-layout"><aside class="profile-nav"><button class="active">Mijn taalprofiel</button><button data-view="course">Leerinstellingen</button><button data-view="skills">Mijn voortgang</button><button data-view="library">Woordenboek</button></aside><section class="profile-form"><div class="profile-card-head"><span class="avatar large">T</span><div><b>Taalreiziger</b><small>Persoonlijk leerprofiel · alleen op dit apparaat</small></div></div><div class="form-two"><label class="form-label">Ik leer nu<select disabled><option>${esc(language?.name||"Geen taal gekozen")}</option></select></label><label class="form-label">Dagelijks leerdoel<select id="goal-time"><option value="15" ${Number(state.goalMinutes)===15?"selected":""}>15 minuten</option><option value="30" ${Number(state.goalMinutes)===30?"selected":""}>30 minuten</option><option value="45" ${Number(state.goalMinutes)===45?"selected":""}>45 minuten</option><option value="60" ${Number(state.goalMinutes)===60?"selected":""}>60 minuten</option></select></label></div><div class="settings-toggle"><div><b>Je voortgang</b><small>${Number(state.languageXP)||0} XP · ${activities} ${activities===1?"leersessie":"leersessies"} · ${Number(state.studyMinutes)||0} minuten geleerd</small></div><button class="button button-secondary" data-view="skills">Bekijk voortgang</button></div><p class="content-note">Aanmelden, synchroniseren tussen apparaten en meldingen zijn nog niet beschikbaar. Je kunt je huidige taal aanpassen via Talen en je niveau via Mijn leerpad.</p></section></div>`;
}
function tutor() {
  const language=languageByCode();
  const content=currentLanguageContent();
  return `${heading("TAAL IN DE PRAKTIJK","Oefen echte situaties",`Geen losse grammaticaregels: oefen wat je wilt kunnen zeggen in ${esc(language?.name||"je nieuwe taal")}.`, '<button class="button button-secondary" data-view="course">← Mijn leerpad</button>')}<section class="language-roleplay-hero"><div class="roleplay-scene"><span>☕</span><i></i><b></b></div><div><span class="eyebrow">KLEINE ROLLENSPELLEN</span><h2>Jij bent aan zet.</h2><p>Je krijgt een situatie, hoort of leest een hint en maakt zelf de volgende zin. Begin veilig met meerkeuze; oefen daarna zonder hulp.</p></div></section><div class="language-roleplay-grid">${content?`<button class="language-roleplay-card cafe" data-action="start-language-module" data-module="at-the-cafe" data-mode="choice"><span>☕</span><small>4 ZINNEN · BEGINNER</small><b>Bestel iets in een café</b><p>Begroet, bestel beleefd en vraag om de rekening.</p><i>Start rollenspel →</i></button><button class="language-roleplay-card meet" data-action="start-language-module" data-module="first-steps" data-mode="listen"><span>✳</span><small>4 ZINNEN · BEGINNER</small><b>Ontmoet iemand nieuws</b><p>Begroet elkaar, stel jezelf voor en maak een praatje.</p><i>Start rollenspel →</i></button><button class="language-roleplay-card travel" data-action="start-language-module" data-module="find-your-way" data-mode="build"><span>⌖</span><small>4 ZINNEN · BEGINNER</small><b>Vind je weg in de stad</b><p>Vraag om hulp en bouw zelf een bruikbare zin.</p><i>Start rollenspel →</i></button>`:`<div class="language-empty">Voeg eerst zinnen toe aan je eigen leerpad. Daarna kun je ze oefenen in rollenspellen met luisteren, zinnen bouwen en spreken.</div>`}</div><section class="language-coach-note"><span>◎</span><div><b>Een veilige oefenruimte</b><p>Dit zijn interactieve rollenspellen met zorgvuldig samengestelde voorbeeldzinnen, geen live AI-gesprek. De oefenvormen passen zich wel aan de woorden in jouw leerpad aan.</p></div></section>`;
}
function render() {
  if (state.targetLanguage === "es") {
    const levels = spanishCurriculumLevels();
    const currentIndex = levels.findIndex((level)=>level.id===state.languageLevel);
    const unlockedIndex = highestUnlockedLanguageLevel();
    if (currentIndex < 0 || currentIndex > unlockedIndex) {
      state.languageLevel = levels[unlockedIndex]?.id || "A0";
      save();
    }
  }
  const views = { dashboard, explore: languageCatalog, graph: graphView, paths: coursePage, skills, practice, library, tutor, achievements, profile, course: coursePage, placement: placementPage, lesson: languageSessionPage, flags: flagsPage };
  page.innerHTML = (views[currentView] || dashboard)();
  if (currentView === "graph") { drawGraph(); setupGraph(); }
}
function drawGraph(filter = "") {
  const svgGroup = document.querySelector("#graph-viewport"); if (!svgGroup) return;
  const personal = document.querySelector("[data-graph-mode].selected")?.dataset.graphMode === "personal";
  const visible = topics.filter(t => (!personal || topicProgress(t.id) > 0) && t.name.toLowerCase().includes(filter.toLowerCase()));
  const hasPersonalKnowledge = topics.some((topic) => topicProgress(topic.id) > 0);
  const ids = new Set(visible.map(t => t.id));
  const lines = edges.filter(([a,b]) => ids.has(a) && ids.has(b)).map(([a,b]) => {const x=topics.find(t=>t.id===a),y=topics.find(t=>t.id===b);return `<line class="graph-edge" x1="${x.x}" y1="${x.y}" x2="${y.x}" y2="${y.y}" />`}).join("");
  const nodes = visible.map(t => {const done=topicProgress(t.id)>0;return `<g class="graph-node ${selectedTopic?.id===t.id?"selected":""}" data-node="${t.id}" tabindex="0" role="button" aria-label="${esc(t.name)}"><circle class="node-halo ${t.color}" cx="${t.x}" cy="${t.y}" r="${done?31:26}"/><circle class="node-core ${t.color}" cx="${t.x}" cy="${t.y}" r="${done?6:4}"/><text x="${t.x}" y="${t.y+45}" text-anchor="middle">${esc(t.name)}</text>${done?`<circle class="node-learned" cx="${t.x+15}" cy="${t.y-14}" r="4"/>`:""}</g>`}).join("");
  svgGroup.innerHTML = personal && !visible.length
    ? `<g class="graph-empty"><text x="500" y="280" text-anchor="middle">${hasPersonalKnowledge?"No learned subjects match this search.":"Your personal map is ready to grow."}</text><text x="500" y="307" text-anchor="middle">${hasPersonalKnowledge?"Clear the search to see your learned topics.":"Complete a lesson or learn a country to add your first node."}</text></g>`
    : `<g class="graph-content">${lines}${nodes}</g>`;
}
function setupGraph() {
  const svg = document.querySelector("#knowledge-graph"), viewport = document.querySelector("#graph-viewport");
  if (!svg || !viewport) return;
  let scale = 1, tx = 0, ty = 0, dragging = false, start = null;
  const apply = () => viewport.setAttribute("transform", `translate(${tx} ${ty}) scale(${scale})`);
  svg.addEventListener("click", e => { const node=e.target.closest("[data-node]"); if(node){selectedTopic=topics.find(t=>t.id===node.dataset.node); document.querySelector("#graph-inspector").innerHTML=topicInspector(selectedTopic); drawGraph(document.querySelector("#graph-filter")?.value||"");}});
  svg.addEventListener("keydown", e => { if ((e.key==="Enter"||e.key===" ") && e.target.matches("[data-node]")) {selectedTopic=topics.find(t=>t.id===e.target.dataset.node);document.querySelector("#graph-inspector").innerHTML=topicInspector(selectedTopic);drawGraph();}});
  svg.addEventListener("pointerdown", e=>{if(e.target.closest("[data-node]"))return;dragging=true;start={x:e.clientX-tx,y:e.clientY-ty};svg.setPointerCapture(e.pointerId);svg.classList.add("dragging")});
  svg.addEventListener("pointermove", e=>{if(dragging){tx=e.clientX-start.x;ty=e.clientY-start.y;apply()}});
  svg.addEventListener("pointerup",()=>{dragging=false;svg.classList.remove("dragging")});
  svg.addEventListener("wheel",e=>{e.preventDefault();scale=Math.min(2.2,Math.max(.65,scale+(e.deltaY<0?.08:-.08)));apply()},{passive:false});
  document.querySelector("#graph-reset")?.addEventListener("click",()=>{scale=1;tx=0;ty=0;apply()});
  document.querySelectorAll("[data-zoom]").forEach(button=>button.addEventListener("click",()=>{scale=Math.min(2.2,Math.max(.65,scale+(button.dataset.zoom==="in"?.15:-.15)));apply()}));
  document.querySelector("#graph-filter")?.addEventListener("input",e=>drawGraph(e.target.value));
}
function globeProjection(longitude, latitude, width, height, radius) {
  const radians = Math.PI / 180;
  const lat = latitude * radians;
  const centerLat = globeRotation.latitude * radians;
  const deltaLon = (longitude - globeRotation.longitude) * radians;
  const depth = Math.sin(centerLat) * Math.sin(lat) + Math.cos(centerLat) * Math.cos(lat) * Math.cos(deltaLon);
  if (depth < 0) return null;
  return {
    x: width / 2 + radius * Math.cos(lat) * Math.sin(deltaLon),
    y: height / 2 - radius * (Math.cos(centerLat) * Math.sin(lat) - Math.sin(centerLat) * Math.cos(lat) * Math.cos(deltaLon)),
  };
}
function drawGlobe() {
  const canvas = document.querySelector("#europe-globe");
  if (!canvas) return;
  const bounds = canvas.getBoundingClientRect();
  const width = Math.max(1, bounds.width);
  const height = Math.max(1, bounds.height);
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  const radius = Math.min(width, height) * .46;
  const centerX = width / 2;
  const centerY = height / 2;
  const sphere = context.createRadialGradient(centerX - radius * .34, centerY - radius * .39, radius * .04, centerX, centerY, radius);
  sphere.addColorStop(0, "#253952");
  sphere.addColorStop(.7, "#17263a");
  sphere.addColorStop(1, "#101827");
  context.beginPath();
  context.arc(centerX, centerY, radius, 0, Math.PI * 2);
  context.fillStyle = sphere;
  context.fill();
  context.save();
  context.beginPath();
  context.arc(centerX, centerY, radius - 1, 0, Math.PI * 2);
  context.clip();
  context.strokeStyle = "rgba(147, 174, 211, .13)";
  context.lineWidth = .7;
  const drawGeoLine = (points) => {
    context.beginPath();
    let active = false;
    for (const [longitude, latitude] of points) {
      const point = globeProjection(longitude, latitude, width, height, radius);
      if (point) {
        if (!active) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
        active = true;
      } else active = false;
    }
    context.stroke();
  };
  for (let latitude = -75; latitude <= 75; latitude += 15) {
    const points = [];
    for (let longitude = -180; longitude <= 180; longitude += 3) points.push([longitude, latitude]);
    drawGeoLine(points);
  }
  for (let longitude = -180; longitude < 180; longitude += 30) {
    const points = [];
    for (let latitude = -90; latitude <= 90; latitude += 3) points.push([longitude, latitude]);
    drawGeoLine(points);
  }
  const features = window.OMNIA_COUNTRY_DATA?.features || [];
  context.lineWidth = .8;
  for (const feature of features) {
    const polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    for (const polygon of polygons) {
      for (const ring of polygon) {
        const projected = ring.map(([longitude, latitude]) => globeProjection(longitude, latitude, width, height, radius));
        if (projected.every(Boolean)) {
          context.beginPath();
          projected.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
          context.closePath();
          if (polygon[0] === ring) {
            context.fillStyle = "#263b4b";
            context.fill();
          }
          context.strokeStyle = "#85a7b2";
          context.stroke();
        } else {
          context.beginPath();
          for (let index = 0; index < projected.length; index++) {
            const point = projected[index];
            const next = projected[(index + 1) % projected.length];
            if (point && next) { context.moveTo(point.x, point.y); context.lineTo(next.x, next.y); }
          }
          context.strokeStyle = "#85a7b2";
          context.stroke();
        }
      }
    }
  }
  if (flagGame.pin) {
    const pin = globeProjection(flagGame.pin.longitude, flagGame.pin.latitude, width, height, radius);
    if (pin) {
      context.beginPath();
      context.arc(pin.x, pin.y, 6, 0, Math.PI * 2);
      context.fillStyle = flagGame.feedback?.correct ? "#42dcc5" : "#ff9e82";
      context.fill();
      context.strokeStyle = "#e8edf7";
      context.lineWidth = 2;
      context.stroke();
    }
  }
  context.restore();
  context.beginPath();
  context.arc(centerX, centerY, radius, 0, Math.PI * 2);
  context.strokeStyle = "rgba(152, 180, 218, .35)";
  context.lineWidth = 1;
  context.stroke();
}
function inverseGlobeProjection(x, y, width, height) {
  const bounds = document.querySelector("#europe-globe").getBoundingClientRect();
  const radius = Math.min(bounds.width, bounds.height) * .46;
  const horizontal = (x - width / 2) / radius;
  const vertical = (height / 2 - y) / radius;
  const squaredDistance = horizontal * horizontal + vertical * vertical;
  if (squaredDistance > 1) return null;
  const depth = Math.sqrt(1 - squaredDistance);
  const radians = Math.PI / 180;
  const centerLat = globeRotation.latitude * radians;
  const latitude = Math.asin(depth * Math.sin(centerLat) + vertical * Math.cos(centerLat));
  const longitude = globeRotation.longitude * radians + Math.atan2(horizontal, depth * Math.cos(centerLat) - vertical * Math.sin(centerLat));
  return { longitude: ((longitude / radians + 540) % 360) - 180, latitude: latitude / radians };
}
function pointInRing(longitude, latitude, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > latitude) !== (yj > latitude) && longitude < (xj - xi) * (latitude - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function findCountryAt(longitude, latitude) {
  const feature = (window.OMNIA_COUNTRY_DATA?.features || []).find((item) => {
    const polygons = item.geometry.type === "Polygon" ? [item.geometry.coordinates] : item.geometry.coordinates;
    return polygons.some((polygon) => pointInRing(longitude, latitude, polygon[0]) && !polygon.slice(1).some((hole) => pointInRing(longitude, latitude, hole)));
  });
  if (!feature) return null;
  const normalized = feature.properties.name === "Republic of Serbia" ? "Serbia" : feature.properties.name;
  return countryFlags.find((country) => country.name === normalized) || { name: normalized, code: null };
}
function setupGlobe() {
  const canvas = document.querySelector("#europe-globe");
  if (!canvas) return;
  let pointer = null;
  let moved = false;
  canvas.addEventListener("pointerdown", (event) => {
    pointer = { x: event.clientX, y: event.clientY };
    moved = false;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!pointer) return;
    const deltaX = event.clientX - pointer.x;
    const deltaY = event.clientY - pointer.y;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 2) moved = true;
    if (moved) {
      globeRotation.longitude = ((globeRotation.longitude - deltaX * .55 + 540) % 360) - 180;
      globeRotation.latitude = Math.max(-65, Math.min(75, globeRotation.latitude + deltaY * .45));
      pointer = { x: event.clientX, y: event.clientY };
      drawGlobe();
    }
  });
  canvas.addEventListener("pointerup", (event) => {
    if (!pointer) return;
    if (!flagGame.targets[flagGame.index]) { pointer = null; return; }
    const rect = canvas.getBoundingClientRect();
    if (!moved && !flagGame.feedback?.correct) {
      const point = inverseGlobeProjection(event.clientX - rect.left, event.clientY - rect.top, rect.width, rect.height);
      if (point) {
        const country = findCountryAt(point.longitude, point.latitude);
        flagGame.pin = { longitude: point.longitude, latitude: point.latitude };
        if (country) {
          const correct = country.code !== null && country.code === flagGame.targets[flagGame.index]?.code;
          const record = countryRecord(country.code);
          if (country.code) {
            state.flagProgress[country.code] = {
              ...record,
              attempts: (Number(record.attempts) || 0) + 1,
              correct: (Number(record.correct) || 0) + (correct ? 1 : 0),
            };
            save();
          }
          flagGame.feedback = { correct, country: country.name };
          render();
          if (correct && Number(state.flagProgress[country.code].correct) === 3) toast("Country learned · added to your knowledge map.");
          return;
        }
        flagGame.feedback = { correct: false, water: true };
        render();
        return;
      }
    }
    pointer = null;
  });
  canvas.addEventListener("pointercancel", () => { pointer = null; });
}
function openSearch() {
  const overlay=document.querySelector("#search-overlay");overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");document.querySelector("#global-search").focus();searchResults("");
}
function closeSearch() {const overlay=document.querySelector("#search-overlay");overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");}
function searchResults(q) {
  const result=document.querySelector("#search-results");
  const query = q.trim().toLowerCase();
  const matches=[...(window.OMNIA_LANGUAGES||[]),...state.customLanguages].filter((language)=>`${language.name} ${language.nativeName} ${language.code}`.toLowerCase().includes(query)).slice(0,7);
  result.innerHTML=`<div class="search-section-label">${query?"TALEN":"POPULAIRE TALEN"}</div>${matches.map((language,index)=>`<button class="search-result ${index===searchIndex?"highlighted":""}" data-language-code="${language.code}"><span class="result-icon blue">${language.code.toUpperCase()}</span><span><b>${esc(language.name)}</b><small>${esc(language.nativeName)} · ${language.code}</small></span><kbd>↵</kbd></button>`).join("")||'<p class="search-empty">Geen taal gevonden. Probeer een andere naam of de ISO-taalcode.</p>'}<div class="search-section-label search-foot-label">SNEL STARTEN</div><div class="popular-searches"><button data-language-code="es">Spaans</button><button data-language-code="fr">Frans</button><button data-language-code="ja">Japans</button></div>`;
}
document.addEventListener("click", e => {
  const view=e.target.closest("[data-view]"); if(view){e.preventDefault();setView(view.dataset.view);return;}
  const languageChoice=e.target.closest("[data-language-code]");if(languageChoice){state.targetLanguage=languageChoice.dataset.languageCode;state.languageTodayDate=localDateKey();languageFilter="";save();closeSearch();setView("course");return;}
  const action=e.target.closest("[data-action]");
  if(action){
    const type=action.dataset.action;
    if(type==="start-language-placement"){if(currentView==="placement"&&!placementSession)beginLanguagePlacement();else startLanguagePlacement();return;}
    if(type==="cancel-language-placement"){placementSession=null;setView("course");return;}
    if(type==="answer-language-placement"){if(placementSession){placementSession.answers[placementSession.index]=Number(action.dataset.answer);render();}return;}
    if(type==="next-language-placement"){
      if(!placementSession||placementSession.answers[placementSession.index]===undefined)return;
      if(placementSession.index===placementSession.questions.length-1){finishLanguagePlacement();return;}
      placementSession.index++;render();return;
    }
    if(type==="set-language-mode"){state.languageMode=action.dataset.mode;save();render();return;}
    if(type==="select-language-level"){
      const levels=spanishCurriculumLevels();
      const index=levels.findIndex((level)=>level.id===action.dataset.level);
      if(index<0||index>highestUnlockedLanguageLevel())return;
      state.languageLevel=levels[index].id;save();render();return;
    }
    if(type==="start-language-session"){beginLanguageSession(action.dataset.mode||state.languageMode);return;}
    if(type==="start-language-review"){beginLanguageSession(action.dataset.mode||"cards",{review:true});return;}
    if(type==="start-language-module"){beginLanguageSession(action.dataset.mode||state.languageMode,{module:action.dataset.module});return;}
    if(type==="finish-language-session"){finishLanguageSession();return;}
    if(type==="exit-language-session"){languageSession=null;setView("course");return;}
    if(type==="reveal-language-answer"){languageSession.answered=true;render();return;}
    if(type==="rate-language-card"){const phrase=languageSession.items[languageSession.index];const previousUnlocked=state.targetLanguage==="es"?highestUnlockedLanguageLevel():0;const known=action.dataset.known==="true";updatePhraseProgress(phrase,known,"cards");if(state.targetLanguage==="es")unlockLanguageLevelIfReady(previousUnlocked);languageSession.correct+=known?1:0;languageSession.index++;languageSession.answered=false;sentenceBuild=[];sentenceTiles=[];save();render();return;}
    if(type==="answer-language-choice"){languageSession.chosen=action.dataset.answer;answerLanguageQuestion(languageSession.items[languageSession.index],action.dataset.correct==="true");return;}
    if(type==="check-language-build"){const phrase=languageSession.items[languageSession.index];const words=phrase.target.trim().split(/\s+/);answerLanguageQuestion(phrase,normalizeLanguageAnswer(sentenceBuild.map((index)=>words[index]).join(" "))===normalizeLanguageAnswer(phrase.target));return;}
    if(type==="select-language-tile"){const index=Number(action.dataset.tile);if(Number.isInteger(index)&&!sentenceBuild.includes(index)){sentenceBuild.push(index);render();}return;}
    if(type==="remove-language-tile"){sentenceBuild=sentenceBuild.filter((index)=>index!==Number(action.dataset.tile));render();return;}
    if(type==="next-language-phrase"){languageSession.index++;languageSession.answered=false;languageSession.feedback=null;languageSession.chosen=null;sentenceBuild=[];sentenceTiles=[];render();return;}
    if(type==="speak-language-phrase"){const phrase=languageSession?.items[languageSession.index];if(phrase)speakPhrase(phrase);return;}
    if(type==="speak-dictionary-phrase"){const phrase=languagePhrasePool().find((item)=>item.id===action.dataset.id);if(phrase)speakPhrase(phrase);return;}
    if(type==="practice-one-phrase"){const phrase=languagePhrasePool().find((item)=>item.id===action.dataset.id);if(phrase)beginLanguageSession("cards",{items:[phrase]});return;}
    if(type==="record-language-pronunciation"){
      const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
      const locale=languageSpeechLocale();
      if(!Recognition||!locale){toast("Spraakherkenning is voor deze taal niet beschikbaar. Gebruik de luister- of typ-oefening.");return;}
      const recognition=new Recognition();recognition.lang=locale;recognition.interimResults=false;recognition.maxAlternatives=1;
      recognition.onresult=(event)=>answerLanguageQuestion(languageSession.items[languageSession.index],normalizeLanguageAnswer(event.results[0][0].transcript)===normalizeLanguageAnswer(languageSession.items[languageSession.index].target));
      recognition.onerror=()=>toast("Ik kon je stem niet verstaan. Probeer het nog eens of typ je antwoord.");
      recognition.start();return;
    }
    if(type==="continue"){openCourse("programming");}
    if(type==="review"){const id=action.dataset.id;if(id&&state.completedLessons.includes(id))openLesson(id,"",true);else setView("paths");}
    if(type==="challenge"){setView("practice");}
    if(type==="submit-challenge"){if(state.challengeDate===todayKey){quizDone=true;render();toast("You’ve already completed today’s curiosity prompt.");return;}const input=document.querySelector("#challenge-answer");if(!input?.value.trim()){toast("Add a thought before checking your answer.");return;}quizDone=true;state.challengeDate=todayKey;state.xp+=15;save();render();toast("+15 XP · Curiosity rewarded");}
    if(type==="reset-quiz"){if(state.challengeDate!==todayKey)quizDone=false;render();}
    if(type==="learn"||type==="open-course"){const id=action.dataset.id;if(id){openCourse(id);}else toast("Choose a topic to open its learning space.");}
    if(type==="flags-mode"){openFlags(action.dataset.mode);}
    if(type==="reveal-flag"){flagCardRevealed=!flagCardRevealed;render();}
    if(type==="flag-recall"){
      const code=action.dataset.code;
      const record=countryRecord(code);
      state.flagProgress[code]={...record,attempts:(Number(record.attempts)||0)+1,correct:(Number(record.correct)||0)+(action.dataset.result==="known"?1:0)};
      save();
      flagCardIndex++;
      flagCardRevealed=false;
      render();
      if(action.dataset.result==="known"&&Number(state.flagProgress[code].correct)===3)toast("Country learned · added to your knowledge map.");
    }
    if(type==="finish-flag-cards"){
      const activityId="europe-flags:cards";
      if(!state.completedActivities.includes(activityId)){state.completedActivities.push(activityId);state.xp+=5;state.todayMinutes+=3;state.studyMinutes+=3;save();toast("Flag review complete · +5 XP");}
      openFlags("overview");
    }
    if(type==="next-flag"){flagGame.index++;flagGame.feedback=null;flagGame.pin=null;render();}
    if(type==="select-mode"){selectedLearningMode=action.dataset.mode;render();}
    if(type==="start-course-lesson"){startCourseLesson(action.dataset.id,action.dataset.mode);}
    if(type==="switch-mode"){selectedLearningMode=action.dataset.mode;lessonAnswer=null;lessonFeedback=null;labResult=null;flashcardQueue=lessons[currentLessonId].sections.map((_,index)=>index);flashcardCurrent=flashcardQueue.shift()??null;flashcardRevealed=false;flashcardsKnown=new Set();render();}
    if(type==="back-course"){setView("course");}
    if(type==="check-lesson"){if(lessonAnswer===null){toast("Choose an answer first.");return;}lessonFeedback=lessonAnswer===lessons[currentLessonId]?.correct;render();if(lessonFeedback)toast("Correct answer. Complete the lesson when you’re ready.");}
    if(type==="complete-lesson"){if(state.completedLessons.includes(currentLessonId)){setView("course");return;}state.completedLessons.push(currentLessonId);state.learned=[...new Set([...state.learned,currentLessonId])];state.xp+=20;state.completed++;state.todayMinutes+=10;state.studyMinutes+=10;save();setView("course");toast("Lesson complete · +20 XP");}
    if(type==="finish-review"){state.reviews++;save();isReviewMode=false;setView("dashboard");toast("Review complete · recalled knowledge strengthened");}
    if(type==="flip-card"){flashcardRevealed=!flashcardRevealed;render();}
    if(type==="flashcard-again"||type==="flashcard-known"){if(type==="flashcard-again")flashcardQueue.push(flashcardCurrent);else flashcardsKnown.add(flashcardCurrent);flashcardCurrent=flashcardQueue.shift()??null;flashcardRevealed=false;render();}
    if(type==="finish-flashcards"){const activityId=action.dataset.id;if(!state.completedActivities.includes(activityId)){state.completedActivities.push(activityId);state.xp+=5;state.todayMinutes+=3;state.studyMinutes+=3;save();toast("Flashcard session complete · +5 XP");}setView("course");}
    if(type==="run-code-check"){const input=document.querySelector("#code-answer");labAnswer=input?.value||"";const expected=lessons[currentLessonId]?.lab?.expected||"";const normalize=(value)=>value.trim().replace(/\s+/g," ").replace(/\s*([=+<>();,])\s*/g,"$1");labResult={correct:normalize(labAnswer)===normalize(expected),hint:lessons[currentLessonId].lab.hint};render();}
    if(type==="show-code-hint"){labResult={correct:false,hint:lessons[currentLessonId].lab.hint};render();}
    if(type==="complete-lab"){const activityId=`${currentLessonId}:lab`;if(!state.completedActivities.includes(activityId)){state.completedActivities.push(activityId);state.xp+=5;state.todayMinutes+=3;state.studyMinutes+=3;save();toast("Code practice complete · +5 XP");}setView("course");}
    if(type==="save-lesson-note"){const lesson=lessons[action.dataset.id];const body=prompt("Add a note about this lesson:",lesson?.sections[0]?.body||"");if(body?.trim()){state.notes.unshift({title:lesson?.title||"Lesson note",body:body.trim()});save();toast("Note saved to your library.");}}
    if(type==="back-dashboard"){setView("dashboard");}
    if(type==="bookmark"){action.classList.toggle("saved");action.textContent=action.classList.contains("saved")?"♥":"♡";toast(action.classList.contains("saved")?"Saved to your library.":"Removed from saved items.");}
    if(type==="suggest"){const name=prompt("What topic would you like to see in OMNIA?");if(name?.trim())toast(`Thanks — “${name.trim()}” has been noted as a suggestion.`);}
    if(type==="personalize"){toast("Personalized paths will be available when your learning profile is connected.");}
    if(type==="new-note"){const title=prompt("Give your note a title:");if(title?.trim()){const body=prompt("Capture the idea:");if(body?.trim()){state.notes.unshift({title:title.trim(),body:body.trim()});save();render();toast("Note saved to your library.");}}}
    if(type==="delete-note"){state.notes.splice(Number(action.dataset.index),1);save();render();toast("Note removed.");}
    if(type==="save-profile"){const goal=Number(document.querySelector("#goal-time")?.value||15);state.goalMinutes=goal;save();toast("Je dagelijkse leerdoel is opgeslagen.");}
    if(type==="settings"){toast("These settings will be available with account setup.");}
  }
  const answer=e.target.closest("[data-answer]");if(answer){lessonAnswer=Number(answer.dataset.answer);lessonFeedback=null;render();return;}
  const topicButton=e.target.closest("[data-topic]"); if(topicButton){openCourse(topicButton.dataset.topic);return;}
  const relatedTopic=e.target.closest("[data-select-topic]");if(relatedTopic){selectedTopic=topics.find(t=>t.id===relatedTopic.dataset.selectTopic)||topics[0];document.querySelector("#graph-inspector").innerHTML=topicInspector(selectedTopic);drawGraph();return;}
  const named=e.target.closest("[data-topic-name]");if(named){openCatalogTopic(named.dataset.topicName);return;}
  const catalogTopic=e.target.closest("[data-catalog-topic]");if(catalogTopic){closeSearch();openCatalogTopic(catalogTopic.dataset.catalogTopic);return;}
  const searchTopic=e.target.closest("[data-search-topic]");if(searchTopic){selectedTopic=topics.find(t=>t.id===searchTopic.dataset.searchTopic);closeSearch();setView("graph");return;}
  const query=e.target.closest("[data-search-query]");if(query){document.querySelector("#global-search").value=query.dataset.searchQuery;searchResults(query.dataset.searchQuery);}
  const mode=e.target.closest("[data-graph-mode]");if(mode){document.querySelectorAll("[data-graph-mode]").forEach(x=>x.classList.toggle("selected",x.dataset.graphMode===mode.dataset.graphMode));const personal=mode.dataset.graphMode==="personal",learnedTopics=topics.filter(topic=>topicProgress(topic.id)>0);if(personal&&!learnedTopics.length){selectedTopic=null;document.querySelector("#graph-inspector").innerHTML='<div class="inspector-empty"><span>◎</span><p>Your personal map starts empty. Complete a lesson or learn a country to add your first subject.</p><button class="text-link" data-view="explore">Browse subjects →</button></div>';}else{if(personal&&!learnedTopics.some(topic=>topic.id===selectedTopic?.id))selectedTopic=learnedTopics[0];if(!personal&&!selectedTopic)selectedTopic=topics[0];document.querySelector("#graph-inspector").innerHTML=topicInspector(selectedTopic);}drawGraph(document.querySelector("#graph-filter")?.value||"");}
  const promptButton=e.target.closest("[data-prompt]");if(promptButton){document.querySelector("#tutor-prompt").value=promptButton.dataset.prompt;document.querySelector("#tutor-form").requestSubmit();}
  const modeButton=e.target.closest(".mode-button[data-mode]");if(modeButton){document.querySelectorAll(".mode-button").forEach(x=>{x.classList.remove("active");x.querySelector(".mode-check").textContent=""});modeButton.classList.add("active");modeButton.querySelector(".mode-check").textContent="✓";toast(`${modeButton.dataset.mode} mode selected.`);}
  if(e.target.closest(".inspector-close")){selectedTopic=null;document.querySelector("#graph-inspector").innerHTML=topicInspector(null);drawGraph();}
});
document.querySelector("#page-content").addEventListener("input",e=>{
  if(e.target.id==="language-filter"){languageFilter=e.target.value;const position=e.target.selectionStart;render();const input=document.querySelector("#language-filter");input.focus();input.setSelectionRange(position,position);}
  if(e.target.id==="language-word-filter"){const query=e.target.value.toLocaleLowerCase();document.querySelectorAll(".language-dictionary-item").forEach((item)=>item.hidden=!item.textContent.toLocaleLowerCase().includes(query));}
  if(e.target.id==="explore-filter"){exploreFilter=e.target.value;const pos=e.target.selectionStart;render();const input=document.querySelector("#explore-filter");input.focus();input.setSelectionRange(pos,pos);}
  if(e.target.id==="global-search"){searchIndex=0;searchResults(e.target.value);}
});
document.querySelector("#page-content").addEventListener("change",e=>{
  if(e.target.id==="language-level")state.languageLevel=e.target.value;
  if(e.target.id==="language-goal")state.languageGoal=e.target.value;
  if(e.target.id==="language-daily-goal")state.goalMinutes=Number(e.target.value);
  if(["language-level","language-goal","language-daily-goal"].includes(e.target.id)){save();render();toast("Je leerdoel is opgeslagen.");}
});
document.querySelector("#search-trigger").addEventListener("click",openSearch);
document.querySelector("#menu-toggle").addEventListener("click",()=>document.querySelector("#sidebar").classList.toggle("mobile-open"));
document.querySelector("#search-overlay").addEventListener("click",e=>{if(e.target.id==="search-overlay")closeSearch();});
document.querySelector("#global-search").addEventListener("keydown",e=>{const results=[...document.querySelectorAll("#search-results [data-language-code]")];if(e.key==="Escape")closeSearch();if(e.key==="ArrowDown"&&results.length){e.preventDefault();searchIndex=(searchIndex+1)%results.length;searchResults(e.target.value);}if(e.key==="ArrowUp"&&results.length){e.preventDefault();searchIndex=(searchIndex-1+results.length)%results.length;searchResults(e.target.value);}if(e.key==="Enter")results[searchIndex]?.click();});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch();}if(e.key==="Escape")closeSearch();});
document.querySelector("#page-content").addEventListener("submit",e=>{
  if(e.target.matches("#custom-language-form")){
    e.preventDefault();
    const form=new FormData(e.target);
    const name=String(form.get("name")||"").trim();
    const nativeName=String(form.get("nativeName")||"").trim()||name;
    if(!name){toast("Vul de naam van de taal in.");return;}
    const existing=[...(window.OMNIA_LANGUAGES||[]),...state.customLanguages].find((language)=>language.name.toLocaleLowerCase()===name.toLocaleLowerCase()||language.nativeName.toLocaleLowerCase()===name.toLocaleLowerCase());
    if(existing){state.targetLanguage=existing.code;languageFilter="";save();setView("course");toast(`${existing.name} staat al in je talenlijst.`);return;}
    const slug=name.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const code=`custom-${slug||Date.now()}`;
    state.customLanguages.push({code,name,nativeName});
    state.targetLanguage=code;languageFilter="";save();setView("course");toast(`${name} toegevoegd. Voeg nu je eerste woorden toe.`);
    return;
  }
  if(e.target.matches("#language-word-form")){
    e.preventDefault();
    const form=new FormData(e.target);
    const source=String(form.get("source")||"").trim(),target=String(form.get("target")||"").trim(),sound=String(form.get("sound")||"").trim();
    if(!source||!target){toast("Vul beide vertalingen in om je woord op te slaan.");return;}
    const id=`custom-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
    state.languageWords.push({id,languageCode:state.targetLanguage,nl:source,target,sound});
    save();render();toast("Toegevoegd aan je persoonlijke woordenlijst.");
    document.querySelector("#add-language-word")?.scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  if(!e.target.matches("#language-answer-form"))return;
  e.preventDefault();
  const phrase=languageSession?.items[languageSession.index];
  if(!phrase)return;
  const input=e.target.elements.answer;
  answerLanguageQuestion(phrase,normalizeLanguageAnswer(input.value)===normalizeLanguageAnswer(phrase.target));
});
document.querySelector("#page-content").addEventListener("click",e=>{if(e.target.closest(".toggle"))e.target.closest(".toggle").classList.toggle("active");});
document.querySelector("#sidebar-streak").textContent=`${Number(state.languageStreak)||0} ${Number(state.languageStreak)===1?"dag":"dagen"} op rij`;
document.querySelector("#profile-level").textContent=state.languageLevel;
render();