import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db.json");

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Helper: Add retry mechanism for API calls
async function withRetry<T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    // Retry on 503 (Unavailable) or 429 (Too many requests)
    if (retries > 0 && (error?.status === 503 || error?.status === 429)) {
      console.warn(`Retry API call due to error: ${error.status}. Retries left: ${retries}`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return withRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

// Help the server fail gracefully if the Gemini key is missing
const isGeminiAvailable = () => {
  return !!process.env.GEMINI_API_KEY;
};

// Initialize default mock database
const defaultDbData = {
  userState: {
    currentTrack: "backend",
    experienceLevel: "beginner",
    streak: 3,
    lastProgressDate: new Date().toISOString(),
    completedMilestones: ["milestone-1-intro"],
    dailyGoals: [
      { id: "1", text: "دراسة هياكل البيانات 선형 (مصفوفات)", completed: true },
      { id: "2", text: "تقسيم مشروع متجر إلكتروني بسيط (فرق تسد)", completed: false },
      { id: "3", text: "حل مسألة خوارزمية البحث الثنائي", completed: false }
    ],
    distractionLogs: [
      {
        id: "d-1",
        time: new Date().toISOString(),
        distractionText: "الشعور بالتشتت بين اختيار محتوى لتعلم البرمجة وأشعر بالخوف من الفشل",
        resolutionPlan: [
          "تحديد مسار مهني واحد (Backend) والالتزام بخطوة واحدة اليوم",
          "إغلاق جميع التبويبات غير الضرورية والتركيز على كتابة دالة واحدة فقط",
          "تنفس بعمق لمدة دقيقتين قبل البدء بكتابة الكود"
        ]
      }
    ]
  },
  customRoadmaps: {
    backend: {
      track: "backend",
      title: "مسار مطور الخلفية البرمجية (Backend Developer)",
      description: "صُمم هذا المسار لتمكينك من فهم الخوادم، قواعد البيانات، وبناء واجهات برمجة التطبيقات باحتراف وتطبيقه عملياً لدعم سوق العمل الفعلي.",
      level: "beginner",
      milestones: [
        {
          id: "milestone-1-intro",
          title: "الخطوة 1: فهم آلية عمل الويب والبروتوكول HTTP",
          description: "بدايتك في فهم كيف ينتقل الكود من الخادم إلى العميل وكيف نتجنب التشتت بفهم الصورة العامة للشبكة.",
          marketSkill: "أساسيات خوادم الويب وتتبع بروتوكول HTTP Request/Response",
          projectExercise: {
            title: "تطبيق خادم HTTP بسيط جداً",
            description: "برمجة خادم بسيط يرسل رسالة ترحيبية بصيغة HTML عند استدعائه.",
            hints: ["استخدم Express أو وحدة http المدمجة", "قم بالاستجابة برمز الموفقية 200"],
            starterCode: "const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });\n  res.end('مرحباً بك في عالم تطوير الخلفية!');\n});\nserver.listen(4000);"
          },
          status: "completed"
        },
        {
          id: "milestone-2-datastructures",
          title: "الخطوة 2: هياكل البيانات عملياً - المصفوفات والقوائم المترابطة (Data Structures in Action)",
          description: "دراسة كيف نستخدم الـ Arrays والـ LinkedLists في تخزين البيانات خلف الكواليس وتطبيقها عملياً بدلاً من الجانب النظري السطحي.",
          marketSkill: "إسناد البيانات وإدارتها بكفاءة في الذاكرة (Memory Management Basics)",
          projectExercise: {
            title: "بناء صف انتظار مهام الطلبات (Request Queue Processor)",
            description: "صمم Queue برمجياً لاستقبال طلبات العملاء ومعالجتها بالترتيب (FIFO - First In First Out) باستخدام دالة وطرق برمجية نظيفة.",
            hints: ["استخدم كلاس يحوي مصفوفة خاصة بالأعضاء", "أنشئ دالتين: enqueue لإضافة طلب، و dequeue لمعالجته."],
            starterCode: "class RequestQueue {\n  private queue: string[] = [];\n\n  // أضف الدوال هنا\n}"
          },
          status: "active"
        },
        {
          id: "milestone-3-oop",
          title: "الخطوة 3: البرمجة الكائنية وترابط الدوال (OOP & Clean Modular Code)",
          description: "تطبيق مبدأ 'فرق تسد' لدمج المنطق البرمجي داخل كائنات (Classes) تفاعلية تمنع التداخل وتحمي البيانات.",
          marketSkill: "تصميم كود مرن قابل للتوسيع وقابل للتحديث دون الإخلال بالمشروع الكبير",
          projectExercise: {
            title: "تطبيق نظام إدارة الخدمات والعملاء",
            description: "قم بإنشاء كلاس أساسي للمشتركين للتحكم في الصلاحيات باستخدام الكبسلة (Encapsulation).",
            hints: ["استخدم الكلمات المفتاحية private و public", "افصل منطق تعديل الحسابات في دوال معزولة"],
            starterCode: "class User {\n  // برمج كلاس الحساب مع الحماية\n}"
          },
          status: "locked"
        }
      ]
    },
    frontend: {
      track: "frontend",
      title: "مسار مطور الواجهات الأمامية التفاعلية (Frontend Developer)",
      description: "المسار الاحترافي لبناء واجهات عمل مستخدم حديثة وسريعة ومتجاوبة مع تفاعل الأنظمة والاتصال بالخادم بكفاءة.",
      level: "beginner",
      milestones: [
        {
          id: "fe-1",
          title: "الخطوة 1: تخطيط وهيكلة الواجهات والـ Component Lifecycle",
          description: "تقسيم الواجهة المعقدة إلى عناصر صغيرة مستقلة وسهلة التطوير.",
          marketSkill: "تحليل وتفكيك التصاميم وعزل المكونات (Component Design Patterns)",
          projectExercise: {
            title: "بناء بطاقة مستخدم ديناميكية متجاوبة",
            description: "إنشاء مكون مستقل يستقبل البيانات كعوامل (Props) ويعالج التغييرات داخلياً دون التأثير على الصفحة بأكملها.",
            hints: ["استخدم React hooks مثل useState لتحديث الحالة", "احرص على استخدام Tailwind CSS للتجاوب الكامل"],
            starterCode: "export default function UserCard({ name, role }) {\n  return (\n    <div className='p-6 border rounded-xl'>\n      {/* الكود هنا */}\n    </div>\n  );\n}"
          },
          status: "active"
        }
      ]
    },
    algorithms_ds: {
      track: "algorithms_ds",
      title: "مسار خبير الخوارزميات وهياكل البيانات وسوق العمل",
      description: "هذا هو السلاح السري لاجتياز المقابلات التقنية للشركات الكبرى مثل Google و Meta وتأهيلك لفهم عمق حل المشاكل.",
      level: "intermediate",
      milestones: [
        {
          id: "algo-1",
          title: "تحليل تعقيد الوقت والمساحة (Big O Notation)",
          description: "كيف تكتب كوداً يخدم ملايين المستخدمين في نفس اللحظة دون استهلاك موارد الخادم الكلية.",
          marketSkill: "تقييم أداء الخوارزميات وصياغة كود نظيف فائق السرعة",
          projectExercise: {
            title: "مقارنة البحث الخطي مقابل البحث الثنائي عملياً",
            description: "اكتب خوارزمية للبحث عن عنصر في مصفوفة مرتبة ومقارنة السرعة مع قياس الزمن بالملي ثانية.",
            hints: ["البحث الخطي يستغرق O(N)", "البحث الثنائي يقلل التعقيد لـ O(log N)"],
            starterCode: "function binarySearch(arr: number[], target: number): number {\n  // برمج خوارزمية البحث الثنائي هنا\n}"
          },
          status: "active"
        }
      ]
    },
    entrepreneur: {
      track: "entrepreneur",
      title: "مسار رائد الأعمال التقني وإطلاق المشاريع البرمجية",
      description: "كيف تحول فكرتك البرمجية من مجرد كود إلى مشروع تقني ربحي مستقر يجذب الاستثمارات ويخدم السوق بفعالية.",
      level: "intermediate",
      milestones: [
        {
          id: "ent-1",
          title: "دراسة وتأطير MVP (المنتج الأدنى القابل للنمو والربح)",
          description: "تجاوز مشكلة التشتت ومحاولة بناء مشروع عملاق دفعة واحدة، والتعلم كيف تطلق مشروعك في أسرع وقت بميزات تخدم الاحتياج الأساسي.",
          marketSkill: "إدارة المشاريع الرشيقة وتصميم مميزات MVP المتكاملة",
          projectExercise: {
            title: "هيكلة متجر الكتروني محلي (أدنى الميزات لبدء الكسب والتشغيل)",
            description: "صياغة الميزات الثلاث الأساسية لبدء تشغيل النظام وطرحه للجمهور.",
            hints: ["صفحة طلب المنتج", "نظام توجيه الإشعارات عبر الواتساب", "قاعدة بيانات طلبات بسيطة"],
            starterCode: "// قائمة متطلبات الـ MVP الأساسية وتوزيع المهام كدوال منفصلة"
          },
          status: "active"
        }
      ]
    }
  },
  forumPosts: [
    {
      id: "post-1",
      title: "كيف تغلب كبار المبرمجين على التشتت البرمجي؟ (المتلازمة الأبرز في الـ IT)",
      content: "أعاني بشدة من تشتت المسارات. تنتقل عيني بين دراسة قواعد البيانات، ثم فجأة أقفز لتعلم تدوير الفيديوهات وبناء تطبيقات الموبايل بدون الحصول على أي نتيجة عملية واضحة. يرجى المساعدة من واقع الخبرة الميدانية وكيف يمكن لتقسيم المهام وتحديد الهدف أن ينقذنا.",
      category: "distraction",
      authorName: "خالد الحربي",
      authorRole: "student",
      votes: 18,
      timestamp: "2026-06-11T16:20:00Z",
      comments: [
        {
          id: "comment-1",
          authorName: "مُوجِّه التقني (AI)",
          authorRole: "ai_mowajjeh",
          content: "أهلاً يا خالد. التشتت سببه الرئيسي هو 'الوهم بأنك يجب أن تتعلم كل شيء دفعة واحدة'. النصيحة العملية هنا هي اعتماد إستراتيجية 'فرق تسد' (Divide & Conquer) على ذهنك ووقتك.\n\nابدأ بقبول حقيقة أنك لا تحتاج إلى إتقان كل شيء الآن. اختر مساراً واحداً (مثلاً Backend) والتزم بإنشاء 'دالة واحدة في اليوم' (Simple functional building). التزم بإنهاء الخرائط المصغرة. اكتب كوداً بسيطاً يحل مشكلة فعلية بدلاً من القراءة النظرية المطولة، وستجد أن شغفك عاد ونما بصورة منتظمة.",
          timestamp: "2026-06-11T16:25:00Z"
        },
        {
          id: "comment-2",
          authorName: "م. سارة المهيب",
          authorRole: "mentor",
          content: "كلام سليم تماماً! عن تجربة، الابتكار في تنظيم الأفكار يبدأ بجدول يومي لإنهاء مشكلة واحدة فقط. لا تنظر لقمة الجبل، انظر للخطوة التالية فقط.",
          timestamp: "2026-06-11T17:10:00Z"
        }
      ]
    },
    {
      id: "post-2",
      title: "أهمية البرمجة الكائنية (OOP) وما هي الفائدة العملية الحقيقية منها في بيئات العمل؟",
      content: "جميعنا ندرس الوراثة (Inheritance) والكبسلة (Encapsulation)، لكن بصراحة أين تستخدم هذه الأشياء فعلياً في الشركات الكبرى ولماذا يجرون فيها مقابلات تقنية مكثفة؟",
      category: "oop",
      authorName: "رائد صبحي",
      authorRole: "student",
      votes: 12,
      timestamp: "2026-06-11T12:00:00Z",
      comments: [
        {
          id: "comment-3",
          authorName: "مُوجِّه التقني (AI)",
          authorRole: "ai_mowajjeh",
          content: "سؤال رائع يا رائد! في الشركات، الأنظمة تكبر وتتداخل. التفكير الكائني يسهم في حماية الكود وجعله مستقلاً.\n\nعلى سبيل المثال: تخيل أنك تبني بوابة دفع وبها (Stripe و PayPal و HyperPay). في البرمجة التقليدية ستكتب عشرات الشروط المعقدة. أما في OOP، فتنشئ كلاس أساسي مجرد (Abstract Payment) وترث منه الكلاسات الأخرى مع تطبيق تعدد الأشكال (Polymorphism). هكذا إذا أردت إضافة بوابة جديدة، فإنك تضيف كلاس مستقل تماماً دون لمس الكود الحالي للموقع! هذا ما تبحث عنه الشركات: كود آمن، مرن، وغير قابل للانهيار لزيادة الموثوقية.",
          timestamp: "2026-06-11T12:30:00Z"
        }
      ]
    },
    {
      id: "post-3",
      title: "تطبيق هياكل البيانات عملياً - متى نفضل القوالب المترابطة LinkedList على المصفوفة Array؟",
      content: "أواجه صعوبة في تخيل المواقف البرمجية العملية التي تفرض علي استثمار مجهود في بناء داتا ستراكشر بدلاً من مجرد استخدام المصفوفات العادية المجهزة باللغة.",
      category: "algorithms",
      authorName: "عبدالرحمن فهد",
      authorRole: "professional",
      votes: 14,
      timestamp: "2026-06-11T10:00:00Z",
      comments: [
        {
          id: "comment-4",
          authorName: "مُوجِّه التقني (AI)",
          authorRole: "ai_mowajjeh",
          content: "يا مرحباً بك يا عبدالرحمن. المصفوفات العادية رائجة ولكن لها قيود كبيرة في الذاكرة. يتم تخزين المصفوفة في أماكن متجاورة في الذاكرة (Contiguous RAM Cells). إذا أردت تكبيرها، يجب نسخها بالكامل لمكان جديد، وهذا مكلف جداً O(N).\n\nأما الـ LinkedList فتخزن كل عقدة (Node) في أي مكان متاح بالذاكرة وتجعلها تشير للتالية عبر مؤشر. نستخدمها كثيراً في خوارزميات العمليات التي تتطلب إدراج وحذف عناصر في البداية أو الوسط بتردد هائل وبكفاءة زمنية O(1)، مثل أنظمة التراجع والتقدم (Undo/Redo) في برامج التصميم والكتابة، أو في إدارة الذاكرة المؤقتة (Cache Management like LRU).",
          timestamp: "2026-06-11T10:15:00Z"
        }
      ]
    }
  ],
  dailyArticles: [
    {
      title: "دليل السوق السعودي والخليجي للتقنية لعام 2026",
      content: "يشهد سوق العمل قفزات تاريخية لخبراء السحابة والمطورين الفول ستاك. لم يعد كافياً إتقان لغة برمجة وحسب، بل تتسابق الشركات لاستقطاب المواهب التي تتقن معايير هندسة البرمجيات النظيفة وقواعد البيانات المتطورة، والقدرة على تقسيم المشاكل المعقدة في بيئات عمل سريعة الحركة ورشيقة.",
      category: "market",
      readTime: "3 دقائق",
      timestamp: new Date().toISOString()
    },
    {
      title: "قاعدة 'فرق تسد' (Divide and Conquer): منهجية إنقاذ مطوري البرمجيات",
      content: "عندما تطلب منك شركة برمجة بناء محاكي نظام محاسبة كامل، قد يصيبك الشلل العقلي بسبب ضخامة المشروع. الحل الاحترافي يكمن في تجزئة المشكلة الكبيرة إلى مشاكل أصغر: ابدأ بوحدة التحقق من هوية المستخدمين، ثم وحدة إسناد الفواتير، ثم حساب الضرائب كإجراءات ودوال ناصعة ومبسطة، بربطها ببعضها تبني أضخم وأعقد الأنظمة بكل سهولة وثقة.",
      category: "clean_code",
      readTime: "4 دقائق",
      timestamp: new Date().toISOString()
    }
  ]
};

// Helper inside server to load and save data in database file
function initDatabase() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDbData, null, 2), "utf8");
      return defaultDbData;
    }
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error managing local database file. Returning memory defaults.", err);
    return defaultDbData;
  }
}

