import React, { useState } from "react";
import { 
  Sparkles, 
  Flame, 
  Brain, 
  Calendar,
  Layers, 
  ShieldAlert, 
  CheckCircle2, 
  PlusCircle, 
  ArrowRight,
  BookOpen,
  Check,
  Play
} from "lucide-react";
import { motion } from "motion/react";
import { UserCareerState, DailyGoal } from "../types";

interface DashboardProps {
  userState: UserCareerState;
  onUpdateState: (newState: Partial<UserCareerState>) => void;
  onNavigateTo: (tab: string) => void;
  dailyArticles: any[];
  setDailyArticles: React.Dispatch<React.SetStateAction<any[]>>;
}

export default function Dashboard({ userState, onUpdateState, onNavigateTo, dailyArticles, setDailyArticles }: DashboardProps) {
  const [distractionText, setDistractionText] = useState("");
  const [loadingDistraction, setLoadingDistraction] = useState(false);
  const [distractionResult, setDistractionResult] = useState<{
    empathy: string;
    steps: string[];
    microTask: { title: string; description: string; codeSnippet: string };
  } | null>(null);

  const [newGoalText, setNewGoalText] = useState("");
  const [loadingArticle, setLoadingArticle] = useState(false);
  const [expandedArticleIdx, setExpandedArticleIdx] = useState<number | null>(0);
  const [customInterest, setCustomInterest] = useState("");

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;
    const newGoal: DailyGoal = {
      id: "goal-" + Date.now(),
      text: newGoalText.trim(),
      completed: false
    };
    onUpdateState({
      dailyGoals: [...userState.dailyGoals, newGoal]
    });
    setNewGoalText("");
  };

  const toggleGoal = (id: string) => {
    const updated = userState.dailyGoals.map(g => 
      g.id === id ? { ...g, completed: !g.completed } : g
    );
    // If we completed all goals, increment streak
    onUpdateState({ dailyGoals: updated });
  };

  const handleResolveDistraction = async () => {
    if (!distractionText.trim()) return;
    setLoadingDistraction(true);
    try {
      const response = await fetch("/api/gemini/distraction-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          distractionText: distractionText,
          currentFocus: userState.currentTrack || "تطوير البرمجيات التقنية"
        })
      });
      const data = await response.json();
      setDistractionResult(data);

      // Log this distraction
      onUpdateState({
        distractionLogs: [
          {
            id: "dist-" + Date.now(),
            time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" }),
            distractionText: distractionText,
            resolutionPlan: data.steps || ["تحليل دقيق والبدء بكتلة كودية معزولة"]
          },
          ...userState.distractionLogs
        ]
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingDistraction(false);
    }
  };

  // Completed goals helper
  const completedGoalsCount = userState.dailyGoals.filter(g => g.completed).length;
  const totalGoalsCount = userState.dailyGoals.length;
  const goalProgressMultiplier = totalGoalsCount > 0 ? Math.round((completedGoalsCount / totalGoalsCount) * 100) : 0;

  // Personalized Arabic dynamic salutation based on time of day
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "صباح الخير والهمة التقنية العالية";
    if (hours < 18) return "أهلاً بك في فضاء الابتكار والإبداع";
    return "مساء البرمجة النظيفة والتركيز الإبداعي";
  };

  return (
    <div id="dashboard-tab-content" className="space-y-8 text-right font-sans" dir="rtl">
      
      {/* Top Welcome Banner with animations */}
      <motion.div 
        id="welcome-banner"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-slate-900 via-indigo-950 to-slate-900 p-8 text-white shadow-xl border border-indigo-500/20"
      >
        <div className="absolute top-0 left-0 p-6 opacity-10">
          <Brain className="w-40 h-40" />
        </div>
        
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 rounded-full border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
            مرشدك الذكي نحو سوق العمل والريادة
          </div>
          <h1 className="text-3.5xl font-extrabold tracking-tight md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-200">
            {getGreeting()} 🚀
          </h1>
          <p className="text-slate-300 max-w-2xl leading-relaxed text-sm md:text-base">
            مرحباً بك في منصة <strong className="text-indigo-300">مُوجّه التقني</strong>. صُممت هذه الأداة لتمكينك من حرق طاقات التشتت، وتفكيك المسائل البرمجية وفقاً لمبدأ "فرق تسد" وترجمتها عملياً لشغف وظيفي لا يضاهى.
          </p>
          
          <div className="pt-4 flex flex-wrap gap-4 text-xs">
            <button 
              id="btn-goto-roadmap"
              onClick={() => onNavigateTo("roadmaps")}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition px-5 py-2.5 rounded-xl font-bold text-white shadow-md cursor-pointer"
            >
              استعراض خريطة الطريق الحالية
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
            <button 
              id="btn-goto-divide"
              onClick={() => onNavigateTo("decomposer")}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition px-5 py-2.5 rounded-xl font-bold border border-slate-700 cursor-pointer"
            >
              تفكيك فكرة مشروع معقد (فرق تسد)
            </button>
          </div>
        </div>
      </motion.div>

      {/* Grid of metrics and state tracker */}
      <div id="metrics-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Streak & Level Widget */}
        <div id="metrics-streak-card" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-50 text-red-500 rounded-xl">
              <Flame className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-red-50 text-red-600 rounded-full">
              متواصل ومستمر اليوم
            </span>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-baseline gap-2">
              <span>{userState.streak}</span>
              <span className="text-sm font-medium text-slate-500">أيام متتالية 🔥</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              الاستمرار بنسبة 1% يومياً يجعلك أفضل بـ 37 ضعفاً بنهاية العام!
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>مستوى الخبرة المحدد:</span>
            <span className="font-bold text-indigo-600">
              {userState.experienceLevel === "beginner" ? "مبتدئ" : userState.experienceLevel === "intermediate" ? "متمرس" : "خبير متمكن"}
            </span>
          </div>
        </div>

        {/* Current Path Progress */}
        <div id="metrics-progress-card" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-indigo-50 text-indigo-500 rounded-xl">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full">
              مسارك النشط
            </span>
          </div>
          <div>
            <div className="text-xl font-bold text-slate-900">
              {userState.currentTrack === "backend" && "مطور الخلفية برمجياً (Backend)"}
              {userState.currentTrack === "frontend" && "مطور الواجهات برمجياً (Frontend)"}
              {userState.currentTrack === "mobile" && "مطور تطبيقات الهواتف (Mobile App)"}
              {userState.currentTrack === "algorithms_ds" && "هياكل البيانات والبحث البرمجي"}
              {userState.currentTrack === "entrepreneur" && "رواد الأعمال التقنيين والمشاريع"}
              {!userState.currentTrack && "لم تختر مساراً بعد"}
            </div>
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-xs text-slate-500">
                <span>إنجاز الأهداف اليومية:</span>
                <span className="font-bold text-slate-800">{completedGoalsCount} / {totalGoalsCount}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${goalProgressMultiplier || 5}%` }}
                />
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 text-xs">
            <button 
              onClick={() => onNavigateTo("roadmaps")}
              className="text-indigo-600 hover:text-indigo-500 font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              تغيير المسار أو تعديل المعيار
              <ArrowRight className="w-3 h-3 rotate-180" />
            </button>
          </div>
        </div>

        {/* Daily Motivation Card */}
        <div id="metrics-motivation-card" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between bg-gradient-to-br from-indigo-50/50 to-white">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full">
              الحكمة الميدانية اليومية
            </span>
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">سوق العمل يستهدف من ينفذ:</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              "الشركات لا تبحث عن قواميس أكواد تحفظ القواعد غيباً، بل تبحث عن المبرمج المنهجي الذي يستطيع تفكيك المشكلة الصعبة إلى دوال آمنة ومرتبطة، مبرهناً على تفكيره النظيف."
            </p>
          </div>
          <div className="text-xs pt-3 text-indigo-500 font-semibold cursor-pointer" onClick={() => onNavigateTo("algorithms")}>
            تصفح كود ومناهج الخوارزميات ←
          </div>
        </div>

      </div>

      {/* Main split: Task Management & Distraction Coaching */}
      <div id="dashboard-interactive-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* RIGHT COLUMN: Overcoming Distraction (معالج التشتت المهني بالذكاء الاصطناعي) */}
        <div id="col-distraction-coach" className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="p-2.5 bg-rose-50 text-rose-500 rounded-xl">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">مُعالج التشتت الفكري والجمود المبرمج 🧠</h2>
              <p className="text-xs text-slate-500">هل تشعر بالضياع بين المصادر، أو عاجز عن البدء ببرمجة مشروعك؟ دعنا نحرق التشتت فوراً</p>
            </div>
          </div>

          <div id="distraction-form" className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">
              بماذا تشعر حالياً؟ أو ما التقنيات التي تتداخل في ذهنك مسببة القلق والتشتت؟
            </label>
            <textarea
              id="input-distraction-text"
              rows={3}
              value={distractionText}
              onChange={(e) => setDistractionText(e.target.value)}
              placeholder="مثال: أشعر بالخوف من البدء ببرمجة قواعد البيانات لأنني محتار بين استخدام SQL أو NoSQL ولم أدرس أياً منهما بعمق وأخاف من الفشل..."
              className="w-full text-sm p-4 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 text-slate-800 leading-relaxed bg-slate-50 transition"
            />
            
            <button
              id="btn-trigger-distraction-coach"
              disabled={loadingDistraction || !distractionText.trim()}
              onClick={handleResolveDistraction}
              className="w-full inline-flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:bg-rose-600 disabled:text-white/70 transition text-white font-bold py-3 px-4 rounded-xl shadow-md cursor-pointer text-sm"
            >
              {loadingDistraction ? "مُوجّه يحلل مكمن التشتت ويبني خطوات العلاج..." : "اسئل مُوجّه ليحل تشتتك ويرتب ذهنك فوراً ✨"}
            </button>
          </div>

          {/* AI Result coaching card */}
          {distractionResult && (
            <motion.div 
              id="distraction-result-box"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-indigo-50/60 p-5 rounded-2xl border border-indigo-100 space-y-4 text-xs md:text-sm"
            >
              <div className="space-y-1">
                <h4 className="font-extrabold text-indigo-900 text-sm md:text-base flex items-center gap-1">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  وصفة الرفيق مُوجّه:
                </h4>
                <p className="text-indigo-800 leading-relaxed font-medium">
                  "{distractionResult.empathy}"
                </p>
              </div>

              <div id="distraction-steps-list" className="space-y-2">
                <h5 className="font-bold text-slate-800 text-xs md:text-sm">خارطة تصفية التشتت (3 خطوات حركية ملموسة):</h5>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 leading-relaxed">
                  {distractionResult.steps?.map((step, idx) => (
                    <li key={idx} className="font-semibold">{step}</li>
                  ))}
                </ol>
              </div>

              {distractionResult.microTask && (
                <div id="distraction-microtask" className="bg-white p-4 rounded-xl border border-indigo-100 shadow-sm space-y-3">
                  <span className="font-bold text-rose-600 border border-rose-300 text-[10px] px-2 py-0.5 rounded bg-rose-50">
                    مهمة كسر الجمود الفوري (نفّذ الآن)
                  </span>
                  <h6 className="font-extrabold text-slate-900">{distractionResult.microTask.title}</h6>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    {distractionResult.microTask.description}
                  </p>
                  
                  {distractionResult.microTask.codeSnippet && (
                    <div className="font-mono text-left bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto text-[11px] leading-relaxed">
                      <pre>{distractionResult.microTask.codeSnippet}</pre>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* Past logs of distractions */}
          {userState.distractionLogs.length > 0 && (
            <div id="distraction-history" className="space-y-3 pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-700">تاريخ التشتت المحلول (سجل الانتصار العصبي):</h4>
              <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1">
                {userState.distractionLogs.map((log) => (
                  <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5 text-right">
                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                      <span className="font-semibold text-rose-500">تم فك الارتباك 🛡️</span>
                      <span>ساعة: {log.time}</span>
                    </div>
                    <p className="font-semibold text-slate-700">"{log.distractionText}"</p>
                    <div className="text-[11px] text-slate-500 flex flex-wrap gap-2 pt-1 border-t border-dashed border-slate-200">
                      <span>التركيز:</span>
                      {log.resolutionPlan?.slice(0, 2).map((item, id) => (
                        <span key={id} className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* LEFT COLUMN: Goals Management (الأهداف المنسقة) */}
        <div id="col-goals-manager" className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">الأهداف اليومية الذكية 🎯</h2>
            <span className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold px-2 py-1 rounded-lg">
              {goalProgressMultiplier}% منجز
            </span>
          </div>

          <div id="goals-list-wrapper" className="space-y-3">
            {userState.dailyGoals.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">صارع التشتت بإضافة أهداف جديدة تدعم مسارك المهني!</p>
            ) : (
              <div className="space-y-2">
                {userState.dailyGoals.map((goal) => (
                  <div 
                    id={`goal-item-${goal.id}`}
                    key={goal.id} 
                    onClick={() => toggleGoal(goal.id)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border transition cursor-pointer ${
                      goal.completed 
                        ? "bg-emerald-50/50 border-emerald-100 text-slate-500 line-through" 
                        : "bg-slate-50 border-slate-100 text-slate-800 hover:border-indigo-200"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center transition border ${
                      goal.completed ? "bg-emerald-500 border-emerald-600 text-white" : "border-slate-300 bg-white"
                    }`}>
                      {goal.completed && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                    </div>
                    <span className="text-xs md:text-sm font-semibold">{goal.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Goal form */}
          <form id="add-goal-form" onSubmit={handleAddGoal} className="flex gap-2 pt-4 border-t border-slate-100">
            <input
              id="input-new-goal-text"
              type="text"
              value={newGoalText}
              onChange={(e) => setNewGoalText(e.target.value)}
              placeholder="مثال: مراجعة دالة الفرز السريع..."
              className="flex-1 text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50"
            />
            <button
              id="btn-add-goal"
              type="submit"
              className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-500 transition cursor-pointer"
            >
              <PlusCircle className="w-5 h-5" />
            </button>
          </form>

          {/* Tips for Productivity */}
          <div id="productivity-box" className="p-4 bg-amber-50/60 rounded-xl border border-amber-100/50 space-y-2.5 text-xs">
            <h4 className="font-extrabold text-amber-900 flex items-center gap-1.5 text-xs">
              <Calendar className="w-4 h-4 text-amber-600" />
              نصيحة مُوجّه لتثبيت الفائدة:
            </h4>
            <p className="text-amber-800 leading-relaxed font-medium">
              "عندما تباشر إنجاز الأهداف، لا تنتقل من هدف لآخر حتى تتأكد من صياغة كود تطبيقي ملموس يعمل بنجاح. الخبرة لا تأتي بالبرمجة الصامتة بل بكتابة الأكواد بيدك وحرق الأخطاء بنفسك."
            </p>
          </div>

        </div>

      </div>

      {/* FULL WIDTH: Personalized Daily Learning Feed */}
      <div id="personalized-daily-feed-section" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6 mt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">المحتوى اليومي المخصص والابتكارات المهنية 📖✨</h2>
              <p className="text-xs text-slate-505 mt-1">مقالات علمية عميقة، تجارب ووقائع عملية، وأفكار واعدة للتجريب تطرد التشتت وتؤهلك لسوق العمل</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="input-custom-interest"
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              placeholder="اكتب اهتماماً معيناً (اختياري)..."
              className="text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-505 bg-slate-50 w-full sm:w-60"
            />
            <button
              id="btn-generate-daily-article"
              disabled={loadingArticle}
              onClick={async () => {
                setLoadingArticle(true);
                try {
                  const response = await fetch("/api/gemini/generate-daily-article", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      track: userState.currentTrack,
                      experienceLevel: userState.experienceLevel,
                      userInterest: customInterest.trim() || undefined
                    })
                  });
                  const data = await response.json();
                  if (data && data.success && data.dailyArticles) {
                    setDailyArticles(data.dailyArticles);
                    setExpandedArticleIdx(0); // expand newly generated
                    setCustomInterest("");
                  }
                } catch (e) {
                  console.error("Failed to generate custom article:", e);
                } finally {
                  setLoadingArticle(false);
                }
              }}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-indigo-600 disabled:text-white/70 transition text-white font-bold py-3 px-5 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-indigo-200 animate-pulse" />
              {loadingArticle ? "مُوجّه يصيغ مقالك المخصص..." : "توليد مقال مخصص الآن ✨"}
            </button>
          </div>
        </div>

        {dailyArticles.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs font-semibold">
            لا توجد مقالات منشورة حالياً، انقر على زر التوليد لتصميم مقال تكتيكي مخصص لمسارك!
          </div>
        ) : (
          <div id="articles-stack" className="space-y-4">
            {dailyArticles.map((art, idx) => {
              const isExpanded = expandedArticleIdx === idx;
              
              return (
                <div
                  key={idx}
                  id={`article-card-${idx}`}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isExpanded 
                      ? "border-indigo-200 bg-gradient-to-br from-indigo-50/10 to-white shadow-md shadow-indigo-600/5" 
                      : "border-slate-100 hover:border-slate-200 bg-white"
                  }`}
                >
                  {/* Article summary header bar */}
                  <div
                    onClick={() => setExpandedArticleIdx(isExpanded ? null : idx)}
                    className="p-5 flex items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          art.category === "market" 
                            ? "bg-purple-150 text-purple-600 border border-purple-100" 
                            : art.category === "clean_code" 
                            ? "bg-emerald-150 text-emerald-600 border border-emerald-100" 
                            : art.category === "inspiration"
                            ? "bg-sky-150 text-sky-600 border border-sky-100"
                            : "bg-amber-150 text-amber-600 border border-amber-100"
                        }`}>
                          {art.category === "market" && "دراسة سوق العمل الخليجي والعالمي"}
                          {art.category === "clean_code" && "كود نظيف (Clean Code)"}
                          {art.category === "inspiration" && "خبرة علمية وشغف إبداعي"}
                          {art.category === "productivity" && "التكامل والإنتاج الميداني"}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{art.readTime || "4 دقائق"}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-800 leading-snug">{art.title}</h3>
                    </div>

                    <div className="text-indigo-600 hover:text-indigo-500 text-xs font-extrabold transition">
                      {isExpanded ? "إخلاق التفاصيل ↑" : "عرض المقال والتجارب الميدانية ↓"}
                    </div>
                  </div>

                  {/* Expandable Content Body */}
                  {isExpanded && (
                    <div className="px-5 pb-6 border-t border-slate-50 pt-4 space-y-6 text-sm leading-relaxed">
                      {/* 1. Main Text Body */}
                      <div className="text-slate-705 space-y-3 font-semibold text-slate-600">
                        {art.content.split("\n").map((para: string, i: number) => para.trim() && (
                          <p key={i}>{para}</p>
                        ))}
                      </div>

                      {/* 2. Innovative Idea and Career Experience split */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                        {art.innovativeIdea && (
                          <div className="p-4 bg-emerald-50/40 rounded-xl border border-emerald-100 space-y-2">
                            <span className="text-xs font-bold text-emerald-700 block">💡 فكرة مشروع مصغر مبتكر (طبقها اليوم):</span>
                            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                              {art.innovativeIdea}
                            </p>
                          </div>
                        )}

                        {art.careerExperience && (
                          <div className="p-4 bg-purple-50/45 rounded-xl border border-purple-100 space-y-2">
                            <span className="text-xs font-bold text-purple-700 block">💼 تجربة حياتية وقصة مهنية حقيقية:</span>
                            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                              {art.careerExperience}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* 3. Personal Life Advice matching distraction coach philosophy */}
                      {art.lifeAdvice && (
                        <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-100/50 space-y-1.5">
                          <span className="text-xs font-bold text-amber-800 block">🌱 رصيد السكينة ونصيحة طرد التشتت:</span>
                          <p className="text-xs text-slate-700 leading-normal font-semibold italic">
                            "{art.lifeAdvice}"
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
