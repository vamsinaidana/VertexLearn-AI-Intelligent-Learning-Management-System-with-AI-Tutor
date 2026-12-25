import { useEffect, useState } from "react";
import {
  Clock3,
  Trophy,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  Award,
} from "lucide-react";

const quizData = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    category: "JavaScript",
    level: "Beginner",
    duration: 5,
    questions: [
      {
        question: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "define", "static"],
        answer: 1,
        explanation: "let declares a block-scoped variable in JavaScript.",
      },
      {
        question: "Which method converts JSON text into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        answer: 1,
        explanation: "JSON.parse() converts a JSON string into a JavaScript value.",
      },
      {
        question: "Which operator checks both value and type?",
        options: ["==", "=", "===", "!="],
        answer: 2,
        explanation: "The strict equality operator === checks value and type.",
      },
    ],
  },
  {
    id: 2,
    title: "React Basics",
    category: "React",
    level: "Beginner",
    duration: 5,
    questions: [
      {
        question: "What is React mainly used for?",
        options: ["Database management", "Building user interfaces", "Operating systems", "Networking"],
        answer: 1,
        explanation: "React is a JavaScript library for building user interfaces.",
      },
      {
        question: "Which hook is used to manage state in a function component?",
        options: ["useEffect", "useState", "useRouter", "useClass"],
        answer: 1,
        explanation: "useState adds state to a React function component.",
      },
      {
        question: "What prop helps React identify list items?",
        options: ["idOnly", "indexKey", "key", "name"],
        answer: 2,
        explanation: "The key prop helps React identify elements in a list.",
      },
    ],
  },
  {
    id: 3,
    title: "HTML & CSS Essentials",
    category: "HTML & CSS",
    level: "Beginner",
    duration: 5,
    questions: [
      {
        question: "Which HTML element creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        explanation: "The anchor element <a> creates hyperlinks.",
      },
      {
        question: "Which CSS property changes text color?",
        options: ["font-style", "background", "color", "text-decoration"],
        answer: 2,
        explanation: "The color property sets the foreground text color.",
      },
      {
        question: "Which CSS layout system is designed for one-dimensional layouts?",
        options: ["Flexbox", "Grid", "Float", "Position"],
        answer: 0,
        explanation: "Flexbox is designed primarily for one-dimensional layouts.",
      },
    ],
  },
];

const cardStyle = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const primaryButton = "rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40";
const secondaryButton = "rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40";