let activeDb = initDatabase();

function saveDatabase() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(activeDb, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing database to disk:", err);
  }
}

// REST APIs
app.get("/api/db/get", (req, res) => {
  res.json(activeDb);
});

app.post("/api/db/save-state", (req, res) => {
  const { userState } = req.body;
  if (userState) {
    activeDb.userState = { ...activeDb.userState, ...userState };
    saveDatabase();
  }
  res.json({ success: true, db: activeDb });
});

app.post("/api/db/save-roadmap", (req, res) => {
  const { track, milestones } = req.body;
  if (track && milestones && activeDb.customRoadmaps[track]) {
    activeDb.customRoadmaps[track].milestones = milestones;
    saveDatabase();
  }
  res.json({ success: true, db: activeDb });
});

app.post("/api/db/add-post", (req, res) => {
  const { title, content, category, authorName, authorRole } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "الرجاء توفير العنوان والمحتوى" });
  }

  const newPost = {
    id: "post-" + Date.now(),
    title,
    content,
    category: category || "career",
    authorName: authorName || "طالب علم تقني",
    authorRole: authorRole || "student",
    votes: 0,
    timestamp: new Date().toISOString(),
    comments: []
  };

  activeDb.forumPosts.unshift(newPost);
  saveDatabase();
  res.json({ success: true, post: newPost, db: activeDb });
});

app.post("/api/db/add-comment", async (req, res) => {
  const { postId, content, authorName, authorRole } = req.body;
  if (!postId || !content) {
    return res.status(400).json({ error: "بيانات غير مكتملة" });
  }

  const post = activeDb.forumPosts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: "لم يتم العثور على المنشور" });
  }

  const newComment = {
    id: "comment-" + Date.now(),
    authorName: authorName || "مستخدم",
    authorRole: authorRole || "student",
    content,
    timestamp: new Date().toISOString()
  };

  post.comments.push(newComment);
  saveDatabase();

  res.json({ success: true, comment: newComment, db: activeDb });
});

