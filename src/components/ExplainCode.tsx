import React, { useState, useEffect, useRef } from "react";
import { 
  Code, 
  Sparkles, 
  BookOpen, 
  Terminal, 
  Check, 
  Copy, 
  HelpCircle,
  Play,
  Cpu,
  Layers,
  Boxes,
  Send,
  Plus,
  Trash2,
  BookMarked,
  MessageCircle,
  RefreshCw,
  ArrowRight,
  FolderCode
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatSession, ChatMessage } from "../types";

export default function ExplainCode() {
  // Navigation tabs of this screen
  const [activeSubTab, setActiveSubTab] = useState<"chat" | "explainer">("chat");

  // Traditional code explainer states
  const [userInputCode, setUserInputCode] = useState(
    `// اكتب أو الصق كودك هنا لتفسيره وتطويره بمفاهيم الـ OOP
function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`
  );
  const [language, setLanguage] = useState("javascript");
  const [explainLoading, setExplainLoading] = useState(false);
  const [explainResult, setExplainResult] = useState<{
    marketValue: string;
    lineByLine: string;
    divideConquerReview: string;
    dataStructureRef: string;
    oopRef: string;
    optimizedCode: string;
    optimizedExplanation: string;
  } | null>(null);
  const [copiedOpt, setCopiedOpt] = useState(false);

  // AI Teacher Chat states
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("chat-welcome");
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  
  // Create chat modal/controls states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newChatTrack, setNewChatTrack] = useState("backend");
  const [newChatTitle, setNewChatTitle] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load chat sessions on component mount
  useEffect(() => {
    fetchChatSessions();
  }, []);

  // Scroll to bottom of chat when messages update
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatSessions, currentSessionId, chatLoading]);

  const fetchChatSessions = async () => {
    try {
      const res = await fetch("/api/teacher/chats");
      const data = await res.json();
      if (data && data.chats) {
        setChatSessions(data.chats);
        // Default to first chat session if current session is not in the list
        if (data.chats.length > 0 && !data.chats.some((c: any) => c.id === currentSessionId)) {
          setCurrentSessionId(data.chats[0].id);
        }
      }
    } catch (err) {
      console.error("Failed to fetch teacher chat sessions:", err);
    }
  };

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/teacher/chats/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track: newChatTrack,
          title: newChatTitle.trim() || undefined
        })
      });
      const data = await res.json();
      if (data && data.success) {
        setChatSessions(data.chats);
        setCurrentSessionId(data.chat.id);
        setShowCreateModal(false);
        setNewChatTitle("");
      }
    } catch (err) {
      console.error("Failed to create chat session:", err);
    }
  };

  const handleDeleteSession = async (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("هل أنت متأكد من رغبتك في حذف هذه المحادثة مع المعلم؟")) return;
    try {
      const res = await fetch("/api/teacher/chats/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId })
      });
      const data = await res.json();
      if (data && data.success) {
        setChatSessions(data.chats);
        if (currentSessionId === chatId && data.chats.length > 0) {
          setCurrentSessionId(data.chats[0].id);
        }
      }
    } catch (err) {
      console.error("Failed to delete chat session:", err);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const rawMessage = textToSend || chatInput;
    if (!rawMessage.trim() || chatLoading) return;

    if (!textToSend) {
      setChatInput("");
    }

    setChatLoading(true);

    // Optimistic user message addition to the UI
    const tempUserMsgId = "temp-msg-" + Date.now();
    setChatSessions(prev => prev.map(session => {
      if (session.id === currentSessionId) {
        return {
          ...session,
          messages: [
            ...session.messages,
            {
              id: tempUserMsgId,
              sender: "user",
              text: rawMessage,
              timestamp: new Date().toISOString()
            }
          ]
        };
      }
      return session;
    }));

    try {
      const res = await fetch("/api/teacher/chats/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId: currentSessionId,
          message: rawMessage
        })
      });
      const data = await res.json();
      if (data && data.success) {
        // Replace with actual messages from the database
        setChatSessions(data.chats);
      } else {
        alert("للأسف تعذر إرسال الرسالة للخادم، يرجى المحاولة بعد قليل.");
      }
    } catch (err) {
      console.error("Failed to send message to AI Teacher:", err);
    } finally {
      setChatLoading(false);
    }
  };

  // Traditional code explainer function
  const handleExplain = async () => {
    if (!userInputCode.trim()) return;
    setExplainLoading(true);
    setExplainResult(null);
    try {
      const response = await fetch("/api/gemini/explain-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: userInputCode, language })
      });
      const data = await response.json();
      setExplainResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setExplainLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("تم نسخ الكود للحافظة بنجاح!");
  };

  const currentSession = chatSessions.find(s => s.id === currentSessionId) || chatSessions[0];

  // Helper to get progressive track roadmap technologies for high visual badging
  const getProgressiveTechBadge = (track: string) => {
    switch (track) {
      case "backend":
        return ["HTTP Protocol", "Express.js", "REST APIs", "Node.js", "OOP Principles", "PostgreSQL", "DRY & SOLID", "Connection Pool"];
      case "frontend":
        return ["HTML & DOM", "React.js Hooks", "Component State", "Tailwind CSS", "Vite Bundler", "Asynchronous fetch", "Responsive Layout"];
      case "mobile":
        return ["Dart Core", "Flutter SDK", "Widgets tree", "Local Database SQLite", "Clean Arch", "State Management Riverpod", "API integration"];
      case "algorithms_ds":
        return ["Big O Analysis", "Static/Dynamic Arrays", "Linked Lists", "Stacks & Queues", "Hash Maps & Sets", "Binary Search", "Divide & Conquer"];
      case "entrepreneur":
        return ["Problem Frame", "User Stories", "Database Schema", "Figma mockup", "Core MVP APIs", "Payment gateway Stripe", "WhatsApp Webhook"];
      default:
        return ["HTML/CSS", "JavaScript Core", "Git version control"];
    }
  };

  // Quick prompt templates to guide student directly with practical exercises
  const getQuickStarters = (track: string) => {
    switch (track) {
      case "backend":
        return [
          {
            label: "🚀 هندسة مشروع كامل",
            prompt: "أريد بناء سيناريو كامل لمشروع خادم إدارة ركاب وحافلات (Bus Transit Node) باستخدام Express. اكتب لي هيكلية الملفات وبنية كود الـ OOP كاملة مع حماية البيانات وشرح سطر بسطر والمنهجية الفضلى لربطه بقاعدة البيانات."
          },
          {
            label: "🛠️ شرح دالة مع متلازمات الذاكرة",
            prompt: "اشرح لي تركيب وكيفية استخدام Singleton Pattern في إنشاء مثيل اتصال بقاعدة البيانات وكيف يحمي خادمنا من التشتت والـ Memory Leak ولماذا هذا أفضل؟"
          },
          {
            label: "💼 تمرين فوري لدخول سوق العمل",
            prompt: "اعطني فكرة تمرين عملي فوري وسهل في الـ Backend أستطيع كتابته اليوم لمعالجة صف انتظار طلبات في مطعم، لحماية بيانات الطلبات والتدرج نحو سوق المطورين الفعلي."
          }
        ];
      case "frontend":
        return [
          {
            label: "🎨 بناء نظام لوحة تحكم تفاعلية",
            prompt: "أريد توليفة كود لصفحة داشبورد متكامل بـ React لتتبع إنتاجية المزارع الذكية، باستخدام Hooks آمنة لمنع إعادة الرندر اللانهائي، مع شرح تفصيلي ممتنع سطر بسطر وكيف تبدو الأزرار نظيفة متباينة الألوان."
          },
          {
            label: "🧩 شرح دوال رفع الكفاءة والتحول",
            prompt: "اشرح لي تركيب هيكلية الـ Custom Hooks في رياكت ولماذا هي الأسلوب الأصح والأفضل لإعادة الاستخدام بدلاً من تكرار الأكواد في عدة صفحات؟"
          },
          {
            label: "💼 ملف توظيف لمقاولي الفول ستاك",
            prompt: "كيف أصمم واجهة سلة تسوق حية بـ Tailwind في ملف واحد مبعثر لتفكيكها لاحقاً لقطع مستقلة؟ اعطني الكود الكامل والتوجيه الفني لوظائف الخريجين."
          }
        ];
      case "mobile":
        return [
          {
            label: "📲 هيكلة تطبيق توصيل من الصفر",
            prompt: "ابن لي البنية الأساسية لتطبيق Flutter يستعلم عن حالة السائقين ويخزن سجلهم في SQLite كلاسات مستقلة ومفسرة سطر بسطر لمعالجة الأخطاء والإنقاص العملي."
          },
          {
            label: "🔄 معالجة الحالات وتحميل الـ State",
            prompt: "ما هو تركيب دوال إسناد الحالات ولماذا نفضل أساليب فصل طبقة الـ Logic عن الـ UI في التطبيقات الهجينة لسرعة الأداء؟"
          },
          {
            label: "💼 الكود الذهبي لولوج سوق الوظائف",
            prompt: "اعطني تطبيقاً عملياً كودياً صغيراً لتطبيق موبايل يمكنني نشره في معرض أعمالي مباشرة يجذب أصحاب العمل في شركات الخليج."
          }
        ];
      case "algorithms_ds":
        return [
          {
            label: "📊 حل ملموس لنظام إرسال الطرود",
            prompt: "ابن لي خوارزمية وجدول بيانات متطور لفرز الحزم البريدية على أساس الأولوية (Priority Queue Queue). أريد كوداً برمجياً غنياً يحلل تعقيد الزمن والمساحة Big O مع شرح مفاهيمي ملموس."
          },
          {
            label: "🔍 تتبع دوال البحث الثنائي والفرز",
            prompt: "اشرح لي خطوة بخطوة كيف يتدرج البحث الثنائي Binary Search في مصفوفة مرتبة ولماذا هو خيار أصح بمليون مرة من البحث الخطي التقليدي عند نمو قاعدة المستخدمين؟"
          },
          {
            label: "💼 مقابلات كبرى شركات التقنية عالمياً",
            prompt: "ما هي أكثر مسألة هياكل بيانات تطبيقا في قطاع سلاسل الإمداد الخليجية؟ اكتب كودها كاملة وزودني بشرحها المنهجي لسهولة الفهم."
          }
        ];
      default:
        return [
          {
            label: "🚀 بناء منتج أدنى MVP ملموس",
            prompt: "أنا رائد أعمال، أريد كتابة وتفصيل الكود لهيكل مشروع سحب اشتراكات مالي عبر Stripe والرد التلقائي لإتاحة وتأجير العقار للعميل. زودني بكل سطر ليكون قابلاً للتجربة عملياً."
          },
          {
            label: "💡 تركيب دوال معيار الـ Webhooks",
            prompt: "وضح لي تركيب دالة استقبال الـ Webhooks من شركة سداد خارجية ولماذا نتحقق من التوقيع الرقمي لمنع الاختراق وبث الأمان الفني؟"
          },
          {
            label: "💼 التدريب العملي لمنتجات السوق المربحة",
            prompt: "ما هي أذكى إستراتيجية برمجية لبدء تشغيل نظام ربحي مصغر دون تشتت برأس المال؟ اكتب لي البنية التقنية السليمة."
          }
        ];
    }
  };

  // Minimal and safe parser to render markdown codes with copy buttons
  const renderMessageContent = (text: string) => {
    // Regex to capture code blocks
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      if (part.startsWith("```")) {
        // Extract language and actual code content
        const lines = part.split("\n");
        const rawLang = lines[0].replace("```", "").trim();
        const lang = rawLang || "code";
        const codeText = lines.slice(1, lines.length - 1).join("\n");

        return (
          <div key={index} className="my-4 rounded-xl overflow-hidden border border-slate-700/50 shadow-2xl bg-slate-900 leading-normal text-left" dir="ltr">
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-850 border-b border-slate-800 text-xs font-mono text-slate-400">
              <span className="uppercase text-[10px] font-bold text-amber-500/90">{lang}</span>
              <button 
                onClick={() => copyToClipboard(codeText)}
                className="flex items-center gap-1 text-[11px] hover:text-white transition bg-slate-850 hover:bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700/30 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>نسخ الكود</span>
              </button>
            </div>
            <pre className="p-4 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">{codeText}</pre>
          </div>
        );
      }

      // Convert bullet points and header tags simply
      const formattedLines = part.split("\n").map((line, i) => {
        let trimmed = line.trim();
        
        // bold markers **text**
        let rawHtml = trimmed
          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-200 font-extrabold">$1</strong>')
          .replace(/\*(.*?)\*/g, '<em class="text-slate-350">$1</em>');

        if (trimmed.startsWith("###")) {
          return <h4 key={i} className="text-sm font-bold text-amber-400 mt-4 mb-2" dangerouslySetInnerHTML={{ __html: rawHtml.replace("### ", "") }} />;
        }
        if (trimmed.startsWith("##")) {
          return <h3 key={i} className="text-base font-extrabold text-slate-100 border-b border-slate-800/40 pb-1.5 mt-4 mb-2.5" dangerouslySetInnerHTML={{ __html: rawHtml.replace("## ", "") }} />;
        }
        if (trimmed.startsWith("#")) {
          return <h2 key={i} className="text-lg font-black text-indigo-400 mt-5 mb-3" dangerouslySetInnerHTML={{ __html: rawHtml.replace("# ", "") }} />;
        }
        if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
          return (
            <li key={i} className="list-disc list-inside mr-2 my-1 text-slate-300 leading-relaxed font-normal" dangerouslySetInnerHTML={{ __html: rawHtml.substring(1).trim() }} />
          );
        }
        return trimmed ? (
          <p key={i} className="my-1.5 leading-relaxed text-slate-200 font-normal" dangerouslySetInnerHTML={{ __html: rawHtml }} />
        ) : null;
      });

      return <div key={index} className="space-y-1">{formattedLines}</div>;
    });
  };

  return (
    <div id="teacher-section" className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Top Professional Welcome Card */}
      <div id="teacher-welcome-card" className="bg-[#121215] border border-white/5 p-6 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-80 h-32 bg-indigo-600/10 blur-3xl pointer-events-none rounded-full" />
        
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-2xl">
              <BookMarked className="w-6 h-6" />
            </span>
            <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider bg-indigo-500/10 px-2.5 py-0.5 rounded-lg">التوجيه البرمجي المنهجي 2026</span>
          </div>
          <h2 className="text-2xl font-black text-white">المعلم الذكي ومحاور سوق المطورين 👨‍🏫</h2>
          <p className="text-xs md:text-sm text-slate-400 max-w-2xl leading-relaxed">
            مساحتك المتكاملة للدردشة والمحاورة الفنية الممتعة. سيتولى المعلم تفكيك الأكواد سطر بسطر وشرح بنى الدوال البرمجية وسبب تصديرها للأداء، لتطبيق المفاهيم عملياً لمجابهة متطلبات قطاع التقنية ومقاومة الارتباك.
          </p>
        </div>

        {/* Sub-tab view switch controls */}
        <div className="bg-[#1c1c22] p-1.5 rounded-2xl flex items-center border border-white/5 self-start md:self-auto shrink-0 shadow-lg">
          <button
            id="subtab-chat"
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeSubTab === "chat" 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20" 
                : "text-slate-400 hover:text-slate-200"
            }`}
            onClick={() => setActiveSubTab("chat")}
          >
            <MessageCircle className="w-4 h-4" />
            <span>الدردشة والمسارات الذكية</span>
          </button>
          
          <button
            id="subtab-explainer"
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeSubTab === "explainer" 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20" 
                : "text-slate-400 hover:text-slate-200"
            }`}
            onClick={() => setActiveSubTab("explainer")}
          >
            <Terminal className="w-4 h-4" />
            <span>مصحح وفاحص الأكواد</span>
          </button>
        </div>
      </div>

      {activeSubTab === "chat" ? (
        <div id="teacher-chat-workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* SIDEBAR: Saved Chats History (Col Span 3.5) */}
          <div id="chat-sidebar-col" className="lg:col-span-4 bg-[#121215] border border-white/5 p-5 rounded-3xl space-y-4 shadow-xl">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="text-xs font-extrabold text-slate-300 flex items-center gap-1.5">
                <FolderCode className="w-4 h-4 text-indigo-400" />
                المحادثات السابقة المحفوظة:
              </span>
              <button
                id="btn-new-chat-trigger"
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 transition text-white text-xs font-black px-3.5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/10 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>درس جديد</span>
              </button>
            </div>

            {/* List of saved previous teacher discussions */}
            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-0.5" id="saved-sessions-list">
              {chatSessions.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">لا يوجد محادثات محفوظة حالياً..</p>
              ) : (
                chatSessions.map((session) => {
                  const isActive = session.id === currentSessionId;
                  const isWelcome = session.id === "chat-welcome";
                  return (
                    <div
                      key={session.id}
                      id={`chat-session-item-${session.id}`}
                      onClick={() => setCurrentSessionId(session.id)}
                      className={`group w-full p-3.5 rounded-2xl flex items-center justify-between border text-right transition cursor-pointer ${
                        isActive 
                          ? "bg-slate-800/80 border-indigo-600/40 text-white" 
                          : "bg-slate-900/60 hover:bg-slate-800/40 border-white/5 text-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate max-w-[85%]">
                        <div className={`p-1.5 rounded-lg shrink-0 ${isActive ? "bg-indigo-600 text-white" : "bg-slate-800 text-indigo-400"}`}>
                          <MessageCircle className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate text-right">
                          <span className="block text-xs font-bold truncate">{session.title}</span>
                          <span className="block text-[10px] text-slate-500 font-semibold uppercase mt-0.5">{session.track}</span>
                        </div>
                      </div>

                      {/* Explicitly contrasting delete button */}
                      {!isWelcome && (
                        <button
                          onClick={(e) => handleDeleteSession(session.id, e)}
                          title="حذف هذه المحادثة الفنية"
                          className="p-1 px-1.5 rounded-lg bg-slate-850 hover:bg-red-950/60 border border-slate-800 hover:border-red-500/30 text-slate-400 hover:text-red-400 transition cursor-pointer"
                          style={{ color: '#ef4444', backgroundColor: '#211717' }} // Extremely high contrast explicitly colored on dark background
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Hint for Job Market relevance */}
            <div className="p-3.5 bg-slate-900/90 rounded-2xl border border-white/5 text-[10px] leading-relaxed text-slate-400">
              <span className="block font-bold text-amber-500/90 mb-1">💡 معيار الكود الأصح والأجود:</span>
              يتبنى المعلم معايير البرمجة الفائقة SOLID و OOP. قم بصياغة أسئلة تفصيلية لتلقي خطة تفصيلية سطر بسطر متطابقة مع متطلبات التوظيف.
            </div>

          </div>

          {/* CHAT WINDOW: Beautiful, rich interactive tutor (Col Span 8) */}
          <div id="chat-window-col" className="lg:col-span-8 bg-[#121215] border border-white/5 rounded-3xl shadow-xl flex flex-col overflow-hidden min-h-[580px]">
            
            {/* Active Session Header with Track Badging */}
            <div className="p-5 bg-slate-900/80 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-right">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-indigo-400 block tracking-wider uppercase">الجلسة المفعلة حالياً:</span>
                <span className="text-sm font-black text-white">{currentSession?.title}</span>
              </div>

              {/* Dynamic progressive badging as demanded */}
              <div className="flex flex-wrap gap-1.5 md:max-w-md max-w-full justify-start md:justify-end">
                {currentSession && getProgressiveTechBadge(currentSession.track).map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="text-[9px] bg-slate-800/80 text-amber-400/90 font-bold px-2 py-0.5 rounded-md border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Chat Messages Feed Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-5 max-h-[460px] bg-slate-950/20">
              {currentSession?.messages.map((message) => {
                const isAi = message.sender === "ai";
                return (
                  <div
                    key={message.id}
                    className={`flex ${isAi ? "justify-start" : "justify-end"} w-full items-start gap-3`}
                  >
                    {isAi && (
                      <div className="w-8 h-8 rounded-xl shrink-0 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-black text-xs">
                        مّ
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl p-4.5 text-xs md:text-sm shadow-md leading-relaxed ${
                        isAi 
                          ? "bg-slate-900 border border-white/5 text-slate-100" 
                          : "bg-indigo-600 text-white rounded-tl-none font-bold"
                      }`}
                    >
                      {/* Message Content Rendered */}
                      <div className="space-y-2 whitespace-pre-wrap">
                        {isAi ? renderMessageContent(message.text) : message.text}
                      </div>

                      {/* Display small date */}
                      <span className="block text-[8px] text-slate-400/80 mt-2 text-left shrink-0">
                        {new Date(message.timestamp).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Chat Send Loading overlay style */}
              {chatLoading && (
                <div className="flex justify-start items-start gap-3">
                  <div className="w-8 h-8 rounded-xl shrink-0 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-black text-xs">
                    مّ
                  </div>
                  <div className="bg-slate-900 border border-white/5 rounded-2xl p-4.5 text-xs text-slate-400 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]" />
                    <span className="mr-2 text-slate-350 font-bold">المعلم الذكي مُوجّه يفحص الأفكار ويصوغ الكود الأمثل سطر بسطر...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick-Prompt Interactive Templates */}
            {currentSession && (
              <div className="px-5 py-3.5 bg-slate-900/60 border-t border-white/5 space-y-2 text-right">
                <span className="text-[10px] text-slate-400 font-extrabold block">قوالب تدريب وبناء مشاريع فورية ومقترحة من المعلم لتطوير خبراتك:</span>
                <div className="flex flex-wrap gap-2">
                  {getQuickStarters(currentSession.track).map((starter, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(starter.prompt)}
                      disabled={chatLoading}
                      className="text-[11px] bg-slate-800 text-slate-200 border border-white/5 hover:bg-indigo-950 hover:border-indigo-500/30 transition px-3 py-2 rounded-xl text-right font-semibold disabled:opacity-50 cursor-pointer"
                    >
                      {starter.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input message form with explicit dark styled legibility elements */}
            <div className="p-4 bg-slate-900/80 border-t border-white/5">
              <div className="flex items-center gap-2.5 bg-slate-950 rounded-2xl border border-white/5 p-2 focus-within:border-indigo-600/40 relative">
                <textarea
                  id="textarea-chat"
                  rows={2}
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="اسأل المعلم عن أي شيء برمجياً (مثال: اشرح لي ميزة كذا سطر بسطر مع OOP، أو ابنِ لي مشروع إدارة مستخدمين...)"
                  className="flex-1 text-slate-100 bg-transparent text-xs md:text-sm p-2 outline-none resize-none font-medium placeholder-slate-500 leading-relaxed text-right min-h-[50px]"
                />
                <button
                  id="btn-chat-send"
                  onClick={() => handleSendMessage()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="p-3 bg-indigo-600 hover:bg-indigo-500 transition disabled:opacity-50 disabled:bg-indigo-600 disabled:text-white/70 text-white rounded-xl shadow-lg cursor-pointer"
                >
                  <Send className="w-4 h-4 turn-y-180" />
                </button>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* Traditional OOP checker layout to retain previous high value code explanations */
        <div id="traditional-explainer-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Column Inputs */}
          <div className="lg:col-span-5 bg-[#121215] p-6 rounded-3xl border border-white/5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <h3 className="text-sm font-bold text-white">فحص الأكواد وتطبيق OOP:</h3>
              
              {/* Select style explicitly colored for maximum layout contrast */}
              <select
                id="select-explain-lang-new"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="text-xs p-2.5 rounded-xl border border-slate-700 outline-none focus:border-indigo-500 bg-slate-900 text-slate-100 font-bold"
              >
                <option value="javascript" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>JavaScript</option>
                <option value="typescript" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>TypeScript</option>
                <option value="python" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>Python</option>
                <option value="sql" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>SQL Query</option>
                <option value="cpp" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>C++</option>
              </select>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/5">
              <textarea
                id="textarea-code-explain-new"
                rows={12}
                value={userInputCode}
                onChange={(e) => setUserInputCode(e.target.value)}
                className="w-full font-mono text-left bg-slate-950 text-emerald-400 p-4 outline-none text-xs leading-relaxed"
                dir="ltr"
              />
            </div>

            <button
               id="btn-traditional-explain"
               disabled={explainLoading || !userInputCode.trim()}
               onClick={handleExplain}
               className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-indigo-600 disabled:text-white/70 transition text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-indigo-600/10 cursor-pointer text-xs md:text-sm"
             >
              <Sparkles className="w-4 h-4 text-amber-300" />
              {explainLoading ? "مُوجّه يفكك شيفرة الكود سطراً بسطر..." : "تفكيك الكود البرمجي وشرحه ودعمه بـ OOP"}
            </button>
          </div>

          {/* Column Explanations Output */}
          <div className="lg:col-span-7 space-y-6">
            {explainLoading && (
              <div className="p-12 text-center bg-[#121215] border border-white/5 rounded-3xl shadow-xl space-y-4">
                <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" strokeWidth="3" />
                <p className="text-slate-400 text-xs font-bold leading-relaxed">
                  يقوم مُوجّه الآن بتحليل سلوك المتغيرات، وفحص تعقيد الذاكرة من منظور Big O، وتقسيم الدوال وإعادة صياغة الكود بمبادئ الـ OOP السليمة لتلبية شروط التأهيل المهني...
                </p>
              </div>
            )}

            {explainResult && !explainLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Market Value card */}
                <div className="bg-gradient-to-l from-slate-950 via-indigo-950 to-slate-950 p-5 rounded-2xl text-white space-y-1.5 border border-indigo-500/20">
                  <span className="text-[10px] bg-indigo-500/30 text-indigo-200 font-bold px-2 py-0.5 rounded border border-indigo-500/20">القيمة الوظيفية في سوق العمل الخليجي والعالمي</span>
                  <p className="text-xs md:text-sm leading-relaxed font-semibold text-indigo-100">
                    {explainResult.marketValue}
                  </p>
                </div>

                {/* Line by line layout */}
                <div className="bg-[#121215] p-5 rounded-2xl border border-white/5 shadow-sm space-y-2 text-xs md:text-sm">
                  <h4 className="font-bold text-white flex items-center gap-1.5 border-b border-white/5 pb-2">
                    <Terminal className="w-4.5 h-4.5 text-indigo-400" />
                    الشرح التفصيلي والمنهجي سطراً بسطر:
                  </h4>
                  <div className="text-slate-300 leading-relaxed text-right font-medium whitespace-pre-wrap bg-slate-950 p-4 rounded-xl font-sans">
                    {explainResult.lineByLine}
                  </div>
                </div>

                {/* Divide and conquer */}
                <div className="bg-[#121215] p-5 rounded-2xl border border-white/5 shadow-sm space-y-2 text-xs md:text-sm">
                  <h4 className="font-bold text-white flex items-center gap-1.5 border-b border-white/5 pb-2">
                    <Cpu className="w-4.5 h-4.5 text-indigo-400" />
                    منظور الـ Divide & Conquer (تفكيك الدوال):
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-right font-medium leading-relaxed">
                    {explainResult.divideConquerReview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#121215] p-5 rounded-2xl border border-white/5 shadow-sm space-y-2 text-xs">
                    <h4 className="font-bold text-white flex items-center gap-1 text-emerald-400">
                      <Boxes className="w-4 h-4" />
                      استعمال وعاء البيانات (Data Structure):
                    </h4>
                    <p className="text-slate-350 leading-relaxed">
                      {explainResult.dataStructureRef}
                    </p>
                  </div>

                  <div className="bg-[#121215] p-5 rounded-2xl border border-white/5 shadow-sm space-y-2 text-xs">
                    <h4 className="font-bold text-white flex items-center gap-1 text-amber-500">
                      <Layers className="w-4 h-4" />
                      تحسين الكود من منطلق الـ OOP:
                    </h4>
                    <p className="text-slate-350 leading-relaxed">
                      {explainResult.oopRef}
                    </p>
                  </div>
                </div>

                {/* Optimized code */}
                <div className="bg-[#121215] p-5 rounded-2xl border border-white/5 shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h4 className="text-xs md:text-sm font-bold text-white">الكود البرمجي المطور ذو الجودة التنافسية:</h4>
                    
                    <button
                      onClick={() => copyToClipboard(explainResult.optimizedCode)}
                      className="inline-flex items-center gap-1 text-[11px] bg-slate-800 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-slate-755 transition border border-white/5 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>نسخ الكود المحسن</span>
                    </button>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-slate-850">
                    <pre className="bg-slate-950 text-emerald-300 p-4 font-mono text-xs text-left overflow-x-auto leading-relaxed">{explainResult.optimizedCode}</pre>
                  </div>

                  <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10 text-indigo-200 text-xs font-medium leading-relaxed">
                    <strong>ماذا أصلحنا؟</strong> {explainResult.optimizedExplanation}
                  </div>
                </div>

              </motion.div>
            )}

            {!explainResult && !explainLoading && (
              <div className="bg-[#121215] p-12 rounded-3xl border border-dashed border-white/5 text-center text-slate-500 text-xs shadow-inner">
                الرجاء إدخال أكوادك الغامضة في المحفظة، ليعمل مُوجّه بمدك بالشروح والهداية البرمجية والمقارنة الفضلى.
              </div>
            )}
          </div>

        </div>
      )}

      {/* CREATE SESSION MODAL */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowCreateModal(false)} />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#121215] border border-white/5 max-w-md w-full rounded-3xl overflow-hidden shadow-2xl relative z-10 p-6 space-y-4 text-right"
            >
              <div className="border-b border-white/5 pb-3">
                <h3 className="text-sm md:text-base font-extrabold text-white">تأسيس محادثة تعليمية مخصصة 📚</h3>
                <p className="text-[11px] text-slate-400 mt-1">اختر مجالك التقني الذي ترغب في تملك مهاراته مع المعلم والدردشة الدقيقة:</p>
              </div>

              <form onSubmit={handleCreateSession} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-300">اختر مسارك التقني:</label>
                  
                  {/* Select options explicitly colored */}
                  <select
                    value={newChatTrack}
                    onChange={(e) => setNewChatTrack(e.target.value)}
                    className="w-full text-xs p-3.5 rounded-xl border border-slate-700 outline-none focus:border-indigo-500 bg-slate-900 text-white font-bold"
                  >
                    <option value="backend" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>🌐 هندسة السيرفرات والخلفية (Backend)</option>
                    <option value="frontend" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>🎨 مطور الواجهات التفاعلية (Frontend)</option>
                    <option value="mobile" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>📲 مطور تطبيقات الموبايل (Mobile App)</option>
                    <option value="algorithms_ds" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>📊 خوارزميات وهياكل البيانات (Algorithms & DS)</option>
                    <option value="entrepreneur" className="bg-slate-900 text-white" style={{ color: '#ffffff', backgroundColor: '#0f172a' }}>🚀 رائد أعمال وبناء منتجات الـ MVP</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-300">عنوان فرعي مخصص (اختياري):</label>
                  <input
                    type="text"
                    value={newChatTitle}
                    onChange={(e) => setNewChatTitle(e.target.value)}
                    placeholder="مثال: بناء متجر الكتروني، شرح الوراثة.."
                    className="w-full text-xs p-3.5 rounded-xl border border-slate-700 outline-none focus:border-indigo-500 bg-slate-900 text-white font-semibold"
                  />
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 transition text-white font-bold py-3 px-4 rounded-xl text-xs cursor-pointer text-center"
                  >
                    بدء محاورة المعلم الأن
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="bg-slate-800 hover:bg-slate-750 transition text-slate-350 font-bold py-3 px-4 rounded-xl text-xs cursor-pointer text-center border border-white/5"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
