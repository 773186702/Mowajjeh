import React, { useState } from "react";
import { 
  FolderGit, 
  Sparkles, 
  GitMerge, 
  Cpu, 
  Boxes, 
  Layers, 
  ChevronRight, 
  BookOpen, 
  Play, 
  Check, 
  Copy 
} from "lucide-react";
import { motion } from "motion/react";
import { ProblemDecomposition } from "../types";

export default function Decomposer() {
  const [problemText, setProblemText] = useState("");
  const [useOOP, setUseOOP] = useState(true);
  const [useDataStructures, setUseDataStructures] = useState(true);
  const [loadingDecompose, setLoadingDecompose] = useState(false);
  const [result, setResult] = useState<ProblemDecomposition | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleDecompose = async () => {
    if (!problemText.trim()) return;
    setLoadingDecompose(true);
    setResult(null);
    try {
      const response = await fetch("/api/gemini/decompose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemStatement: problemText,
          useOOP,
          useDataStructures
        })
      });
      const data = await response.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingDecompose(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div id="decomposer-tab-content" className="space-y-8 text-right font-sans" dir="rtl">
      
      {/* Intro Banner */}
      <div id="decomposer-intro" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5 pb-2">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <GitMerge className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">منهجية تفكيك الأنظمة: فرق تسد (Divide & Conquer) ⚔️</h2>
            <p className="text-xs text-slate-500 mt-1">تجاوز التشتت والجمود العقلي؛ امنحنا فكرة موقعك المعقد أو مشكلتك البرمجية الصعبة، وسيقوم مُوجّه بتجزئتها لكتل برمجية ودوال (Functions & Procedures) مترابطة وقابلة للتطبيق الكائني.</p>
          </div>
        </div>
      </div>

      {/* Input box */}
      <div id="decomposer-inputs" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Right input configuration form (35%) */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-5">
          <h3 className="text-sm font-bold text-slate-800 border-b border-slate-50 pb-3">تخصيص الهيكلة الهندسية:</h3>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">اكتب فكرة مشروعك أو المشكلة البرمجية:</label>
              <textarea
                id="decomp-textarea"
                rows={5}
                value={problemText}
                onChange={(e) => setProblemText(e.target.value)}
                placeholder="مثال: أريد بناء نظام لحجز مواعيد العيادات الطبية، مع احتساب أسعار الكشفية وإتاحة تصفية الأطباء حسب الجدول الزمني ونوع الإجراء وإرسال إشعارات تراجع..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 leading-relaxed bg-slate-50 text-slate-700"
              />
            </div>

            {/* Toggle features */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="block text-xs font-bold text-slate-800">تطبيق البرمجة الكائنية OOP</span>
                  <span className="text-[10px] text-slate-400">تنظيم الدوال داخل كائنات محمية (Encapsulation)</span>
                </div>
                <input
                  type="checkbox"
                  checked={useOOP}
                  onChange={(e) => setUseOOP(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="block text-xs font-bold text-slate-800">طرح هيكل البيانات الأمثل عملياً</span>
                  <span className="text-[10px] text-slate-400">اقتراح هياكل مثل Stack / Queue لتحسين السرعة</span>
                </div>
                <input
                  type="checkbox"
                  checked={useDataStructures}
                  onChange={(e) => setUseDataStructures(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded"
                />
              </div>
            </div>

            <button
              id="btn-process-decomp"
              onClick={handleDecompose}
              disabled={loadingDecompose || !problemText.trim()}
              className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-indigo-600 disabled:text-white/70 transition text-white font-bold py-3 px-4 rounded-xl shadow-md cursor-pointer text-xs md:text-sm"
            >
              <Cpu className="w-4 h-4" />
              {loadingDecompose ? "مُوجّه يقسم المشروع برمجياً..." : "تفكيك وهندسة المشروع البرمجي"}
            </button>
          </div>
        </div>

        {/* Left result displays (65%) */}
        <div className="lg:col-span-8 space-y-6">
          {loadingDecompose && (
            <div className="p-12 text-center bg-white border border-slate-100 rounded-2xl shadow-sm space-y-4">
              <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-slate-500 text-xs font-bold">جاري تجزئة المشكلة الكبرى وتخطيط ترابط الدوال البرمجية (Functions and Procedures) لتسهيل الوتيرة وتصميم الكائنات...</p>
            </div>
          )}

          {result && !loadingDecompose && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              
              {/* Main Title card */}
              <div id="decomp-header-results" className="bg-gradient-to-l from-slate-900 to-indigo-950 p-6 rounded-2xl text-white space-y-2 border border-indigo-500/15">
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-1 rounded">معالجة الابتكار والتخطيط الهيكلي</span>
                <h3 className="text-lg font-bold text-indigo-200">{result.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{result.systemArchitecture}</p>
              </div>

              {/* Modules List Breakdowns */}
              <div id="decomp-modules-panel" className="space-y-4">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1">
                  <Boxes className="w-4 h-4 text-indigo-600" />
                  الوحدات والدوال الفرعية المنتجة (Functions & Procedures):
                </h4>

                {result.modules?.map((mod, mIdx) => (
                  <div key={mIdx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs md:text-sm bg-indigo-50 text-indigo-700 px-3 py-1 rounded font-bold">{mod.moduleName}</span>
                      <span className="text-xs text-slate-500 font-medium">| {mod.purpose}</span>
                    </div>

                    <div className="space-y-3.5 mr-2">
                      {mod.procedures?.map((proc, pIdx) => (
                        <div key={pIdx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-2">
                            <span className="font-mono text-xs font-extrabold text-indigo-600">
                              {proc.name}(
                              {proc.arguments?.map((a, i) => `${a.name}: ${a.type}`).join(", ")}
                              ): {proc.returnType}
                            </span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                              proc.type === "function" ? "bg-emerald-100 text-emerald-700" : "bg-purple-100 text-purple-700"
                            }`}>
                              {proc.type === "function" ? "دالة (Function)" : "إجراء (Procedure)"}
                            </span>
                          </div>

                          {/* Arguments details */}
                          {proc.arguments?.length > 0 && (
                            <div className="text-[10px] space-y-1">
                              <span className="font-bold text-slate-700">المعطيات التفصيلية للدالة:</span>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-600 pr-2">
                                {proc.arguments.map((arg, argIdx) => (
                                  <div key={argIdx} className="flex gap-1.5">
                                    <span className="font-mono font-bold text-slate-800 bg-slate-200/60 px-1 rounded">{arg.name} ({arg.type}):</span>
                                    <span>{arg.purpose}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="text-xs space-y-1 leading-normal text-slate-600">
                            <strong>المنطق التشغيلي (Pseudocode):</strong>
                            <pre className="p-2.5 bg-slate-900 text-slate-100 rounded font-mono text-[10px] text-right overflow-x-auto whitespace-pre-wrap">{proc.pseudocode}</pre>
                          </div>

                          <div className="text-[11px] text-indigo-700 bg-indigo-50/50 p-2 rounded border border-indigo-100/40">
                            <strong>الفائدة الميدانية للشركة:</strong> {proc.practicalBenefit}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* OOP Links if available */}
              {result.oopParadigmLink && (
                <div id="decomp-oop-link" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                  <h4 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-emerald-600" />
                    الربط مع مبادئ البرمجة الكائنية OOP:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                      <strong className="text-slate-700 block">هيكلة الفئات (Classes):</strong>
                      <p className="text-slate-600 leading-normal">{result.oopParadigmLink.classStructure}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                      <strong className="text-slate-700 block">المفهوم المطبق:</strong>
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded text-[10px]">{result.oopParadigmLink.principlesUsed}</span>
                      <p className="text-slate-600 leading-normal mt-1">{result.oopParadigmLink.whyCrucial}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Data structures Links */}
              {result.dataStructureLink && (
                <div id="decomp-ds-link" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                  <h4 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <Boxes className="w-4 h-4 text-amber-600" />
                    هيكل البيانات العملي الموصى به:
                  </h4>
                  <div className="space-y-2 text-xs">
                    <p className="text-slate-700">
                      نوصي باستخدام <strong className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded">{result.dataStructureLink.structureRecommended}</strong>: {result.dataStructureLink.justification}
                    </p>
                    <div className="rounded-lg overflow-hidden border border-slate-200">
                      <div className="bg-slate-800 text-slate-300 p-2 text-[10px] text-left font-mono">طريقة الإدخال والاستخلاص للكفاءة</div>
                      <pre className="bg-slate-950 text-amber-400 p-3 text-[11px] font-mono text-left overflow-x-auto">{result.dataStructureLink.practicalSample}</pre>
                    </div>
                  </div>
                </div>
              )}

              {/* Integration code playground */}
              <div id="decomp-integration-code" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 text-slate-800" />
                    كود التجميع المتكامل (Integration Loop):
                  </h4>
                  <button
                    onClick={() => copyToClipboard(result.integrationCode)}
                    className="inline-flex items-center gap-1 text-[11px] bg-slate-100 text-slate-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-200 transition cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCode ? "تم النسخ!" : "نسخ الكود المتكامل"}</span>
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  يوضح هذا الكود كيفية استدعاء وترابط الدوال التي تم تدشينها أعلاه بالترتيب لتأدية المهمة الكلية للمشروع.
                </p>

                <div className="rounded-xl overflow-hidden border border-slate-200">
                  <pre className="bg-slate-900 text-emerald-400 p-4 font-mono text-xs text-left overflow-x-auto leading-relaxed">{result.integrationCode}</pre>
                </div>
              </div>

            </motion.div>
          )}

          {!result && !loadingDecompose && (
            <div className="bg-slate-50 p-12 rounded-2xl border border-dashed border-slate-200 text-center text-slate-400 text-xs shadow-inner">
              الرجاء صياغة المتطلبات أو المشكلة البرمجية التي تحيرك، واضغط "تفكيك" لندرسها بمبدأ "فرق تسد".
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