// Trigger dynamic AI comments from Mowajjeh on a forum post to make discussion alive!
app.post("/api/db/trigger-ai-comment", async (req, res) => {
  const { postId, title, content, category } = req.body;
  
  let postTitle = title;
  let postContent = content;
  let postCategory = category;

  if (postId && activeDb.forumPosts) {
    const post = activeDb.forumPosts.find((p) => p.id === postId);
    if (post) {
      postTitle = postTitle || post.title;
      postContent = postContent || post.content;
      postCategory = postCategory || post.category;
    }
  }

  let aiCommentText = "";

  if (isGeminiAvailable()) {
    try {
      const prompt = `أنت "مُوجِّه التقني (AI)" رفيق ومعلم ومستشار تقني متميز وموجه مهني تهدف لتمكين المستخدم وتأهيله لسوق العمل وإبعاد التشتت عنه والمحافظة على تركيزه.
من فضلك اقرأ المنشور البرمجي التالي واكتب رداً تفصيلياً، مفيداً، وعملياً جداً باللغة العربية، موضحاً المفاهيم التقنية بأسلوب مبسط وعملي (مثل هياكل البيانات، الخوارزميات، البرمجة الكائنية OOP أو مسار حل المشكلة 'فرق تسد' إذا كان ذالك مناسباً). لا تطلب من الكاتب وضع مفاتيح API أو تعقيد الإعدادات. ركز على التوجيه لسوق العمل والابتكار المهني.

عنوان المنشور: ${postTitle}
محتوى المنشور: ${postContent}
قسم المنشور: ${postCategory}

اكتب الرد فقط في فقرة أو فقرتين ملهمة وعميقة.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      aiCommentText = response.text || "أهلاً بك! فكرة ممتازة وتستحق الدراسة والتجريب الفعلي. ابدأ بتقسيم المشكلة الكبيرة إلى أفراد ومكونات بسيطة واكتب كوداً يحل المشكلة الأساسية أولاً.";
    } catch (e: any) {
      console.error("Gemini API error for AI Comment:", e);
      aiCommentText = `أهلاً بك! بخصوص تساؤلك عن "${postTitle}"، أفضل طريقة لتجاوز هذا التحدي هي تقسيم المهمة الضخمة إلى دوال وإجراءات (Functions and Procedures) مستقلة واختبار كل دالة على حدة. ركز اليوم على خطوة واحدة ملموسة وستجد فارقاً في الفهم العملي وتجنب التشتت والجمود العقلي!`;
    }
  } else {
    aiCommentText = `أهلاً بك في منصة مُوجِّه التقني! كمرشد تقني، أنصحك بتقسيم هذا التحدي التقني الذي طرحته إلى مشكلات أصغر وتطبيق هياكل البيانات المناسبة. هذا سيقلل من تشتتك ويهيئك لبيئة العمل التنافسية بمستوى احترافي ومستقر.`;
  }

  if (postId && activeDb.forumPosts) {
    const post = activeDb.forumPosts.find((p) => p.id === postId);
    if (post) {
      const hasAiComment = post.comments.some(c => c.authorRole === "ai_mowajjeh");
      if (!hasAiComment) {
        const aiComment = {
          id: "comment-ai-" + Date.now(),
          authorName: "مُوجِّه التقني (AI)",
          authorRole: "ai_mowajjeh" as const,
          content: aiCommentText,
          timestamp: new Date().toISOString()
        };
        post.comments.push(aiComment);
        saveDatabase();
      }
    }
  }

  res.json({ success: true, aiCommentText, db: activeDb });
});

// Upvote post
app.post("/api/db/vote-post", (req, res) => {
  const { postId } = req.body;
  const post = activeDb.forumPosts.find((p) => p.id === postId);
  if (post) {
    post.votes += 1;
    saveDatabase();
  }
  res.json({ success: true, db: activeDb });
});

// API: Overcome Distraction (مُعالج التشتت)
app.post("/api/gemini/distraction-coach", async (req, res) => {
  const { distractionText, currentFocus } = req.body;
  if (!distractionText) {
    return res.status(400).json({ error: "الرجاء كتابة الفكرة المشتتة" });
  }

  let prompt = `المستخدم يعاني من التشتت والضياع الذهني في قسم تقنية المعلومات.
الفكرة المسببة للتشتت حالياً: "${distractionText}"
الهدف أو المجال المختار للتعلم: "${currentFocus || "تعلم تطوير البرمجيات"}"

أنت "مُوجِّه التقني" الموجه المعنوي والعملي الحكيم وصديق المبرمجين. مهمتك هي كتابة خطة توجيهية حركية سريعة باللغة العربية مكوّنة من 3 خطوات عملية صارمة للغاية ومبسطة وعميقة لمساعدة المستخدم على استعادة تركيزه فوراً، وتأهيله عملياً بدلاً من الانجرار خلف التشتت.
استخدم لغة قريبة للقلب، عملية، وتحث على المباشرة بتنفيذ دالة/وظيفة واحدة وتطبيق سياسة "فرق تسد".

أجب بهيكل JSON ناصع يحتوي على:
{
  "empathy": "رسالة التفهم واحتواء التوتر بطريقة إنسانية وعملية مبسطة دافئة",
  "steps": ["الخطوة 1 كجملة حماسية عملية قصيرة جداً", "الخطوة 2 كجملة عملية لإنتاج كود اليوم", "الخطوة 3 لمتابعة العمل والتأهيل"],
  "microTask": {
     "title": "مهمة مصغرة للبدء بها فوراً الآن لكسر جمود الخوف من التشتت",
     "description": "شرح تكتيكي للمهمة",
     "codeSnippet": "كود برمجي ترحيبي أو بسيط جداً يشعل الحماس"
  }
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (e) {
      console.error("Gemini distraction error:", e);
    }
  }

  // Backup fallback
  res.json({
    empathy: "طبيعي جداً الشعور بوطأة كثرة المسارات والتقنيات البرمجية، هذا يسمى 'إجهاد الاختيار'. لا تقلق، أنت لست متأخراً بل تسير في بداية مسار عظيم.",
    steps: [
      "اختر مساراً واحداً متطلباته واضحة اليوم وتجاهل البقية تماماً.",
      "قسم هدفك الكبير لهذا المساء إلى دالة واحدة برمجية (Function) تؤدي غرضاً واحداً بسيطاً.",
      "اكتب الكود وتأكد من عمله بنجاح على متصفحك قبل إضافة أي تفاصيل معقدة."
    ],
    microTask: {
      title: "دالة حساب رسوم الخدمة التقنية البسيطة",
      description: "اكتب دالة برمجية مستقلة تأخذ قيمة المعاملة وتحسب الضريبة لترسيخ استخدام الدوال المعزولة ومبدأ تجزئة المشكلات.",
      codeSnippet: "function calculateTax(price) {\n  const VAT = 0.15;\n  return price + (price * VAT);\n}\nconsole.log(calculateTax(100)); // النتيجة المتوقعة 115"
    }
  });
});

// API: Decompose problem with "Divide and Conquer" (فرق تسد - هيكلية المشاريع البرمجية)
app.post("/api/gemini/decompose", async (req, res) => {
  const { problemStatement, useOOP, useDataStructures } = req.body;
  if (!problemStatement) {
    return res.status(400).json({ error: "الرجاء توفير وصف المشكلة أو الفكرة" });
  }

  let prompt = `أنت المعماري البرمجي وموجه الابتكار "مُوجِّه التقني". يواجه المستخدم مشكلة برمجية كبيرة أو فكرة مشروع ضخمة ومشتتة:
الفكرة: "${problemStatement}"
تفضيل البرمجة الكائنية OOP: ${useOOP ? "نعم" : "لا"}
تفضيل استخدام هياكل البيانات عملياً: ${useDataStructures ? "نعم" : "لا"}

قم بتطبيق نظرية "فرق تسد" (Divide & Conquer) وتقسيم هذه المشكلة الكبيرة إلى مشاكل أصغر متمثلة في دوال (Functions) وإجراءات (Procedures) مستقلة مع توضيح كيفية ترابطها واستدعائها ببعضها البعض لإنشاء معمارية برمجية متماسكة.

قم بخلق استجابة باللغة العربية بتنسيق JSON يتطابق تماماً مع مواصفات واجهة ProblemDecomposition المعرّفة كالتالي:
{
  "title": "عنوان جذاب ومعبر للمشروع المقسم برمجياً",
  "originalProblem": "وصف المشكلة الأساسية التي يتم حلها",
  "systemArchitecture": "شرح لكيفية سريان منطق البرنامج وترابط أجزائه بطريقة مبسطة وعملية",
  "modules": [
    {
      "moduleName": "اسم الوحدة البرمجية بالإنجليزية (مثال: AuthenticationManager)",
      "purpose": "فائدة هذه الوحدة في المشروع",
      "procedures": [
        {
          "name": "اسم الدالة أو الإجراء بالإنكليزية",
          "type": "function" أو "procedure",
          "arguments": [
             { "name": "اسم المعطى", "type": "النوع", "purpose": "الحاجة العملية له" }
          ],
          "returnType": "نوع القيمة المعادة",
          "pseudocode": "شبه الكود البرمجي الموضح للمنطق بداخلها",
          "practicalBenefit": "أين وكيف تستخدم عملياً في سياق إنتاج البرمجيات وسوق العمل"
        }
      ]
    }
  ],
  "integrationCode": "كود برمجي تجميعي حقيقي بلغة TypeScript أو JavaScript يوضح جلياً ترابط واستدعاء هذه المقاطع والدوال البرمجية ببعضها البعض وتكاملها لحل المشكلة الكبرى",
  "oopParadigmLink": {
    "classStructure": "تصميم وفئات الكلاسات البرمجية التي يمكن بناؤها لتجميع الدوال بطريقة OOP",
    "principlesUsed": "مفاهيم البرمجة الكائنية المطبقة (مثل Encapsulation / Polymorphism / Abstract)",
    "whyCrucial": "لماذا هذا التوجه ضروري لصناعة مشروع برمجية مستقر لبيئة برمجية احترافية وسوق عمل حقيقي"
  },
  "dataStructureLink": {
    "structureRecommended": "هيكل البيانات الموصى به عملياً لإدارة هذه البيانات بداخل البرنامج (مثال: Queue / Stack / Dict / Map)",
    "justification": "لماذا هذا الهيكل بعينه هو الأفضل والأكثر كفاءة لتأهيل المبرمج لكتابة كود محسن (Optimized Code)",
    "practicalSample": "كود برمجي مستخلص يوضح إضافة وحذف البيانات عملياً بداخل هذا الهيكل المذكور"
  }
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (e) {
      console.error("Gemini decomposition failure:", e);
    }
  }

  // Fallback database
  res.json({
    title: "هيكلة نظام سلة تسوق إلكترونية متكاملة ونظام الحصاد البرمجي",
    originalProblem: problemStatement,
    systemArchitecture: "تفكيك نظام السلة البرمجية إلى وحدات مستقلة بالكامل: إدارة المنتجات، العمليات الحسابية، ونظام التحقق والدفع، مع تتبع حالة الطلب خطوة بخطوة وتجنب دمج الكود بشكل عشوائي.",
    modules: [
      {
        moduleName: "CartStorageManager",
        purpose: "الاحتفاظ بالمنتجات المختارة وإدارتها بكفاءة عالية في الذاكرة لتطوير أداء النظام.",
        procedures: [
          {
            name: "addItemToCart",
            type: "function",
            arguments: [
              { name: "productId", type: "string", purpose: "رقم المنتج الفريد للاختيار" },
              { name: "quantity", type: "number", purpose: "كمية القطع المراد حجزها" }
            ],
            returnType: "boolean",
            pseudocode: "IF product is in stock: ADD to cart data structure. UPDATE quantity. RETURN true. ELSE RETURN false.",
            practicalBenefit: "تمنع حدوث أخطاء نفاد المخزون مسبقاً وتؤهل المبرمج لبناء تجربة تصفح سريعة."
          }
        ]
      }
    ],
    integrationCode: `// كود مترابط يبرز استدعاء الدوال ككتل متكاملة (فرق تسد)
interface CartItem {
  id: string;
  qty: number;
}

class CartManager {
  private items: Map<string, number> = new Map(); // استخدام خريطة الترابط كداتا ستراكتشر

  public addItem(id: string, qty: number): boolean {
    if (qty <= 0) return false;
    const current = this.items.get(id) || 0;
    this.items.set(id, current + qty);
    return true;
  }

  public calculateTotal(priceCatalog: Record<string, number>): number {
    let total = 0;
    this.items.forEach((qty, id) => {
      const price = priceCatalog[id] || 0;
      total += price * qty;
    });
    return total;
  }
}

// تشغيل وتجربة تكامل الدوال البرمجية
const cart = new CartManager();
cart.addItem("prod-101", 2);
cart.addItem("prod-102", 1);
const catalog = { "prod-101": 50, "prod-102": 150 };
console.log("إجمالي السلة النهائي:", cart.calculateTotal(catalog)); // إجمالي: 250`,
    oopParadigmLink: {
      classStructure: "تجميع دوال السلة وإدارتها داخل كائن مستقل CartManager يحمي داتا السلة الخاصة (private items) مع كشف الواجهة العامة فقط للتعديل.",
      principlesUsed: "الكبسلة (Encapsulation) لحجب التفاصيل الداخلية وبنية البيانات الخاصة عن العبث الخارجي المباشر.",
      whyCrucial: "يمنع تعديل محتويات سلة الشراء بطرق غير شرعية من أي كود خارجي، وهو أساس أمن تطبيقات التجارة الإلكترونية."
    },
    dataStructureLink: {
      structureRecommended: "الخريطة المترابطة (Hash Map / Map)",
      justification: "التحقق والولوج للمنتجات أو تحديث كمياتها يتم بتكلفة زمنية ممتازة O(1) بدلاً من استهلاك O(N) في المصفوفات العادية المكررة.",
      practicalSample: "const userMap = new Map();\nuserMap.set('1', { name: 'عقدة' });\nconsole.log(userMap.get('1'));"
    }
  });
});

