import { useState } from "react";
import {
  Brain, Send, Sparkles, BookOpen, GraduationCap,
  ClipboardList, RefreshCw, Bot, User, Lightbulb
} from "lucide-react";

const suggestions = [
  "Explain React Hooks with examples",
  "Create a 7-day JavaScript study plan",
  "Give me 5 Python practice questions",
  "Explain SQL JOIN operations",
];

function generateResponse(message, mode) {
  const query = message.toLowerCase();

  if (mode === "study") {
    return `Your personalized study plan for ${message}:

Day 1: Understand the fundamentals.
Day 2: Learn important concepts and syntax.
Day 3: Study practical examples.
Day 4: Practice beginner exercises.
Day 5: Solve intermediate problems.
Day 6: Build a small practical project.
Day 7: Revise and take a self-assessment.

Tip: Spend 1–2 hours daily and practice what you learn.

Demo response: This plan is generated locally, not by a live AI model.`;
  }

  if (mode === "quiz") {
    return `Practice Quiz: ${message}

1. What is the main purpose of ${message}?
   A) Understand its core concepts
   B) Ignore the fundamentals
   C) Avoid practical work
   D) None of these

2. Which approach helps you learn best?
   A) Memorizing only
   B) Practical implementation
   C) Skipping examples
   D) Avoiding practice

3. What should you do after learning the basics?
   A) Stop learning
   B) Practice real examples
   C) Ignore errors
   D) Skip revision

Try answering these questions in your notebook.

Demo quiz: These are sample questions, not an AI-generated or evaluated assessment.`;
  }

  if (query.includes("javascript") || query.includes("js")) {
    return `JavaScript is a programming language used to create interactive web applications.

Important concepts:
1. Variables: let, const
2. Data types
3. Functions
4. Arrays and objects
5. DOM manipulation
6. Promises and async/await
7. ES6 features

Example:

const greet = (name) => {
  return "Hello " + name;
};

console.log(greet("Student"));

Practice: Write a function that reverses a string.`;
  }

  if (query.includes("react") || query.includes("hook")) {
    return `React Hooks let functional components use React features.

1. useState - Manages component state.
2. useEffect - Handles side effects.
3. useContext - Shares data.
4. useRef - Stores references.
5. useMemo - Memoizes calculations.

Example:

const [count, setCount] = useState(0);

Practice: Create a counter using useState.`;
  }

  if (query.includes("python")) {
    return `Python is a beginner-friendly programming language.

Important concepts:
1. Variables and data types
2. Conditional statements
3. Loops
4. Functions
5. Lists and dictionaries

Example:

for number in range(1, 6):
    print(number)

Practice: Find the largest of three numbers.`;
  }

  if (query.includes("sql")) {
    return `SQL is used to manage relational databases.

Important concepts:
1. SELECT
2. INSERT
3. UPDATE
4. DELETE
5. JOIN
6. GROUP BY

Example:

SELECT * FROM students;

Practice: Write a query to retrieve all students.`;
  }

  return `Let's learn about "${message}".

1. Understand the definition.
2. Learn the main concepts.
3. Study practical examples.
4. Practice by writing your own code.
5. Review your mistakes.

This is a predefined frontend demo response, not a live AI-generated answer.`;
}

