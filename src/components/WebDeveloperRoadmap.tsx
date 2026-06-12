import React, { useState, useEffect, useRef } from "react";
import { 
  Compass, 
  ChevronRight, 
  CheckCircle, 
  Lock, 
  Play, 
  MessageSquare, 
  Send, 
  Trash2, 
  Layers, 
  Cpu, 
  HelpCircle, 
  Sparkles, 
  Terminal, 
  Clock, 
  Briefcase, 
  ChevronDown,
  RefreshCw,
  Zap,
  Globe,
  Settings,
  Flame,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WebStep {
  id: number;
  title: string;
  subtitle: string;
  marketDemand: string;
  theory: string;
  codeSnippet: string;
  quizQuestion: string;
  quizOptions: string[];
  correctOptionIndex: number;
  quizExplanation: string;
  practicalProject: {
    title: string;
    requirement: string;
    starterCode: string;
  };
}

const WEB_ROADMAP_STEPS: WebStep[] = [
  {
    id: 1,
    title: "1. ترويض لغة الهيكلة HTML5 والـ SEO",
    subtitle: "الدعامة الأساسية: البنية الدلالية، صحة الهيكل، وإمكانية الوصول (Accessibility)",
    marketDemand: "التحقق من فهم عناصر الـ Semantic HTML (مثل <main>, <article>, <header>) لضمان ترتيب وأولوية أرشفة الموقع بمحركات بحث قوقل وتجاوز أخطاء التشتت البصري.",
    theory: "تبدأ هندسة الويب الجيدة بالهيكلة الصحيحة. الـ HTML5 ليس مجرد وسوم لعرض نصوص وصور، بل هو لغة دلالية توضح للمتصفحات ومحركات البحث وعارضي الشاشات لذوي الاحتياجات الخاصة طبيعة كل محتوى. استخدام <main> بدلاً من <div> عشوائي يرفع تقييم موقعك لدى قوقل بنسبة 200%.",
    codeSnippet: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>بوابة وظائف الخليج المرموقة</title>
  <!-- وسوم تهيئة الـ SEO السليمة -->
  <meta name="description" content="البوابة الأولى لتأهيل مبرمجي الويب لسوق العمل الفعلي الخليجي والعالمي.">
</head>
<body>
  <header>
    <h1>شعار مُوجِّه التقني</h1>
    <nav aria-label="القائمة الأساسية للموقع">
      <ul>
        <li><a href="#about">من نحن</a></li>
        <li><a href="#courses">مسارات التعليم</a></li>
      </ul>
    </nav>
  </header>
  
  <main id="main-content">
    <article>
      <h2>منهجية 'فرق تسد' في ترويض الويب</h2>
      <p>تقسيم المواضيع المعقدة يضمن للمبرمج وصولاً سريعاً لبيئات العمل بدون رهبة.</p>
    </article>
  </main>
</body>
</html>`,
    quizQuestion: "لماذا يحظر خبراء الهيكلة والـ SEO استخدام وسم <div> عشوائياً لكل عناصر صفحة الويب؟",
    quizOptions: [
      "لأنها وسوم بلا معنى دلالي (Non-semantic)، مما يجعل زواحف محركات البحث فاشلة في تحليل أجزاء الصفحة، ويحرم ذوي الاحتياجات من التصفح السليم.",
      "لأن كثرة الـ div تزيد من سرعة تحركات السيرفر بشكل يفوق طاقة المتصفح.",
      "لأن الـ div لا تدعم إضافة أي ألوان أو تنسيقات CSS على الإطلاق.",
      "لأنها ميزة ملغاة تماماً في عام 2026 وتم منع استخدامها في الشركات الكبرى."
    ],
    correctOptionIndex: 0,
    quizExplanation: "أحسنت! استخدام الـ Semantic HTML يُعلم المتصفحات بمكوّنات وغاية وهيكلية البيانات، مما يضمن أرشفة محركات الـ SEO ويجعل صفحاتك مهيأة لأعلى معايير الوصول الفني.",
    practicalProject: {
      title: "تأسيس قالب مقال تقني متكامل وصديق للـ SEO",
      requirement: "اكتب كود HTML5 يحويโครงสร้าง كاملة للمقال باستخدام <article>, <section>, <nav> مع تعيين وسوم Meta المناسبة للمشاركة وشعار المنصة.",
      starterCode: `<!-- اكتب الهيكل الدلالي السليم لمقال بوابة التوظيف هنا -->`
    }
  },
  {
    id: 2,
    title: "2. تصميم وتجاوب الصفحات CSS3",
    subtitle: "تنظيم تمركز العناصر: Flexbox و CSS Grid مع التصميم المتجاوب للهواتف والأبعاد",
    marketDemand: "القدرة التامة على محاكاة التصاميم الصادرة من مهندسي الـ UX/UI وقولبتها برمجياً لتعرض بجمال وحصانة على شاشة أي هاتف أو شاشة عملاقة.",
    theory: "تنسيق الـ CSS يمنح الهيكل الروح والألوان. ترتكز معمارية التنسيقات اليوم على Flexbox (التعامل باتجاه أحادي خطي للمحور) و Grid (الهيكلة ثنائية الأبعاد للصفوف والأعمدة). فهم الفروق بينهما ومعرفة صيانة وحدات الأبعاد (rem, em, vh, vw) يبعد عنك كابوس تشتت التصميم عند تغيير الأجهزة.",
    codeSnippet: `/* هيكل توضيحي لتصميم شبكة بانتظام */
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  padding: 10px;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 16px;
  background-color: var(--card-bg, #1e1e24);
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
}`,
    quizQuestion: "متى نفضل استخدام CSS Grid على Flexbox في تصميم المواقع؟",
    quizOptions: [
      "نفضل CSS Grid عند تصميم الهياكل معقدة الأبعاد ثنائية الاتجاه (صفوف وأعمدة معاً) بينما Flexbox ممتاز للعناصر الخطية ذات البعد الواحد.",
      "عندما نريد تغيير نوع الخطوط فقط بدون لمس الألوان.",
      "المخطط Grid غير متجاوب إطلاقاً ويستخدم فقط لشاشات الكومبيوتر القديمة.",
      "نستخدم Grid فقط في قواعد البيانات لعرض وتخزين الجداول البرمجية."
    ],
    correctOptionIndex: 0,
    quizExplanation: "صحيح! Grid هي أداة رائعة للتخطيط ثنائي الأبعاد (Columns & Rows) مما يمنحك سيطرة كاملة لتشبيك الواجهات ككل، بينما Flexbox يتألق في محاذاة عناصر شريط التنقل أو ترتيب أزرار متراصة في سياق مرن.",
    practicalProject: {
      title: "صياغة واجهة لوحة تحكم شبكية بمنتجات لعام 2026",
      requirement: "برمج شفرة CSS لبناء شبكة متجاوبة تعرض بطاقات المنتجات مع إضافة هوفر متحرك (hover transitions) ومقاسات مرنة للمحايل.",
      starterCode: `/* اكتب تنسيق الشبكة والأزرار مع التجاوب التام للأبعاد... */`
    }
  },
  {
    id: 3,
    title: "3. شفرة التفاعل الحيوية JavaScript (ES6+)",
    subtitle: "المستند ودفق المعالجة: الـ DOM، الـ Promises، والـ Event Loop الشهير",
    marketDemand: "التحقق من كفاءة فهم سريان البرنامج الأحادي وحلقة الأحداث (Event Loop) وتحديات استهلاك المعالجات في الشركات الكبرى كـ Meta.",
    theory: "تعد لغة جافا سكريبت العقل التفاعلي للمتصفح. فهم النطاقات (Closures) جريان الذاكرة والتعامل مع العمليات غير المتزامنة (Asynchronous JavaScript) عبر الـ Promises ودوال async/await يمنحك الطاقة لجلب وعرض معلومات السيرفرات دون تجميد واجهة التشغيل للمستخدم.",
    codeSnippet: `// جلب بيانات تفاعلية مع معالجة غير متزمنة
async function fetchJobsList() {
  const url = "https://api.mowajjeh.com/jobs";
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("فشل الاتصال بتبويب السيرفر");
    
    const data = await response.json();
    // تفعيل مبدأ 'فرق تسد' لعزل رسم الواجهة عن الجلب
    renderJobs(data);
  } catch (err) {
    console.error("خطأ معالج الخرج: ", err.message);
    displayErrorState();
  }
}

function renderJobs(jobs) {
  const container = document.getElementById("jobs-container");
  container.innerHTML = jobs.map(job => \`
    <div className="job-card">
      <h3>\${job.title}</h3>
      <span>\${job.region}</span>
    </div>
  \`).join('');
}`,
    quizQuestion: "ما هو دور حلقة الأحداث (Event Loop) في لغة JavaScript؟",
    quizOptions: [
      "مراقبة الـ Call Stack وحشد الـ Callback Queue لتسهيل المعالجة غير المتزامنة تلافياً لتجميد واجهة المتصفح (Single-thread non-blocking).",
      "تنظيف ملفات الصور التالفة من قرص التخزين لجهاز العميل تلقائياً.",
      "تكرار إرسال الفواتير البرمجية برمجياً للسيرفر للتأكد من وصول الأموال.",
      "تنبيه المتصفح بإغلاق وحذف التبويبات التي تستهلك بطارية إضافية."
    ],
    correctOptionIndex: 0,
    quizExplanation: "بطل ومدرك رائع! لكون جافا سكريبت لغة أحادية المسار (Single-threaded)، فإن الـ Event Loop يسحب العمليات الثقيلة (كالاستعلام عن الملفات أو مهام الشبكة) ليسلمها لخدمات المتصفح الخلفية (Web APIs)، ويعيدها فقط للـ Stack عند جهوزيتها وعندما يفرغ الكود الرئيسي.",
    practicalProject: {
      title: "محاكي المهام التفاعلية وقارئ أسعار الصرف (Async API Handler)",
      requirement: "اكتب دالة جافا سكريبت تستعين بالـ Fetch لجلب أسعار العملات وتصفيتها برمجياً مع التعامل مع الرفض (Catching errors).",
      starterCode: `async function getExchangeRate() {
  // اكتب دالة الجلب والتحقق الآمن هنا...
}`
    }
  },
  {
    id: 4,
    title: "4. تجميع الواجهات بمكتبة React.js",
    subtitle: "الهندسة المعيارية: المكونات (Components)، خطافات التطوير (Hooks)، وتجنب الرندرة غير المرغوبة",
    marketDemand: "الركيزة الأهم وأعلى طلب وظيفي في منطقة الخليج لإنشاء تطبيقات ذات استجابة لحظية دون إعادة تحميل الصفحة (SPA).",
    theory: "بدلاً من تحديث الـ DOM مخرجات الـ HTML يدوياً وبطريقة بطيئة، تقدم React مفهوم الـ Dynamic Virtual DOM. نتعلم كيف نقسم الصفحة بأكملها إلى مكعبات صغيرة (Functional Components) تتفاعل وترث البيانات عبر الـ Props، وتتعامل مع بياناتها الخاصة عبر الـ useState والـ useEffect.",
    codeSnippet: `import { useState, useEffect } from "react";

export default function CareerFocusBadge() {
  const [streakCount, setStreakCount] = useState(0);
  
  // خطاف تطوير لعمليات ثانوية (useEffect Dependency stability)
  useEffect(() => {
    console.log("تحديث أيام الالتزام البرمجي: " + streakCount);
  }, [streakCount]);
  
  const handleCompleteToday = () => {
    setStreakCount(prev => prev + 1);
  };
  
  return (
    <div className="p-6 bg-slate-900 rounded-3xl border border-white/5">
      <h3 className="text-sm font-bold text-slate-300">مؤشر جهوزيتك لسوق العمل للويب:</h3>
      <div className="text-2xl font-extrabold text-blue-400 font-mono mt-2">{streakCount} يوم التزام</div>
      
      <button 
        onClick={handleCompleteToday}
        className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold text-white transition"
      >
        لقد أتممت تطبيق مفهوم كود ويب اليوم!
      </button>
    </div>
  );
}`,
    quizQuestion: "ما الذي يجب الحذر منه بشدة عند كتابة مصفوفة الاعتمادية (Dependency Array) للـ useEffect في React؟",
    quizOptions: [
      "تضمين مصفوفات أو كائنات بدون تثبيت خارجي، مما قد مسبب تكرار رندرة لا نهائي (Infinite Re-renders) ينهك السيرفر والعميل.",
      "عدم وضع أي كلاسات داخل مصفوفة التأثير.",
      "تمنع مصفوفة الاعتماديات المبرمج من تفعيل الوضع الداكن للصفحة.",
      "تؤدي إلى مسح لغة جافا سكريبت بالكامل من متصفح المستخدم."
    ],
    correctOptionIndex: 0,
    quizExplanation: "صحيح! إذا وضعت كائناً أو دالة يتم إعادة تصنيعها في كل رندرة فسيقوم useEffect بإطلاق نفسه باستمرار بلا توقف مسبباً شللاً كلياً للتطبيق. استخدم مصفوفات بدائية أو memoization بثبات مسبق (useMemo / useCallback).",
    practicalProject: {
      title: "لوحة تحكم مهام الطالب التفاعلية (Task Management Dashboard)",
      requirement: "صمم لوحة مستخدم برياكت لفرز العادات وتقسيمها مع تخزينها في الـ localStorage ليعمل الموقع أوفلاين.",
      starterCode: `import React, { useState } from 'react';\n// ابن كود اللوحة مع الـ Hooks...`
    }
  },
  {
    id: 5,
    title: "5. برمجية النخبة الصارمة TypeScript",
    subtitle: "الدقة البنيوية: عقود الأنماط (Interfaces)، القيم المحددة (Enums)، ومصائد الـ Type Safety",
    marketDemand: "الشركات العالمية والأنظمة المالية تمنع استخدام جافا سكريبت العادية! يفرض تعيين TypeScript لكتابة أكواد خالية تماماً من الأخطاء العشوائية.",
    theory: "العمل مع المشاريع البرمجية الضخمة في جافا سكريبت يفرز أخطاء مؤلمة بسبب عدم المعرفة المسبقة بأنماط الكود. لغة TypeScript هي امتداد صارم (Superset) يضيف الأنماط الثابتة (Static typing) ويقوم بمسك وفلترة الأخطاء قبل تشغيل الكود بمتصفح العميل تماماً.",
    codeSnippet: `// تحديد الواصفات الصارمة مع الواجهة
interface JobCandidate {
  readonly id: string; // قيمة للقراءة فقط
  name: string;
  careerRole: "Junior" | "Senior";
  skills: string[];
  salaryExpectation?: number; // متغير اختياري
}

enum ProjectStatus {
  Draft = "مسودة",
  Active = "نشط",
  Completed = "مكتمل"
}

function processCandidate(candidate: JobCandidate): string {
  console.log("جاري معالجة العضو: " + candidate.name);
  return \`تم اعتماد العضو برتبة: \${candidate.careerRole} بمهارات \${candidate.skills.slice(0, 2).join(', ')}\`;
}`,
    quizQuestion: "ما هي الفائدة الكبرى لاستخدام TypeScript مقارنة بجافا سكريبت العادية في بيئات عمل الشركات؟",
    quizOptions: [
      "مسك الأخطاء وتناقض الأنواع البرمجية أثناء البرمجة (Compile-time debugging) وتقديم توجيهات إكمال ذكي فريد، بدلاً من انهيار البرنامج المفاجئ في الإنتاج الفعلي.",
      "تحسين سرعة تحميل صور الويب ورفع نطاق الألوان.",
      "لأنها تمنع المبرمج من كتابة شفرات معقدة وتحذف قواعد البيانات تلقائياً.",
      "تقوم بتحويل الموقع بالكامل إلى كود جاهز للهواتف بدون الحاجة للتصميم."
    ],
    correctOptionIndex: 0,
    quizExplanation: "أحسنت القول! توفر تايبر سكريبت 'عقداً' صلباً للأنواع مما يضمن أن البيانات التي تمرر للدوال والواجهات مطابقة تماماً للمتوقع، ملغية كلياً المشاكل الشهيرة مثل 'Cannot read property of undefined'.",
    practicalProject: {
      title: "صياغة الموديل البنيوي لنظام بوابة المستحقات",
      requirement: "صمم Interfaces متكاملة لبيانات سلة مشتريات مع دوال وحساب الضرائب مع تشديد النطاق الصارم للأنماط.",
      starterCode: `// اكتب المعايير الصارمة لبيانات السلة وكلاس المعالج بتكامل متقن...`
    }
  },
  {
    id: 6,
    title: "6. هندسة الخلفية البرمجية Node.js & Express",
    subtitle: "تأسيس خادم السيرفر: مسارات الـ APIs، ممرات الـ Middlwares، والفرز البنيوي",
    marketDemand: "بناء وإدارة البك اب الخلفي للسيرفرات بكفاءة تامة، وتوجيه البيانات وحمايتها من هجمات الاختراق وحقن الأكواد الصديقة كـ CORS.",
    theory: "متصفح الويب لا يملك القوة لتداول قواعد البيانات ومصادقة العمليات الحساسة. هنا يأتي دور محرك Node.js الذي يسحب لغة جافا سكريبت لتعمل بقوة على الخادم. بمساعدة Express، نبني خوادم رشيقة تنظم سيل الطلبات الواردة (Request-Response Pipeline) وتتحقق من صلاحيات الأمان عبر الـ Middlewares.",
    codeSnippet: `const express = require('express');
const app = express();
app.use(express.json()); // تصفية مدخلات الطلبات

// الميدلوير: جدار التحقق والحماية الفوري
function rateLimiter(req, res, next) {
  console.log("طلب وارد من بروتوكول: " + req.ip);
  // استمرار سيل التنفيذ 'فرق تسد'
  next();
}

app.get('/api/v1/workplace', rateLimiter, (req, res) => {
  res.json({
    status: "success",
    payload: ["هندسة الـ Restful APIs", "تطوير ممرات التحقق Middleware"]
  });
});

app.listen(4500, () => console.log("الخادم نشط وسليم على منفذ 4500"));`,
    quizQuestion: "ما هو الـ Middleware في إطار عمل Express وكيف يسهم في أمن المنظومة البرمجية؟",
    quizOptions: [
      "دوال تعترض الطلب الوارد قبل وصوله للمنفذ النهائي لمعالجة وتعديل الأبعاد، أو إجراء مصادقة أمان (Authentication) أو حظر هجمات خبيثة.",
      "صفحة عرض إشعار للمبرمجين بوجود تحديث جديد في لغة HTML.",
      "جهاز خارجي يوضع داخل السيرفر لتبريد القطع الإلكترونية ورفع المساحة.",
      "دالة مخصصة لتحويل الكود المكتوب في الخادم إلى صور وفيديوهات."
    ],
    correctOptionIndex: 0,
    quizExplanation: "رائع! الـ Middleware يمثل سلسلة حراس يقفون على بوابات الطلب، يملك كل حارس صلاحية تمرير الطلب للخطوة المستهدفة (next) أو إيقاف السريان والرد بخطأ أمان إذا تم رصد أي تلاعب أو غياب للتوكن المصادق.",
    practicalProject: {
      title: "برمجة بوابة خدمات العملاء وخادم الإشعارات الخاص",
      requirement: "صمم تطبيق Express بسيط يحوي ممر rate-limiter خاص ومسار API لإضافة تفاعلية للمستخدمين مع حماية البيانات.",
      starterCode: `const express = require('express');\n// ابن هيكل السيرفر وحصن المسارات...`
    }
  },
  {
    id: 7,
    title: "7. هندسة المستقبل والسرعة المطلقة Next.js",
    subtitle: "المعمارية الشاملة: Server Components (RSC)، الـ SSR، الـ App Router والتشغيل الآمن",
    marketDemand: "التاج المهني الأعلى عائداً وقدرة لإنشاء مواقع فائقة السرعة مع تهيئة محركات أركان التجارة وتقديم محتوى ديناميكي آمن.",
    theory: "تقدم Next.js التطور النهائي لتطبيقات الويب الشاملة. بدلاً من تحميل المتصفح بشفرات React ضخمة ليعالجها العميل ببطء، تقوم Next.js بفصل الودجات وتشغيل المكونات افتراضياً على السيرفر (React Server Components). هكذا يحصل الزائر على كود HTML نظيف وسريع جداً، مع الاحتفاظ بـ Hydration تفاعلي رائع للودجات عند الحاجة.",
    codeSnippet: `// تطبيق Next.js App Router (React Server Component بشكل افتراضي)
import CourseCard from "./components/CourseCard";

async function getOnlineCourses() {
  // جلب البيانات مباشرة على السيرفر (قريب لقواعد البيانات!)
  const res = await fetch("https://api.mowajjeh.com/premium-web", {
    next: { revalidate: 3600 } // تحديد صيانة كاش الويب (ISR)
  });
  return res.json();
}

export default async function Page() {
  const courses = await getOnlineCourses();
  
  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-xl font-bold">بوابة النخبة للويب</h1>
      <div className="grid gap-4 mt-6">
        {courses.map(course => (
          <CourseCard key={course.id} data={course} />
        ))}
      </div>
    </main>
  );
}`,
    quizQuestion: "ما هو الفارق الجوهري والعملي بين الـ Server Components والـ Client Components في Next.js؟",
    quizOptions: [
      "مكونات السيرفر (RSC) تُنفذ وتُبنى على السيرفر دون إرسال جافا سكريبت ثقيلة للمتصفح، بينما مكونات العميل (use client) تدعم التفاعل الفوري (الـ state والتفاعلات الحزبية).",
      "الـ Server Components لا تدعم عرض أي نصوص أو محتوى على الإطلاق.",
      "مكونات العميل تعمل بالكامل بدون توفر اتصال إنترنت في أي وقت كان.",
      "مكونات السيرفر تقوم فقط بمسح وفلترة حسابات المستخدمين التالفة."
    ],
    correctOptionIndex: 0,
    quizExplanation: "ممتاز! وبذلك نجمع ميزتين فائقتين: سرعة السيرفر القصوى وتحسين أرشفة الـ SEO بالـ Server Components، والتفاعل اللحظي السلس بالـ Client Components في المناطق الحيوية فقط مثل أزرار السلات أو الدردشة.",
    practicalProject: {
      title: "صياغة صفحة متجر إلكتروني عملاقة بـ RSC وأرشفة ISR متكاملة",
      requirement: "صمم هيكلية صفحة منتجات ممنتجة على السيرفر مباشرة لمنتجات الويب مع إدخال use client للأزرار الفردية تفادياً للتشتيل.",
      starterCode: `// ابن واجهة المتجر وافصل المكون خادماً وعميلاً بذكاء لعام 2026...`
    }
  }
];

export default function WebDeveloperRoadmap() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<number, boolean>>({});
  const [userSolutions, setUserSolutions] = useState<Record<number, string>>({});
  const [activeTab, setActiveTab] = useState<"theory" | "visualizer" | "quiz" | "project">("theory");
  
  // Custom states for Web simulations
  const [flexDirection, setFlexDirection] = useState<"row" | "column">("row");
  const [justifyContent, setJustifyContent] = useState<"flex-start" | "space-between" | "space-around" | "center">("space-between");
  
  // Event loop simulation state
  const [callStack, setCallStack] = useState<string[]>([]);
  const [webApis, setWebApis] = useState<string[]>([]);
  const [callbackQueue, setCallbackQueue] = useState<string[]>([]);
  const [eventLoopLog, setEventLoopLog] = useState<string[]>([]);
  const [isEventLoopRunning, setIsEventLoopRunning] = useState(false);

  // ChatGPT State
  const [chats, setChats] = useState<any[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [loadingChat, setLoadingChat] = useState(false);
  const [sendingMsg, setSendingMsg] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const stepData = WEB_ROADMAP_STEPS.find(s => s.id === currentStep)!;

  // Initialize teacher chat for Web Dev
  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (currentChatId) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chats, currentChatId]);

  const fetchChats = async () => {
    try {
      setLoadingChat(true);
      const res = await fetch("/api/db/get");
      const data = await res.json();
      if (data && data.teacherChats) {
        const webChats = data.teacherChats.filter((c: any) => c.track === "web_dev");
        if (webChats.length > 0) {
          setChats(webChats);
          setCurrentChatId(webChats[0].id);
        } else {
          handleCreateChat();
        }
      }
    } catch (err) {
      console.error("Failed to load teacher chats:", err);
    } finally {
      setLoadingChat(false);
    }
  };

  const handleCreateChat = async () => {
    try {
      setLoadingChat(true);
      const res = await fetch("/api/teacher/chats/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ track: "web_dev" })
      });
      const data = await res.json();
      if (data && data.chat) {
        setChats(data.chats.filter((c: any) => c.track === "web_dev"));
        setCurrentChatId(data.chat.id);
      }
    } catch (err) {
      console.error("Failed to create chat session:", err);
    } finally {
      setLoadingChat(false);
    }
  };

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || messageInput;
    if (!textToSend.trim() || !currentChatId || sendingMsg) return;

    if (!customText) setMessageInput("");
    setSendingMsg(true);

    const optimisticMsg = {
      id: "msg-user-opt-" + Date.now(),
      sender: "user" as const,
      text: textToSend,
      timestamp: new Date().toISOString()
    };

    setChats(prev => prev.map(chat => {
      if (chat.id === currentChatId) {
        return {
          ...chat,
          messages: [...chat.messages, optimisticMsg]
        };
      }
      return chat;
    }));

    try {
      const res = await fetch("/api/teacher/chats/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId: currentChatId, message: textToSend })
      });
      const data = await res.json();
      if (data && data.chats) {
        setChats(data.chats.filter((c: any) => c.track === "web_dev"));
      }
    } catch (err) {
      console.error("Failed to send message to tutor:", err);
    } finally {
      setSendingMsg(false);
    }
  };

  const currentChatSession = chats.find(c => c.id === currentChatId);

  // JavaScript Event loop step-by-step simulator
  const runEventLoopSimulation = () => {
    if (isEventLoopRunning) return;
    setIsEventLoopRunning(true);
    setCallStack([]);
    setWebApis([]);
    setCallbackQueue([]);
    setEventLoopLog(["تنفيذ سطر 1: console.log('بداية البرنامج')", "أضف 'console.log' لـ Call Stack..."]);

    setTimeout(() => {
      setCallStack(["console.log('بداية البرنامج')"]);
      setEventLoopLog(prev => [...prev, "الخرج: 'بداية البرنامج' ← تم تفريغ الـ Stack"]);
    }, 1000);

    setTimeout(() => {
      setCallStack([]);
      setEventLoopLog(prev => [...prev, "", "تنفيذ سطر 2: setTimeout(callback, 2000)", "أضف 'setTimeout' للـ Call Stack..."]);
    }, 2000);

    setTimeout(() => {
      setCallStack(["setTimeout(...)"]);
      setWebApis(["Timer (2000ms)"]);
      setEventLoopLog(prev => [...prev, "تم تسليم المؤقت لخدمات المتصفح (Web API) ← تم تفريغ الـ Stack للتنفيذ المستقبلي"]);
    }, 3000);

    setTimeout(() => {
      setCallStack([]);
      setEventLoopLog(prev => [...prev, "", "تنفيذ سطر 3: console.log('نهاية البرنامج')", "أضف 'console.log' لـ Call Stack..."]);
    }, 4000);

    setTimeout(() => {
      setCallStack(["console.log('نهاية البرنامج')"]);
      setEventLoopLog(prev => [...prev, "الخرج: 'نهاية البرنامج' ← تم تفريغ الـ Stack بالكامل."]);
    }, 5000);

    setTimeout(() => {
      setCallStack([]);
      setWebApis([]);
      setCallbackQueue(["callback()"]);
      setEventLoopLog(prev => [...prev, "", "انتهى وقت المؤقت! تم نقل 'callback' للـ Callback Queue..."]);
    }, 6500);

    setTimeout(() => {
      setEventLoopLog(prev => [...prev, "✓ الـ Call Stack فارغ حالياً! حلقة الأحداث (Event Loop) تقوم بسحب callback لـ Stack ليدخل حيز المعالجة..."]);
      setCallbackQueue([]);
      setCallStack(["callback()"]);
    }, 8000);

    setTimeout(() => {
      setEventLoopLog(prev => [...prev, "الخرج: 'المؤقت انتهى!' ← اكتمل سريان الكود دون إحداث أي شلل فني بالمتصفح! 🎉"]);
      setCallStack([]);
      setIsEventLoopRunning(false);
    }, 9500);
  };

  const quickPrompts = [
    { label: "شرح Event Loop ببساطة", msg: "اشرح لي بالتفصيل الممل كيف تعمل حلقة الأحداث (Event Loop) وكيف تتفادى الكود المعقد؟" },
    { label: "كود Express Middleware متطور", msg: "اكتب لي كود Express خادم آمن يحوي Rate Limit والتحقق من التوكن JWT لعام 2026." },
    { label: "معمارية Next.js Server Components", msg: "متى أحقن use client وبماذا تختلف RSC بتهيئة محركات الـ SEO عن React العادي؟" }
  ];

  return (
    <div className="space-y-8 text-right" dir="rtl">
      
      {/* Premium Web Banner Header */}
      <div className="bg-gradient-to-r from-teal-950/40 via-slate-900 to-[#121215] border border-emerald-500/10 p-6 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-xl border border-emerald-500/20 text-xs font-bold mb-3">
              <Globe className="w-3.5 h-3.5" />
              <span>خارطة طريق مهندسي الويب 2026</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">مسار هندسة وتطوير الويب الشامل (Web Developer Road) 🌐</h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-2xl leading-relaxed">
              مسار علمي متكامل لحرق التشتت تماماً والالتزام بتدرّج منطقي سليم: HTML5 ← CSS3 ← JavaScript ← React ← TypeScript ← Node.js ← Next.js. ابن مهارات النخبة.
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-emerald-900/10 border border-emerald-500/20 px-4 py-2.5 rounded-2xl w-full md:w-auto justify-center">
            <Flame className="w-4 h-4 text-emerald-400 animate-bounce" />
            <span className="text-xs font-bold text-emerald-400">تحول لمطور النخبة الفول ستاك</span>
          </div>
        </div>
      </div>

      {/* Modern Concept Sidebar/Tabs Map - Refined to maximize legibility and balance colors */}
      <div className="bg-[#121215] border border-white/5 p-4 rounded-3xl overflow-x-auto">
        <div className="flex gap-2 min-w-[760px] md:min-w-0 md:grid md:grid-cols-7">
          {WEB_ROADMAP_STEPS.map((step) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`p-3 rounded-2xl border text-right transition cursor-pointer flex flex-col justify-between h-20 w-full ${
                  isActive 
                    ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-600/20 animate-pulse" 
                    : isCompleted 
                    ? "bg-emerald-50/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400" 
                    : "bg-slate-5/50 border-slate-100 text-slate-600 dark:bg-slate-900/40 dark:border-white/5 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/40"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-[9px] font-mono tracking-widest opacity-75">STEP {step.id}</span>
                  {isCompleted ? (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  ) : !isActive ? (
                    <Lock className="w-2.5 h-2.5 opacity-60" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  )}
                </div>
                <span className="text-[11px] font-extrabold line-clamp-1">{step.title.split(". ")[1] || step.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (Main Study Space & Sandbox - 7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-[#121215] border border-white/5 rounded-3xl overflow-hidden shadow-xl">
            {/* Tabs bar */}
            <div className="flex border-b border-white/5 bg-[#09090b]/80 p-2 gap-1.5">
              {[
                { id: "theory", label: "الشرح المنهجي", icon: BookOpen },
                { id: "visualizer", label: "منطقة المحاكاة التفاعلية", icon: Terminal },
                { id: "quiz", label: "سؤال رسوخ الحفظ", icon: HelpCircle },
                { id: "project", label: "مشروع التأهيل", icon: Briefcase }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition cursor-pointer ${
                      isActive 
                        ? "bg-slate-800 text-white border-b-2 border-emerald-500" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-slate-500"}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Contents */}
            <div className="p-6 md:p-8 min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab + "-" + currentStep}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-4"
                >
                  
                  {/* THEORY TAB */}
                  {activeTab === "theory" && (
                    <div className="space-y-5">
                      <div>
                        <div className="text-emerald-400 text-[11px] font-mono tracking-tight">{stepData.subtitle}</div>
                        <h2 className="text-xl md:text-2xl font-extrabold text-white mt-1">{stepData.title}</h2>
                      </div>

                      <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-2xl flex items-start gap-3">
                        <Briefcase className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="text-xs font-bold text-emerald-300">قيمة المهارة في سوق العمل والتوظيف:</h4>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{stepData.marketDemand}</p>
                        </div>
                      </div>

                      <div className="prose prose-invert text-sm leading-relaxed text-slate-300 space-y-3 font-sans">
                        <p>{stepData.theory}</p>
                      </div>

                      <div className="pt-4 border-t border-white/5">
                        <h4 className="text-xs font-bold text-slate-400 mb-2.5">نموذج الشفرة النظيفة لعام 2026:</h4>
                        <div className="bg-[#09090b] border border-white/5 p-4 rounded-2xl font-mono text-xs text-slate-300 overflow-x-auto select-all relative group">
                          <span className="absolute top-2 left-2 text-[8px] bg-slate-850 text-slate-400 px-2 py-0.5 rounded uppercase">Web File</span>
                          <pre className="mt-2 text-emerald-300/90">{stepData.codeSnippet}</pre>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* VISUALIZER TAB */}
                  {activeTab === "visualizer" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-base font-bold text-white">منطقة محاكاة وتفكيك المفهوم الويب المباشر</h3>
                        <p className="text-xs text-slate-400 mt-1">مرئيات تفاعلية لتغذية العين وتثبيت الفهم لتجنب نسيان الأكواد والمفاهيم.</p>
                      </div>

                      {/* HTML Concept Interactive Explorer (Step 1) */}
                      {currentStep === 1 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-emerald-400 block">محاكي شجرة الـ DOM الدلالية (Semantic vs Non-Semantic Visualizer):</span>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="bg-slate-950 p-4 rounded-xl border border-red-500/15 space-y-2 text-center">
                              <span className="text-[10px] text-red-400 block font-bold">بنية عشوائية ❌ (SEO الضعيف)</span>
                              <div className="bg-slate-900 p-2 rounded text-slate-500">&lt;div id="header"&gt;</div>
                              <div className="bg-slate-900 p-2 rounded text-slate-500">&lt;div className="menu"&gt;</div>
                              <div className="bg-slate-900 p-2 rounded text-slate-500">&lt;div id="main"&gt;</div>
                              <span className="text-[9px] text-red-300 opacity-80 block">لا يعرف معالجو البحث تصنيف الموقع فيتجاهلونه!</span>
                            </div>

                            <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/25 space-y-2 text-center">
                              <span className="text-[10px] text-emerald-400 block font-bold">بنية دلالية سليمة ✅ (SEO فائق)</span>
                              <div className="bg-emerald-950/20 border border-emerald-500/20 p-2 rounded text-emerald-300 font-mono">&lt;header&gt;</div>
                              <div className="bg-emerald-950/20 border border-emerald-500/20 p-2 rounded text-emerald-300 font-mono">&lt;nav aria-label="..."&gt;</div>
                              <div className="bg-emerald-950/20 border border-emerald-500/20 p-2 rounded text-emerald-300 font-mono">&lt;main id="main"&gt;</div>
                              <span className="text-[9px] text-emerald-400 block">يتعرف الزاحف على المقال ويقدم له الأرشفة الممتازة!</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* CSS Flexbox Alignment Interactive Sandbox (Step 2) */}
                      {currentStep === 2 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-emerald-400 block">محاكي التمركز ومسافات الـ CSS Flexbox:</span>
                          
                          <div className="flex flex-col md:flex-row gap-3 items-center">
                            <div className="flex gap-2 text-xs">
                              <button 
                                onClick={() => setFlexDirection("row")}
                                className={`px-2.5 py-1 rounded-lg font-bold border transition ${flexDirection === 'row' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-800 text-slate-400 border-white/5'}`}
                              >
                                row (أفقي)
                              </button>
                              <button 
                                onClick={() => setFlexDirection("column")}
                                className={`px-2.5 py-1 rounded-lg font-bold border transition ${flexDirection === 'column' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-800 text-slate-400 border-white/5'}`}
                              >
                                column (رأسي)
                              </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5 text-xs">
                              {["flex-start", "center", "space-between", "space-around"].map((j) => (
                                <button
                                  key={j}
                                  onClick={() => setJustifyContent(j as any)}
                                  className={`px-2 py-1 rounded-md text-[10px] border transition ${justifyContent === j ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-800 text-slate-400 border-white/5'}`}
                                >
                                  {j}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
                            <span className="text-[10px] text-slate-500 mr-1 block mb-2 font-mono">
                              CSS: display: flex; flex-direction: {flexDirection}; justify-content: {justifyContent};
                            </span>

                            <div 
                              className="bg-[#0f0f13] border border-white/5 p-4 rounded-xl min-h-[120px] flex gap-2 transition-all duration-300"
                              style={{ flexDirection, justifyContent }}
                            >
                              <div className="w-10 h-10 bg-emerald-600 text-white rounded-lg flex items-center justify-center font-bold text-xs ring-4 ring-emerald-500/10">1</div>
                              <div className="w-10 h-10 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-xs ring-4 ring-indigo-500/10">2</div>
                              <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xs ring-4 ring-blue-500/10">3</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* JavaScript Event Loop Visualizer Simulator (Step 3) */}
                      {currentStep === 3 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-emerald-400">محاكاة حيوية لمشغل كود لغة الـ Event Loop:</span>
                            <button
                              onClick={runEventLoopSimulation}
                              disabled={isEventLoopRunning}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] rounded-lg font-bold flex items-center gap-1 cursor-pointer transition shadow-lg shadow-emerald-600/10"
                            >
                              <Play className="w-3 h-3" />
                              <span>ابدأ تتبع المحرك الأحادي</span>
                            </button>
                          </div>

                          {/* Interactive Event Loop Zones */}
                          <div className="grid grid-cols-3 gap-3 font-mono text-[10px] text-center">
                            
                            <div className="bg-slate-950 p-3 rounded-xl border border-white/5 space-y-1.5 min-h-[120px]">
                              <span className="text-blue-400 font-bold border-b border-white/5 pb-1 block">Call Stack</span>
                              {callStack.length === 0 ? (
                                <span className="text-slate-600 block italic leading-normal pt-4">فارغ (Stack empty)</span>
                              ) : (
                                callStack.map((item, i) => (
                                  <div key={i} className="bg-blue-600/20 text-blue-300 border border-blue-500/30 p-1.5 rounded animate-pulse">{item}</div>
                                ))
                              )}
                            </div>

                            <div className="bg-slate-950 p-3 rounded-xl border border-white/5 space-y-1.5 min-h-[120px]">
                              <span className="text-emerald-400 font-bold border-b border-white/5 pb-1 block">Web APIs</span>
                              {webApis.length === 0 ? (
                                <span className="text-slate-600 block italic leading-normal pt-4">لا توجد حركات</span>
                              ) : (
                                webApis.map((item, i) => (
                                  <div key={i} className="bg-emerald-650/10 text-emerald-400 border border-emerald-500/30 p-1.5 rounded animate-pulse">{item}</div>
                                ))
                              )}
                            </div>

                            <div className="bg-slate-950 p-3 rounded-xl border border-white/5 space-y-1.5 min-h-[120px]">
                              <span className="text-yellow-400 font-bold border-b border-white/5 pb-1 block">Callback Queue</span>
                              {callbackQueue.length === 0 ? (
                                <span className="text-slate-600 block italic leading-normal pt-4">فارغ في انتظار التايمر</span>
                              ) : (
                                callbackQueue.map((item, i) => (
                                  <div key={i} className="bg-yellow-500/10 text-yellow-300 border border-yellow-500/20 p-1.5 rounded animate-pulse">{item}</div>
                                ))
                              )}
                            </div>

                          </div>

                          <div className="bg-[#09090b] p-3.5 rounded-xl border border-white/5 font-mono text-xs min-h-[90px] text-slate-350">
                            {eventLoopLog.length === 0 ? (
                              <span className="text-slate-500 block italic text-center">اضغط على زر (ابدأ تتبع المحرك) لمراقبة تتابع الدوال وتصريف الوعاء...</span>
                            ) : (
                              eventLoopLog.map((log, idx) => (
                                <div key={idx} className="text-slate-300 mt-1">{log}</div>
                              ))
                            )}
                          </div>
                        </div>
                      )}

                      {/* React Component Lifecycle / Re-renders (Step 4) */}
                      {currentStep === 4 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-emerald-400 block">مصوّر الرندرة الافتراضية ومكافحة الأخطاء التكرارية (Component Re-render sandbox):</span>
                          <div className="p-4 bg-slate-950 rounded-xl text-center space-y-3">
                            <p className="text-xs text-slate-300">يتم إعطاء ودجات رياكت مصفوفة اعتمادية مستقرة لتمنع دخول السيرفر في حلقة تحديث لا نهائية.</p>
                            <div className="inline-flex gap-4 p-2.5 bg-[#0f0f13] border border-white/5 rounded-xl">
                              <span className="text-xs text-red-400 font-mono">{"[] (Dependency)"} = Infinite Render ❌</span>
                              <span className="text-xs text-emerald-400 font-mono">{"[dependencies]"} = Stable Render ✅</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* TypeScript strong typing validator (Step 5) */}
                      {currentStep === 5 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-emerald-400 block">تفنيد ومراقبة جدار الحماية (TS Compile-Time Guard):</span>
                          <div className="bg-slate-950 p-4 rounded-xl border border-white/5 font-mono text-xs">
                            <span className="text-slate-500">// يرفض المترجم أي تمرير بنى بيانات غير صالحة للكائن</span>
                            <div className="mt-2 text-red-450 text-red-400">
                              {"Error: Property 'id' is missing in type '{ name: 'ليث' }' but required in type 'JobCandidate'."}
                            </div>
                            <div className="mt-1 text-emerald-400">
                              {"Candidate parsed successfully! TypeScript type safety is ACTIVE."}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Node.js middleware pipeline visualizer (Step 6) */}
                      {currentStep === 6 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-emerald-400 block">خط أنابيب معالجة الخادم (Request Middleware Pipeline):</span>
                          <div className="flex items-center justify-around font-mono text-[10px] text-center gap-1">
                            <div className="bg-[#121215] border border-white/10 p-2.5 rounded-lg w-1/4">
                              <span className="text-slate-400 block">Request (العميل)</span>
                            </div>
                            <div className="text-slate-500">→</div>
                            <div className="bg-indigo-900/30 border border-indigo-500/20 p-2.5 rounded-lg w-1/4">
                              <span className="text-indigo-300 block">Middleware (الأمان)</span>
                            </div>
                            <div className="text-slate-500">→</div>
                            <div className="bg-emerald-900/30 border border-emerald-500/20 p-2.5 rounded-lg w-1/4">
                              <span className="text-emerald-300 block">Route Handler (الخرج)</span>
                            </div>
                            <div className="text-slate-500">→</div>
                            <div className="bg-[#121215] border border-white/10 p-2.5 rounded-lg w-1/4">
                              <span className="text-slate-400 block">Response (الرد)</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Next.js RSC diagram (Step 7) */}
                      {currentStep === 7 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-emerald-400 block">هندسة RSC (React Server Components Integration):</span>
                          <div className="flex flex-col items-center gap-2 text-center text-xs">
                            <div className="bg-[#121215] border border-blue-500/20 p-3 rounded-xl w-full">
                              <h4 className="text-indigo-300 font-bold font-mono">React Server Component</h4>
                              <p className="text-[10px] text-slate-400 mt-1">توليد المحتوى على السيرفر مباشرة. لا يتم إرسال جาวา شفرة للإنقاص.</p>
                            </div>
                            <div className="w-0.5 h-3 bg-slate-700" />
                            <div className="bg-[#121215] border border-emerald-500/20 p-3 rounded-xl w-full">
                              <h4 className="text-emerald-300 font-bold font-mono">"use client" Component Bound</h4>
                              <p className="text-[10px] text-slate-400 mt-1">تأهيل وتحفيز الأزرار المستهدفة تفاعلياً للحصول على أداء مبهر.</p>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  )}

                  {/* QUIZ TAB */}
                  {activeTab === "quiz" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-base font-bold text-white">سؤال توكيد السريان البرمجي المنهجي</h3>
                        <p className="text-xs text-slate-400 mt-1">أثبت لنفسك الفهم وتطابق النظرية قبل الخروج لتعلم مفاهيم أخرى.</p>
                      </div>

                      <div className="bg-[#09090b] border border-white/5 p-5 rounded-2xl space-y-4">
                        <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded border border-emerald-500/20">سؤال دقيق</span>
                        <h4 className="text-sm font-extrabold text-white leading-relaxed">{stepData.quizQuestion}</h4>
                        
                        <div className="space-y-2 pt-2">
                          {stepData.quizOptions.map((option, idx) => {
                            const isSelected = selectedAnswers[currentStep] === idx;
                            const isSubmitted = quizSubmitted[currentStep];
                            const isCorrect = idx === stepData.correctOptionIndex;

                            let optionStyle = "bg-slate-900/60 border-white/5 hover:bg-slate-800/60 text-slate-300";
                            if (isSelected) optionStyle = "bg-emerald-600/10 border-emerald-500 text-emerald-300";
                            if (isSubmitted) {
                              if (isCorrect) optionStyle = "bg-emerald-950/20 border-emerald-500 text-emerald-400";
                              else if (isSelected) optionStyle = "bg-red-950/20 border-red-500 text-red-400";
                            }

                            return (
                              <button
                                key={idx}
                                disabled={isSubmitted}
                                onClick={() => setSelectedAnswers(prev => ({ ...prev, [currentStep]: idx }))}
                                className={`w-full text-right p-4 rounded-xl border text-xs leading-normal transition flex items-center justify-between cursor-pointer ${optionStyle}`}
                              >
                                <span>{option}</span>
                                <span className="text-[10px] font-mono tracking-widest text-slate-500">{idx === 0 ? 'أ' : idx === 1 ? 'ب' : idx === 2 ? 'ج' : 'د'}</span>
                              </button>
                            );
                          })}
                        </div>

                        {!quizSubmitted[currentStep] ? (
                          <button
                            onClick={() => {
                              if (selectedAnswers[currentStep] !== undefined) {
                                setQuizSubmitted(prev => ({ ...prev, [currentStep]: true }));
                              }
                            }}
                            disabled={selectedAnswers[currentStep] === undefined}
                            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white rounded-xl text-xs font-bold text-center cursor-pointer transition shadow-md"
                          >
                            تأكيد الإجابة
                          </button>
                        ) : (
                          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 animate-fade-in">
                            <div className="flex items-center gap-2">
                              {selectedAnswers[currentStep] === stepData.correctOptionIndex ? (
                                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                                  إجابة صحيحة ومثالية!
                                </span>
                              ) : (
                                <span className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                                  بحاجة لمراجعة الفهم التعليمي!
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed pt-1">{stepData.quizExplanation}</p>
                            
                            {/* Unlock button to advance logic */}
                            {selectedAnswers[currentStep] === stepData.correctOptionIndex && currentStep < 7 && (
                              <button
                                onClick={() => {
                                  setCurrentStep(prev => prev + 1);
                                  setActiveTab("theory");
                                }}
                                className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-extrabold cursor-pointer"
                              >
                                <span>انتقل الآن خطوة بخطوة للمستوى التقني التالي</span>
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                  {/* PROJECT TAB */}
                  {activeTab === "project" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-base font-bold text-white">مشروع التأهيل العملي لسوق العمل</h3>
                        <p className="text-xs text-slate-400 mt-1 font-sans">بناء الحلول العملية بيدك يؤهلك لبيئات شركات التوظيف مباشرة.</p>
                      </div>

                      <div className="bg-[#09090b] border border-white/5 p-5 rounded-2xl space-y-4">
                        <div className="space-y-1">
                          <span className="text-xs text-slate-500 block uppercase">المشروع المستهدف:</span>
                          <h4 className="text-sm font-extrabold text-white">{stepData.practicalProject.title}</h4>
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-300">
                          <strong className="text-emerald-400 block">شروط الكود الحصين:</strong>
                          <p className="leading-relaxed bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-slate-300 leading-relaxed font-sans">{stepData.practicalProject.requirement}</p>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-bold text-slate-400 block">مساحة كتابة الحل والتخطيط:</span>
                          <textarea
                            value={userSolutions[currentStep] || stepData.practicalProject.starterCode}
                            onChange={(e) => {
                              const v = e.target.value;
                              setUserSolutions(prev => ({ ...prev, [currentStep]: v }));
                            }}
                            rows={8}
                            className="w-full bg-[#030303] text-slate-300 border border-slate-800 p-4 rounded-xl font-mono text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none text-left"
                            dir="ltr"
                          />
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              const sol = userSolutions[currentStep] || stepData.practicalProject.starterCode;
                              handleSendMessage(
                                undefined, 
                                `أنا حالياً أدرس خطوة "${stepData.title}" وبخصوص المشروع التطبيقي "${stepData.practicalProject.title}"، قمت بكتابة الكود التالي:\n\n${sol}\n\nيرجى مراجعة الكود سطر بسطر وإعطائي تفنيد فني واحترافية وبأسلوب خبير متميز لرفع جدار جودة كودي ومطابقته لسوق العمل!`
                              );
                            }}
                            className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold text-center cursor-pointer transition shadow-md"
                          >
                            إرسال الكود للتقييم والتصوير الذكي بنمط الـ GPT 🤖
                          </button>
                        </div>
                      </div>

                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Step navigation Footer */}
            <div className="border-t border-white/5 bg-[#09090b]/80 p-4 flex justify-between items-center text-xs text-slate-400 font-bold">
              <span>المرحلة التعليمية الحالية {currentStep} من 7</span>
              <div className="flex gap-2">
                <button
                  disabled={currentStep === 1}
                  onClick={() => {
                    setCurrentStep(prev => prev - 1);
                    setActiveTab("theory");
                  }}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-xl text-white cursor-pointer transition"
                >
                  السابق
                </button>
                <button
                  disabled={currentStep === 7}
                  onClick={() => {
                    setCurrentStep(prev => prev + 1);
                    setActiveTab("theory");
                  }}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-xl text-white cursor-pointer transition"
                >
                  التالي
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (ChatGPT Web specialized chatbot - 5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-[#121215]/80 border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[650px] relative">
            
            {/* ChatGPT replica styled Header */}
            <div className="bg-[#09090b]/90 border-b border-white/5 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <MessageSquare className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-white">معلم الويب التفاعلي الشقيق (Mowajjeh GPT)</h3>
                  <span className="text-[10px] text-emerald-400 font-mono block">HTML to Next.js Sequential AI Coach</span>
                </div>
              </div>
              
              <button
                onClick={handleCreateChat}
                title="تهيئة الجلسة التعليمية للويب"
                className="p-2 bg-slate-800/80 hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-slate-700 rounded-xl cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {loadingChat ? (
                <div className="h-full flex flex-col items-center justify-center space-y-3">
                  <RefreshCw className="w-7 h-7 text-emerald-500 animate-spin" />
                  <span className="text-xs text-slate-400">جاري الاتصال بمعلم الويب الشامل لتعزيز تركيزك...</span>
                </div>
              ) : currentChatSession?.messages ? (
                currentChatSession.messages.map((msg: any) => {
                  const isAi = msg.sender === "ai";
                  
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex gap-3 max-w-[85%] ${isAi ? "mr-0" : "mr-auto flex-row-reverse"}`}
                    >
                      {isAi ? (
                        <div className="w-7 h-7 rounded-lg bg-emerald-600 flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">
                          GPT
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-lg bg-slate-700 flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">
                          ME
                        </div>
                      )}
                      
                      <div className={`p-4 rounded-3xl ${
                        isAi 
                          ? "bg-slate-900 border border-white/5 text-slate-100 rounded-tr-xs shadow-md" 
                          : "bg-emerald-600 text-white rounded-tl-xs"
                        } text-xs leading-relaxed whitespace-pre-wrap`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-xs italic">
                  توليد المحتوى وبدء الترحيب بالذاكرة...
                </div>
              )}

              {/* Bouncing typing dots for AI response */}
              {sendingMsg && (
                <div className="flex gap-3 max-w-[80%]">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 flex-shrink-0 flex items-center justify-center text-white text-[10px]">
                    GPT
                  </div>
                  <div className="bg-slate-900 border border-white/5 p-4 rounded-3xl text-slate-350 text-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                    <span className="text-[10px] text-slate-500">جاري كتابة رد تعليمي تفصيلي وتفكيك الهيكليات...</span>
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts Container */}
            <div className="p-3 border-t border-white/5 bg-[#09090b]/40">
              <span className="text-[9px] text-slate-500 font-bold block mb-1.5 mr-1">تحديد ودراسة سريعة للتقنية الحالية:</span>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(undefined, p.msg)}
                    className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-[10px] text-slate-300 border border-white/5 rounded-xl cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Form text input */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-900/60 border-t border-white/5">
              <div className="relative">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="حدث معلم الويب أو اسأله عن الأكواد والـ HTML والمصادقة..."
                  className="w-full bg-[#030303] text-slate-300 border border-slate-700/60 rounded-2xl py-3.5 pl-12 pr-4 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
                
                <button
                  type="submit"
                  disabled={sendingMsg || !messageInput.trim()}
                  className="absolute left-2 top-2 p-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 text-white rounded-xl cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

          </div>

        </div>

      </div>

    </div>
  );
}