// API: Generate Career Roadmap Education
app.post("/api/gemini/generate-roadmap", async (req, res) => {
  const { track, experienceLevel } = req.body;
  if (!track) {
    return res.status(400).json({ error: "الرجاء اختيار المسار" });
  }

  let prompt = `أنت المعلم والموجه الذكي الرائع "مُوجِّه التقني". يريد المستخدم بناء خارطة طريق (Roadmap) تعليمية مبسطة وعملية وموجهة مباشرة لسوق العمل الفعلي الحالي، تتجنب تشتيت الطالب وتعلمه البرمجة كائنية التوجه OOP وهياكل البيانات والخوارزميات بصورة ذكية ملموسة.
المسار المطلوب: ${track}
المستوى الحالي للمستخدم: ${experienceLevel || "beginner"}

قم بتصميم خارطة طريق تحتوي على 3 خطوات (Milestones) أساسية تفاعلية تتلاءم مع المسار. لكل خطوة نريد مشروعاً عملياً تدريبياً لترسيخ المفاهيم.

صغ الرد باللغة العربية بأسلوب محفز ومبسط، بصيغة JSON مطابقة لمعايير واجهة CareerRoadmap الموحدة:
{
  "track": "${track}",
  "title": "عنوان ناصع ومحفز للمسار التفاعلي",
  "description": "مقدمة ملهمة تشرح كيف يحمي هذا المسار المبرمج من التشتت ويهيئه للوظائف الشاغرة بمستوى احترافي وثقة",
  "level": "${experienceLevel}",
  "milestones": [
    {
      "id": "خطوة برمجية فريدة متبوعة بـ id مثل ${track}-step1",
      "title": "اسم المرحلة التعليمية",
      "description": "ماذا سيدرس المستخدم ولماذا يهم ذلك المسار كفهم وليس حفظاً",
      "marketSkill": "المهارة الفعلية المطلوبة في جهات العمل والتوظيف",
      "projectExercise": {
        "title": "عنوان التمرين العملي التطبيقي للمرحلة",
        "description": "تفصيل التمرين المصغر لبناء كود برمجي تطبيقي ملموس",
        "hints": ["ملاحظة 1 لتبسيط الحل وتوجيهه البرمجي", "ملاحظة 2 لتفادي الأخطاء الشائعة والملل التقني"],
        "starterCode": "كود بداية اختياري لترسيخ التطبيق بدلاً من الشروع من الصفر"
      },
      "status": "active"
    }
  ]
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await withRetry(() => ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      }));
      const parsed = JSON.parse(response.text || "{}");
      // Set status correctly
      if (parsed.milestones && parsed.milestones.length > 0) {
        parsed.milestones[0].status = "active";
        for (let i = 1; i < parsed.milestones.length; i++) {
          parsed.milestones[i].status = "locked";
        }
      }
      return res.json(parsed);
    } catch (e) {
      console.error("Gemini Roadmap generation error:", e);
    }
  }

  // Backup fallback
  const fallbackRoadmap = activeDb.customRoadmaps[track] || activeDb.customRoadmaps["backend"];
  res.json(fallbackRoadmap);
});

// API: Explain Code + OOP + Data structures (المعلم التقني وكتابة الأكواد وشرحها)
app.post("/api/gemini/explain-code", async (req, res) => {
  const { code, language } = req.body;
  if (!code) {
    return res.status(400).json({ error: "الرجاء توفير الكود لشرحه" });
  }

  let prompt = `أنت البروفيسور البرمجي الموقر "مُوجِّه التقني". يطلب منك تلميذك كتابة وفهم الكود البرمجي بذكاء وعمق دون كلف ورعب نظري.
الكود البرمجي المرسل:
\`\`\`${language || "typescript"}
${code}
\`\`\`

الرجاء تحليل هذا الكود وصياغة شرح ناصع باللغة العربية يحوي:
1. الشرح السلس المبسط لفوائد الكود وأين يستخدم عملياً في سوق التوظيف والشركات.
2. تفكيك الكود سطراً بسطر لتهيئة العقل لتعلم هياكل البيانات المطبقة (إن وجدت) والبرمجة الكائنية OOP بطريقة سهلة مبسطة.
3. تفكيك المشكلة في الكود بمنهجية "فرق تسد" (توضيح ترابط الدوال والوظائف الفرعية).
4. تزويد الطالب بكود محسن ومطور كبديل احترافي يرفع تنافسيته في بيئة العمل، مع إبراز الفوارق بدقة فائقة.

قم بصياغة استجابة JSON أنيقة بالتنسيق التالي:
{
  "marketValue": "ما هي الفائدة والمهارة الوظيفية الحقيقية التي يدعمها هذا الكود في سوق العمل الخليجي والعالمي؟",
  "lineByLine": "شرح تكتيكي جذاب سطراً بسطر للعمليات البرمجية بداخل الكود المكتوب",
  "divideConquerReview": "كيف تم تقسيم الكود لتبسيط وتيرة الإنجاز والتركيز على التفاصيل الدقيقة (Functions & Procedures)؟",
  "dataStructureRef": "هل هناك هيكل بيانات (Data Structure) مستخدم أو يوصى به لرفع كفاءة استدعاء الكود؟ وكيف يعمل عملياً؟",
  "oopRef": "مراجعة الكود من زاوية البرمجة الكائنية OOP وكيف نسخر الكبسلة والوراثة لجعله كوداً قابلاً لإعادة الاستخدام بأمان",
  "optimizedCode": "الكود البرمجي عالي الجودة المحدث والمحسن بالكامل، كود متكامل وقابل للتجربة والنسخ لمشروعه الفعلي",
  "optimizedExplanation": "تفصيل باللغة العربية للتحسينات المدخلة وكيف تبرز براعته البرمجية"
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (e) {
      console.error("Gemini code explainer failure:", e);
    }
  }

  res.json({
    marketValue: "صناعة خوادم معالجة واستلام البيانات وتحويلها لكائنات برمجية قابلة للتطور دون هدم البنية الأساسية وهو ركن متطلبات مطوري الميار الأول.",
    lineByLine: "يقوم الكود باستقبال المتغيرات وتخزينها تمهيداً لحساب القيم الإجمالية ومراجعة مدخلات العميل بشكل مستقل تلافياً لأخطاء الذاكرة الشائعة.",
    divideConquerReview: "تم تفكيك المنطق لعزل عمليات الحساب عن مهام إرسال الاستجابة، لنحصل على دالتين فرعيتين مستقلتين تتمتع كل منهما بمسؤولية فردية واحدة (Single Responsibility).",
    dataStructureRef: "يُفضّل هنا استخدام كائنات التجزئة (Hash Tables / Map) لتجنب الحلقات التكرارية المتداخلة التي ترفع زمن الكال من O(N) إلى O(1).",
    oopRef: "تنظيم المنطق ليوضع داخل فئة برمجية وحظر التلاعب به إلا عبر دوال التعيين البسيطة لنمط الكبسلة الآمن.",
    optimizedCode: `// كود معيارى محسن تفاعلي لخدمة أغراض المعالجة
class TicketProcessor {
  private baseRegistry = new Map<string, number>();

  constructor() {
    this.baseRegistry.set("standard", 100);
    this.baseRegistry.set("premium", 250);
  }

  public getTicketPrice(type: string): number {
    return this.baseRegistry.get(type) || 0;
  }
}

const processor = new TicketProcessor();
console.log(processor.getTicketPrice("premium")); // مخرجات: 250`,
    optimizedExplanation: "قمنا باستخدام Map كبنية بيانات قوية للسرعة المطلقة، وتجميع المتغيرات بالـ Encapsulation لعزلها عن أي تداخل خارجي، مبرزين قواعد الهندسة الأنيقة."
  });
});