export default function AITutor() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! 👋 I'm your LMS AI Tutor demo. Choose a learning mode or ask me a question.",
    },
  ]);

  const [input, setInput] = useState("");
  const [mode, setMode] = useState("chat");

  function selectMode(nextMode) {
    setMode(nextMode);

    const modeMessages = {
      chat: "Ask me any question about your learning.",
      study: "Study Planner selected! Enter a topic such as JavaScript, React or Python, then click Generate Plan.",
      quiz: "Quiz Generator selected! Enter a topic such as JavaScript, React or Python, then click Generate Quiz.",
    };

    setMessages((previous) => [
      ...previous,
      { role: "assistant", content: modeMessages[nextMode] },
    ]);
  }

  function sendMessage(text = input) {
    const question = text.trim();
    if (!question) return;

    const response = generateResponse(question, mode);

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question },
      { role: "assistant", content: response },
    ]);

    setInput("");
  }

  function clearChat() {
    setMessages([
      {
        role: "assistant",
        content: "Chat cleared! Choose a mode and start learning.",
      },
    ]);
    setMode("chat");
  }

  const placeholder = mode === "study"
    ? "Enter a topic for your study plan..."
    : mode === "quiz"
    ? "Enter a topic for your quiz..."
    : "Ask anything about your learning...";

  const sendLabel = mode === "study"
    ? "Generate Plan"
    : mode === "quiz"
    ? "Generate Quiz"
    : "Send";

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">
          Your personal learning assistant
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">AI Tutor</h1>
        <p className="mt-2 text-slate-500" style={{ padding:"10px" }}>
          Explore concepts, create study plans and practice your skills.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" style={{ marginBottom: "20px" }}>
        <button onClick={() => selectMode("chat")}
          className={`rounded-2xl border p-4 text-left ${mode === "chat" ? "border-violet-300 bg-violet-50" : "border-slate-100 bg-white"}`}>
          <BookOpen className="text-violet-600" size={23} />
          <h3 className="mt-3 font-bold text-slate-900">Ask Tutor</h3>
          <p className="mt-1 text-xs text-slate-500">Understand concepts</p>
        </button>

        <button onClick={() => selectMode("study")}
          className={`rounded-2xl border p-4 text-left ${mode === "study" ? "border-violet-300 bg-violet-50" : "border-slate-100 bg-white"}`}>
          <GraduationCap className="text-blue-600" size={23} />
          <h3 className="mt-3 font-bold text-slate-900">Study Planner</h3>
          <p className="mt-1 text-xs text-slate-500">Create study plans</p>
        </button>

        <button onClick={() => selectMode("quiz")}
          className={`rounded-2xl border p-4 text-left ${mode === "quiz" ? "border-violet-300 bg-violet-50" : "border-slate-100 bg-white"}`}>
          <ClipboardList className="text-orange-600" size={23} />
          <h3 className="mt-3 font-bold text-slate-900">Quiz Generator</h3>
          <p className="mt-1 text-xs text-slate-500">Practice questions</p>
        </button>
      </section>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" style={{ padding:"20px" }}>
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
              <Brain size={23} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Vertexon Learning Assistant</h2>
             </div>
          </div>

          <button onClick={clearChat}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100">
            <RefreshCw size={15} /> Clear chat
          </button>
        </div>

        <div className="min-h-[360px] max-h-[520px] space-y-5 overflow-y-auto bg-slate-50 p-5" >
          {messages.map((message, index) => (
            <div style={{ padding:"10px" }} key={index} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${message.role === "user" ? "bg-violet-600 text-white" : "bg-white text-violet-600"}`} style={{ padding:"10px" }}>
                {message.role === "user" ? <User size={18} /> : <Bot size={19} />}
              </div>
              <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl p-4 text-sm leading-7 ${message.role === "user" ? "bg-violet-600 text-white" : "border border-slate-100 bg-white text-slate-700 shadow-sm"}`} style={{ padding:"10px" }}>
                {message.content}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 p-5">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-500" style={{ padding:"20px" }}>
            <Lightbulb size={15} className="text-amber-500" />
            Suggested questions
          </div>

          <div className="mb-5 flex flex-wrap gap-2" style={{ padding:"20px" }}>
            {suggestions.map((suggestion) => (
              <button key={suggestion} onClick={() => sendMessage(suggestion)}
                className="rounded-full border border-violet-100 bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700 hover:bg-violet-100">
                {suggestion}
              </button>
            ))}
          </div>

          <form onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }} className="flex flex-col gap-3 sm:flex-row">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={placeholder}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
            <button type="submit" disabled={!input.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40">
              <Send size={17} /> {sendLabel}
            </button>
          </form>
        </div>
      </section>

      
    </div>
  );
}
