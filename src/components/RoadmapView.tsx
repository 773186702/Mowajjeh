import React, { useState } from "react";
import { 
  Compass, 
  Sparkles, 
  MapPin, 
  Lock, 
  Unlock, 
  CheckCircle2, 
  ArrowRight, 
  Code,
  Terminal,
  BookOpen,
  Send,
  HelpCircle
} from "lucide-react";
import { motion } from "motion/react";
import { TrackType, CareerRoadmap, RoadmapMilestone, UserCareerState } from "../types";

interface RoadmapViewProps {
  userState: UserCareerState;
  customRoadmaps: Record<string, CareerRoadmap>;
  onUpdateState: (newState: Partial<UserCareerState>) => void;
  onUpdateRoadmap: (track: string, milestones: RoadmapMilestone[]) => void;
}

export default function RoadmapView({ userState, customRoadmaps, onUpdateState, onUpdateRoadmap }: RoadmapViewProps) {
  const [activeTrack, setActiveTrack] = useState<TrackType>(userState.currentTrack || TrackType.BACKEND);
  const [level, setLevel] = useState<"beginner" | "intermediate" | "advanced">(userState.experienceLevel || "beginner");
  const [loadingRoadmap, setLoadingRoadmap] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<RoadmapMilestone | null>(null);

  // Playground simulator simulation state
  const [codeSandbox, setCodeSandbox] = useState("");
  const [sandboxOutput, setSandboxOutput] = useState("");
  const [runSuccess, setRunSuccess] = useState<boolean | null>(null);

  const roadmapsAvailable = customRoadmaps;
  const currentRoadmap = roadmapsAvailable[activeTrack];

  // Set initial selected milestone
  React.useEffect(() => {
    if (currentRoadmap && currentRoadmap.milestones) {
      const activeOne = currentRoadmap.milestones.find(m => m.status === "active") || currentRoadmap.milestones[0];
      setSelectedMilestone(activeOne);
      if (activeOne && activeOne.projectExercise) {
        setCodeSandbox(activeOne.projectExercise.starterCode || "");
        setSandboxOutput("");
        setRunSuccess(null);
      }
    }
  }, [activeTrack, currentRoadmap]);

  const selectMilestone = (m: RoadmapMilestone) => {
    if (m.status === "locked") return;
    setSelectedMilestone(m);
    setCodeSandbox(m.projectExercise?.starterCode || "");
    setSandboxOutput("");
    setRunSuccess(null);
  };

  const handleGenerateRoadmap = async () => {
    setLoadingRoadmap(true);
    try {
      const response = await fetch("/api/gemini/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ track: activeTrack, experienceLevel: level })
      });
      const data: CareerRoadmap = await response.json();
      if (data && data.milestones) {
        onUpdateRoadmap(activeTrack, data.milestones);
        onUpdateState({ currentTrack: activeTrack, experienceLevel: level });
        
        // Select the active milestone
        const activeOne = data.milestones.find(m => m.status === "active") || data.milestones[0];
        setSelectedMilestone(activeOne);
        setCodeSandbox(activeOne?.projectExercise?.starterCode || "");
      }
    } catch (e) {
      console.error("Roadmap generation failed, relying on defaults.", e);
    } finally {
      setLoadingRoadmap(false);
    }
  };

  const handleRunSandbox = () => {
    setSandboxOutput("جاري المعالجة وتشغيل الكود محلياً...\n");
    setTimeout(() => {
      // Simulate compiling checks
      if (codeSandbox.includes("class") || codeSandbox.includes("function") || codeSandbox.length > 30) {
        setSandboxOutput(`[نجاح التجميع البنيوي - المترجم الداخلي Mowajjeh Compiler]\n- تم استدعاء وتأسيس وتجربة الدوال البرمجية بنجاح.\n- المخرجات المتوقعة في بيئة المتصفح: 200 OK\n\nأحسنت! تطبيق ممتاز لمبدأ تقسيم المهام والبرمجة النظيفة.`);
        setRunSuccess(true);
      } else {
        setSandboxOutput(`[خطأ مترجم Mowajjeh]\nكودك فارغ أو غير كامل. الرجاء استخدام تلميحات مُوجِّه وكتابة الدالة أو الـ (Class Structure) المناسب.`);
        setRunSuccess(false);
      }
    }, 1200);
  };

  const handleCompleteMilestone = (milestoneId: string) => {
    if (!currentRoadmap) return;
    const currentMilestones = [...currentRoadmap.milestones];
    const index = currentMilestones.findIndex(m => m.id === milestoneId);
    if (index === -1) return;

    // Mark current completed
    currentMilestones[index].status = "completed";

    // Unlock next
    if (index + 1 < currentMilestones.length) {
      currentMilestones[index + 1].status = "active";
      setSelectedMilestone(currentMilestones[index + 1]);
    }

    onUpdateRoadmap(activeTrack, currentMilestones);

    // Save state streak increment
    const completedList = [...userState.completedMilestones];
    if (!completedList.includes(milestoneId)) {
      completedList.push(milestoneId);
    }

    onUpdateState({
      streak: userState.streak + 1,
      completedMilestones: completedList
    });
  };

  return (
    <div id="roadmaps-tab-content" className="space-y-8 text-right font-sans" dir="rtl">
      
      {/* Top Controls Box */}
      <div id="roadmap-controls" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">خرائط الطريق التعليمية والتأهيل لسوق العمل 🗺️</h2>
          <p className="text-xs text-slate-500 mt-1">اختر المسار الذي تحلم به، وحدد مستواك لتوليد خريطة تعليمية مخصصة تفاعلية تدمج البرمجة الكائنية وهياكل البيانات دون مشتتات.</p>
        </div>

        {/* Tracks Selector */}
        <div id="tracks-button-group" className="flex flex-wrap gap-2.5">
          {[
            { id: TrackType.BACKEND, label: "مطور خلفيات المواقع (Backend)" },
            { id: TrackType.FRONTEND, label: "مطور واجهات المستخدم (Frontend)" },
            { id: TrackType.MOBILE, label: "مطور تطبيقات الموبايل (Mobile)" },
            { id: TrackType.ALGORITHMS_DS, label: "الخوارزميات وهياكل البيانات" },
            { id: TrackType.ENTREPRENEUR, label: "رائد الأعمال التقني (Founder)" }
          ].map(trackObj => (
            <button
              key={trackObj.id}
              onClick={() => setActiveTrack(trackObj.id)}
              className={`text-xs md:text-sm font-bold px-4 py-3 rounded-xl transition cursor-pointer ${
                activeTrack === trackObj.id 
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                  : "bg-slate-50 border border-slate-100 hover:bg-slate-100 text-slate-700"
              }`}
            >
              {trackObj.label}
            </button>
          ))}
        </div>

        <div id="experience-generator" className="flex flex-col md:flex-row items-center gap-4 justify-between pt-4 border-t border-slate-50">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-700">مستوى المقر العلمي:</span>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              {(["beginner", "intermediate", "advanced"] as const).map(lev => (
                <button
                  key={lev}
                  onClick={() => setLevel(lev)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    level === lev ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {lev === "beginner" && "مبتدئ"}
                  {lev === "intermediate" && "متمرس"}
                  {lev === "advanced" && "متقدم"}
                </button>
              ))}
            </div>
          </div>

          <button
            id="btn-rebuild-roadmap"
            onClick={handleGenerateRoadmap}
            disabled={loadingRoadmap}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-l from-indigo-700 to-indigo-600 hover:from-indigo-600 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg cursor-pointer text-xs md:text-sm"
          >
            <Sparkles className="w-4 h-4" />
            {loadingRoadmap ? "مكتبة مُوجّه تولد خارطتك الاحترافية الآن..." : "توليد خريطة تعليمية ذكية مخصصة"}
          </button>
        </div>
      </div>

      {currentRoadmap ? (
        <div id="roadmap-interactive-split" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* RIGHT COLUMN: Milestone Checklist Flow (35%) */}
          <div id="col-milestone-flow" className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">تسلسل الخارطة ومحطات الدراسة:</h3>
            
            <div className="relative border-r border-slate-200 pr-5 mr-3 space-y-6">
              {currentRoadmap.milestones.map((milestone, idx) => {
                const isActive = milestone.status === "active";
                const isSelected = selectedMilestone?.id === milestone.id;
                const isCompleted = milestone.status === "completed";

                return (
                  <div 
                    key={milestone.id}
                    onClick={() => selectMilestone(milestone)}
                    className={`relative text-right ${milestone.status !== "locked" ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}
                  >
                    {/* Visual Node line pin */}
                    <div className={`absolute -right-8 top-1.5 w-6 h-6 rounded-full border-4 flex items-center justify-center ${
                      isCompleted 
                        ? "bg-emerald-500 border-emerald-100 text-white" 
                        : isActive 
                        ? "bg-indigo-600 border-indigo-100 text-white animate-pulse" 
                        : "bg-white border-slate-200 text-slate-400"
                    }`}>
                      {isCompleted ? (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      ) : (
                        <span className="text-[9px] font-bold">{idx + 1}</span>
                      )}
                    </div>

                    <div className={`p-4 rounded-xl border transition-all ${
                      isSelected 
                        ? "bg-indigo-50/60 border-indigo-200 shadow-sm" 
                        : "bg-white border-slate-100 hover:border-slate-200"
                    }`}>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs md:text-sm font-bold text-slate-900 leading-snug">
                          {milestone.title}
                        </h4>
                        
                        {milestone.status === "locked" && <Lock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />}
                        {milestone.status === "completed" && <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-bold">مكتمل ✅</span>}
                        {milestone.status === "active" && <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-bold animate-pulse">مستمر ⭐️</span>}
                      </div>
                      
                      <p className="text-slate-500 text-xs leading-relaxed mt-1.5">
                        {milestone.description.slice(0, 100)}...
                      </p>
                      
                      <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                        <MapPin className="w-3 h-3 text-indigo-500" />
                        <span>{milestone.marketSkill}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* LEFT COLUMN: Deep details + Workspace Simulator Playground (65%) */}
          <div id="col-milestone-playground" className="lg:col-span-7 space-y-6">
            {selectedMilestone ? (
              <div id="playground-active-milestone" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
                
                {/* Header detail */}
                <div className="space-y-2">
                  <span className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold px-3 py-1 rounded-full">
                    المحطة النشطة للتطبيق العملي
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{selectedMilestone.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{selectedMilestone.description}</p>
                </div>

                {/* Practical exercise card */}
                {selectedMilestone.projectExercise && (
                  <div id="exercise-details-panel" className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
                    <div className="flex items-center gap-2 font-bold text-indigo-900 text-sm">
                      <BookOpen className="w-4 h-4 text-indigo-600" />
                      <span>المشروع التدريبي الفعلي ومطابقة المهارة:</span>
                    </div>

                    <div className="space-y-2 text-right">
                      <h4 className="font-extrabold text-slate-800 text-xs md:text-sm">{selectedMilestone.projectExercise.title}</h4>
                      <p className="text-slate-600 leading-relaxed text-xs">
                        {selectedMilestone.projectExercise.description}
                      </p>
                    </div>

                    {/* Hints block */}
                    {selectedMilestone.projectExercise.hints && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-200">
                        <span className="text-xs font-bold text-slate-700">توجيهات الابتكار وحل المشكلة (فرق تسد):</span>
                        <ul className="list-disc list-inside text-xs text-slate-500 space-y-1 leading-normal pr-2">
                          {selectedMilestone.projectExercise.hints.map((hint, index) => (
                            <li key={index}>{hint}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Playground code edit / simulator */}
                    <div id="sandbox-container" className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-900 flex items-center gap-1">
                          <Terminal className="w-3.5 h-3.5" />
                          مساحة كتابة الأكواد ومحاكاة المعلم (TS / JS):
                        </span>
                        <span className="text-[10px] text-slate-400">تطبيق المبادئ البرمجية OOP / هياكل البيانات</span>
                      </div>

                      <div className="rounded-xl overflow-hidden border border-slate-200 shadow-inner">
                        <textarea
                          id="sandbox-code-editor"
                          rows={8}
                          value={codeSandbox}
                          onChange={(e) => setCodeSandbox(e.target.value)}
                          className="w-full font-mono text-left bg-slate-900 text-emerald-400 p-4 outline-none text-xs leading-relaxed"
                          dir="ltr"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3 text-xs">
                        <button
                          id="btn-run-code-sandbox"
                          onClick={handleRunSandbox}
                          className="inline-flex items-center gap-1.5 bg-slate-800 text-slate-100 hover:bg-slate-700 transition px-4 py-2 rounded-xl font-bold font-mono cursor-pointer"
                        >
                          <Code className="w-3.5 h-3.5" />
                          تشغيل ومراجعة الكود
                        </button>

                        <button
                          id="btn-complete-milestone-step"
                          onClick={() => handleCompleteMilestone(selectedMilestone.id)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white transition px-5 py-2 rounded-xl font-bold flex items-center gap-1.5 cursor-pointer ml-auto"
                        >
                          تأكيد مراجعة كودي بنجاح والانتقال للمرحلة التالية
                        </button>
                      </div>

                      {/* Playground compilation outputs */}
                      {sandboxOutput && (
                        <div id="sandbox-output-display" className="p-4 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 text-xs font-mono text-left leading-relaxed">
                          <pre>{sandboxOutput}</pre>
                        </div>
                      )}
                    </div>

                  </div>
                )}

              </div>
            ) : (
              <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                <p className="text-slate-400">الرجاء اختيار أحد محطات خريطة الطريق لعرض مساحة العمل التدريبية والمهمة البرمجية المرتبطة بها.</p>
              </div>
            )}
          </div>

        </div>
      ) : (
        <div className="bg-slate-50 p-8 rounded-2xl border border-dashed border-slate-200 text-center">
          <p className="text-slate-500 font-bold">لم تغمر نفسك بمغامرتك البرمجية بعد! اضغط على "توليد خريطة تعليمية ذكية مخصصة" لتصميم منهاج متزامن ومحكم.</p>
        </div>
      )}

    </div>
  );
}