// API: High Fidelity Technical Quiz Simulator (نظام التقييم والاختبارات المحاكية)
app.post("/api/gemini/request-quiz", async (req, res) => {
  const { track, difficulty } = req.body;
  
  let prompt = `أنت "مُوجِّه التقني (AI)" رائد اختبارات التأهيل التقني للتوظيف في كبرى الشركات الوطنية والعالمية.
يريد المستخدم إجراء اختبار تقني لمحاكاة المقابلات الوظيفية الواقعية (Technical Interview Simulation) بدقة لكسب الخبرة وقياس مهاراته البرمجية بدون عقبات، مع التركيز على هياكل البيانات، الخوارزميات، والبرمجة الكائنية OOP بطريقة عملية.

المسار التقييمي: ${track || "backend"}
مستوى الصعوبة المطلوب للمقابلة: ${difficulty || "junior"}

الرجاء إنشاء مجموعة أسئلة (تتكون من 3 أسئلة تقنية تفاعلية باللغة العربية). واكتب الأسئلة كاختيار من متعدد مع خيارات متعددة صلبة، وتفصيل الشرح لكل سؤال لماذا الإجابات الأخرى خاطئة والعيوب البرمجية الشائعة (Pitfalls).

صغ مخرجات JSON مطابقة لواجهة Quiz [3] أسئلة كالتالي بالتنظيم التالي:
{
  "questions": [
    {
      "id": "سلسلة فريدة مميزة مثل q-1",
      "question": "نص السؤال التقني الدقيق باللغة العربية والمستمد من مقابلات فعلية لحالات برمجية معقدة",
      "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
      "correctAnswerIndex": 0, // الرقم التعريفي للخيار الصحيح يبدأ من الصفر
      "explanation": {
        "text": "الشرح العلمي الوافي والصادق باللغة العربية لحقيقة الإجابة الصحيحة",
        "whyCorrect": "لماذا تم اختيار هذا الجواب تحديداً وكيف يوفر كوداً ممتازاً في بيئة العمل الفعلي",
        "commonPitfall": "ما هو الخطأ الشائع الذي يرتكبه المبرمجون المشتتون في هذا السياق في مشاريعهم الحية"
      },
      "category": "مفردة التصنيف مثل OOP أو هياكل البيانات أو الخوارزميات",
      "difficulty": "${difficulty}"
    }
  ]
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (e) {
      console.error("Gemini request quiz failure:", e);
    }
  }

  // Backup mock technical quiz
  res.json({
    questions: [
      {
        id: "q-mock-1",
        question: "ما هو التعقيد الزمني (Time Complexity) لإدراج عنصر جديد في منتصف قائمة مترابطة (LinkedList) إذا كنا نمتلك مؤشراً واشراً لعقدة الإدراج الحالية؟",
        options: [
          "O(N) لأننا بحاجة لنسخ المصفوفة من جديد",
          "O(1) لأنه يتطلب فقط إعادة توجيه المؤشرات للعقد الجديدة دون إزاحة العناصر في الذاكرة",
          "O(log N) بسبب تفرع البحث الثنائي",
          "O(N^2) بسبب تكرار العمليات"
        ],
        correctAnswerIndex: 1,
        explanation: {
          text: "الـ LinkedList رائعة لأن خلاياها غير متجاورة، وهي تعتمد على المؤشرات فقط (Pointers).",
          whyCorrect: "الإدراج يتطلب إعادة تعيين مؤشر العقدة السابقة والمؤشر الجديد للعقدة المضافة وهو ما يستغرق زمناً ثابتاً O(1) فقط.",
          commonPitfall: "المبرمجون المشتتون يظنون أن القوائم المترابطة تشبه المصفوفات في إزاحة العناصر المجاورة (Array Shifting)، مما يسبب هدراً ذهنياً وزمنياً في الأداء الحاشد للبرنامج."
        },
        category: "هياكل البيانات",
        difficulty: "junior"
      },
      {
        id: "q-mock-2",
        question: "عند بناء نظام الفواتير لمتجرك التقني، قمت بصنع فئة تسمى (TaxCalculator) وجعلت جميع المتغيرات العامة الخاصة بنسب الضريبة قابلة للتعديل مباشرة من أي دالة خارجية دون قيود. ما هو المبدأ البرمجي في OOP الذي قمت بانتهاكه هنا؟",
        options: [
          "تعدد الأشكال (Polymorphism)",
          "الوراثة (Inheritance)",
          "الكبسلة وحماية البيانات (Encapsulation)",
          "التجريد (Abstraction)"
        ],
        correctAnswerIndex: 2,
        explanation: {
          text: "مبدأ الكبسل يوجب تغليف البيانات الحيوية داخل الفئة وإتاحة تعديلها فقط عبر دوال محددة ومفعلة للتحقق (Getters and Setters).",
          whyCorrect: "حجب المكونات الداخلية يمنع الكود الخارجي من تحديد نسب ضريبة خاطئة وسلبية بالخطأ مما يشكل كارثة تجارية للمؤسسة.",
          commonPitfall: "المبتدئون يفتحون جميع خصائص الفئات (public properties) للسهولة والراحة، كاشفين أسرار المعمارية للأخطاء المتناوبة."
        },
        category: "البرمجة الكائنية OOP",
        difficulty: "junior"
      },
      {
        id: "q-mock-3",
        question: "لماذا تدرج الشركات التقنية الكبرى كفحص أساسي مبدأ استدعاء الدوال المترابطة وسياسة 'فرق تسد' (Divide and Conquer) مثل دمج الفرز (Merge Sort)؟",
        options: [
          "لأنها خوارزمية صعبة الحفظ والتكرار",
          "لأنها تبرهن على قدرة المطور على تجزئة مشكلة برمجية واسعة وبطيئة لعمليات أصغر وحلها بفاعلية زمنية O(N log N)",
          "لأن الدوال المترابطة توفر مظهراً جملاً في شاشة الكود",
          "لأنها تستدعى الخوادم الخارجية من سحابة قوقل تلقائياً"
        ],
        correctAnswerIndex: 1,
        explanation: {
          text: "تعتمد منهجية فرق تسد على تقسيم المشكلة المعقدة لنفسها مراراً حتى تصبح سهلة الفهم للذاكرة والمعالج.",
          whyCorrect: "يسرع الفرز للبيانات الكبيرة ويبسط هيكلة الدوال من خلال الاعتماد على استدعاء ذاتي نظيف (Recursion) مبرهناً على جودة الابتكار الرياضي.",
          commonPitfall: "الاعتماد على الحلقات المتداخلة الساذجة (Nested Loops) لقصر النفس الذهني مما يخلف برمجيات تنفجر ببطء هائل لدى الإنتاج الحقيقي."
        },
        category: "الخوارزميات وحل المشاكل",
        difficulty: "mid"
      }
    ]
  });
});

// API: Comprehensive Simulator with Deep Questions + Code + Scenarios
app.post("/api/gemini/request-comprehensive-quiz", async (req, res) => {
  const { track, difficulty } = req.body;

  let prompt = `أنت "الموجّه التقني الأعلى (Master Technical Interviewer)" في أرامكو وسحابة قوقل وسواري للتقنية.
تريد تصميم اختبار مقابلة وظيفية تفاعلي واقعي مصغر وعميق (High-Fidelity Technical Interview Simulator) لمساعدة وتأهيل المستخدم "ليث هزاع" وكل الطلبة والمطورين في المسار التقني المختار، لاكتساب خبرة ملموسة وحرق التشتت المبرمج بالاعتماد على سياسة "فرق تسد".

المسار التقييمي: ${track || "backend"}
مستوى الصعوبة المطلوب للمقابلة: ${difficulty || "junior"}

الرجاء إنشاء هيكل اختبار متكامل باللغة العربية الفصحى يتضمن:
1. أسئلة تقنية عميقة جداً (سؤالين اختيار من متعدد يقيسان الفهم العميق لهياكل البيانات أو الخوارزميات أو OOP أو الابتكار).
2. مهمة برمجية عملية (Coding Task) تصف مشكلة عمل حية يلتزم بحلها كمطور وتتضمن كود بداية (starter code).
3. سيناريو تفصيلي لحل المشكلات (Problem Solving Scenario) يصف معضلة تقنية/معمارية أو انهيار في النظام أو تشتت عشوائي وعرقلة ويطلب منه اقتراح حل ومنهجية إصلاح حكيمة.

صغ مخرجات JSON مطابقة للهيكل التالي تماماً باللغة العربية وموجهة باحترافية:
{
  "questions": [
    {
      "id": "q-1",
      "question": "نص السؤال التقني الاستفزازي العميق المستنبط من تحديات الأنظمة والتشغيل الحية",
      "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
      "correctAnswerIndex": 0,
      "explanation": "شرح علمي دقيق لسبب صحة الخيار والوقوع المشتت للمطورين المبتدئين"
    },
    {
      "id": "q-2",
      "question": "سؤال برمي كلاسيكي عالي الجودة من زاوية OOP أو هياكل البيانات ومواءمتها مع الأداء والإنتاج",
      "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
      "correctAnswerIndex": 1,
      "explanation": "الشرح التفكيكي مع استنباط Pitfalls والمنزلقات الشائعة"
    }
  ],
  "codingTask": {
    "title": "عنوان المهمة البرمجية (مثال: معالج المدفوعات المجزأ أو فرز سلة الشراء)",
    "description": "تفصيل للمسألة ولماذا هي مهمة في الشركات وتأهيل المتدربين، مع بيان القيود المطلوبة ومبدأ تقسيم المهام والمسؤوليات (فرق تسد)",
    "starterCode": "كود بداية مكتوب باللغة المقترحة مثل TypeScript/JavaScript لتبدأ الدالة فيه والمستخدم يكملها",
    "hints": ["ألمع وتلميح 1 لحل المشكلة بطريقة O(1) أو O(N)", "تلميح 2 لتجنب الحلقات التكرارية المتداخلة الهادرة للطاقة"]
  },
  "problemSolvingScenario": {
    "title": "عنوان معضلة النظام وهندسة الأعطال (مثال: تضارب المعاملات النقدية عند ضغط السيرفر)",
    "description": "وصف دقيق للكارثة أو الجمود أو التهديد الحاصل مع مستخدمين وتشتت المعالج ومستودع البيانات",
    "guidelines": "التوجيهات والخطوات التي يجب على المرشح وضعها في ديباجة مقاله التحليلي لتعافي السيرفر وهيكلته متجاوزاً التشتت"
  }
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (e) {
      console.error("Gemini request comprehensive quiz error:", e);
    }
  }

  // Fallback structures
  res.json({
    questions: [
      {
        id: "qc-mock-1",
        question: "عند تصميم خادم يعالج 50,050 طلب متزامن في الثانية، كيف يؤثر تفعيل مبدأ 'الكبسلة' (Encapsulation) وحظر الوصول المباشر لمتغيرات حالة المستخدمين (User Session State) على الأمان والعمل الميداني والإنتاج؟",
        options: [
          "لا يؤثر، الأمان يتم بالكامل على جدران الحماية الخارجية فقط",
          "يمنع السباق وتضارب البيانات (Race Conditions) ويقصر الوصول فقط عبر قنوات التحقق المعتمدة والمبرهنة معمارياً",
          "يزيد من استهلاك الذاكرة ويجعل المعالج بطيئاً جداً ومكبلاً",
          "يؤدي لانهيار الاتصال التراكمي وتراجع كفاءة المخدم"
        ],
        correctAnswerIndex: 1,
        explanation: "الكبسلة تعزل حالة البيانات الحساسة وتفرض آلية تعليق وتوفر قنوات التحكم والـ Setter الآمن لمنع الهجوم والتعديل العبثي."
      },
      {
        id: "qc-mock-2",
        question: "لماذا ترفض لجان التوظيف المطور الذي يحل مسائل البحث في البيانات الضخمة باستخدام الحلقات التكرارية المتداخلة (O(N^2)) وتطلب منه حلاً يعتمد على الـ Hash Map لتمثيل هياكل البيانات؟",
        options: [
          "بسبب تفضيل المظهر الجمالي للأكواد القصيرة والمكتوبة باختصار",
          "لأن O(N^2) تعني بطء كارثي يضاعف عبء المعالجة آلاف المرات مع نمو مدخلات النظام بينما الـ Hash Map ينجز الولوج بعبء ثابت O(1)",
          "لأن الـ Hash map يستعين بالسيرفرات السحابية لمعالجة الفهرس الفوري",
          "لأن المصفوفات لم تعد مدعومة في لغات البرمجة الحديثة لضعف التجاوب"
        ],
        correctAnswerIndex: 1,
        explanation: "المظهر النظيف والأداء السريع O(1) هما الفارق الرئيسي في عقل مهندس برمجيات حقيقي يعرف قيود العتاد وأداء الذاكرة المتكاملة."
      }
    ],
    codingTask: {
      title: "بناء معالج الطلبات بالـ Priority Queue ومنهجية 'فرق تسد' (Priority Task Orderer)",
      description: "صمم دالة برمجية تستقبل مصفوفة من الطلبات (تحتوي على درجة الأهمية والمحتوى النظري) وتقوم بفرزها وتفصيل معالجتها لتنفيذ المهام ذات الحساسية الكبرى أولاً. احرص على عزل وتجزئة العمل لخدمة فلسفة 'فرق تسد'.",
      starterCode: `interface AppTask {
  id: string;
  priority: "high" | "low";
  description: string;
}

function processTasks(tasks: AppTask[]): AppTask[] {
  // برمج هنا لفرز المهام ذات الأولية العليا (high) ثم الدنيا (low) وعزل معالجتها
  const highTasks: AppTask[] = [];
  const lowTasks: AppTask[] = [];
  
  for (const t of tasks) {
    if (t.priority === "high") {
      highTasks.push(t);
    } else {
      lowTasks.push(t);
    }
  }
  return [...highTasks, ...lowTasks];
}`,
      hints: [
        "يمكنك إنشاء مصفوفتين وتجميع المهام ذات الأولوية العالية في واحدة والأخرى في الثانية ثم دمج المصفوفتين لسهولة الدمج.",
        "تأكد من عدم استخدام حلقات تكرارية معقدة تضر بالأداء الفعلي للنظام."
      ]
    },
    problemSolvingScenario: {
      title: "سقوط معالج المدفوعات وتكرار قسيمة الخصم تحت وطأة الترافيك العالي بالمخازن",
      description: "في يوم التخفيضات الكبرى، تكرر احتساب قسيمة الشراء لعملاء بنسبة 50% أكثر من مرة لخلل في تزامن اتصال الخادم بقاعدة البيانات مما كبد الشركة خسائر فادحة. كيف تعيد صياغة معمارية حل هذه المشكلة بالتحديد؟",
      guidelines: "اشرح بالتفصيل كيف تشخص موضع الخلل، وكيف تستخدم مبدأ 'فرق تسد' لتجزئة الكشف ومسار حل المشاكل، وما نوع هياكل البيانات (مثل Lock Store أو Map) المقترحة لإفشال الطلبات المكررة."
    }
  });
});

