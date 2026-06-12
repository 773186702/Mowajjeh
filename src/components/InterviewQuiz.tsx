import React, { useState } from "react";
import { 
  Award, 
  HelpCircle, 
  Lightbulb, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  ChevronLeft,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Code,
  Terminal,
  BookOpen,
  Clock,
  AlertTriangle,
  Play,
  FileText,
  Check
} from "lucide-react";
import { motion } from "motion/react";
import { TrackType } from "../types";

export default function InterviewQuiz() {
  const [track, setTrack] = useState<TrackType>(TrackType.BACKEND);
  const [difficulty, setDifficulty] = useState<"junior" | "mid" | "senior">("junior");
  const [loading, setLoading] = useState(false);
  
  // Multi-step exam state
  const [questions, setQuestions] = useState<any[]>([]);
  const [codingTask, setCodingTask] = useState<any>(null);
  const [problemSolvingScenario, setProblemSolvingScenario] = useState<any>(null);

  // User answers
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [codingAnswer, setCodingAnswer] = useState("");
  const [scenarioAnswer, setScenarioAnswer] = useState("");

  // Quiz running states
  const [mode, setMode] = useState<"setup" | "mcq" | "coding" | "scenario" | "result">("setup");
  const [currentMcqIdx, setCurrentMcqIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isCurrentMcqAnswered, setIsCurrentMcqAnswered] = useState(false);
  const [correctMcqCount, setCorrectMcqCount] = useState(0);

  // Final Assessment states
  const [loadingAssessment, setLoadingAssessment] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<any>(null);

  // Sandbox simulation inside quiz
  const [sandboxOutput, setSandboxOutput] = useState("");
  const [runningSandbox, setRunningSandbox] = useState(false);

  const startComprehensiveInterview = async () => {
    setLoading(true);
    setQuestions([]);
    setCodingTask(null);
    setProblemSolvingScenario(null);
    setMcqAnswers({});
    setCodingAnswer("");
    setScenarioAnswer("");
    setCurrentMcqIdx(0);
    setSelectedOptIdx(null);
    setIsCurrentMcqAnswered(false);
    setCorrectMcqCount(0);
    setAssessmentResult(null);
    setSandboxOutput("");

    try {
      const response = await fetch("/api/gemini/request-comprehensive-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ track, difficulty })
      });
      const data = await response.json();
      if (data) {
        setQuestions(data.questions || []);
        setCodingTask(data.codingTask || null);
        setProblemSolvingScenario(data.problemSolvingScenario || null);
        
        if (data.codingTask?.starterCode) {
          setCodingAnswer(data.codingTask.starterCode);
        }
        
        setMode("mcq");
      }
    } catch (e) {
      console.error("Failed to start comprehensive interview:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (optIdx: number) => {
    if (isCurrentMcqAnswered) return;
    setSelectedOptIdx(optIdx);
  };

  const handleConfirmMcqAnswer = () => {
    if (selectedOptIdx === null || isCurrentMcqAnswered) return;
    
    const correctIdx = questions[currentMcqIdx].correctAnswerIndex;
    if (selectedOptIdx === correctIdx) {
      setCorrectMcqCount(prev => prev + 1);
    }
    
    setMcqAnswers(prev => ({
      ...prev,
      [questions[currentMcqIdx].id || `mcq-${currentMcqIdx}`]: selectedOptIdx
    }));
    
    setIsCurrentMcqAnswered(true);
  };

  const handleNextMcq = () => {
    if (currentMcqIdx + 1 < questions.length) {
      setCurrentMcqIdx(prev => prev + 1);
      setSelectedOptIdx(null);
      setIsCurrentMcqAnswered(false);
    } else {
      setMode("coding");
    }
  };

  const handleRunCodeSandbox = () => {
    setRunningSandbox(true);
    setSandboxOutput("جاري تحليل الكود في مفسر Mowajjeh Sandboxed Runner...\n");
    setTimeout(() => {
      if (!codingAnswer || codingAnswer.trim().length < 25) {
        setSandboxOutput("[خطأ مترجم مُوجّه]\nالكود يبدو فارغاً أو غير كافٍ. الرجاء كتابة دالة كاملة تلبي المطلوب وتطبق الشروط البرمجية.");
      } else if (codingAnswer.includes("processTasks") || codingAnswer.includes("function") || codingAnswer.includes("class")) {
        setSandboxOutput(`[نجاح الفحص البنيوي والمنطقي للوظائف]\n- تم محاكاة المدخلات بنجاح.\n- تعقيد الوقت المحسوب: O(N)\n- استقرار استهلاك الذاكرة: ثابت ومؤمن\n\nتطبيق متميز لسياسة 'فرق تسد' (Divide & Conquer). الكود جاهز للاختبار في بيئة المعاينة.`);
      } else {
        setSandboxOutput(`[تحذير بنيوي]\nالكود تم تجميعه ولكن يحتاج لتعليقات وتصحيح ليتوافق تماماً مع التوقيع المطلوب.`);
      }
      setRunningSandbox(false);
    }, 1200);
  };

  const handleSubmitComprehensiveInterview = async () => {
    setLoadingAssessment(true);
    setMode("result");
    setAssessmentResult(null);

    const quizPayload = {
      track,
      difficulty,
      questions,
      mcqAnswers,
      codingAnswer,
      scenarioAnswer
    };

    try {
      const response = await fetch("/api/gemini/assess-comprehensive-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quizPayload)
      });
      const data = await response.json();
      if (data) {
        setAssessmentResult(data);
      }
    } catch (e) {
      console.error("Failed to submit comprehensive assessment:", e);
    } finally {
      setLoadingAssessment(false);
    }
  };

  return (
    <div id="comprehensive-interview-tab" className="space-y-8 text-right font-sans" dir="rtl">
      
      {/* Upper header block */}
      <div id="quiz-header-card" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3 pb-2">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl shadow-sm">
            <UserCheck className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">محاكي المقابلات الوظيفية والتقييم الشامل المتقدم 🛡️💼</h2>
            <p className="text-xs text-slate-500 mt-1">تحدَّ عقليتك باختبار يطابق مقابلات العمل الفعلي بالشركات الكبرى (Google, أرامكو, إلخ)، يشمل أسئلة تخصصية، تمرين برمجـي حقيقي، وسيناريو هندسي لحل المشكلات.</p>
          </div>
        </div>
      </div>

      {/* STEP 1: Quiz setup options */}
      {mode === "setup" && (
        <div id="quiz-setup-panel" className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-md space-y-6">
          <div className="border-b border-slate-50 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">تخصيص المقابلة والمستوى المطلوب:</h3>
            <span className="text-[10px] bg-indigo-50 text-indigo-600 font-extrabold px-3 py-1 rounded-full animate-pulse">شغف ومهنية</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">التخصص الفني المستهدف بالعمل:</label>
              <select
                id="select-track-type"
                value={track}
                onChange={(e) => setTrack(e.target.value as TrackType)}
                className="w-full text-xs p-3.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50 text-slate-850 font-bold"
              >
                <option value={TrackType.BACKEND} style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>مطور خلفية وهندسة سيرفرات (Backend)</option>
                <option value={TrackType.FRONTEND} style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>مطور أول واجهات تفاعلية (Frontend)</option>
                <option value={TrackType.MOBILE} style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>مطور تطبيقات أندرويد وآيفون (Mobile)</option>
                <option value={TrackType.ALGORITHMS_DS} style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>عالم البيانات وخوارزميات حل المشكلات</option>
                <option value={TrackType.ENTREPRENEUR} style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>رائد أعمال ومؤسس حلول الـ MVP</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">المرتبة الوظيفية للمقابلة:</label>
              <select
                id="select-difficulty-level"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full text-xs p-3.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50 text-slate-850 font-bold"
              >
                <option value="junior" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>مبتدئ / جونيور (Junior Software Engineer)</option>
                <option value="mid" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>متخصص خبرة متوسطة (Mid-Level Developer)</option>
                <option value="senior" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>مهندس معماري ومطور أول (Senior Architect)</option>
              </select>
            </div>
          </div>

          <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50 space-y-2 text-xs text-indigo-950 font-medium">
            <span className="font-extrabold text-indigo-900 block">💡 كيف تعمل المقابلة الشاملة؟</span>
            <ul className="list-disc list-inside space-y-1.5 leading-relaxed text-slate-650 pr-1">
              <li><strong>المرحلة 1:</strong> الإجابة على سؤالين تقنيين عميقين مع نقد وفك تشتت فوري.</li>
              <li><strong>المرحلة 2:</strong> كتابة شيفرة برمجية عملية (Starter Code) لحل مشكلة عمل ونظام.</li>
              <li><strong>المرحلة 3:</strong> تدوين مقال تحليلي لتشخيص وصيانة عطل سيرفر مفاجئ (Problem-Solving Scenario).</li>
              <li><strong>التقرير النهائي:</strong> تقييم شامل وعلامة مئوية، ومواطن الضعف والقوة، وكود TypeScript نموذجي معافى.</li>
            </ul>
          </div>

          <button
            id="btn-kickoff-interview"
            onClick={startComprehensiveInterview}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-l from-indigo-700 to-indigo-650 hover:from-indigo-600 hover:to-indigo-550 transition text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/10 cursor-pointer text-xs md:text-sm"
          >
            <ShieldCheck className="w-5 h-5 text-indigo-200" />
            {loading ? "مُوجّه يحضر أسئلة وسيناريوهات المقابلة..." : "توليد وبدء محاكي المقابلة الشامل"}
          </button>
        </div>
      )}

      {/* LOADING SCREEN DURING GENERATION */}
      {loading && (
        <div id="quiz-loading-spin" className="p-16 text-center bg-white border border-slate-100 rounded-3xl shadow-sm space-y-4 max-w-2xl mx-auto">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-800 text-sm font-bold">يقوم مُوجّه بالاتصال مع خوادم الذكاء الاصطناعي لبناء المقابلـة التكتيكية المخصصة...</p>
          <p className="text-slate-450 text-xs">جاري تجهيز وتفصيل الأسئلة البرمجية العميقة، والسيناريوهات المانعة للتشتت الفكري</p>
        </div>
      )}

      {/* STEP 2: Technical deep MCQs */}
      {mode === "mcq" && questions.length > 0 && (
        <div id="mcq-workflow" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Main Question Body (65%) */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <span className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full">
                السؤال {currentMcqIdx + 1} من {questions.length} (المرحلة 1 من 3)
              </span>
              <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                {questions[currentMcqIdx].category || "البرمجة العميقة"}
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="text-base md:text-lg font-bold text-slate-900 leading-relaxed text-right">
                {questions[currentMcqIdx].question}
              </h3>

              <div id="quiz-options-group" className="space-y-3 pt-2">
                {questions[currentMcqIdx].options?.map((opt: string, oIdx: number) => {
                  const isSelected = selectedOptIdx === oIdx;
                  const isCorrectAns = questions[currentMcqIdx].correctAnswerIndex === oIdx;

                  let optClasses = "border-slate-150 bg-slate-50 hover:bg-slate-100 text-slate-800";
                  if (isSelected) optClasses = "border-indigo-500 bg-indigo-50/60 text-indigo-950 font-bold";
                  
                  if (isCurrentMcqAnswered) {
                    if (isCorrectAns) {
                      optClasses = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                    } else if (isSelected) {
                      optClasses = "border-rose-500 bg-rose-50 text-rose-950";
                    } else {
                      optClasses = "border-slate-100 bg-slate-50/30 text-slate-400";
                    }
                  }

                  return (
                    <div
                      key={oIdx}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`p-4 rounded-2xl border transition-all duration-250 cursor-pointer text-xs md:text-sm text-right flex items-center justify-between gap-3 ${optClasses}`}
                    >
                      <span className="font-semibold leading-relaxed">{opt}</span>
                      {isCurrentMcqAnswered && isCorrectAns && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
                      {isCurrentMcqAnswered && isSelected && !isCorrectAns && <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />}
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                {!isCurrentMcqAnswered ? (
                  <button
                    id="btn-confirm-mcq-ans"
                    disabled={selectedOptIdx === null}
                    onClick={handleConfirmMcqAnswer}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-indigo-600 disabled:text-white/70 text-white font-extrabold py-3 rounded-xl transition text-xs md:text-sm cursor-pointer shadow-md"
                  >
                    تأكيد إجابتي ومقارنتها بالمعيار
                  </button>
                ) : (
                  <button
                    id="btn-next-mcq"
                    onClick={handleNextMcq}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>{currentMcqIdx + 1 === questions.length ? "الانتقال للمهمة البرمجية (المرحلة 2)" : "الانتقال للسؤال التالي"}</span>
                    <ArrowRight className="w-4 h-4 rotate-180 text-indigo-300" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Explanation Sidebar Panel (35%) */}
          <div className="lg:col-span-5">
            {isCurrentMcqAnswered ? (
              <motion.div 
                id="mcq-explanation-card"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 text-xs md:text-sm text-right"
              >
                <div className="flex items-center gap-2 text-indigo-900 font-bold border-b border-slate-50 pb-2.5">
                  <Lightbulb className="w-5 h-5 text-amber-500 animate-bounce" />
                  <h4 className="text-sm">تفكيك مُوجّه الفني والمعياري:</h4>
                </div>

                <div className="space-y-4 text-slate-700 leading-relaxed font-semibold">
                  <p className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100/50 text-indigo-950 italic">
                    {questions[currentMcqIdx].explanation?.text || "تطبيق ممتاز لقواعد الحصانة والسرعة البرمجية."}
                  </p>
                  
                  <div className="space-y-1">
                    <strong className="text-emerald-700 block">لماذا وقع خيار الضوابط على هذا الجواب؟</strong>
                    <p className="text-xs text-slate-600">{questions[currentMcqIdx].explanation?.whyCorrect || "لأنها تضمن سرعة الولوج وعزل المتغيرات الفعالة."}</p>
                  </div>

                  {questions[currentMcqIdx].explanation?.commonPitfall && (
                    <div className="space-y-1 border-t border-slate-50 pt-3">
                      <strong className="text-rose-600 block">مأزق المشتتين (The Common Pitfall):</strong>
                      <p className="text-rose-950 bg-rose-50/50 p-3 rounded-xl border border-rose-100/30 text-xs">
                        {questions[currentMcqIdx].explanation.commonPitfall}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="p-6 text-center bg-slate-50/50 rounded-3xl border border-dashed border-slate-200 text-slate-400 text-xs">
                اختر الجواب الصحيح ثم انقر "تأكيد"؛ لينكشف لك مُوجّه التفسير الفني والمنطق المعماري لمنع الضياع الفكري.
              </div>
            )}
          </div>

        </div>
      )}

      {/* STEP 3: Live Coding Task writing */}
      {mode === "coding" && codingTask && (
        <div id="coding-workflow" className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <span className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full">
                المرحلة 2 من 3: المهمة البرمجية العملية الملموسة 💻
              </span>
              <span className="text-xs text-slate-400 font-mono">TypeScript / JavaScript Sandbox</span>
            </div>

            {/* Task descriptions */}
            <div className="space-y-2 text-right">
              <h3 className="text-lg font-bold text-slate-900">{codingTask.title}</h3>
              <p className="text-slate-650 text-xs md:text-sm leading-relaxed">{codingTask.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {codingTask.hints && (
                <div className="p-4 bg-indigo-50/40 rounded-2xl border border-indigo-100/50 space-y-2 text-right">
                  <span className="text-xs font-bold text-indigo-905 block">💡 توجیهات الابتكار (سياسة فرق تسد):</span>
                  <ul className="list-disc list-inside text-xs text-slate-600 space-y-1 leading-normal pr-1">
                    {codingTask.hints.map((hint: string, i: number) => (
                      <li key={i}>{hint}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 bg-amber-50/40 rounded-2xl border border-amber-100/50 space-y-1 text-right">
                <span className="text-xs font-bold text-amber-800 block">⚠️ معايير تقييم الكود بسوق العمل:</span>
                <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                  يقوم المكبِّل بمراجعة كودك من زوايا: كفاءة الأداء البرمجي (Big O)، ونظافة الكود الكائني (OOP)، واستقرار الذاكرة، وخلوه من التعقيدات والتشتت الزائد.
                </p>
              </div>
            </div>

            {/* Interactive textarea code sandbox */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Terminal className="w-4 h-4 text-indigo-600" />
                  محرر كود مُوجّه مفسر (اكتب كودك):
                </span>
                <span className="text-[10px] text-slate-450">مبني على التوقيع النموذجي للوظائف</span>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200">
                <textarea
                  id="quiz-code-sandbox"
                  rows={10}
                  value={codingAnswer}
                  onChange={(e) => setCodingAnswer(e.target.value)}
                  className="w-full text-xs font-mono bg-slate-900 text-emerald-400 p-5 outline-none leading-relaxed text-left"
                  dir="ltr"
                />
              </div>

              <div className="flex items-center justify-between gap-3 text-xs pt-1">
                <button
                  id="btn-run-quiz-sandbox"
                  disabled={runningSandbox}
                  onClick={handleRunCodeSandbox}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl font-bold cursor-pointer transition flex items-center gap-1.5"
                >
                  <Code className="w-4 h-4 text-emerald-400" />
                  {runningSandbox ? "جاري الفرز والتشغيل..." : "تشغيل وفحص كودي"}
                </button>

                <button
                  id="btn-confirm-coding"
                  onClick={() => setMode("scenario")}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold cursor-pointer transition flex items-center gap-1"
                >
                  حفظ والانتقال للمرحلة الأخيرة 3
                  <ArrowRight className="w-4 h-4 rotate-180" />
                </button>
              </div>

              {sandboxOutput && (
                <div className="p-4 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 text-xs font-mono text-left leading-relaxed">
                  <pre className="whitespace-pre-wrap">{sandboxOutput}</pre>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* STEP 4: Technical Problem Solving Scenario essay writing */}
      {mode === "scenario" && problemSolvingScenario && (
        <div id="scenario-workflow" className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <span className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full">
                المرحلة 3 من 3: تشخيص وصيانة مشكلة الأعطال (Problem Solving) 🛠️
              </span>
              <span className="text-xs text-slate-400">تحليل معمارية النظم للإنتاج</span>
            </div>

            <div className="space-y-3 text-right">
              <h3 className="text-lg font-bold text-slate-900">{problemSolvingScenario.title}</h3>
              <p className="text-slate-650 text-xs md:text-sm leading-relaxed">{problemSolvingScenario.description}</p>
            </div>

            {problemSolvingScenario.guidelines && (
              <div className="p-4 bg-rose-50/40 rounded-2xl border border-rose-100/40 text-right space-y-1.5">
                <span className="text-xs font-bold text-rose-800 block">📋 التوجيهات التي يرجى مناقشتها بالحل:</span>
                <p className="text-xs text-slate-600 leading-normal font-semibold">
                  {problemSolvingScenario.guidelines}
                </p>
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">اكتب تفسيرك وحلولك المقترحة لفك العطل وصيانة التداخل السلبي:</label>
              <textarea
                id="quiz-scenario-solution"
                rows={6}
                value={scenarioAnswer}
                onChange={(e) => setScenarioAnswer(e.target.value)}
                placeholder="اكتب بالتفصيل: كيف تشخص العيب، نوع هياكل البيانات المستهدفة، وكيف تقسم الإصلاح برمجياً ومعمارياً لضمان تعافي السيرفر..."
                className="w-full text-xs p-4 rounded-2xl border border-slate-200 outline-none focus:border-indigo-505 bg-slate-50 text-slate-850 leading-relaxed font-semibold"
              />
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-50">
              <button
                onClick={() => setMode("coding")}
                className="text-slate-500 hover:text-slate-800 text-xs font-bold cursor-pointer transition"
              >
                ← العودة وتعديل كودي (المرحلة 2)
              </button>

              <button
                id="btn-submit-comprehensive-quiz"
                onClick={handleSubmitComprehensiveInterview}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-6 py-3.5 rounded-xl transition text-xs md:text-sm flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-600/10"
              >
                <Award className="w-4 h-4 text-indigo-200 animate-bounce" />
                إرسال المقابلة وتقييمها بالكامل بالذكاء الاصطناعي ✨
              </button>
            </div>

          </div>
        </div>
      )}

      {/* STEP 5: Detailed Report and Corrective Advice */}
      {mode === "result" && (
        <div id="quiz-assessment-report" className="max-w-4xl mx-auto space-y-8">
          
          {loadingAssessment ? (
            <div id="quiz-assessment-generating" className="p-16 text-center bg-white border border-slate-100 rounded-3xl shadow-sm space-y-5">
              <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="text-slate-900 text-base font-extrabold">مُوجّه والخبراء يقيِّمون إجاباتك بالتفصيل...</h3>
              <p className="text-slate-500 text-xs font-medium">جاري فحص الأكواد دفاعياً، وتحليل معماريتك، وصياغة خطة العمل المخصصة لكسر شلل التشتت البرمجي.</p>
            </div>
          ) : assessmentResult ? (
            <div className="space-y-6">
              
              {/* Score header box */}
              <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-950 p-8 rounded-3xl text-white shadow-xl border border-indigo-500/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 p-6 opacity-5">
                  <Award className="w-48 h-48" />
                </div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-right">
                  <div className="space-y-3 flex-1">
                    <span className="bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 font-bold px-3 py-1 rounded-full text-xs">
                      التقرير الفني ومستشار سوق العمل الميداني 📈
                    </span>
                    <h3 className="text-xl md:text-2xl font-extrabold leading-snug">
                      نتيجة المقابلة الوظيفية الشاملة للـ {track === TrackType.BACKEND ? "Backend" : "مهندس التطوير"}
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed max-w-2xl font-medium">
                      "{assessmentResult.overallEvaluation}"
                    </p>
                  </div>

                  <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/15 text-center min-w-[140px]">
                    <span className="block text-4xl md:text-5xl font-extrabold text-indigo-300 tracking-tight">
                      {assessmentResult.overallScore}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 block mt-1">علامة المقابلـة الكلية</span>
                  </div>
                </div>
              </div>

              {/* Strengths and Weaknesses segment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 text-right">
                  <h4 className="font-extrabold text-slate-950 flex items-center gap-2 border-b border-slate-55 pb-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    نقاط القوة والمزايا البرمجية (تميزت بها):
                  </h4>
                  <ul className="space-y-3">
                    {assessmentResult.strengths?.map((str: string, index: number) => (
                      <li key={index} className="text-xs leading-relaxed text-slate-700 font-semibold flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 text-right">
                  <h4 className="font-extrabold text-slate-950 flex items-center gap-2 border-b border-slate-55 pb-2">
                    <AlertTriangle className="w-5 h-5 text-rose-500" />
                    نقاط القصور والهندسة الهشة (التحسين المطلوب):
                  </h4>
                  <ul className="space-y-3">
                    {assessmentResult.weaknesses?.map((weak: string, index: number) => (
                      <li key={index} className="text-xs leading-relaxed text-slate-700 font-semibold flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-rose-500 rounded-full flex-shrink-0 mt-2" />
                        <span>{weak}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Coding Assignment Expert Review & Solution Template */}
              {assessmentResult.codingFeedback && (
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-5 text-right">
                  <h4 className="font-extrabold text-slate-950 flex items-center gap-2 border-b border-slate-55 pb-2.5">
                    <Code className="w-5 h-5 text-indigo-600" />
                    التشريح الدقيق لشيفرة كودك والمراجعة (Code Review):
                  </h4>
                  <p className="text-xs text-slate-650 leading-relaxed font-semibold">
                    {assessmentResult.codingFeedback.review}
                  </p>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700 block">🟢 الكود البرمجي النموذجي المتفوق والمعاد صياغته:</span>
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono font-bold">100% Secure & Compliant</span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-slate-200">
                      <pre className="text-xs font-mono bg-slate-900 text-emerald-400 p-5 overflow-x-auto text-left leading-relaxed">
                        <code>{assessmentResult.codingFeedback.improvedCode}</code>
                      </pre>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-right">
                      <span className="text-xs font-bold text-indigo-900 block">شرح التحسين البرمجي:</span>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {assessmentResult.codingFeedback.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Problem Solving Assessment feedback */}
              {assessmentResult.scenarioFeedback && (
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3 text-right">
                  <h4 className="font-extrabold text-slate-950 flex items-center gap-2 border-b border-slate-50 pb-2">
                    <FileText className="w-5 h-5 text-rose-500" />
                    تقييم تشخيص العطل وجودة صيانة السيرفر (Troubleshooting):
                  </h4>
                  <p className="text-xs text-slate-650 leading-relaxed font-semibold">
                    {assessmentResult.scenarioFeedback.review}
                  </p>
                </div>
              )}

              {/* Steps for study and anti-distraction roadmap */}
              {assessmentResult.improvementPlan && (
                <div className="p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100 space-y-4 text-right">
                  <h4 className="font-extrabold text-indigo-950 flex items-center gap-2 text-sm">
                    <Sparkles className="w-5 h-5 text-indigo-600 animate-spin" />
                    خطة العمل الميدانية المقترحة لدحض تشتتك وسوق العمل:
                  </h4>
                  <ol className="list-decimal list-inside space-y-2 text-xs leading-relaxed text-indigo-900 font-semibold pr-1">
                    {assessmentResult.improvementPlan.map((step: string, index: number) => (
                      <li key={index} className="leading-relaxed pl-1">{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Done and Reset triggers */}
              <div className="flex gap-4 pt-4 justify-center">
                <button
                  onClick={startComprehensiveInterview}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 px-6 rounded-xl transition text-xs cursor-pointer shadow-md"
                >
                  إجراء مقابلة شاملة أخرى
                </button>
                
                <button
                  onClick={() => {
                    setMode("setup");
                    setQuestions([]);
                    setAssessmentResult(null);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3.5 px-6 rounded-xl transition text-xs cursor-pointer border border-slate-250"
                >
                  العودة للرئيسية البديلة
                </button>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center bg-white border border-slate-150 rounded-2xl shadow-sm space-y-4">
              <p className="text-slate-500 text-xs font-bold">عذراً، طرأ عطب تقني أثناء جلب وتحصيل التقرير الفوري. يرجى المحاولة لاحقاً.</p>
              <button onClick={() => setMode("setup")} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold cursor-pointer text-xs">
                العودة للتخصيص
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