export default function Quizzes() {
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lms-quiz-attempts") || "[]");
    } catch {
      return [];
    }
  });

  const questions = activeQuiz?.questions || [];
  const question = questions[currentQuestion];
  const isFinished = Boolean(result);

  function finishQuiz() {
    if (!activeQuiz || result) return;

    const correct = questions.filter(
      (item, index) => answers[index] === item.answer
    ).length;

    const attempt = {
      quizId: activeQuiz.id,
      title: activeQuiz.title,
      score: correct,
      total: questions.length,
      date: new Date().toLocaleDateString(),
    };

    const updatedAttempts = [...attempts, attempt];
    setAttempts(updatedAttempts);
    localStorage.setItem("lms-quiz-attempts", JSON.stringify(updatedAttempts));
    setResult(attempt);
  }

  useEffect(() => {
    if (!activeQuiz || result || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeQuiz, result, timeLeft]);

  useEffect(() => {
    if (activeQuiz && timeLeft === 0 && !result) {
      finishQuiz();
    }
  }, [timeLeft, activeQuiz, result]);

  function startQuiz(quiz) {
    setActiveQuiz(quiz);
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
    setTimeLeft(quiz.duration * 60);
  }

  function backToQuizzes() {
    setActiveQuiz(null);
    setResult(null);
    setAnswers({});
    setCurrentQuestion(0);
    setTimeLeft(0);
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  const completedCount = attempts.length;
  const averageScore = completedCount
    ? Math.round(
        attempts.reduce((sum, item) => sum + (item.score / item.total) * 100, 0) /
          completedCount
      )
    : 0;

  if (activeQuiz && result) {
    const percentage = Math.round((result.score / result.total) * 100);

    return (
      <div className="mx-auto max-w-5xl space-y-6 pb-10" >
        <button onClick={backToQuizzes} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-violet-600">
          <ArrowLeft size={18} /> Back to quizzes
        </button>

        <div className="rounded-3xl bg-gradient-to-br from-violet-700 to-indigo-700 p-8 text-center text-white">
          <Trophy className="mx-auto mb-4" size={48} />
          <p className="text-sm font-medium text-violet-100">Quiz completed!</p>
          <h1 className="mt-2 text-3xl font-bold">{activeQuiz.title}</h1>
          <p className="mt-6 text-6xl font-bold">{percentage}%</p>
          <p style={{ padding:"10px" }} className="mt-2 text-violet-100">
            You answered {result.score} out of {result.total} questions correctly.
          </p>
          <div className="mx-auto mt-6 h-3 max-w-sm overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-white" style={{ width: `${percentage}%` }} />
          </div>
          <p style={{ padding:"10px" }} className="mt-4 font-semibold">
            {percentage >= 70 ? "Great work! Keep learning." : "Good effort! Review the answers and try again."}
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900" style={{ padding:"10px" }}>Answer Review</h2>
          {questions.map((item, index) => {
            const correct = answers[index] === item.answer;
            return (
              <div style={{ marginBottom:"20px" }} key={index} className={cardStyle}>
                <div className="flex items-start gap-3"  >
                  {correct ? (
                    <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-1 shrink-0 text-red-500" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">
                      {index + 1}. {item.question}
                    </p>
                    <p className="mt-3 text-sm text-slate-500">
                      Your answer: {answers[index] === undefined ? "Not answered" : item.options[answers[index]]}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-emerald-700">
                      Correct answer: {item.options[item.answer]}
                    </p>
                    <p className="mt-2 text-sm text-slate-600">{item.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <div className="flex flex-wrap gap-3">
          <button onClick={() => startQuiz(activeQuiz)} className={primaryButton}>
            <span className="inline-flex items-center gap-2"><RotateCcw size={17} /> Retake Quiz</span>
          </button>
          <button onClick={backToQuizzes} className={secondaryButton}>
            Browse Quizzes
          </button>
        </div>
      </div>
    );
  }

  if (activeQuiz && question) {
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3" style={{ marginBottom:"20px" }}>
          <button onClick={backToQuizzes} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-violet-600">
            <ArrowLeft size={18} /> Exit quiz
          </button>
          <div style={{ padding:"10px" }} className={`flex items-center gap-2 rounded-xl px-4 py-2 font-bold ${timeLeft < 60 ? "bg-red-50 text-red-600" : "bg-violet-50 text-violet-700"}`}>
            <Clock3 size={18} /> {formatTime(timeLeft)}
          </div>
        </div>

        <div className={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-2" style={{ padding:"20px" }}>
            <div style={{ padding:"20px" }}>
              <p className="text-sm text-slate-500">{activeQuiz.category} · {activeQuiz.level}</p>
              <h1  className="mt-1 text-2xl font-bold text-slate-900">{activeQuiz.title}</h1>
            </div>
            <span style={{ padding:"10px" }} className="rounded-lg bg-violet-50 px-3 py-2 text-sm font-semibold text-violet-700">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100" style={{ marginBottom:"20px" }}>
            <div className="h-full rounded-full bg-violet-600 transition-all" style={{ width: `${progress}%` }} />
          </div>

          <h2 style={{ padding:"20px" }} className="mt-8 text-xl font-bold leading-relaxed text-slate-900">
            {question.question}
          </h2>

          <div className="mt-6 space-y-3" style={{ padding:"10px" }}>
            {question.options.map((option, index) => {
              const selected = answers[currentQuestion] === index;
              return (
                <button style={{ marginBottom:"10px" }}
                  key={index}
                  onClick={() => setAnswers((previous) => ({ ...previous, [currentQuestion]: index }))}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                    selected
                      ? "border-violet-500 bg-violet-50 text-violet-800"
                      : "border-slate-200 text-slate-700 hover:border-violet-300 hover:bg-slate-50"
                  }`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                    selected ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600"
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="font-medium">{option}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              onClick={() => setCurrentQuestion((previous) => Math.max(0, previous - 1))}
              disabled={currentQuestion === 0}
              className={secondaryButton}
            >
              <span className="inline-flex items-center gap-2"><ArrowLeft size={17} /> Previous</span>
            </button>

            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestion((previous) => previous + 1)}
                className={primaryButton}
              >
                <span className="inline-flex items-center gap-2">Next <ArrowRight size={17} /></span>
              </button>
            ) : (
              <button onClick={finishQuiz} className={primaryButton}>
                Submit Quiz
              </button>
            )}
          </div>

          <p className="mt-4 text-center text-sm text-slate-500">
            {Object.keys(answers).length} of {questions.length} questions answered
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10" >
      <div>
        <p className="text-sm font-semibold text-violet-600">TEST YOUR KNOWLEDGE</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Quizzes & Assessments</h1>
        <p className="mt-2 text-slate-500" style={{ padding:"20px" }}>Practice what you learn and track your progress.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3" style={{ marginBottom:"20px" }}>
        <div className={cardStyle}>
          <ClipboardList className="text-violet-600" size={25} />
          <p className="mt-4 text-3xl font-bold text-slate-900">{quizData.length}</p>
          <p className="mt-1 text-sm text-slate-500">Available quizzes</p>
        </div>
        <div className={cardStyle}>
          <CheckCircle2 className="text-emerald-600" size={25} />
          <p className="mt-4 text-3xl font-bold text-slate-900">{completedCount}</p>
          <p className="mt-1 text-sm text-slate-500">Attempts completed</p>
        </div>
        <div className={cardStyle}>
          <Award className="text-amber-500" size={25} />
          <p className="mt-4 text-3xl font-bold text-slate-900">{averageScore}%</p>
          <p className="mt-1 text-sm text-slate-500">Average score</p>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900" style={{ padding:"20px" }}>Available Quizzes</h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"  >
          {quizData.map((quiz) => {
            const bestAttempt = attempts
              .filter((attempt) => attempt.quizId === quiz.id)
              .reduce((best, item) => Math.max(best, Math.round((item.score / item.total) * 100)), 0);

            return (
              <div key={quiz.id} className={`${cardStyle} flex flex-col`} >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700" style={{ padding:"10px" }}>{quiz.category}</span>
                  <span className="text-xs font-medium text-slate-500" style={{ padding:"10px" }}>{quiz.level}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900" style={{ padding:"5px" }}>{quiz.title}</h3>
                <div className="mt-4 flex gap-4 text-sm text-slate-500" style={{ padding:"10px" }}>
                  <span className="flex items-center gap-1"><ClipboardList size={16} /> {quiz.questions.length} questions</span>
                  <span className="flex items-center gap-1"><Clock3 size={16} /> {quiz.duration} min</span>
                </div>
                {bestAttempt > 0 && (
                  <p className="mt-3 text-sm font-semibold text-emerald-700" style={{ padding:"10px" }}>Best score: {bestAttempt}%</p>
                )}
                <button onClick={() => startQuiz(quiz)} className={`${primaryButton} mt-6 w-full`}>
                  {bestAttempt > 0 ? "Try Again" : "Start Quiz"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {attempts.length > 0 && (
        <section style={{ marginTop: "20px" }}>
          <h2 className="mb-4 text-xl font-bold text-slate-900" style={{ padding:"20px" }}>Recent Attempts</h2>
          <div  className={cardStyle}>
            {attempts.slice().reverse().slice(0, 5).map((attempt, index) => (
              <div key={`${attempt.quizId}-${index}`} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 py-3 last:border-0">
                <div style={{ padding:"10px" }}>
                  <p className="font-semibold text-slate-800">{attempt.title}</p>
                  <p className="text-xs text-slate-500">{attempt.date}</p>
                </div>
                <span className="rounded-lg bg-violet-50 px-3 py-2 text-sm font-bold text-violet-700">
                  {attempt.score}/{attempt.total} · {Math.round((attempt.score / attempt.total) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