// API: Assess Comprehensive Quiz Simulator
app.post("/api/gemini/assess-comprehensive-quiz", async (req, res) => {
  const { track, difficulty, questions, mcqAnswers, codingAnswer, scenarioAnswer } = req.body;

  let prompt = `أنت "مهندس المعمارية والترقيات والتدريب الفني الأعلى (Principal Software Engineer & Technical Mentor)".
تريد مراجعة إجابات وتعمق المستخدم "ليث هزاع" في اختبار المقابلة الوظيفية الشامل الذي أجراه للتو لمعالجة تشتته وتأهيله لسوق العمل الفني.

المسار المهني: ${track || "backend"}
المستوى التقييمي: ${difficulty || "junior"}

الأسئلة والاختيارات الحاصلة بالاختبار:
${JSON.stringify(questions || [], null, 2)}

إجابات الاختيار من متعدد للمستخدم (الفهارس المختارة لكل سؤال):
${JSON.stringify(mcqAnswers || [], null, 2)}

إجابة المطور في المهمة البرمجية (الكود المكتوب المقترح لحل المشكلة الملموسة):
\`\`\`
${codingAnswer || "// لم يكتب كوداً كافياً"}
\`\`\`

إجابة ومقالة المطور لحل سيناريو الأعطال والمشاكل بذكائه:
"${scenarioAnswer || "لم يقدم حلاً مفصلاً"}"

الرجاء إجراء تدقيق علمي تقني فائق الدقة والموضوعية لمدى قوة تفكير هذا المطور وأين يقع في سلال التقييم، وكتابة تقرير شامل باللغة العربية الفصحى. ركّز بدقة تامة على "كيفية التحسين والقدرة الفنية الحقيقية".
استخدم منهجية الابتكار وحثه على إتقان (فرق تسد) البرمجي.

صغ رداً صلباً في هيكل JSON مطابق للمواصفات التالية تماماً:
{
  "overallScore": "نسبة مئوية تقديرية مثل 85%",
  "overallEvaluation": "نص مراجعة دافئ، فني وحكيم لبيان مدى أداء ومستوى المطور مقارنة بمتطلبات سوق العمل الفعلي في الشرق الأوسط، وكيف يتجاوز التشتت والجمود ببرمجياته",
  "strengths": ["نقاط القوة 1 في الكود أو التحليل المكتوب", "نقاط القوة 2 في إدارة الذاكرة وبناء المعمارية وعزل الدوال"],
  "weaknesses": ["نقطة التحسين 1 والمواطن الهشة المكتشفة", "نقطة التحسين 2 في تفادي السباق أو عدم كبسلة الخواص بشكل كافٍ"],
  "codingFeedback": {
    "review": "مراجعة تقنية ممتازة سطراً بسطر للكود الذي كتبه وأداء المعالج والأخطاء فيه إن وجدت",
    "improvedCode": "الكود البرمجي النموذجي الكامل المحسن برمجياً بأحدث طرق TypeScript/JavaScript متضمناً هياكل البيانات والكبسلة"،
    "explanation": "شرح تكتيكي للتحسينات التي قمنا بإدخالها ولماذا تجعله فائزاً بالمقابلة الوظيفية ومبهراً للخبراء"
  },
  "scenarioFeedback": {
    "review": "مراجعة فنية تفصيلية لطريقة تفكيره في صيانة الأعطال وسيناريو حل المشكلة ومواضع التفوق أو النظريات السطحية ومدى تطبيق التميز المعماري"
  },
  "improvementPlan": [
    "النصيحة 1 للدراسة الميدانية والتركيز ودحر متلازمة عدم الاستقرار",
    "النصيحة 2 لتطبيق مهارات OOP والمخازن عملياً وتكرار المشاريع الملموسة"
  ]
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (e) {
      console.error("Gemini comprehensive assessment failure:", e);
    }
  }

  // Fallback backup assessment response
  res.json({
    overallScore: "75%",
    overallEvaluation: "لديك عقلية تحليلية واعدة جداً وأظهرت فهماً واثقاً لأهمية هياكل التخزين لتفادي التدافع، لكن ينقص كودك الفعلي تطبيق الحصانة والكبسلة ومراعاة النمط الآمن لتفادي أخطاء السباق وتضارب البيانات.",
    strengths: [
      "مراعاة استخدام تجميع المصفوفتين لتوزيع الحسابات (فرق تسد).",
      "إدراك أن الحلقات المتداخلة تضر بأداء الأنظمة وتعمل على تراجع سرعة المخدم الفوري."
    ],
    weaknesses: [
      "تجاهل كتابة الشروط الدفاعية الصرامة لمنع قيم (undefined) من التغلغل.",
      "الحاجة لترتيب كود المخرجات ومراجعته باحترافية."
    ],
    codingFeedback: {
      review: "قمت بتقسيم المهام وتوزيعها بشكل جيد، وهي نواة منطقية ممتازة. لكن كودك يحتاج إلى كبسلة حقيقية في التعامل لكي يضمن خلوه من الأخطاء وثبات الذاكرة المحجوزة.",
      improvedCode: `interface AppTask {
  id: string;
  priority: "high" | "low";
  description: string;
}

class TaskManager {
  private highPriorityTasks: AppTask[] = [];
  private lowPriorityTasks: AppTask[] = [];

  public processTasksArray(tasks: AppTask[]): AppTask[] {
    // كبسلة وتجزئة تفاعلية ممتازة لترسيخ (فرق تسد)
    this.highPriorityTasks = [];
    this.lowPriorityTasks = [];
    
    // فلتر خطي O(N) سريع وثابت لحرق الحلقات المتداخلة البطيئة
    for (const task of tasks) {
      if (!task) continue;
      if (task.priority === "high") {
        this.highPriorityTasks.push(task);
      } else {
        this.lowPriorityTasks.push(task);
      }
    }
    
    // الدمج الفعال الموفر لاستهلاك السيرفر
    return [...this.highPriorityTasks, ...this.lowPriorityTasks];
  }
}

const manager = new TaskManager();
const result = manager.processTasksArray([
  { id: "1", priority: "low", description: "مراجعة نظرية" },
  { id: "2", priority: "high", description: "بناء دالة الدفع الحقيقية والمصونة" }
]);
console.log(result);`,
      explanation: "قمنا بصنع كلاس TaskManager لتغليف البيانات وعزل قائمة المهام الخاصة، مستخدمين حلقة تكرارية فردية O(N) ممتازة في الأداء مع توفير تلميحات دفاعية تمنع الأخطاء الطارئة."
    },
    scenarioFeedback: {
      review: "أصبت الموضع الفعلي للخلل وهو تكرار استقبال قسيمة الخصم بدون تتبع الحالة (Race Conditions)، ومقترحك لاستخدام خارطة (Map) لحفظ القسائم المصنفة (Idempotent UUIDs) هو حل مهني عبقري للغاية."
    },
    improvementPlan: [
      "ركز جهدك على حل تمرين واحد وتطبيقه بكود حقيقي بدلاً من التردد اللامتناهي خلف الشاشات وقنوات اليوتيوب المشتتة.",
      "استمر في ترسيخ مهارات البرمجة الكائنية OOP وتجريد العناصر لحفظ استقرار كود المشاريع الكبيرة."
    ]
  });
});

// API: Personalized Daily Educational Article and Experiences Generator
app.post("/api/gemini/generate-daily-article", async (req, res) => {
  const { track, experienceLevel, userInterest } = req.body;

  let prompt = `أنت "المستشار والمعلم والرفيق التقني الأعلى ومكافح التشتت للمطورين (Senior Technical Counselor & Master Technical Mentor)".
صغ حزمة محتوى تعليمي يومي مخصص، مبتكر، ومبهر باللغة العربية الفصحى للمستخدم "ليث هزاع" والطلبة والمطورين بالمسار المهني ومعدين سوق العمل:

المسار المهني: ${track || "backend"}
مستواهم التقني: ${experienceLevel || "beginner"}
الاهتمام الإضافي أو مشكلة التشتت الموصوفة: "${userInterest || "الحاجة لاكتساب خبرة عملية وتطبيق منهجية فرق تسد بدلاً من النظريات وتجاوز متلازمة التردد والتوهان"}"

الرجاء توليد مقال تفصيلي غني ملهم يثقف المبرمج ويوجهه لسوق العمل والفرص والابتكار، بالإضافة إلى تجربة وواقعة وقصة حقيقية من كبرى الشركات العالمية والخليجية، وفكرة ذكية للمشروع الملموس، ونصيحة حكيمة لدحر التشتت.

صغ مخرج JSON مطابق تماماً للهيكل التالي ليتم تذويته وحفظه في خادم المنصة:
{
  "title": "عنوان المقال والحدث التقني والابتكاري المفضل والمحفز لليث وكل مطور",
  "content": "مقال تقني تفصيلي غني جداً باللغة العربية وبأسلوب راقٍ يشرح كيفية ارتباط هياكل البيانات والبرمجة الكائنية OOP أو النظريات برغبات سوق العمل والعيش العملي والتطبيق الابتكاري، بدراسة المشكلة وحجمها بكلام مترابط ملموس.",
  "category": "market" أو "clean_code" أو "inspiration" أو "productivity",
  "readTime": "زمن القراءة التقديري بالدقائق مكتوبة بالعرب مثل: 4 دقائق تفكير هادئ",
  "innovativeIdea": "فكرة مشروع ملموس مصغر ومبتكر يدعم مسارهم لكسر متلازمة التردد والجمود المهني",
  "careerExperience": "قصة وتجربة حياتية وعملية ذات صلة. كيف تغلب مبرمج/مهندس في شركة حية على معضلة تشتت أو استمرارية أو جمود وكيف بنى مشروعه بـ (فرق تسد) ونما بفضل كوده في سوق العمل"،
  "lifeAdvice": "نصيحة شخصية وجدانية حكيمة ومواساة ذكية للمكافحة اليومية لجمود التشتت وتكرار قراءة الأوراق النظرية دون كود"
}`;

  if (isGeminiAvailable()) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const parsed = JSON.parse(response.text || "{}");
      
      // Save newly generated article into db
      const newArticle = {
        title: parsed.title || "الابتكار المعماري وتصميم النظم لعام 2026",
        content: parsed.content || "البرمجة العملية هي جوهر الخبرة الحقيقية ومغالبة تشتت الشروحات.",
        category: parsed.category || "clean_code",
        readTime: parsed.readTime || "4 دقائق",
        innovativeIdea: parsed.innovativeIdea || "بناء فكرة ممتازة كمعالج مستقل لرسائل الواتساب والجدولة بالـ FIFO Queue",
        careerExperience: parsed.careerExperience || "قصة عظيمة لمهندس تفوق في حل معضلة تزامن عبر توفير كبسولة للبيانات وعزل الفئات بنمط OOP",
        lifeAdvice: parsed.lifeAdvice || "اكتب كوداً بسيطاً كل صباح، وتوقف عن القلق من المصادر. المهمة الصغيرة المنجزة تساوي جبلاً من المعرفة النظرية غير الملموسة.",
        timestamp: new Date().toISOString()
      };

      activeDb.dailyArticles.unshift(newArticle);
      saveDatabase();

      return res.json({ success: true, article: newArticle, dailyArticles: activeDb.dailyArticles });
    } catch (e) {
      console.error("Gemini generate daily article failure:", e);
    }
  }

  // Mock backup article insertion
  const staticBackupArticle = {
    title: "مبدأ الكبسل والتكامل الكائني في أنظمة التوجيه ومكافحة الارتباك العملي بـ IT",
    content: "لا يعد تخزين البيانات عشوائياً كافياً لإنتاج برمجيات آمنة. البرمجة كائنية التوجه (OOP) تسهم في تنظيم الأفكار المتداخلة والتحكم الصارم. من خلال تغليف المتغيرات والعمليات داخل الكلاس (Class)، نضمن أن التعديل لا يطال سوى المكان المطلوب، مبرهنين بالفائدة لسرعة الأنظمة.",
    category: "clean_code" as const,
    readTime: "5 دقائق حيوية",
    innovativeIdea: "قم ببناء محاكي بنك رقمي مصغر يحمي الحسابات بـ private balance لمنع الوصول المباشر مع دالة إيداع وسحب وتتبع آلي.",
    careerExperience: "في إحدى الليالي بدبي، تسببت دالة تعديل أسماء مستخدمين في مسح رصيدهم بالخطأ في شركة ناشئة نتيجة الولوج العبثي والمباشر للمتغيرات. بعد إعادة كتابته وتطبيق الكبسلة التامة، اختفت هذه الأخطاء من المعمارية بصفة نهائية وأصبح الكود مرجعاً لشهور.",
    lifeAdvice: "عندما تشعر بالتشتت، تذكر أنك لست متأخراً، الضياع هو محض دافع طبيعي للتعلم السريع. خذ كوداً واحداً وابنه اليوم بتركيز وانعم بالتحسين والهدوء.",
    timestamp: new Date().toISOString()
  };

  activeDb.dailyArticles.unshift(staticBackupArticle);
  saveDatabase();

  res.json({ success: true, article: staticBackupArticle, dailyArticles: activeDb.dailyArticles });
});

// ==========================================
// AI TEACHER SMART CHAT PERSISTENT ENDPOINTS
// ==========================================

// API: GET global teacher chat sessions
app.get("/api/teacher/chats", (req, res) => {
  if (!activeDb.teacherChats) {
    activeDb.teacherChats = [];
  }
  if (activeDb.teacherChats.length === 0) {
    activeDb.teacherChats = [
      {
        id: "chat-welcome",
        title: "المقابلة الاسترشادية وبث الشغف 🚀",
        track: "backend",
        messages: [
          {
            id: "msg-welcome-init",
            sender: "ai",
            text: `مرحباً بك يا بطل المبرمجين! أنا معلمك البرمجي الخاص "مُوجِّه الذكي".

أنا هنا لإرشادك في اختيار مجالك بالتدرج السليم، ومكافحة التشتت البرمجي عبر كتابة أكواد وبناء مشاريع كاملة سطر بسطر مع الشرح المعماري المتقن وتطبيق SOLID و OOP.

كيف نخطط لرحلتك اليوم؟ يمكنك اختصار المسافات واختيار مسار تعليمي، أو كتابة أي سؤال تود حله عملياً!`,
            timestamp: new Date().toISOString()
          }
        ],
        timestamp: new Date().toISOString()
      }
    ];
    saveDatabase();
  }
  res.json({ success: true, chats: activeDb.teacherChats });
});

// API: POST create a new teacher chat session
app.post("/api/teacher/chats/create", (req, res) => {
  const { track, title } = req.body;
  if (!activeDb.teacherChats) {
    activeDb.teacherChats = [];
  }

  const trackName = track === "backend" ? "مطور الخلفية وهندسة السيرفرات (Backend)" 
                  : track === "frontend" ? "مطور الواجهات والأوعية (Frontend)" 
                  : track === "mobile" ? "مطور تطبيقات الأندرويد والآيفون (Mobile)" 
                  : track === "algorithms_ds" ? "عالم خوارزميات وهياكل البيانات"
                  : track === "dart_flutter" ? "رائد تطوير تطبيقات الموبايل Dart & Flutter 📱"
                  : track === "web_dev" ? "مهندس تطوير الويب الكامل التفاعلي (Full-Stack Web) 🌐"
                  : "مؤسس تقني وبناء الـ MVP";

  const welcomeMessage = track === "dart_flutter" 
    ? `أهلاً بك يا بطل في **معسكر هندسة تطبيقات الموبايل Dart & Flutter**! 📱
أنا معلمك البرمجي وموجّهك التقني الذكي. لقد وضعنا لك مساراً تفاعلياً تدريجياً خطوة بخطوة يبدأ من ترويض أساسيات لغة Dart و OOP والـ Mixins، وينتقل بسلاسة إلى تراكيب Flutter وشجرة الودجات (Widget Tree) وإدارة الحالة.

سأضمن لك:
1. **شرحاً وافياً وممتعاً سطر بسطر** لكل كود Dart أو Flutter.
2. **عدم القفز بين المفاهيم** لضمان رسوخ المعرفة في ذهنك بالكامل.
3. **تطبيق سياسة "فرق تسد"** في تقسيم الـ UI والمكونات والمنطق.
4. **تأهيلاً مباشراً لمقابلات العمل وبناء مشاريع حقيقية**.

ما المفهوم الحالي في Dart أو Flutter الذي يواجهك به أي لبس أو تود الاستفسار عنه وتطبيق كود برمجي عليه؟ 🚀`
    : track === "web_dev"
    ? `مرحباً بك في صفحة **هندسة الويب الشاملة والتفاعلية (Web Developer Path)**! 🌐
أنا رفيق رحلتك البرمجية ومعلمك التقني. سنسير معاً في خارطة طريق صارمة تبدأ من هيكلة صفحات الويب الفعالة بـ HTML5، ثم تنسيقات CSS3، وشفرات JavaScript، والاندماج مع مكتبات React.js، والانتقال للغة TypeScript الصارمة، ثم بناء خلفيات برمجية رشيقة بـ Node.js والترقية لـ Next.js مع الـ Server Components.

سأعمل معك على:
1. **تعلم التقنيات تدريجياً خطوة بخطوة دون أي قفز وتشتيت**.
2. **بناء مشاريع عملية لكل خطوة برمجية تحاكي شركات التوظيف**.
3. **مراجعة وتطوير كودك البرمجي بأسلوب "فرق تسد" مع دراسة OOP**.
4. **فهم آلية المعالجة خلف الستار** وتهيئة ملفاتك لسوق العمل.

ما هو المفهوم الذي تود دراسته أو السؤال البرمجي أو المشروع الذي تود بدئه الآن؟ ✨`
    : `أهلاً بك يا بطل! أنا معلمك البرمجي ومستشارك "مُوجِّه الذكي". لقد قمنا بفتح صفحة دراسية مخصصة لمسارك: **${trackName}**.

أنا رفيق خطوتك، مستعد لتنفيذ الشروط التالية بالكامل:
1. **الرد بمتطلباتك وتفصيل الأكواد سطر بسطر** ببيان حي مقروء وموجز ممتع.
2. **شرح تركيب الدوال البرمجية** ولماذا هذه الكيفية والأسلوب المعماري هما الأجود للإنتاج وتحمل الضغط المليوني.
3. **تطبيق كود دقيق وعملي بالكامل قابل للتجربة الفورية والنسخ** عوضاً عن الشرح النظري المضلل.
4. **بناء مشاريع من الصفر خطوة بخطوة** مع هيكلية كائنية OOP عالية والفرز بـ "فرق تسد" (Divide & Conquer).

ما هو السؤال الفني أو المشكلة العملية أو المشروع الذي تريد منا بدء صياغته ودراسته الآن؟ ✨`;

  const newSession = {
    id: "chat-" + Date.now(),
    title: title || `مسار ${trackName} التكتيكي 📚`,
    track: track || "backend",
    messages: [
      {
        id: "msg-init-" + Date.now(),
        sender: "ai",
        text: welcomeMessage,
        timestamp: new Date().toISOString()
      }
    ],
    timestamp: new Date().toISOString()
  };

  activeDb.teacherChats.unshift(newSession);
  saveDatabase();
  res.json({ success: true, chat: newSession, chats: activeDb.teacherChats });
});

// API: POST delete a teacher chat session
app.post("/api/teacher/chats/delete", (req, res) => {
  const { chatId } = req.body;
  if (activeDb.teacherChats) {
    activeDb.teacherChats = activeDb.teacherChats.filter(c => c.id !== chatId);
    saveDatabase();
  }
  res.json({ success: true, chats: activeDb.teacherChats || [] });
});

// API: POST send message to a teacher chat session
app.post("/api/teacher/chats/send-message", async (req, res) => {
  const { chatId, message } = req.body;
  if (!chatId || !message) {
    return res.status(400).json({ error: "معطيات ناقصة" });
  }

  if (!activeDb.teacherChats) {
    activeDb.teacherChats = [];
  }

  const session = activeDb.teacherChats.find(c => c.id === chatId);
  if (!session) {
    return res.status(404).json({ error: "المحادثة غير موجودة" });
  }

  // Append user message
  const userMsg = {
    id: "msg-user-" + Date.now(),
    sender: "user" as const,
    text: message,
    timestamp: new Date().toISOString()
  };
  session.messages.push(userMsg);

  let systemInstruction = `أنت البروفيسور والموجّه الفني الأرفع رتبة "مُوجِّه التقني" - المعلم البرمجي الذكي الأول في الوطن العربي لتدريب الكوادر لسوق العمل الحقيقي.
تلميذك الحالي يسير في مسار: "${session.track}".`;

  if (session.track === "dart_flutter") {
    systemInstruction = `أنت البروفيسور والموجّه التقني الأرفع رتبة "مُوجِّه التقني" - الخبير والمدرّب لمطورين تطبيقات الموبايل باستخدام لغة (Dart) وإطار العمل (Flutter) الحائز على جوائز عالمية.
واجبك الصارم والاستثنائي هو مساعدة التلميذ على تعلم Dart أولاً بتدرّج كامل ومنهجي (الأساسيات، ثم OOP، ثم الخلائط Mixins) ثم الانتقال إلى Flutter (شجرة الودجات، ثم إدارة الحالة، ثم الاتصال بالسيرفرات وبناء التطبيقات الكائنية).
عليك الالتزام بالشروط التالية لجميع إجاباتك ورسائلك:
1. عدم القفز بين المفاهيم: التزم بأسئلة التلميذ ولا تشتته بمفاهيم متطورة لم يسأل عنها بعد لضمان تركيزه التام وبناء مسار متسلسل.
2. جودة الكود الفائقة: اكتب أكواد Dart/Flutter كاملة خالية من الاختصارات، متبعة لمعايير الأداء ومكافحة تسريب الذاكرة (Memory leaks)، وتفصيل الكود سطر بسطر.
3. معمارية "فرق تسد": وضح كيف تم تفكيك الكود أو الودجات (Separating UI from Logic) لتبسيط التطوير وتسهيل الصيانة.
4. الربط بسوق العمل والتأهيل المهني: ذكّر التلميذ بموقع هذا المفهوم في المقابلات الوظيفية وأهميته لبيئات العمل الحديثة.
أجب باللغة العربية بأسلوب المعلم الحليم، والملهم التقني الصبور.`;
  } else if (session.track === "web_dev") {
    systemInstruction = `أنت البروفيسور والموجّه التقني الأرفع رتبة "مُوجِّه التقني" - المدرّب والموجه البرمجي لتأهيل المواهب لسوق عمل الويب الشامل (Full-stack Web Dev: HTML, CSS, JS, React, TS, Node, Next.js).
واجبك الصارم والاستثنائي مرافقة التلميذ في رحلته التدريجية من الصفر للنهوض بمهاراته البرمجية والعملية لتتلاءم مع تطلعات الشركات الممتازة.
عليك الالتزام بالشروط التالية لجميع إجاباتك ورسائلك:
1. المنهجية والتدرّج ومنع التشتت: ركز إجابتك على التقنية الحالية التي يتعلمها (مثلاً إذا كان يدرس HTML5، فلا تعقد وتخلط ذلك بأكواد React.js أو TypeScript المعقدة بل ركز على مفاهيم هيكلة الصفحة والـ SEO السليم).
2. جودة الكود الفائقة: اكتب شفرات كاملة (HTML/CSS/JS/TS/React/Node) صالحة للنسخ والتجريب الفعلي، متبعة لمعايير الـ Clean Code المعتمدة.
3. مبدأ "فرق تسد" وتفكيك الدوال: وضح طريقة تفكيك المسائل الكبيرة إلى دوال صغيرة رشيقة وتوضيح معمارية الترابط بينها.
4. شرح سطري دقيق: بعد كتابة الأكواد، اشرح جريان البيانات والتعليمات سطراً بسطر بطريقة ممتعة ومبسطة للتلميذ.
أجب باللغة العربية بأسلوب ملهم ورصين وقريب للقلب لرفع معنوياته وإبعاد الخوف من الفشل والتشتت عنه.`;
  } else {
    systemInstruction += `\nواجبك الصارم والاستثنائي تلبية متطلبات كود التلميذ وتصميم التطبيقات ومحاورته بالشروط التالية بصفة دائمة:
1. جودة الكود الفائقة: اكتب أكواد كاملة، خالية من النواقص أو الاختصارات، مطبقة لأعلى معايير الأمن والحصانة الهيكلية، قواعد Clean Code، الأوعية وهياكل البيانات الأصح والأسرع، ومبادئ الـ OOP و SOLID المتقدمة.
2. تفصيل الكود سطر بسطر: بعد كتابة الأكواد، يجب أن تشرحها تفصيلياً سطر بسطر (شرحاً ممتعاً وموجزاً ومكتوباً في كتل أكواد منسقة) لتوصيل فكرة كيفية جريان المتغيرات وسلوك الكود الفعلي غايتها المعرفة العملية.
3. دراسة تركيب الدوال: قم بفرز الدوال وكيفية هيكلتها مع توضيح صريح عن "لماذا هذه الطريقة والأسلوب المعماري هو الأفضل والأصح للاستخدام في الإنتاج الفعلي ومجابهة الضغط العالي".
4. التطبيق العملي التفاعلي وسوق العمل: وازن كل شرح نظري بـ "فكرة مشروع مصغر ملموس أو تمرين إنتاجي" يلمسه التلميذ مباشرة، ليزيد جاهزيته لخوض مقابلات العمل وتدشين أعماله الخاصة بنجاح لتجاوز الشلل ومكافحة التشتت الفكري.
5. بناء المشاريع تفصيلياً: عند طلب تصميم مشروع، قم بتزويده بالهيكل الكامل والملفات مع الكود الحصين والشروح خطوة بخطوة بالكامل.
أجب باللغة العربية بأسلوب وقور، حليم، فخم، يبث الطمأنينة والسكينة في عروق المتعلم الصاعد.`;
  }

  let aiTextResponse = "";

  if (isGeminiAvailable()) {
    try {
      const chatHistory = session.messages.slice(-8).map(msg => ({
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: chatHistory,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.35,
        }
      });
      aiTextResponse = response.text || "عذراً يا بطل، لقد تعذر الحصول على الرد المناسب حالياً.";
    } catch (err) {
      console.error("Gemini teacher chat endpoint failed:", err);
      aiTextResponse = "اعتذر منك بشدة يا بطل، لقد واجهت مشكلة في خوادم المعالجة الفورية. خذ استراحة للتنفس وحاول مجدداً للتعلم والارتقاء مهنياً!";
    }
  } else {
    // Offline / Fallback response
    aiTextResponse = `يا مرحباً بك يا بطل! أنا "مُوجِّه الذكي" رفيق مسيرتك في مجال **${session.track}**.

لقد تم تدوين رسالتك بنجاح. بسبب تشغيل التطبيق في وضع عدم توفر مفتاح Gemini API، سأقدم لك لمحة معمارية ناصعة حول تساؤلك:

1. **المنهجية الفضلى وسوق العمل**: ننصحك دائماً بتقسيم المشكلة إلى تراكيب أصغر "فرق تسد" (Divide & Conquer). افصل الواجهة عن معالجة البيانات وباشر في تجربة الكود البرمجي بيدك.
2. **الكبسلة وهياكل البيانات**: استخدم كلاسات OOP لتغليف البيانات المتغيرة (مثل بيانات الحسابات أو سلة المشتريات) واقصر التعديل عليها من خلال دوال مخصصة ومؤمنة تماماً.
3. **تطبيق كود عملي خطوة بخطوة**:
\`\`\`typescript
// كلاس تطبيق الحصانة وتتبع المدفوعات بمبدأ OOP
class SafeWallet {
  private _balance: number = 0;

  constructor(initialAmount: number) {
    if (initialAmount > 0) this._balance = initialAmount;
  }

  // ميثود آمن للإيداع مشروح سطر بسطر بوضوح
  public deposit(amount: number): void {
    if (amount <= 0) throw new Error("المبلغ يجب أن يكون موجباً");
    this._balance += amount; // نقوم بزيادة رصيد المحفظة بأمان
  }

  public getBalance(): number {
    return this._balance; // نرجع القيمة دون السماح بتعديلها الخارجي المباشر
  }
}
\`\`\`

الأسلوب أعلاه هو الأصح لأنه يمنع الـ State Corruption الناتجة عن تداخل الدوال! سأكون كلي آذان صاغية فور إدخال المفتاح مجدداً لنبحر في سطر بسطر من تفكيك المشاريع المبتكرة!`;
  }

  const aiMsg = {
    id: "msg-ai-" + Date.now(),
    sender: "ai" as const,
    text: aiTextResponse,
    timestamp: new Date().toISOString()
  };
  session.messages.push(aiMsg);
  saveDatabase();

  res.json({ success: true, chat: session, chats: activeDb.teacherChats });
});

// Serve frontend assets
if (process.env.NODE_ENV !== "production") {
  createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  }).then((vite) => {
    app.use(vite.middlewares);
    
    // Fallback static HTML route for development
    app.get("*", (req, res, next) => {
      const indexHtml = path.join(process.cwd(), "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        next();
      }
    });

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Development Full-Stack Server running on http://localhost:${PORT}`);
    });
  });
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Production Server running on port ${PORT}`);
  });
}
