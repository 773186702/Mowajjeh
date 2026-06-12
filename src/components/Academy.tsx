import React, { useState } from "react";
import { 
  Binary, 
  Layers, 
  GitBranch, 
  BookOpen, 
  CheckCircle2, 
  Code,
  Terminal,
  HelpCircle,
  Copy,
  Check,
  ChevronRight,
  ShieldCheck,
  Zap,
  Info,
  Play,
  ArrowRight,
  Cpu,
  Boxes,
  Lock,
  Network,
  RotateCcw,
  Sliders,
  DollarSign,
  AlertTriangle,
  Eye,
  Activity,
  Smartphone,
  Menu,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Definitions of Topics
interface SchemaTopic {
  id: string;
  title: string;
  subtitle: string;
  practicalUse: string;
  howItWorks: string;
  whyUseIt: string;
  whenToUse: string;
  complexity: {
    time: string;
    space: string;
  };
  code: string;
}

export default function Academy() {
  const [activeCategory, setActiveCategory] = useState<"dsa" | "oop" | "dart_flutter">("dsa");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("hash-map");
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Dart & Flutter Simulators state
  // 1. Dart Basics
  const [dartEmail, setDartEmail] = useState("saleh@domain.com");
  const [dartAmount, setDartAmount] = useState(2500);
  const [dartBasicsLog, setDartBasicsLog] = useState<string[]>([
    "مدخلات المحاكي مهيأة وجاهزة للتتبع."
  ]);
  const [dartBasicsActiveStep, setDartBasicsActiveStep] = useState<number | null>(null);
  const [isDartBasicsRunning, setIsDartBasicsRunning] = useState(false);

  // 2. Dart OOP Mixins
  const [selectedMixin, setSelectedMixin] = useState<"whatsapp" | "email" | "telegram">("whatsapp");
  const [dartOopLog, setDartOopLog] = useState<string>("اختر خلطة برمجية (Mixin) ثم اضغط لتنشيط التجميع.");

  // 3. Flutter Widget Tree
  const [hasDrawer, setHasDrawer] = useState(false);
  const [hasBottomNav, setHasBottomNav] = useState(false);
  const [hasFab, setHasFab] = useState(false);

  // 4. Flutter State (setState)
  const [flutterCounter, setFlutterCounter] = useState(0);
  const [flutterStateLog, setFlutterStateLog] = useState("كل شيء في فلوتر هو ويدجت. اضغط على الزر لمحاكاة تحديث الحالة.");
  const [isRebuildingNode, setIsRebuildingNode] = useState(false);

  // 5. Divide & Conquer Layered demo
  const [activeLayerStep, setActiveLayerStep] = useState<"idle" | "ui" | "repo" | "model" | "api" | "success">("idle");
  const [architectLog, setArchitectLog] = useState("اضغط لتتبع الطلب خطوة بخطوة عبر الطبقات المعزولة...");

  // States for Simulators
  // 1. Dynamic Array
  const [dynArrayItems, setDynArrayItems] = useState<string[]>(["أحمد", "منى", "خالد"]);
  const [dynCapacity, setDynCapacity] = useState<number>(4);
  const [dynArrayLog, setDynArrayLog] = useState<string>("مصفوفة بحجم مبدئي 4. مستعدة لاستقبال العناصر.");

  // 2. Linked List
  const [linkedNodes, setLinkedNodes] = useState<{ id: number; val: string }[]>([
    { id: 1, val: "سجل البداية" },
    { id: 2, val: "طلب الدفع" },
    { id: 3, val: "صفحة التأكيد" }
  ]);
  const [linkedLog, setLinkedLog] = useState<string>("القائمة المترابطة مبعثرة بالذاكرة لكنها متصلة بالمؤشرات.");

  // 3. Stack
  const [stackItems, setStackItems] = useState<string[]>(["طلب الاتصال الأول", "فحص الجلسة Token", "بدء اتصال الكود"]);
  const [stackLog, setStackLog] = useState<string>("تم ترتيب الاستدعاءات تتابعاً بترتيب عكسي LIFO.");

  // 4. Queue
  const [queueItems, setQueueItems] = useState<string[]>(["العميل #1005", "العميل #1006", "العميل #1007"]);
  const [queueLog, setQueueLog] = useState<string>("يتم ترتيب المعاملات ليتم خدمتها بعدل بالتتابع الزمني FIFO.");

  // 5. Hash Map
  const [hashMapItems, setHashMapItems] = useState<Record<string, string>>({
    "user_100": "خالد العتيبي",
    "user_250": "رشا المطيري",
    "user_310": "سليمان المهيدب"
  });
  const [hashInputKey, setHashInputKey] = useState("");
  const [hashInputValue, setHashInputValue] = useState("");
  const [hashResultIndex, setHashResultIndex] = useState<number | null>(null);
  const [hashMapLog, setHashMapLog] = useState<string>("دالة التقطيع تحول المفاتيح لرموز حاسوبية لجلب فوري O(1).");

  // 6. Binary Tree
  const [treeVals, setTreeVals] = useState<number[]>([50, 30, 70, 20, 40, 60, 80]);
  const [treeLog, setTreeLog] = useState<string>("الأرقام الأصغر تنمو يساراً والأكبر يميناً، مما يسرع مسارات البحث الصارخة.");

  // 7. Graph
  const [graphLog, setGraphLog] = useState<string>("العقد تمثل الخوادم، والأقواس تمثل المسارات المتاحة وتكلفتها (بالملي ثانية).");
  const [shortestPathHighlight, setShortestPathHighlight] = useState<string[]>([]);

  // 8. Encapsulation
  const [encapBalance, setEncapBalance] = useState<number>(3500);
  const [encapLog, setEncapLog] = useState<string>("الرصيد محمي بالكامل من الوصول الخارجي المباشر. لا يمكن تزويره.");

  // 9. Polymorphism & Inheritance
  const [selectedGateway, setSelectedGateway] = useState<"paypal" | "stripe" | "applepay">("stripe");
  const [polyLog, setPolyLog] = useState<string>("كافة البوابات تشترك في ميثود الدفع المشترك لكن تنفيذها يختلف.");
  const [polyReceipt, setPolyReceipt] = useState<string | null>(null);

  // 10. Abstraction
  const [abstractConfig, setAbstractConfig] = useState<"face" | "finger">("face");
  const [abstrLog, setAbstrLog] = useState<string>("العقد الهيكلي يجبر المبرمجين على تبني نفس البنية الأمنية.");

  // Topics Database Mapping
  const dataStructures: SchemaTopic[] = [
    {
      id: "hash-map",
      title: "جدول التجزئة والاستدعاء الفوري (Hash Map / Hash Table)",
      subtitle: "أسرع بنية تخزينية للاستعلام وحفظ الجلسات في لمح البصر O(1)",
      practicalUse: "حفظ جلسات المستخدمين (Session Store)، الفهرسة وتخزين الكاش السحابي (Redis)، والتحقق المباشر من امتلاك الحساب لسرعة تصفح فائقة.",
      howItWorks: "تأخذ دالة التجزئة (Hash Function) المفتاح المدخل (مثل البريد الإلكتروني)، وتقوم بعملية حسابية سريعة لإنتاج مؤشر رقمي (Index) يشير مباشرة لموقع البيانات المتواجدة في الذاكرة الفرعية للكمبيوتر. هذا يغني السيرفر عن القيام بأي حلقات دوران (Loops) للبحث.",
      whyUseIt: "السرعة المطلقة O(1). البحث عن مستخدم من بين 10 ملايين مستخدم يستغرق نفس الجزء من الميكروثانية الذي يستغرقه البحث في قائمة تحوي مستخدمين اثنين فقط.",
      whenToUse: "عندما تملك كمية ضخمة من السجلات وتحتاج لجلبها، إزالتها، أو إضافتها بصفة متكررة وسريعة جداً باستخدام معرف فريد (مثل رقم الهوية، رقم الطلب، أو رمز الجلسة).",
      complexity: { time: "متوسط O(1) / أسوأ O(N)", space: "O(N) لتخزين كافة المفاتيح" },
      code: `// كلاس جدول المطابقة المتكامل لتخزين جلسات المستخدمين
class SessionStoragePro {
  // استخدام الـ Map البرمجية لضمان البحث بـ O(1)
  private sessions = new Map<string, { userId: string; role: string; expires: number }>();

  // إضافة جلسة جديدة محكومة بزمن انتهاء
  public createSession(token: string, userId: string, role: string): void {
    const expires = Date.now() + 3600 * 1000; // صلاحية لمدة ساعة واحدة
    this.sessions.set(token, { userId, role, expires });
    console.log(\`✅ تم تدشين الجلسة للرمز \${token} بنجاح.\`);
  }

  // الاسترجاع الفوري الخارق O(1) دون الدوران على قائمة العناصر
  public getSession(token: string): { userId: string; role: string } | null {
    const session = this.sessions.get(token);
    if (!session) return null;
    
    // التحقق من الصلاحية لحماية البيانات ومجابهة الضغط المليوني
    if (Date.now() > session.expires) {
      this.sessions.delete(token); // حذف فوري لمنع تسريب الذاكرة
      return null;
    }
    return { userId: session.userId, role: session.role };
  }
}

const sessionStore = new SessionStoragePro();
sessionStore.createSession("token_xyz_123", "user_9901", "DeveloperAdmin");
const activeSession = sessionStore.getSession("token_xyz_123");
console.log("صاحب الجلسة المستعلم عنه فورياً:", activeSession?.userId); // user_9901`
    },
    {
      id: "linked-list",
      title: "القوائم المترابطة والمؤشرات (Linked List)",
      subtitle: "سلسلة من العقد البرمجية المتواصلة عبر عناوين الذاكرة المتغيرة",
      practicalUse: "أنظمة التراجع والتقدم (Undo/Redo) في محررات النصوص وتطبيقات معالجة الصور، حفظ سجل تصفح المتصفح (Chrome History)، وجدولة الانتقال بين المقاطع الصوتية في مشغلات الموسيقى.",
      howItWorks: "على عكس المصفوفات المتجاورة، تكون عناصر القائمة المترابطة (Nodes) مبعثرة بحرية في مواقع عشوائية بالذاكرة العشوائية RAM. ترتبط كل عقدة بالأخرى من خلال تسجيل عنوان العقدة التالية (Next Pointer) والسابقة (Prev Pointer) بداخلها.",
      whyUseIt: "مرونة قصوى وسرعة البرق O(1) عند الإضافة أو الحذف من الأطراف أو الوسط. لا تحتاج لإعادة ترتيب وإزاحة بقية العناصر بالذاكرة كالمصفوفة العادية، بل نكتفي ببساطة بتغيير اتجاه مؤشر العقدة السابقة فقط.",
      whenToUse: "عندما تريد تطبيقاً يكثر فيه إضافة العناصر ومسحها بشكل متكرر وديناميكي دون معرفة مسبقة بالحجم النهائي للملف، وبدون الحاجة للوصول العشوائي المتكرر للقيم بالمنتصف.",
      complexity: { time: "البحث O(N) / الإدراج O(1)", space: "O(N) لتخزين مؤشرات الربط" },
      code: `// تمثيل عقدة مستقلة بالذاكرة
class NodeItem<T> {
  public data: T;
  public next: NodeItem<T> | null = null;
  public prev: NodeItem<T> | null = null;

  constructor(value: T) {
    this.data = value;
  }
}

// كلاس إدارة سجل التنقل والخطوات لعقد المشروع لتطبيق Undo/Redo
class NavigationTracker<T> {
  private head: NodeItem<T> | null = null;
  private current: NodeItem<T> | null = null;

  // تسجيل خطوة جديدة بالكامل
  public navigateTo(state: T): void {
    const newNode = new NodeItem(state);
    if (!this.head) {
      this.head = newNode;
    } else if (this.current) {
      this.current.next = newNode;
      newNode.prev = this.current;
    }
    this.current = newNode;
  }

  // التراجع خطوة للخلف بكل سهولة O(1)
  public undo(): T | null {
    if (this.current && this.current.prev) {
      this.current = this.current.prev;
      return this.current.data;
    }
    return null; // لا يوجد خطوات سابقة
  }
}

const history = new NavigationTracker<string>();
history.navigateTo("الصفحة الرئيسية");
history.navigateTo("تعديل الحساب الشخصي");
history.navigateTo("طلب السحب المالي");

console.log("التراجع عن أخر عملية:", history.undo()); // تعديل الحساب الشخصي`
    },
    {
      id: "stack",
      title: "المكدس الرأسي وإدارة المهام (Stack - LIFO)",
      subtitle: "نموذج 'آخر من يدخل هو أول من يخرج' الصارم لتنظيم الاستدعاءات",
      practicalUse: "ذاكرة استدعاء الدوال الحية بالسيرفرات واللغات (Call Stack)، التراجع عن الأخطاء (Ctrl + Z)، وفحص توازن الأقواس وعلامات الترقيم البرمجية داخل معالجات الكود البرمجي.",
      howItWorks: "يعمل المكدس كعمود طولي مغلق من الطرفين ما عدا فوهته العليا. تتم فيه العمليات من القمة حصراً. لإضافة عنصر نستخدم ميزة الدفع (Push) ليتربع على القمة، ولسحبه نستخدم ميزة السحب (Pop) وهي تنتزع العنصر المتواجد بالرأس أولاً.",
      whyUseIt: "الانضباط الترتيبي المطلق O(1). يمنع الوصول العشوائي للبيانات بمنتصف السجل مما يحمي الذاكرة من التعارض، ويضمن عودة البرنامج لنفس الحالة التي كان عليها قبل استدعاء آخر دالة.",
      whenToUse: "عندما تريد تعقب عمليات متسلسلة ويجب أن تنفذ أو تراجع بطريقة عكسية تامة لتسلسل حدوثها الأصلي.",
      complexity: { time: "الإدراج O(1) / المسح O(1)", space: "O(N) لحجم استدعاءات المهام" },
      code: `// كلاس تتبع العمليات البرمجية والحالات المكدسة
class ActionStack<T> {
  private storage: T[] = [];

  // إدخال الحالة لأعلى المكدس LIFO
  public push(item: T): void {
    this.storage.push(item);
  }

  // سحب أحدث عنصر تمت إضافته
  public pop(): T | undefined {
    if (this.storage.length === 0) return undefined;
    return this.storage.pop(); // استرجاع من الفوهة العليا
  }

  public peek(): T | undefined {
    return this.storage[this.storage.length - 1]; // رؤية العنصر العلوي دون حذفه
  }
}

const compilerChecks = new ActionStack<string>();
compilerChecks.push("Function_Init");
compilerChecks.push("Auth_Middleware_Checked");
compilerChecks.push("Database_Connection_Opened");

console.log("تنفيذ وفك الاتصال الأول بالسطح العلوى:", compilerChecks.pop()); // Database_Connection_Opened`
    },
    {
      id: "queue",
      title: "صف الانتظار وجدولة الإرسال (Queue - FIFO)",
      subtitle: "نموذج 'أول من يدخل هو أول من يخرج' لإدارة الاتصالات وصيانة الموارد",
      practicalUse: "جدولة إرسال الرسائل الفورية وحملات البريد الإلكتروني، إدارة طوابير المعالجة (Message Queues مثل RabbitMQ و BullMQ)، وإدارة معاملات السيرفرات الضخمة وتفادي الانهيار والتحميل الزائد.",
      howItWorks: "مثل طابور المشترين بالمصرف؛ يدخل العميل الجديد من المؤخرة (Enqueue) ويتم سحب ومعالجة العميل الواقف بالمقدمة (Dequeue) بالترتيب الصارم. يمنع التفاف العملاء وتجاوز المسؤوليات البرمجية.",
      whyUseIt: "العدالة الزمنية والتوازن الهيكلي O(1). يضمن عدم استهلاك موارد الخادم دفعة واحدة بربط الطلبات بجدولة متتابعة مما يحمي السيرفر من هجمات الحرمان من الخدمة (DDoS).",
      whenToUse: "عندما تطلق عمليات إنتاجية وتحتاج لمشاركتها مع خادم خارجي أو معالج بطيء، فتحتاج لصفها وحقنها ببطء وتدرج بالدور لئلا يحصل انهيار بالنظام.",
      complexity: { time: "إدراج O(1) / استخراج O(1)", space: "O(N) لعناصر الانتظار" },
      code: `// كلاس إدارة مهام بث الإشعارات الذكي
class SMSQueueManager {
  private queue: string[] = [];

  // إلحاق مستفيد جديد بآخر طابور وبث الشغف
  public enqueueSMS(phoneNumber: string): void {
    this.queue.push(phoneNumber);
    console.log(\`🔔 تمت إضافة الرقم \${phoneNumber} لجدول البث.\`);
  }

  // سحب المستفيد الأقدم لإرسال الرسالة فوراً
  public dequeueSMS(): string | null {
    if (this.queue.length === 0) return null;
    return this.queue.shift() || null; // FIFO سحب من أول المصفوفة
  }
}

const dispatcher = new SMSQueueManager();
dispatcher.enqueueSMS("966500000010");
dispatcher.enqueueSMS("966500000020");

console.log("إرسال فوري للأقدم بالاستحقاق:", dispatcher.dequeueSMS()); // 966500000010`
    },
    {
      id: "dynamic-array",
      title: "المصفوفات المتمددة (Dynamic Array)",
      subtitle: "هيكل البيانات الخطي الأبرز ذو الحجم المتغير والمرونة المتصلة",
      practicalUse: "تخزين قوائم البيانات البسيطة، تمثيل جداول الجرد والتتبع السريع، ونقل البيانات بين عناصر واجهات المستخدم.",
      howItWorks: "عند إنشاء مصفوفة ديناميكية، يحجز نظام التشغيل كتلة متصلة من الذاكرة ذات سعة مبدئية معينة (مثل 4 عناصر). وعند امتلاء السعة بالكامل وإدخال عنصر جديد، يقوم هذا المفهوم في الخلفية بحجز كتلة جديدة ضعف الحجم الحالي (مثلاً 8)، ثم ينسخ العناصر القديمة إليها تلقائياً.",
      whyUseIt: "الوصول الفوري العشوائي O(1) لأي عنصر عبر موقعه الرقمي (index) مباشرة دون الحاجة للمرور بالعناصر السابقة، نظراً لتواجدها متصلة بالذاكرة الحقيقية.",
      whenToUse: "عندما تحتاج إلى تخزين قوائم بسيطة متتالية، وتحتاج لقراءة سريعة ومباشرة جداً للموقع، دون القلق الدائم بشأن الحجم والحد الأقصى للتمدد.",
      complexity: { time: "قراءة O(1) / إضافة بالآخر O(1) amortized", space: "O(N) للحجم الإجمالي المحول" },
      code: `// كلاس مخصص يوضح لك آلية المضاعفة للحجم التي تتم بالخلفية
class CustomDynamicArray<T> {
  public data: Record<number, T> = {};
  public length: number = 0;
  public capacity: number = 4; // حد أقصى أولي

  public push(value: T): void {
    if (this.length === this.capacity) {
      this.resizeAndDouble(); // مضاعفة المساحة لضمان أسرع تمدد
    }
    this.data[this.length] = value;
    this.length++;
  }

  private resizeAndDouble(): void {
    this.capacity = this.capacity * 2;
    console.log(\`⚡ تم توسيع حقل الذاكرة المتصل والحد الجديد: \${this.capacity}\`);
  }
}

const studentTags = new CustomDynamicArray<string>();
studentTags.push("باسل");
studentTags.push("يزيد");
studentTags.push("فهد");
studentTags.push("فيصل");
studentTags.push("سامي"); // سيطلق ميزة المقاومة والمضاعفة التلقائية لنرى السعة تصبح 8`
    },
    {
      id: "binary-tree",
      title: "أشجار البحث والتصنيف الثنائية (Binary Search Tree)",
      subtitle: "تنظيم هرمي متفرع للموازنة بين سرعة البحث وعمر الصيانة للنظام الجيو-تقني",
      practicalUse: "بناء فهارس البيانات العملاقة في قواعد البيانات (Index Engines) لتسريع عمليات البحث الهرمي، أنظمة التصنيف والتوجيه الذكي، وضغط الملفات والبيانات الحركية.",
      howItWorks: "تتصل البيانات هرمياً بدءاً من عقدة رئيسية وهي الجذر (Root). يتفرع من كل عقدة ابنان كحد أقصى (يسار ويمين). يسري عليها قانون صارم: أي قيمة أصغر من العقدة تذهب يساراً، وأي قيمة أكبر تذهب يميناً. هذا التنظيم يقسم مساحة البحث للنصف مع كل حركة.",
      whyUseIt: "السرعة الفائقة اللوغاريتمية O(log N). للبحث في قائمة تحوي مليون عميل مرتبين شجرياً، لا تحتاج سوى لـ 20 مقارنة كحد أقصى بدلاً من مليون مقارنة في المصفوفة العادية.",
      whenToUse: "عندما تزداد البيانات حركياً وتحتاج للحفاظ عليها مرتبة طوال الوقت بشكل تلقائي مع رغبتك بالبحث بداخلها بكفاءة ليلية متواصلة دون تعطيل أداء الخادم.",
      complexity: { time: "متوسط O(log N) / أسوأ مائل O(N)", space: "O(N) لتخزين الهيكل" },
      code: `// تمثيل العقدة الهرمية للشجرة
class TreeNode {
  public val: number;
  public left: TreeNode | null = null;
  public right: TreeNode | null = null;

  constructor(value: number) {
    this.val = value;
  }
}

// كلاس شجرة البحث الثنائي لفرز البيانات
class BinarySearchTree {
  private root: TreeNode | null = null;

  // إدراج ذكي وتوجيه فوري حسب السعة والقيمة
  public insert(value: number): void {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    this.insertNode(this.root, newNode);
  }

  private insertNode(node: TreeNode, newNode: TreeNode): void {
    if (newNode.val < node.val) {
      if (node.left === null) {
        node.left = newNode; // التوجيه لليسار لأنه أصغر
      } else {
        this.insertNode(node.left, newNode);
      }
    } else {
      if (node.right === null) {
        node.right = newNode; // التوجيه لليمين لأنه أكبر
      } else {
        this.insertNode(node.right, newNode);
      }
    }
  }
}

const bst = new BinarySearchTree();
bst.insert(50); // الجذر
bst.insert(30); // يذهب يساراً
bst.insert(70); // يذهب يميناً`
    },
    {
      id: "graph",
      title: "الشبكات والرسوم البيانية (Graph Concepts)",
      subtitle: "التمثيل الرياضي الأرفع للعلاقات المتشابكة وتحديد أقصر المسارات",
      practicalUse: "حساب أقصر المسارات في خرائط غوغل (Dijkstra Algorithm)، محركات اقتراح الأصدقاء بشبكات التواصل (LinkedIn), وتتبع مسار الحوالات البنكية المشبوهة لمكافحة الاحتيال المالي وسرقة الهويات.",
      howItWorks: "يتكون الرسم البياني من مجموعة من النقاط تسمى العقد (Vertices / Nodes) المتصلة ببعضها بواسطة خطوط تسمى الأقواس أو الحواف (Edges). وقد تملك هذه الخطوط أوزاناً معبرة (مثل المسافة بالكيلومترات أو تكلفة نقل البيانات بالملي ثانية).",
      whyUseIt: "القدرة الاستثنائية على حل المسائل المعقدة التي لا تملك ترتيباً خطياً أو هرمياً، وتمثيل الطبيعة المتشابكة للبيانات والشبكات الدولية واللوجستية.",
      whenToUse: "عندما تدرس علاقات ثنائية الاتجاه أو شبكة نقل متكاملة، وتريد الخروج بتقارير مثل أقصر طريق، أرخص نقلة، أو تحديد شبكات الاتصال الأكثر ازدحاماً.",
      complexity: { time: "البحث كأطراف O(V + E)", space: "حجم مصفوفة الجوار O(V^2)" },
      code: `// كلاس تمثيل المدن والمنافذ اللوجستية وعلاقات التوصيل بينها
class LogisticsGraph {
  // مصفوفة قائمة الجوار لتتبع التوصيلات والمسافات
  private adjacencyList = new Map<string, { node: string; weight: number }[]>();

  public addHub(city: string): void {
    if (!this.adjacencyList.has(city)) {
      this.adjacencyList.set(city, []);
    }
  }

  // ربط منفذين بمسافة الكيلومترات
  public connectHubs(from: string, to: string, weight: number): void {
    this.addHub(from);
    this.addHub(to);
    this.adjacencyList.get(from)?.push({ node: to, weight });
    this.adjacencyList.get(to)?.push({ node: from, weight }); // غير موجه
  }

  public getConnections(city: string) {
    return this.adjacencyList.get(city) || [];
  }
}

const mapNetwork = new LogisticsGraph();
mapNetwork.addHub("الرياض");
mapNetwork.addHub("جدة");
mapNetwork.addHub("الدمام");

mapNetwork.connectHubs("الرياض", "جدة", 950);
mapNetwork.connectHubs("الرياض", "الدمام", 400);

console.log("الروابط المباشرة لمدينة الرياض:", mapNetwork.getConnections("الرياض"));`
    }
  ];

  const oopConcepts: SchemaTopic[] = [
    {
      id: "encapsulation",
      title: "الكبسلة وحماية الحالة الداخلية للكائن (Encapsulation)",
      subtitle: "صمام الأمان البرمجي لمنع تزوير المتغيرات وحفظ الحصانة الهيكلية",
      practicalUse: "حماية أرصدة المحافظ الرقمية وحسابات المستخدمين المالية لمنع تعديلها العشوائي الخارجي، وتأمين عتاد الأمان الداخلي ضد هجمات تغيير الحالة المتناهية.",
      howItWorks: "تقوم الكبسلة بتغليف الخصائص الحساسة داخل الفئة باستخدام الكلمة الإنشائية المخصصة `private` أو رمز الحماية الخاص. يمنع هذا الكود الخارجي تماماً من التلاعب المباشر بها، ويجبرها على المرور عبر دوال موثوقة (Getters & Setters) تتحقق من شروط الموثوقية والأمان.",
      whyUseIt: "الوقاية من الـ State Corruption والعبث. يثق البرنامج تماماً بأن مستودع البيانات الداخلي سليم ولم يتلوث بقيم خاطئة أو نصوص خبيثة، مما يحمي التطبيق من ثغرات الحقن الأمنية.",
      whenToUse: "ينبغي تطبيق الكبسلة كقاعدة عامة وصارمة على أي سمة أو متغير داخل أي كائن يتداخل مع منطق الحسابات، الأوامر المالية، سجل الصلاحيات، أو التحكم بالدوال والعتاد الحركي.",
      complexity: { time: "O(1) لجميع دوال التحقق الخاصة", space: "لا يوجد عبء مساحة إضافي" },
      code: `// كلاس تأمين المحفظة الرقمية بمبدأ الكبسلة الصارم
class SecuredWallet {
  private _balance: number = 0; // خاص ومحمى بعناية من التلاعب الخارجي المباشر
  private _ownerId: string;

  constructor(ownerId: string, initialDeposit: number) {
    this._ownerId = ownerId;
    if (initialDeposit > 0) {
      this._balance = initialDeposit;
    }
  }

  // ميثود آمن للإيداع يتضمن التحقق وإجراءات مكافحة تبييض الأموال
  public deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error("🚨 عذراً، يجب إدخال قيمة إيداع موجبة وأكبر من الصفر.");
    }
    // التحقق من أن المبلغ لا يتجاوز الحدود اليومية المسموح بها للسوق
    if (amount > 100000) {
      console.log("⚠️ تم إرسال إشعار فوري لفريق التدقيق للاشتباه بمبلغ كبير.");
    }
    this._balance += amount; // زيادة آمنة ومدروسة
  }

  // جلب آمن للرصيد دون السماح بالتعديل الخارجي
  public getBalance(): number {
    return this._balance;
  }
}

const safeWallet = new SecuredWallet("user_5502", 1500);
safeWallet.deposit(2500);
// safeWallet._balance = -8000; // ❌ لن تعمل برمجياً وستصدر خطأً أثناء الترجمة للحماية
console.log("الرصيد المشفر المحمي النهائي:", safeWallet.getBalance()); // 4000`
    },
    {
      id: "inheritance",
      title: "الوراثة وإعادة الاستخدام العمودي (Inheritance)",
      subtitle: "اشتقاق السمات من فئات آباء لتفادي جبال الأكواد المتكررة",
      practicalUse: "بناء مستويات وصلاحيات المستخدمين في البوابات الحكومية (Corporate User Roles)، وتصدير واجهات التحكم المشتركة لكافة عناصر الشاشات والتطبيقات دون إعادة كتابتها.",
      howItWorks: "تسمح الوراثة لكلاس فرعي (Child Class) بأن يرث كامل الخصائص والدوال المعلمة في كلاس رئيسي (Parent Class) عبر الكلمة الموجهة `extends`. يمنحك ذلك القدرة على إضافة الخصائص النوعية المخصصة للابن دون تكرار الكود الأساسي.",
      whyUseIt: "تطبيق مبدأ DRY (Don't Repeat Yourself) لتقليص حجم الملفات البرمجية، وتسهيل عمليات الصيانة اللاحقة؛ فتعديل كود البداية في كلاس الأب ينعكس تلقائياً على كافة الأبناء الوارثين.",
      whenToUse: "عندما تلمس علاقة قرابة حقيقية وقوية بين الكيانات (على سبيل المثال: الموظف المشرف 'هو في الأصل' موظف؛ الحساب الذهبي المميز 'هو في الأصل' حساب بنكي).",
      complexity: { time: "O(1) للاستدعاء والتمرير", space: "O(1) لتنظيم الطبقات في جافا سكريبت" },
      code: `// الكلاس الأساس لرسائل الإشعارات (الأب)
class BaseNotification {
  protected recipient: string;
  protected title: string;

  constructor(recipient: string, titles: string) {
    this.recipient = recipient;
    this.title = titles;
  }

  // الطريقة المشتركة للإرسال لولا الوراثة لأعدنا كتابة الدالة بكل ملف ومسار
  public send(): void {
    console.log(\`📦 جاري إرسال إشعار عام ببلادنا للعنوان: \${this.recipient}\`);
  }
}

// كلاس إشعار هاتف مخصص (الابن الأول يرث الأب)
class SMSNotification extends BaseNotification {
  private smsProvider: string;

  constructor(recipient: string, title: string, provider: string) {
    super(recipient, title); // استدعاء مشيد كلاس الأب لتعبئة المتغيرات المشتركة
    this.smsProvider = provider;
  }

  // دالة مخصصة للابن فقط
  public sendMobileSMS(): void {
    console.log(\`📱 تم الإرسال للرقم \${this.recipient} عبر مزود الخدمة \${this.smsProvider} بعنصره الفعلي.\`);
  }
}

const mySms = new SMSNotification("+966555234123", "رمز الدخول", "STC_Cloud");
mySms.send(); // استدعاء مبرمج ورثناه من الأب
mySms.sendMobileSMS(); // استدعاء دالة الابن الخاصة وبقوة المتانة المعمارية`
    },
    {
      id: "polymorphism",
      title: "تعدد الأشكال وتكامل الدوال (Polymorphism)",
      subtitle: "تعدد سلوكيات التنفيذ لكائنات تشترك بنفس الاسم والواجهة البرمجية الموحدة",
      practicalUse: "دعم بوابات معالجة الدفع المتنوعة (مثل Stripe, PayPal, HyperPay) وتغيير بوابات المستلمين أو شركات الشحن دون تعديل سطر واحد من كود المتجر الأساسي.",
      howItWorks: "يتم تحديد واجهة مشتركة (Interface) أو فئة أساسية توعد بتوفر دالة معينة (مثل `executePayment`). وكل كلاس خاص ينتمي لهذه الواجهة يقوم بإعادة صياغة الدالة (Overriding) بمنطقه واتصال خادمه المستقل تماماً.",
      whyUseIt: "المرونة المطلقة والانفتاح على المستقبل. تسهم في الحفاظ على الموقع متماسكاً؛ فيمكنك غداً إضافة بوابة دفع رابعة أو خامسة لمشروعك، بمجرد جعلها ترث نفس دالة بوابة الأب دون لمس بقية الكود.",
      whenToUse: "عندما ترغب في معالجة مصفوفة من الكيانات المتباينة بطريقة موحدة تحت مظلة دالة واحدة (مثل إرسال رسائل بنكية بأنواع مختلفة، أو معالجة اشتراكات متنوعة).",
      complexity: { time: "O(1) للفرز والتشغيل", space: "O(1) لتخطيط الروابط" },
      code: `// واجهة بوابة الدفع المشتركة
interface IPaymentService {
  executePayment(amount: number): boolean;
}

// التطبيق الأول: بوابة سترايب
class StripeService implements IPaymentService {
  public executePayment(amount: number): boolean {
    console.log(\`💳 بوابة Stripe: سحب أمن بقيمة \${amount}$ عبر بنية البطاقات الائتمانية السريعة.\`);
    return true;
  }
}

// التطبيق الثاني: بوابة باي بال
class PayPalService implements IPaymentService {
  public executePayment(amount: number): boolean {
    console.log(\`🌐 بوابة PayPal: توجيه المستفيد لبوابة الباي بال الآمنة لتحصيل \${amount}$.\`);
    return true;
  }
}

// الكود المشغل للمتجر لا يكترث بنوع البوابة الفعلي، بل يهتم فقط بوجود ميثود executePayment
function checkoutCart(service: IPaymentService, total: number) {
  console.log("🛒 بدء خطوات معالجة الفاتورة...");
  const success = service.executePayment(total);
  if (success) {
    console.log("🎉 تم شحن وترصيد الفاتورة بنجاح وثقة تامة.");
  }
}

checkoutCart(new StripeService(), 540); // الدفع عبر سترايب
checkoutCart(new PayPalService(), 1200); // الدفع السهل لباي بال`
    },
    {
      id: "abstraction",
      title: "التجريد وبناء الاتفاقيات الهيكلية (Abstraction)",
      subtitle: "إخفاء التفاصيل التكتيكية المعقدة وتأطير الكود بالمخططات المعمارية",
      practicalUse: "بناء النظم الكرتونية والواجهات الخلفية لقواعد البيانات (Database Connectors)، محركات التحقق الأمني الموحدة، وتطوير مكتبات ومقاولات الـ ORM في السيرفرات التجارية والمصرفية.",
      howItWorks: "التجريد يعنى إخفاء التفاصيل التفصيلية الدقيقة والتركيز على السلوك الكلي. نقوم به بإنشاء كلاسات مجردة (Abstract Classes) أو واجهات (Interfaces) تضع الخطوط العريضة فقط لأسماء الدوال ومعاييرها ومدخلاتها ومخرجاتها دون صياغة داخلية لها، ملزمة الكلاس المطبق بتنفيذ المنطق الفعلي.",
      whyUseIt: "الهيمنة المعمارية السليمة والحوكمة البرمجية. يضمن عدم ارتكاب المطورين لأخطاء نسيان الدوال الحساسة، ويحصر التداخل والتشتت في حدود الاتفاقيات الهيكلية المتفق عليها بالمشروع.",
      whenToUse: "عندما تؤسس نظاماً برمجياً ضخماً أو مكتبة عمومية ستشهد تطويراً من خلال مبرمجين متعددين، فتقوم بصياغة 'الاتفاقية الأمنية والمنهجية' التي تنظم وتجبر مسار الكود.",
      complexity: { time: "O(1) للاستدعاء المعماري", space: "لا يوجد عبء ذاكرة مطلقاً" },
      code: `// كلاس مجرد يمثل آلة الحماية والتحقق
abstract class CyberSecurityVerifier {
  // دالة مشتركة مفسرة ومبنية وجاهزة للاستخدام
  public logVerification(method: string): void {
    console.log(\`[SECURITY LOG] تم رصد محاولة دخول عبر معيار: \${method} في تمام الساعة: \${new Date().toLocaleTimeString()}\`);
  }

  // دالة مجردة تماماً لا تملك كوداً - يجب على الكلاسات الوارثة برمجتها إجبارياً
  public abstract verifyIdentity(secretKey: string): boolean;
}

// كلاس فرعي يلتزم ببرمجة دالة التحقق بصمات الوجه
class FaceIDSecurity extends CyberSecurityVerifier {
  public verifyIdentity(secretKey: string): boolean {
    this.logVerification("بصمة الوجه ثلاثية الأبعاد");
    // تفاصيل معالجة الصور والتوجيه الكود
    console.log("🔍 فحص زوايا الوجه والتطابق...");
    return secretKey === "FACE_SECRET_TRUE_99";
  }
}

const secureCenterObj = new FaceIDSecurity();
const accessGranted = secureCenterObj.verifyIdentity("FACE_SECRET_TRUE_99");
console.log("نتيجة التدشين الفعلي والتجريد:", accessGranted ? "سمح بالدخول" : "مرفوض أمنياً");`
    }
  ];

  const dartFlutterTopics: SchemaTopic[] = [
    {
      id: "dart-basics",
      title: "أساسيات لغة Dart وهندسة الدوال (Dart Language & Procedures)",
      subtitle: "الأساس المتين لمطور التطبيقات: المتغيرات، الدوال، والتشغيل البروسيجرالي",
      practicalUse: "بناء النواة البرمجية لمعالجة البيانات، الحسابات الرياضية الدقيقة، وتطبيقه كأساس متين قبل الخوض في Flutter لضمان عدم تشتت الكود.",
      howItWorks: "تعمل لغة Dart بنظام تجميع منقح (AOT / JIT Compilation). تبدأ من دالة main() التي تعد نقطة انطلاق موحدة. نطبق هنا إستراتيجية 'فرق تسد' (Divide and Conquer)، حيث نقسم المتطلبات المعقدة إلى دوال فرعية صغيرة (Pure Functions & Procedures) مخصصة فقط لمهمة أحادية، ثم يتم ترابطها واستدعاؤها بترتيب منطقي محكم.",
      whyUseIt: "تجميع فائق السرعة، أداء شبيه بالـ Native (C++)، وتفاد كامل للأخطاء بفضل نظام أنواع البيانات القوي والتحقق المسبق قبل التشغيل.",
      whenToUse: "دائماً عند التخطيط لبناء أي تطبيق موبايل متين متجاوب، يتم اعتماد Dart لبرمجة الطبقات الخلفية ومنطق العمليات الحسابية والمنطقية والتحقق.",
      complexity: { time: "O(1) لتنفيذ الدوال المباشرة", space: "O(1) لترقية المتغيرات" },
      code: `// --- تطبيق عملي لسياسة "فرق تسد" (Divide & Conquer) بقسمة المهام ---
// تم عزل كل وظيفة في دالة مستقلة لسهولة الصيانة والتحكم والترابط

// 1. بروسيجر للتحقق الآمن من مدخلات العميل
bool validateClientInput(String email, double amount) {
  if (!email.contains('@') || email.isEmpty) {
    print("🚨 خطأ بروسيجر التحقق: البريد الإلكتروني غير صالح.");
    return false;
  }
  if (amount <= 0) {
    print("🚨 خطأ بروسيجر الفحص: يجب إدراج مبلغ موجب أكثر من الصفر.");
    return false;
  }
  print("✅ بروسيجر التحقق: مدخلات العميل سليمة ومكتملة.");
  return true;
}

// 2. دالة لحساب وتطبيق الخصم الضريبي التلقائي
double calculateTax(double rawAmount, double taxRate) {
  double calculatedVal = rawAmount * taxRate;
  print("⚙️ بروسيجر الحساب: قيمة الضريبة المضافة هي \$calculatedVal");
  return calculatedVal;
}

// 3. دالة دمج وإطلاق الفاتورة والاتصال بالقالب
void processCheckoutProcedure(String userEmail, double amount) {
  print("🏁 بدء دورة checkout المتكاملة...");
  
  // الاستدعاء المترابط للدوال:
  bool isValid = validateClientInput(userEmail, amount);
  if (!isValid) {
    print("❌ تم إنهاء العملية: فشل التحقق الأولي.");
    return;
  }
  
  double tax = calculateTax(amount, 0.15); // ميثود الضريبة المضافة 15%
  double total = amount + tax;
  
  print("🎉 مخرجات ترابط الدوال: الفاتورة جاهزة للمستخدم: \$userEmail بمبلغ إجمالي \$total (+ \$tax ضريبة)");
}

void main() {
  // تشغيل آلة فرق تسد
  processCheckoutProcedure("saleh@domain.com", 2500);
}`
    },
    {
      id: "dart-oop-pro",
      title: "البرمجة الكائنية المتقدمة في Dart (Dart OOP & Polymorphism)",
      subtitle: "قوة الكبسلة، التجريد (Interfaces)، والخلطات البرمجية (Mixins) عملياً",
      practicalUse: "تصميم أنظمة الدفع المتعددة وتحديد طبقات الحماية المتجاوبة للمستخدمين، وتوفير خلطات لتشارك وظائف إضافية دون تعقيدات الوراثة المتعددة المتداخلة.",
      howItWorks: "تتميز Dart بمرونة استثنائية في OOP؛ تدعم الكلاسات المجردة (Abstract Codes)، والـ Implicit Interfaces (كل كلاس هو واجهة بحد ذاته)، وتتفرد بـ `Mixins` لتمرير خواص إضافية بطريقة مرنة باستخدام الكلمة `with` دون الوقوع في مأزق الوراثة المعقدة.",
      whyUseIt: "تمنع الـ class bloat والترميز المزدوج، وتجبر كامل الفريق على تطبيق واجهات برمجية متطابقة، مما يسرع عملية التطوير الميداني للمشاريع الكبيرة المعروضة بسوق العمل.",
      whenToUse: "عند برمجة الكينونات المترابطة مثل معالجات الدفع، بوابات المصادقة المتعددة، أو حتى تشكيل خصائص متحركة إضافية للويدجتس في Flutter.",
      complexity: { time: "O(1) لتوزيع الواجهات", space: "O(1) لاستدعاء الـ Dynamic Dispatch" },
      code: `// --- البرمجة الكائنية المتقدمة والمميزات المدهشة في Dart ---

// 1. كلاس مجرد يمثل المعيار الهيكلي للمدفوعات (تجريد تام)
abstract class GatewayPayment {
  void initConnection();
  bool executeTransfer(double amount);
}

// 2. خلطة برمجية (Mixin) لإرسال إشعارات لحظية مخصصة للعملاء
mixin WhatsappNotifier {
  void notifySuccess(String phone, double amount) {
    print("💬 [WhatsApp Notification]: تم إرسال رسالة تفاعلية للرقم \$phone بقيمة \$amount \$ ناجحة.");
  }
}

// 3. تطبيق كلاس الموظف أو المستخدم الوارث والمبرمج (الكبسلة والتعدد)
class HyperPayService extends GatewayPayment with WhatsappNotifier {
  final String _merchantId; // كبسلة وحماية سمة الهوية للمتجر
  final String _recipientPhone;

  HyperPayService(this._merchantId, this._recipientPhone);

  @override
  void initConnection() {
    print("⚡ [HyperPay] تم التحقق والاتصال بخوادمنا وربطه بالتاجر: \$_merchantId");
  }

  @override
  bool executeTransfer(double amount) {
    initConnection();
    print("💸 [HyperPay] تم استقطاع \$amount \$ من حساب البطاقة الآمن.");
    // استدعاء دالة الخلطة (Mixin) الموروثة
    notifySuccess(_recipientPhone, amount);
    return true;
  }
}

void main() {
  // إنشاء الكائن وتشغيله عملياً
  GatewayPayment gateway = HyperPayService("MERCH_9921_SAR", "+96654001122");
  gateway.executeTransfer(4600.0);
}`
    },
    {
      id: "flutter-tree",
      title: "بنية شجرة ويدجت فلوتر الهرمية (Flutter Widget Tree & Structure)",
      subtitle: "كل شيء في فلوتر هو Widget! كيف يتم رسم الواجهات وشحن الأداء كودياً",
      practicalUse: "بناء واجهات مستخدم متناغمة، غنية بالحركة الفائقة، سريعة وصديقة لموارد بطارية الهواتف الذكية دون تشتت العناصر ورسمها العشوائي القاتل.",
      howItWorks: "تدار واجهات Flutter بواسطة ثالوث معجزة: Widget Tree (الأوصاف الإنشائية التفصيلية للواجهة)، Element Tree (الهيكل التنظيمي الوسيط المنسق لترابط المكونات)، و RenderObject Tree (المسؤول الفعلي عن رسم البيكسلات عتادياً بالاعتماد على محرك Impeller المبتكر لشاشات الموبايل).",
      whyUseIt: "تقليل معدل تحديث الإطارات لتستقر الشاشات عند تماسك 120 إطار بالثانية (FPS)، مما يعطي تجربة مستخدم ذات رونق متألق ومستقر في الأجهزة الضعيفة والقوية.",
      whenToUse: "لكتابة ورسم شاشات التطبيق المتجاوبة التي تدعم الأجهزة اللوحية والموبايل وشاشات السيارات وسوق المتصفحات بكود ترحيلي موحد.",
      complexity: { time: "O(1) لإشعارات البناء المستهدفة", space: "O(D) حيث D هو عمق الشجرة الهرمية" },
      code: `import 'package:flutter/material.dart';

// --- معمارية شجرة الويدجت الهرمية المتماسكة خطوة بخطوة ---
void main() => runApp(const MasterclassApp());

class MasterclassApp extends StatelessWidget {
  const MasterclassApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Academy Masterclass',
      theme: ThemeData(primarySwatch: Colors.indigo),
      home: const AcademyHomeScreen(),
    );
  }
}

class AcademyHomeScreen extends StatelessWidget {
  const AcademyHomeScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    // Scaffold هو الهيكل الإنشائي الأكبر للشاشة
    return Scaffold(
      appBar: AppBar(
        title: const Text('تعلم Dart & Flutter عملياً'),
        centerTitle: true,
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          // الـ Column لترتيب العناصر بشكل رأسي من الأعلى للأسفل
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Card(
                color: Colors.indigo,
                child: Padding(
                  padding: EdgeInsets.all(20.0),
                  child: Text(
                    'مرحباً بك في أكاديمية الابتكار! شجرة فلوتر تعمل بنظام الهيكل المترابط.',
                    style: TextStyle(color: Colors.white, fontSize: 16),
                  ),
                ),
              ),
              const SizedBox(height: 15),
              ElevatedButton.icon(
                onPressed: () {
                  print('تأكيد مسار فرق تسد في استدعاء الدوال!');
                },
                icon: const Icon(Icons.code),
                label: const Text('تطبيق كود الماستر'),
              )
            ],
          ),
        ),
      ),
    );
  }
}`
    },
    {
      id: "flutter-state-pro",
      title: "إدارة الحالة والطلب المترابط (Flutter State & Reactive UI)",
      subtitle: "التحكم في تحديث الواجهات وتدفق البيانات باقتدار مستنير",
      practicalUse: "بناء تحديثات حية تفاعلية مثل الإجراءات اللحظية لرسائل الدردشة، سلات المشتريات التفاعلية، وتعديلات مستويات التقدم التعليمية دون حدوث بطء تدوير أو تشتيت.",
      howItWorks: "تُمثَّل الحالة بمتمتلكات تتبدل بمرور الوقت وتستدعي تحديث الشاشة فورياً. نستخدم \`StatefulWidget\` لتفعيل تحديث الحالة عبر ميثود \`setState(() {})\` الذي يقوم بإصدار أمر فوري لإعادة بناء (Rebuild) الويدجت المعني بالتبدل لضمان خفة الحركة وكفاءة تماسك التطبيق اللحظي.",
      whyUseIt: "تفادي التحميل الكلي للصفحات وإعادة الرسم العشوائي المستهلك للذاكرة، مما يعطي كفاءة وسلاسة تحريك فريدة.",
      whenToUse: "عند بناء واجهات تفاعلية تحوي استمارات لتعبئة البيانات اللحظية، محاكيات، عدادات حية، أو مفاتيح خيار تفعيل الوضع الليلي والنهاري.",
      complexity: { time: "O(1) لإشعار الفروع المتغيرة", space: "O(1) تخزين كتل الحالات المؤقتة" },
      code: `import 'package:flutter/material.dart';

// --- إدارة الحالة التفاعلية ومثالية التحديث باستخدام StatefulWidget ---

class InteractiveCounterScreen extends StatefulWidget {
  const InteractiveCounterScreen({Key? key}) : super(key: key);

  @override
  _InteractiveCounterScreenState createState() => _InteractiveCounterScreenState();
}

class _InteractiveCounterScreenState extends State<InteractiveCounterScreen> {
  // متغير مغلَّف يمثل الحالة الداخلية للتطبيق
  int _counter = 0;

  // دالة مخصصة معزولة لتبني سياسة فرق تسد وزيادة العداد
  void _incrementCounter() {
    setState(() {
      _counter++; // يخبر فلوتر بتحديث هذا المتغير فقط وإعادة رسم الويدجتس المرتبطة به
    });
  }

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 4,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      child: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              'العداد التفاعلي لإدارة الحالات الحية:',
              style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
            ),
            const SizedBox(height: 20),
            Text(
              '\$_counter',
              style: const TextStyle(fontSize: 48, fontWeight: FontWeight.black, color: Colors.blue),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: _incrementCounter,
              child: const Text('اضغط لزيادة الحالة وتحديث الشاشة'),
            ),
          ],
        ),
      ),
    );
  }
}`
    },
    {
      id: "flutter-divide-conquer",
      title: "بناء تطبيقات Flutter بسياسة 'فرق تسد' (Modular Project Architecture)",
      subtitle: "كيفية برمجة وهيكلة مشروعات فلوتر ذات مستويات كود متناهية المرونة",
      practicalUse: "تقسيم نظام معقد مثل 'تطبيق طلب وجبات محلي' إلى نماذج صغيرة ومستقلة تماماً (authentication, ordering, tracking, user profile) لتمكين فرق العمل البرمجية من التطوير المتوازي والسريع لمتطلبات سوق العمل الفعلي.",
      howItWorks: "تعتمد سياسة 'فرق تسد' عزل التطبيق إلى طبقات معيارية مستقلة: طبقة البيانات (Data Source / API Providers)، طبقة النماذج الهيكلية (Data Models)، طبقة الخدمات والمنطق العملي (Repository / Service Logics)، وطبقة الواجهات والرسوم التفاعلية (Presentations / Widgets). يتم الاتصال والطلب عبر كائنات ممررة وسيطة لمنع تشابك الأكواد المعوق.",
      whyUseIt: "قابلية اختبار كاملة بنسبة 100% لكود النظام، عزل متميز للأخطاء، سهولة توسعة غير محدودة حيث يمكن استبدال بوابات الخدمات بلمحة بصر، ونهاية تامة لتشتت المبرمجين.",
      whenToUse: "موصى ومطلوب بشدة كقاعدة للمشاريع والشركات الكبرى، لضمان إنتاج وتأهيل تطبيقات قابلة للتحديث والاستقرار لعشرات السنين دون انهيار.",
      complexity: { time: "O(1) لتمرير الكائنات والخدمات الفردية", space: "نظيفة ومتزنة ومطابقة للواجهات المورثة" },
      code: `// --- تطبيق عملي فلوتر متكامل بنظام الفرك وتقسيم المهام وتفريع الملفات ---

// 1. طبقة النموذج (Model Class) - مستقلة لتخزين وتحديد السمات
class Product {
  final int id;
  final String name;
  final double price;

  Product({required this.id, required this.name, required this.price});
}

// 2. طبقة الخدمات المخصصة (Service Repository) - معزولة لشؤون معالجة واستيراد البيانات
class ProductRepository {
  List<Product> fetchProductsFromDatabase() {
    // دالة مخصصة ومبسطة لمحاكاة تلبية الطلبات من السيرفر
    return [
      Product(id: 1, name: "ماستر كلاس Dart & Flutter", price: 99.0),
      Product(id: 2, name: "برمجيات OOP وهياكل البيانات بقوة", price: 149.0),
      Product(id: 3, name: "سياسة بناء الموديولات الصارمة لحل المشاكل", price: 79.5),
    ];
  }
}

// 3. طبقة العرض والواجهات (Presentation Layer) - تطلب البيانات وتعرضها بنظافة تامة
import 'package:flutter/material.dart';

class ProductListWidget extends StatelessWidget {
  final ProductRepository _repository = ProductRepository(); // ربط آمن للوصول للخدمات المعزولة

  ProductListWidget({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    // استدعاء ميثود جلب البيانات من الكلاس التخصصي
    final List<Product> products = _repository.fetchProductsFromDatabase();

    return ListView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: products.length,
      itemBuilder: (context, index) {
        final item = products[index];
        return ListTile(
          leading: CircleAvatar(child: Text("\${item.id}")),
          title: Text(item.name, style: const TextStyle(fontWeight: FontWeight.bold)),
          subtitle: Text("السعر الاستثماري: \${item.price} \$"),
          trailing: IconButton(
            icon: const Icon(Icons.add_shopping_cart, color: Colors.indigo),
            onPressed: () {
              print("تم إضافة المنتج \${item.name} بالتوجيه المترابط للخدمات!");
            },
          ),
        );
      },
    );
  }
}`
    }
  ];

  const currentTopic = activeCategory === "dsa" 
    ? dataStructures.find(t => t.id === selectedTopicId) || dataStructures[0]
    : activeCategory === "oop"
    ? oopConcepts.find(t => t.id === selectedTopicId) || oopConcepts[0]
    : dartFlutterTopics.find(t => t.id === selectedTopicId) || dartFlutterTopics[0];

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  // 1. Dynamic Array simulator actions
  const addToArray = () => {
    const names = ["رائد", "سناء", "عمر", "ماجد", "دلال", "سالم", "جواهر", "تركي"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    setDynArrayItems(prev => {
      const nextArr = [...prev, randomName];
      if (nextArr.length > dynCapacity) {
        const doubleCap = dynCapacity * 2;
        setDynCapacity(doubleCap);
        setDynArrayLog(`⚡ واجهنا امتلاءً في السعة المتاحة (${dynCapacity}). تمت مضاعفة السعة الفورية لحجز كتلة ذاكرة جديدة حجمها ${doubleCap} ونسخ العناصر بنجاح.`);
      } else {
        setDynArrayLog(`➕ تمت إضافة [${randomName}] للمصفوفة بنجاح O(1). الحجم الحالي للمصفوفة بالذاكرة: ${nextArr.length} من أصل سعة ${dynCapacity}.`);
      }
      return nextArr;
    });
  };

  const removeFromArray = () => {
    setDynArrayItems(prev => {
      if (prev.length === 0) {
        setDynArrayLog("⚠️ المصفوفة فارغة تماماً بالذاكرة.");
        return prev;
      }
      const nextArr = prev.slice(0, -1);
      setDynArrayLog(`➖ تم حذف العنصر الأخير بنجاح. الحجم والامتلاء الحالي للمصفوفة: ${nextArr.length} من أصل ${dynCapacity}.`);
      return nextArr;
    });
  };

  const resetArraySim = () => {
    setDynArrayItems(["أحمد", "منى", "خالد"]);
    setDynCapacity(4);
    setDynArrayLog("تم إعادة تهيئة محاكاة المصفوفة الديناميكية بسعة عشوائية أساسية 4.");
  };

  // 2. Linked List simulator actions
  const addLinkedNode = () => {
    const actions = ["تأكيد الهوية", "الاتصال بـ HyperPay", "تحديث الأوامر", "توليد الـ Token", "إرسال الإشعار"];
    const val = actions[Math.floor(Math.random() * actions.length)];
    const node = { id: Date.now(), val };
    setLinkedNodes(prev => [...prev, node]);
    setLinkedLog(`✅ تم إنشاء عقدة Node بالذاكرة وحقنها بآخر القائمة. تم توجيه السهم السابق للالتفاف وربطه بالعقدة الجديدة بـ O(1).`);
  };

  const deleteLinkedNode = () => {
    setLinkedNodes(prev => {
      if (prev.length <= 1) {
        setLinkedLog("لا يحبذ مسح العقدة الأخيرة لتلافي تسريب مرجع البداية (Null Pointer).");
        return prev;
      }
      const index = Math.floor(Math.random() * prev.length);
      const removedText = prev[index].val;
      const filtered = prev.filter((_, idx) => idx !== index);
      setLinkedLog(`🗑️ تم مسح العقدة [${removedText}] بالاختيار العشوائي. تعديل عنوان العقدة السابقة ليشير إلى العقدة اللاحقة بـ O(1) دون إزاحة بقية العناصر بالذاكرة.`);
      return filtered;
    });
  };

  // 3. Stack simulator actions
  const pushStack = () => {
    const calls = ["تسجيل الدخول", "التحقق من الرصيد", "ميثود الخصم", "توليد الفاتورة XML", "مسار الإرجاع"];
    const element = calls[Math.floor(Math.random() * calls.length)];
    setStackItems(prev => [...prev, element]);
    setStackLog(`📥 دفع (Push) [${element}] لأعلى المكدس في قمة الـ Call Stack. العنصر الفعال بالسطح الأن هو [${element}].`);
  };

  const popStack = () => {
    setStackItems(prev => {
      if (prev.length === 0) {
        setStackLog("المكدس فرغ تماماً (Stack Underflow). لا يوجد دوال تشغيل حية.");
        return prev;
      }
      const popped = prev[prev.length - 1];
      setStackLog(`📤 سحب (Pop) من فوهة المكدس العليا: تم إخراج [${popped}] بنجاح ومعالجته O(1).`);
      return prev.slice(0, -1);
    });
  };

  // 4. Queue simulator actions
  const enqueueQueue = () => {
    const num = Math.floor(1008 + Math.random() * 1000);
    const client = `العميل #${num}`;
    setQueueItems(prev => [...prev, client]);
    setQueueLog(`🔔 إضافة (Enqueue) للعميل [${client}] في آخر الصف للانتظار. سيخدم فور اكتمال من يسبقه.`);
  };

  const dequeueQueue = () => {
    setQueueItems(prev => {
      if (prev.length === 0) {
        setQueueLog("الصف فارغ تماماً. تم تلبية طلبات كافة المستخدمين بالتتابع.");
        return prev;
      }
      const serviced = prev[0];
      setQueueLog(`✅ سحب ومعالجة (Dequeue) لأول عميل بالصف [${serviced}] لتلبية متطلباته بالترتيب FIFO الصارم.`);
      return prev.slice(1);
    });
  };

  // 5. Hash Map simulator actions
  const addHashMapItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hashInputKey.trim() || !hashInputValue.trim()) {
      setHashMapLog("الرجاء إدخال اسم مفتاح وقيمة صحيحة لمحاكاة التقطيع.");
      return;
    }
    const key = hashInputKey.trim();
    const value = hashInputValue.trim();
    
    // Simple hash calculation to show mechanical index mapping
    let charSum = 0;
    for (let i = 0; i < key.length; i++) {
       charSum += key.charCodeAt(i);
    }
    const index = charSum % 8; // slot range 0-7
    
    setHashMapItems(prev => ({
      ...prev,
      [key]: value
    }));
    setHashResultIndex(index);
    setHashMapLog(`🎯 المفتاح [${key}] مُرر لدالة التجزئة. مجموع قيم الحروف ASCII هو ${charSum}. بقسمته على 8 (حجم الحاضنة)، حُجِز الفهرس [Slot #${index}] برابط تشغيل فوري ثنائي ومضمون O(1).`);
    setHashInputKey("");
    setHashInputValue("");
  };

  // 6. Binary Tree simulation actions
  const insertTreeVal = () => {
    const num = Math.floor(10 + Math.random() * 80);
    if (treeVals.includes(num)) return;
    setTreeVals(prev => {
      const nextArr = [...prev, num];
      setTreeLog(`🌱 قمنا بحقن الرقم [${num}] شجرياً. تمت مقارنتها بالجذر [50]: إذا كانت أصغر تسلك اليسار وتستمر المقارنة حتى تصل للعقدة الشاغرة بمستوى تعقيد متوسط O(log N).`);
      return nextArr;
    });
  };

  // 7. Graph simulation actions
  const traceGraphPath = () => {
    if (shortestPathHighlight.length > 0) {
      setShortestPathHighlight([]);
      setGraphLog("تم إعادة تهيئة شبكة الاتصال اللوجستية لمواقع الخوادم.");
    } else {
      setShortestPathHighlight(["المنفذ 1", "المنفذ 2", "المنفذ 4"]);
      setGraphLog("📍 تم استدعاء خوارزمية Dijkstra. أقصر مسار ممرر هو: المنفذ 1 ← المنفذ 2 ← المنفذ 4 بتكلفة زمنية زمنها 12 ملي ثانية فقط.");
    }
  };

  // 8. Encapsulation simulation actions
  const triggerDepositSecure = (amount: number) => {
    if (amount <= 0) {
      setEncapLog("❌ الرفض التام من ميثود الكبسلة: لا يمكن تنفيذ وديعة ذات قيمة سالبة أو مساوية للصفر لحماية النظام!");
      return;
    }
    if (amount > 50000) {
      setEncapLog(`⚠️ الكبسلة تراقب الإيداع الكبير ! تم قبول إيداع ${amount} ريال لكن مع توليد رمز اشبتاه مالي للمكافحة.`);
      setEncapBalance(prev => prev + amount);
      return;
    }
    setEncapBalance(prev => prev + amount);
    setEncapLog(`✅ تم تمرير ${amount} ريال لداخل السمة الخاصة عبر دالة الإيداع المعتمدة بنجاح. الرصيد مُحدث.`);
  };

  const attemptHackDirect = () => {
    setEncapLog("🚨 محاولة فاشلة! كود الاختراق المباشر لـ wallet.balance = -900000 قوبل برفض المترجم تماماً لأن المتغير مُعلّم كـ Private.");
  };

  // 9. Polymorphism interactive receipt generator
  const executePolymorphicPayment = () => {
    const randomAmount = Math.floor(150 + Math.random() * 900);
    if (selectedGateway === "stripe") {
      setPolyLog("تم استدعاء ميثود .executePayment() لـ StripeService.");
      setPolyReceipt(`📄 إيصال دفع Stripe:
- المبلغ المحصل: $${randomAmount}
- مزود الخدمة: شبكة Stripe الآمنة
- رقم المعاملة فريد: ST-${Date.now()}
- الحالة: معتمد ومرحل كودياً`);
    } else if (selectedGateway === "paypal") {
      setPolyLog("تم استدعاء ميثود .executePayment() لـ PayPalService.");
      setPolyReceipt(`📄 إيصال دفع PayPal:
- القيمة المسحوبة: $${randomAmount}
- مزود الخدمة: خادم PayPal لخدمة المتاجر
- رقم المعاملة فريد: PP-${Date.now()}
- الحالة: تم التحقق والتسوية السحابية`);
    } else {
      setPolyLog("تم استدعاء ميثود .executePayment() لـ ApplePayService.");
      setPolyReceipt(`📄 إيصال دفع Apple Pay:
- المبلغ المستقطع: $${randomAmount}
- مزود الخدمة: شريحة التشفير بهواتف iOS
- رقم المعاملة فريد: AP-${Date.now()}
- الحالة: تم تفويض البصمة الحركية للمستخدم`);
    }
  };

  // --- Dart & Flutter Simulators Action Handlers ---
  const runDartBasicsSimulation = () => {
    if (isDartBasicsRunning) return;
    setIsDartBasicsRunning(true);
    setDartBasicsActiveStep(0);
    setDartBasicsLog(["🚀 [main_thread] بدء رالي ترابط الدوال البرمجية (سياسة فرق تسد)..."]);

    // Step 1: Validation
    setTimeout(() => {
      setDartBasicsActiveStep(1);
      setDartBasicsLog(prev => [
        ...prev,
        `🔍 [validateClientInput()] تم استدعاء بروسيجر التحقق للبريد: ${dartEmail}...`
      ]);
      setTimeout(() => {
        setDartBasicsLog(prev => [
          ...prev,
          `  └─ ✅ المدخلات سليمة. تم ترحيل الطلب لدالة الاحتساب.`
        ]);
      }, 500);
    }, 1200);

    // Step 2: Tax Calculation
    setTimeout(() => {
      setDartBasicsActiveStep(2);
      const tax = dartAmount * 0.15;
      setDartBasicsLog(prev => [
        ...prev,
        `⚙️ [calculateTax()] استدعاء دالة الحساب المخصصة لخدمة الضرائب...`,
        `  └─ 🏛️ القيمة المحسوبة: ${tax} ريال (معدل ثابت 15%).`
      ]);
    }, 2800);

    // Step 3: Integration/Checkout completion
    setTimeout(() => {
      setDartBasicsActiveStep(3);
      const total = dartAmount + (dartAmount * 0.15);
      setDartBasicsLog(prev => [
        ...prev,
        `🏁 [processCheckoutProcedure()] دمج وتصدير النتائج النهائية للعميل...`,
        `  └─ 🎉 نجحت العملية بالكامل! المجموع الصافي للدفع: ${total} ريال.`
      ]);
    }, 4500);

    // Step 4: Finished
    setTimeout(() => {
      setIsDartBasicsRunning(false);
      setDartBasicsActiveStep(null);
    }, 5500);
  };

  const runDartOopSimulation = () => {
    setDartOopLog("⚙️ جاري التجميع البرمي وترحيل الكائن بالذاكرة...");
    setTimeout(() => {
      if (selectedMixin === "whatsapp") {
        setDartOopLog(`[Dart Runtime Engine] - تم تشييد كائن HyperPayService بنجاح!
- تم دمج الخصلة (Mixin with WhatsappNotifier) بشكل أفقي مرن O(1).
- استدعاء ميثود gateway.executeTransfer(4600.0)
└─ [HyperPay] تم الاتصال بالتاجر: MERCH_9921_SAR
└─ 💸 تم استقطاع 4600.0 $ بنجاح.
└─ 💬 [WhatsApp Notification]: تم إرسال رسالة تفاعلية للرقم +96654001122 بقيمة 4600.0 $ ناجحة.`);
      } else if (selectedMixin === "email") {
        setDartOopLog(`[Dart Runtime Engine] - تم تشييد كائن HyperPayService بنجاح!
- تم دمج الخصلة (Mixin with EmailInvoiceNotifier) بشكل أفقي مرن O(1).
- استدعاء ميثود gateway.executeTransfer(4600.0)
└─ [HyperPay] تم الاتصال بالتاجر: MERCH_9921_SAR
└─ 💸 تم استقطاع 4600.0 $ بنجاح.
└─ 📧 [Email Invoice]: تم إرسال فاتورة PDF للبريد ${dartEmail} بنجاح.`);
      } else {
        setDartOopLog(`[Dart Runtime Engine] - تم تشييد كائن HyperPayService بنجاح!
- تم دمج الخصلة (Mixin with TelegramAdminNotifier) بشكل أفقي مرن O(1).
- استدعاء ميثود gateway.executeTransfer(4600.0)
└─ [HyperPay] تم الاتصال بالتاجر: MERCH_9921_SAR
└─ 💸 تم استقطاع 4600.0 $ بنجاح.
└─ 🤖 [Telegram Broadcast]: تم إخطار قناة المشرفين بالعملية ID: TXN-${Date.now()} لتسوية الطلب.`);
      }
    }, 1000);
  };

  const simulateSetStateRebuild = () => {
    setIsRebuildingNode(true);
    setFlutterCounter(prev => prev + 1);
    const ms = Math.floor(1 + Math.random() * 3);
    setFlutterStateLog(`⚠️ تم استدعاء setState()!
- تجاوز فلوتر بناء كامل الشجرة MaterialApp و Scaffold و AppBar.
- تم تدمير وإعادة رسم Widget العداد فقط في ${ms} ملي ثانية!
- الشاشة متجاوبة بمعدل 120 FPS وتوفر استهلاك البطارية.`);
    setTimeout(() => {
      setIsRebuildingNode(false);
    }, 800);
  };

  const runLayeredArchitectureSimulation = () => {
    setArchitectLog("📡 [بيئة العمل] تطبيق 'فرق تسد': المستخدم يضغط زر الشراء بالواجهة...");
    
    // UI layer
    setActiveLayerStep("ui");
    setTimeout(() => {
      // Repository layer
      setActiveLayerStep("repo");
      setArchitectLog("📥 [طبقة الخدمات] تم تشفير الطلب وعزل الواجهة، وتوجيهه للمستودع المخصص ProductRepository...");
      
      setTimeout(() => {
        // Model layer
        setActiveLayerStep("model");
        setArchitectLog("⚙️ [طبقة النماذج] جاري استيراد الحقول وهيكلة السجل داخل قالب Product(id, name, price)...");
        
        setTimeout(() => {
          // External API layer
          setActiveLayerStep("api");
          setArchitectLog("🌐 [طبقة البيانات] الاتصال بخادم الويب ومطابقة كود JSON الوارد بـ HTTPS...");
          
          setTimeout(() => {
            // Success
            setActiveLayerStep("success");
            setArchitectLog("🎉 [عملية متكاملة] تم الاستلام والتحويل والترابط بنجاح بين كافة الخلايا المستقلة!");
            setTimeout(() => {
              setActiveLayerStep("idle");
            }, 3000);
          }, 1500);
        }, 1500);
      }, 1500);
    }, 1200);
  };

  return (
    <div id="academy-view-section" className="space-y-8 text-right font-sans" dir="rtl">
      
      {/* Top Main Panel - Immersive Header */}
      <div id="academy-hero-header" className="bg-[#121215] border border-white/5 p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-36 bg-blue-600/10 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-80 h-32 bg-emerald-600/5 blur-2xl pointer-events-none rounded-full" />
        
        <div className="space-y-3 relative z-10">
          <div className="flex items-center gap-2.5">
            <span className="p-2.5 bg-blue-600/10 border border-blue-500/25 text-blue-400 rounded-2xl">
              <Binary className="w-6 h-6 animate-pulse" />
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest bg-blue-500/10 text-blue-400 px-3 py-1 rounded-lg">الأكاديمية المعمارية العظمى 2026</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white">البرمجية الكائنية وهياكل البيانات العملية 🎓</h1>
          <p className="text-xs md:text-sm text-slate-400 max-w-3xl leading-relaxed">
            استكشف كافة مفاهيم البرمجة كائنية التوجه (OOP) وهياكل البيانات (Data Structures) الأساسية والمتقدمة. نقدم دليلاً تفصيلياً شاملاً يغطي: 
            <strong> كيف يعمل المفهوم، أين يستخدم بالسوق الفعلي، لماذا يتم اختياره، ومتى يفضل على بدائله</strong>، مدعومة بمحاكيات رسومية وجوانب كودية متكاملة تماماً.
          </p>
        </div>
      </div>

      {/* Primary Categories & Topic Explorer Split */}
      <div id="academy-workspace-wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Navigation Sidebar (Col Span 4) */}
        <div id="topics-navigation-col" className="lg:col-span-4 bg-[#121215] border border-white/5 p-5 rounded-3xl space-y-5 shadow-xl">
          
          <div className="grid grid-cols-3 bg-[#1c1c22] p-1.5 rounded-2xl border border-white/5 gap-1">
            <button
              onClick={() => { setActiveCategory("dsa"); setSelectedTopicId("hash-map"); }}
              className={`text-[10px] sm:text-xs font-bold py-2.5 px-0.5 rounded-xl transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                activeCategory === "dsa" 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/15" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>هياكل البيانات</span>
            </button>
            <button
              onClick={() => { setActiveCategory("oop"); setSelectedTopicId("encapsulation"); }}
              className={`text-[10px] sm:text-xs font-bold py-2.5 px-0.5 rounded-xl transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                activeCategory === "oop" 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/15" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>كائن التوجه OOP</span>
            </button>
            <button
              onClick={() => { setActiveCategory("dart_flutter"); setSelectedTopicId("dart-basics"); }}
              className={`text-[10px] sm:text-xs font-bold py-2.5 px-0.5 rounded-xl transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                activeCategory === "dart_flutter" 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/15" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>أساسيات ومشاريع</span>
            </button>
          </div>

          <div className="space-y-2">
            <span className="block text-[10px] text-slate-500 font-extrabold uppercase tracking-widest px-1">المفاهيم المدعومة بالكامل:</span>
            
            <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-0.5">
              {activeCategory === "dsa" ? (
                dataStructures.map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`w-full p-3.5 rounded-2xl border text-right transition flex items-center justify-between cursor-pointer ${
                      selectedTopicId === topic.id 
                        ? "bg-slate-800 text-white border-blue-600/40 font-bold" 
                        : "bg-slate-900/60 border-white/5 hover:bg-slate-800/45 text-slate-350 font-semibold"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate max-w-[90%]">
                      <div className={`p-1.5 rounded-lg shrink-0 ${selectedTopicId === topic.id ? "bg-blue-600 text-white" : "bg-slate-800 text-blue-400"}`}>
                        <Binary className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate text-xs">{topic.title.split(" (")[0]}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 rotate-180 text-slate-500" />
                  </button>
                ))
              ) : activeCategory === "oop" ? (
                oopConcepts.map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`w-full p-3.5 rounded-2xl border text-right transition flex items-center justify-between cursor-pointer ${
                      selectedTopicId === topic.id 
                        ? "bg-slate-800 text-white border-blue-600/40 font-bold" 
                        : "bg-slate-900/60 border-white/5 hover:bg-slate-800/45 text-slate-350 font-semibold"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate max-w-[90%]">
                      <div className={`p-1.5 rounded-lg shrink-0 ${selectedTopicId === topic.id ? "bg-blue-600 text-white" : "bg-slate-800 text-purple-400"}`}>
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate text-xs">{topic.title.split(" (")[0]}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 rotate-180 text-slate-500" />
                  </button>
                ))
              ) : (
                dartFlutterTopics.map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`w-full p-3.5 rounded-2xl border text-right transition flex items-center justify-between cursor-pointer ${
                      selectedTopicId === topic.id 
                        ? "bg-slate-800 text-white border-blue-600/40 font-bold" 
                        : "bg-slate-900/60 border-white/5 hover:bg-slate-800/45 text-slate-350 font-semibold"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate max-w-[90%]">
                      <div className={`p-1.5 rounded-lg shrink-0 ${selectedTopicId === topic.id ? "bg-blue-600 text-white" : "bg-slate-800 text-sky-400"}`}>
                        <Smartphone className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate text-xs">{topic.title.split(" (")[0]}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 rotate-180 text-slate-500" />
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="p-4 bg-slate-900/90 rounded-2xl border border-white/5 text-[10px] leading-relaxed text-slate-400">
            <span className="block font-bold text-amber-400 mb-1">🔍 معايير الاختيار السليم:</span>
            كل مفهوم يملك أرقام تعقيد بالذاكرة ومرونة توظيف فريدة. المعرفة السليمة تجنبك الاختيارات الخاطئة المؤدية لمشاكل كفاءة بالسيرفرات وبطء استجابة الصفحات.
          </div>

        </div>

        {/* Right Side: Deep-Dive Content and Live Graphical Simulator (Col Span 8) */}
        <div id="content-details-col" className="lg:col-span-8 bg-[#121215] border border-white/5 p-6 md:p-8 rounded-3xl shadow-xl space-y-6">
          
          <AnimatePresence mode="wait">
            {currentTopic ? (
              <motion.div
                key={currentTopic.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6 text-right"
              >
                
                {/* Title block with badges */}
                <div className="space-y-2 border-b border-white/5 pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/10">
                      {activeCategory === "dsa" ? "هياكل وعناوين البيانات البرمجية" : activeCategory === "oop" ? "أعمدة البرمجة الكائنية الأربعة OOP" : "مسار ماستر كلاس Dart & Flutter"}
                    </span>
                    <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/10">
                      زمن الاستعلام: {currentTopic.complexity.time}
                    </span>
                    <span className="text-[9px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/10">
                      تعقيد الذاكرة: {currentTopic.complexity.space}
                    </span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-white">{currentTopic.title}</h2>
                  <p className="text-xs text-slate-400 italic">{currentTopic.subtitle}</p>
                </div>

                {/* THE SIMULATOR STAGE (HIGH VALUE ADDED) */}
                <div className="p-5 bg-gradient-to-b from-[#18181c] to-[#0f0f12] rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs font-extrabold text-blue-400 flex items-center gap-1.5">
                      <Activity className="w-4.5 h-4.5 animate-pulse text-emerald-400" />
                      المحاكي التفاعلي الحي (Live Mechanics Simulator):
                    </span>
                    <span className="text-[9px] text-slate-500">تمثيل سلوك الذاكرة البرمجية للكائن الحقيقي كودياً</span>
                  </div>

                  {/* Render distinct simulator UI based on topic ID */}
                  <div className="p-4 bg-slate-950/80 rounded-xl border border-white/5 min-h-[140px] flex flex-col justify-center">
                    
                    {/* 1. Dynamic Array Simulator */}
                    {currentTopic.id === "dynamic-array" && (
                      <div className="space-y-4 w-full">
                        <div className="flex justify-center gap-2 overflow-x-auto py-2">
                          {Array.from({ length: dynCapacity }).map((_, idx) => {
                            const isFilled = idx < dynArrayItems.length;
                            return (
                              <div 
                                key={idx} 
                                className={`w-16 h-16 rounded-xl border flex flex-col items-center justify-center relative shrink-0 transition-all ${
                                  isFilled 
                                    ? "bg-blue-600/15 border-blue-500 text-white shadow-inner" 
                                    : "bg-slate-900/40 border-slate-800 text-slate-600 border-dashed"
                                }`}
                              >
                                <span className="text-[8px] text-slate-500 absolute top-0.5 right-1">Idx: {idx}</span>
                                {isFilled ? (
                                  <span className="text-xs font-bold text-center px-1 truncate w-full">{dynArrayItems[idx]}</span>
                                ) : (
                                  <span className="text-[10px] italic">فارغ</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex items-center justify-between text-[11px] bg-slate-900 p-2.5 rounded-lg border border-white/5 text-slate-350">
                          <div>
                            <span className="block font-bold text-amber-400">الحجم: {dynArrayItems.length} عناصر</span>
                            <span className="block mt-0.5">سعة الذاكرة: {dynCapacity} كتل متصلة</span>
                          </div>
                          <div className="flex gap-1.5">
                            <button onClick={addToArray} className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">إدخال عنصر (Push)</button>
                            <button onClick={removeFromArray} className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">سحب الأخير (Pop)</button>
                            <button onClick={resetArraySim} className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg cursor-pointer"><RotateCcw className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 select-none leading-relaxed text-right">{dynArrayLog}</p>
                      </div>
                    )}

                    {/* 2. Linked List Simulator */}
                    {currentTopic.id === "linked-list" && (
                      <div className="space-y-4 w-full">
                        <div className="flex flex-wrap items-center justify-center gap-1.5 py-2">
                          {linkedNodes.map((node, idx) => (
                            <React.Fragment key={node.id}>
                              <div className="bg-slate-900 border border-emerald-500/30 p-3 rounded-2xl flex flex-col items-center justify-center relative shrink-0 min-w-[100px] shadow-sm">
                                <span className="text-[8px] text-slate-500 absolute top-0.5 right-1.5 font-mono">Node #{idx}</span>
                                <span className="text-xs font-extrabold text-white mt-1.5">{node.val}</span>
                                <span className="text-[8px] text-emerald-400 font-mono mt-1 mt-0.5">{"Ptr -> Address"}</span>
                              </div>
                              {idx < linkedNodes.length - 1 && (
                                <div className="flex flex-col items-center shrink-0">
                                  <ArrowRight className="w-4 h-4 text-emerald-400 rotate-180" />
                                  <span className="text-[7px] text-slate-500 font-mono">Next Pointer</span>
                                </div>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-[11px] bg-slate-900 p-2.5 rounded-lg border border-white/5 text-slate-350">
                          <span className="font-extrabold">عدد العقد الحية بالذاكرة: {linkedNodes.length}</span>
                          <div className="flex gap-2">
                            <button onClick={addLinkedNode} className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">إضافة عقدة (O(1))</button>
                            <button onClick={deleteLinkedNode} className="bg-slate-800 hover:bg-slate-700 text-slate-350 px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">حذف عشوائي (O(1))</button>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{linkedLog}</p>
                      </div>
                    )}

                    {/* 3. Stack Simulator */}
                    {currentTopic.id === "stack" && (
                      <div className="space-y-4 w-full">
                        <div className="flex flex-col-reverse items-center justify-center gap-1.5 border-r border-l border-b border-slate-700/60 w-52 mx-auto p-3 rounded-b-xl max-h-[140px] overflow-y-auto bg-slate-900/30">
                          {stackItems.length === 0 ? (
                            <span className="text-[10px] text-slate-500 py-4 italic">المكدس فارغ</span>
                          ) : (
                            stackItems.map((item, idx) => (
                              <div 
                                key={idx} 
                                className={`w-full py-2 px-3 rounded-lg text-center text-xs font-bold relative border transition-all ${
                                  idx === stackItems.length - 1 
                                    ? "bg-indigo-600/20 border-indigo-500 text-white shadow-xl" 
                                    : "bg-slate-900 border-slate-800 text-slate-400"
                                }`}
                              >
                                {idx === stackItems.length - 1 && (
                                  <span className="text-[7px] text-indigo-400 absolute top-0.5 right-1 uppercase font-bold tracking-wider">القمة Peak</span>
                                )}
                                <span className="block truncate">{item}</span>
                              </div>
                            ))
                          )}
                        </div>
                        <div className="flex items-center justify-between text-[11px] bg-slate-900 p-2.5 rounded-lg border border-white/5 text-slate-350">
                          <span className="font-bold">مؤشر القمة: {stackItems.length > 0 ? stackItems.length - 1 : "لا يوجد"} (LIFO)</span>
                          <div className="flex gap-2">
                            <button onClick={pushStack} className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">دفع دالة (Push)</button>
                            <button onClick={popStack} className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">إخراج دالة (Pop)</button>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{stackLog}</p>
                      </div>
                    )}

                    {/* 4. Queue Simulator */}
                    {currentTopic.id === "queue" && (
                      <div className="space-y-4 w-full">
                        <div className="flex items-center justify-center gap-1.5 py-4 overflow-x-auto">
                          
                          {/* Indicator exit */}
                          <span className="text-[9px] text-red-400 font-bold ml-1">📦 المعالجة (الخروج)</span>
                          <span className="text-slate-650 font-bold">←</span>

                          {queueItems.length === 0 ? (
                            <span className="text-[10px] text-slate-500 py-2 italic font-semibold">طابور الانتظار فارغ</span>
                          ) : (
                            queueItems.map((item, idx) => (
                              <div 
                                key={idx} 
                                className={`p-3 rounded-xl border relative shrink-0 min-w-[90px] text-center transition-all ${
                                  idx === 0 
                                    ? "bg-green-600/10 border-green-500 text-white font-extrabold" 
                                    : idx === queueItems.length - 1 
                                    ? "bg-indigo-600/10 border-indigo-500 text-white font-bold"
                                    : "bg-slate-900 border-slate-800 text-slate-400"
                                }`}
                              >
                                <span className="text-xs">{item}</span>
                                <span className="block text-[8px] text-slate-500 mt-1 font-mono">
                                  {idx === 0 ? "المقدمة (Front)" : idx === queueItems.length - 1 ? "المؤخرة (Rear)" : `رقم ${idx}`}
                                </span>
                              </div>
                            ))
                          )}
                          <span className="text-slate-650 font-bold">←</span>
                          <span className="text-[9px] text-indigo-400 font-bold mr-1">🔔 إضافة (الدخول)</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] bg-slate-900 p-2.5 rounded-lg border border-white/5 text-slate-350">
                          <span className="font-black text-slate-300">سلوك طوابير السيرفر (FIFO)</span>
                          <div className="flex gap-2">
                            <button onClick={enqueueQueue} className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">إلحاق بالصف (Enqueue)</button>
                            <button onClick={dequeueQueue} className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">معالجة الأقدم (Dequeue)</button>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{queueLog}</p>
                      </div>
                    )}

                    {/* 5. Hash Map Simulator */}
                    {currentTopic.id === "hash-map" && (
                      <div className="space-y-4 w-full text-right" dir="rtl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                          {/* Map container storage slots */}
                          <div className="space-y-1.5 max-h-[145px] overflow-y-auto pr-1">
                            <span className="text-[9px] text-slate-500 font-bold block mb-1">الذاكرة الداخلية المقسمة (Hash Buckets Slots 0-7):</span>
                            {Array.from({ length: 8 }).map((_, idx) => {
                              // Find matching simulated records
                              const keysInList = Object.keys(hashMapItems);
                              const matchedKey = keysInList.find(k => {
                                let sum = 0;
                                for (let i = 0; i < k.length; i++) sum += k.charCodeAt(i);
                                return (sum % 8) === idx;
                              });

                              const isHighlighted = hashResultIndex === idx;

                              return (
                                <div 
                                  key={idx} 
                                  className={`p-1.5 rounded-lg border text-[10px] flex items-center justify-between transition-all ${
                                    isHighlighted 
                                      ? "bg-amber-500/15 border-amber-500 text-white font-bold" 
                                      : "bg-slate-900/60 border-slate-800/40 text-slate-400"
                                  }`}
                                >
                                  <span className="font-mono text-[8px] text-slate-500">Slot #{idx}</span>
                                  {matchedKey ? (
                                    <span className="bg-slate-850 px-1.5 py-0.5 rounded border border-slate-700/40 text-emerald-400">
                                      {matchedKey}: {hashMapItems[matchedKey]}
                                    </span>
                                  ) : (
                                    <span className="text-slate-650 font-normal italic">فارغ بالذاكرة</span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Quick Add key values panel */}
                          <form onSubmit={addHashMapItem} className="space-y-2.5 bg-slate-900/50 p-3.5 rounded-xl border border-white/5">
                            <span className="text-[10px] text-slate-400 font-extrabold block">اختبار دالة التجزئة الحية O(1):</span>
                            <div>
                              <input 
                                type="text"
                                placeholder="اسم المفتاح (مثال: user_id)"
                                value={hashInputKey}
                                onChange={(e) => setHashInputKey(e.target.value)}
                                className="w-full p-2 bg-slate-950 border border-slate-800 text-[10px] text-white rounded"
                              />
                            </div>
                            <div>
                              <input 
                                type="text"
                                placeholder="الاسم المراد تخزينه"
                                value={hashInputValue}
                                onChange={(e) => setHashInputValue(e.target.value)}
                                className="w-full p-2 bg-slate-950 border border-slate-800 text-[10px] text-white rounded"
                              />
                            </div>
                            <button 
                              type="submit"
                              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded-lg text-[10px] font-black cursor-pointer"
                            >
                              تخزين مباشر ودقيق بـ O(1)
                            </button>
                          </form>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{hashMapLog}</p>
                      </div>
                    )}

                    {/* 6. Binary Tree Search Simulator */}
                    {currentTopic.id === "binary-tree" && (
                      <div className="space-y-4 w-full">
                        <span className="text-[9px] text-slate-500 font-bold block mb-1">الهيكل الهرمي المرتب للشجرة لتقليص عمليات البحث للنصف O(log N):</span>
                        <div className="flex flex-col items-center justify-center p-2 bg-slate-900/30 rounded-xl border border-white/5">
                          
                          {/* Tree visualization level by level */}
                          <div className="space-y-3 font-mono text-xs font-bold text-center">
                            {/* Level 0: Root */}
                            <div className="flex justify-center">
                              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center border border-blue-400 shadow shadow-blue-500/20">50</span>
                            </div>
                            
                            {/* Lines 1 */}
                            <div className="text-[9px] text-slate-650 flex justify-center gap-10">/ \</div>

                            {/* Level 1 */}
                            <div className="flex justify-center gap-8">
                              <span className="bg-slate-800 text-slate-200 w-8 h-8 rounded-full flex items-center justify-center border border-slate-700">30</span>
                              <span className="bg-slate-800 text-slate-200 w-8 h-8 rounded-full flex items-center justify-center border border-slate-700">70</span>
                            </div>

                            {/* Lines 2 */}
                            <div className="text-[9px] text-slate-650 flex justify-center gap-24 font-normal">
                              <span>/ \</span>
                              <span>/ \</span>
                            </div>

                            {/* Level 2 */}
                            <div className="flex justify-center gap-4">
                              <span className="bg-slate-900 text-slate-450 w-7 h-7 rounded-full flex items-center justify-center border border-slate-800 text-[10px]">20</span>
                              <span className="bg-slate-900 text-slate-450 w-7 h-7 rounded-full flex items-center justify-center border border-slate-800 text-[10px]">40</span>
                              <span className="bg-slate-900 text-slate-450 w-7 h-7 rounded-full flex items-center justify-center border border-slate-800 text-[10px]">60</span>
                              <span className="bg-slate-900 text-slate-450 w-7 h-7 rounded-full flex items-center justify-center border border-slate-800 text-[10px]">80</span>
                            </div>
                          </div>

                        </div>
                        <div className="flex items-center justify-between text-[11px] bg-slate-900 p-2.5 rounded-lg border border-white/5 text-slate-350">
                          <span className="font-bold">العقد المتواجدة حالياً: {treeVals.length} عقدة مرتبة</span>
                          <button onClick={insertTreeVal} className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer">إدراج قيمة عشوائية (O(log n))</button>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{treeLog}</p>
                      </div>
                    )}

                    {/* 7. Graph Simulator */}
                    {currentTopic.id === "graph" && (
                      <div className="space-y-4 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                          {/* Visual Network matrix */}
                          <div className="flex items-center justify-center p-3 bg-slate-900/40 rounded-xl border border-white/5 min-h-[120px]">
                            <div className="relative w-full max-w-[260px] h-[100px] font-bold text-[9px] text-white">
                              {/* Port 1 */}
                              <div className={`absolute top-0 right-1/2 translate-x-1/2 px-2 py-1 rounded border ${shortestPathHighlight.includes("المنفذ 1") ? "bg-emerald-500/25 border-emerald-400" : "bg-slate-800 border-slate-700"}`}>
                                الرياض (المنفذ 1)
                              </div>

                              {/* Connections lines */}
                              <div className="absolute top-6 right-1/4 h-8 border-r border-slate-650 border-dashed" />
                              <div className="absolute top-6 left-1/4 h-8 border-l border-slate-650 border-dashed" />

                              {/* Port 2 */}
                              <div className={`absolute bottom-3 right-6 px-2 py-1 rounded border ${shortestPathHighlight.includes("المنفذ 2") ? "bg-emerald-500/25 border-emerald-400" : "bg-slate-800 border-slate-700"}`}>
                                الدمام (المنفذ 2)
                              </div>

                              {/* Port 3 */}
                              <div className="absolute bottom-3 left-6 px-2 py-1 rounded bg-slate-800 border border-slate-700">
                                تبوك (المنفذ 3)
                              </div>

                              {/* Target Port 4 */}
                              <div className={`absolute bottom-3 right-1/2 translate-x-1/2 px-2 py-1 rounded border ${shortestPathHighlight.includes("المنفذ 4") ? "bg-emerald-500/25 border-emerald-400 font-extrabold" : "bg-slate-800 border-slate-700"}`}>
                                جدة (المنفذ 4)
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2 text-right">
                            <span className="text-[10px] text-slate-400 font-bold block">تحليل شبكات التواصل وأقصر المسارات اللوجستية:</span>
                            <p className="text-[10px] text-slate-500 leading-relaxed">
                              تمثيل relationships معقدة لا يمكن تدوينها في صفوف عادية. يتم البحث وتحديد أقصر طريق باستخدام مصفوفات مجاورة.
                            </p>
                            <button 
                              onClick={traceGraphPath}
                              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded-lg text-[10px] font-black cursor-pointer flex items-center justify-center gap-1"
                            >
                              <Network className="w-3.5 h-3.5" />
                              <span>{shortestPathHighlight.length > 0 ? "إعادة تعيين المحاكي" : "أوجد أقصر مسار بريد (Dijkstra)"}</span>
                            </button>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{graphLog}</p>
                      </div>
                    )}

                    {/* 8. Encapsulation Simulator */}
                    {currentTopic.id === "encapsulation" && (
                      <div className="space-y-4 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                          {/* Financial secure card */}
                          <div className="bg-gradient-to-l from-slate-900 via-indigo-950 to-slate-950 p-4 rounded-2xl border border-indigo-500/30 text-white space-y-3 shadow-xl">
                            <div className="flex items-center justify-between border-b border-indigo-500/20 pb-2">
                              <span className="text-[9px] font-bold text-indigo-400 flex items-center gap-1">
                                <Lock className="w-3 h-3 text-amber-400 animate-pulse" />
                                كائن محفظة آمن (Secured Class)
                              </span>
                              <span className="text-[8px] text-slate-400 font-mono">ID: user_5502</span>
                            </div>
                            
                            <div className="text-center py-1">
                              <span className="text-[9px] text-slate-400 block tracking-wider uppercase">الرصيد المشفر الخاص private _balance:</span>
                              <span className="text-xl md:text-2xl font-black text-emerald-400 tracking-tight">{encapBalance.toLocaleString("ar-SA")} ريال</span>
                            </div>

                            <div className="text-[9px] text-indigo-200 leading-relaxed text-center bg-slate-950/60 p-1.5 rounded border border-indigo-500/10">
                              مستوى الوصول: 🔒 خاص (المتغير مخفي بالكامل في السيرفر)
                            </div>
                          </div>

                          {/* Trigger actions */}
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 font-extrabold block">اختبر أمن البيانات والتكامل المطبَّق للكبسلة:</span>
                            <div className="grid grid-cols-2 gap-1.5">
                              <button onClick={() => triggerDepositSecure(12500)} className="bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-[9px] font-bold cursor-pointer">إيداع قانوني (12.5k)</button>
                              <button onClick={() => triggerDepositSecure(80000)} className="bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-[9px] font-bold cursor-pointer">إيداع حذر (80k)</button>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              <button onClick={() => triggerDepositSecure(-350)} className="bg-red-950/50 hover:bg-red-900/60 text-red-400 border border-red-500/20 py-2 rounded-lg text-[9px] font-bold cursor-pointer">إيداع قيمة سالبة</button>
                              <button onClick={attemptHackDirect} className="bg-[#211717] hover:bg-red-950/80 text-rose-500 border border-rose-500/30 py-2 rounded-lg text-[9px] font-bold cursor-pointer flex items-center justify-center gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                <span>تعديل مباشر للرصيد</span>
                              </button>
                            </div>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{encapLog}</p>
                      </div>
                    )}

                    {/* 9. Polymorphism & Inheritance Simulator */}
                    {currentTopic.id === "polymorphism" && (
                      <div className="space-y-4 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                          <div className="space-y-2.5">
                            <span className="text-[10px] text-slate-400 font-extrabold block">اختر فئة بوابة الدفع المخصصة (Polymorphic Class):</span>
                            
                            <div className="space-y-1.5">
                              <label className="flex items-center gap-2 p-2 bg-slate-900 hover:bg-[#1a1c24] rounded-lg border border-white/5 cursor-pointer text-xs">
                                <input 
                                  type="radio" 
                                  name="gateway" 
                                  checked={selectedGateway === "stripe"} 
                                  onChange={() => { setSelectedGateway("stripe"); setPolyReceipt(null); }}
                                />
                                <span className="font-bold text-slate-350">StripeService (يرث بوابة الدفع الأساسية)</span>
                              </label>

                              <label className="flex items-center gap-2 p-2 bg-slate-900 hover:bg-[#1a1c24] rounded-lg border border-white/5 cursor-pointer text-xs">
                                <input 
                                  type="radio" 
                                  name="gateway" 
                                  checked={selectedGateway === "paypal"} 
                                  onChange={() => { setSelectedGateway("paypal"); setPolyReceipt(null); }}
                                />
                                <span className="font-bold text-slate-350">PayPalService (يرث بوابة الدفع الأساسية)</span>
                              </label>

                              <label className="flex items-center gap-2 p-2 bg-slate-900 hover:bg-[#1a1c24] rounded-lg border border-white/5 cursor-pointer text-xs">
                                <input 
                                  type="radio" 
                                  name="gateway" 
                                  checked={selectedGateway === "applepay"} 
                                  onChange={() => { setSelectedGateway("applepay"); setPolyReceipt(null); }}
                                />
                                <span className="font-bold text-slate-350">ApplePayService (يرث بوابة الدفع الأساسية)</span>
                              </label>
                            </div>

                            <button 
                              onClick={executePolymorphicPayment}
                              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl text-xs font-black cursor-pointer flex items-center justify-center gap-1 shadow-lg shadow-blue-600/10"
                            >
                              <Play className="w-4 h-4 ml-1" />
                              <span>استدعاء ميثود الدفع الموحد pay()</span>
                            </button>
                          </div>

                          {/* Interactive Receipt */}
                          <div className="p-3 bg-slate-900 rounded-xl border border-white/5 min-h-[140px] flex flex-col justify-center">
                            {polyReceipt ? (
                              <pre className="font-mono text-[9px] text-emerald-400 leading-relaxed text-left whitespace-pre-wrap select-all">{polyReceipt}</pre>
                            ) : (
                              <div className="text-center text-slate-500 text-[10px] space-y-1">
                                <Sliders className="w-6 h-6 mx-auto text-slate-650" />
                                <p>اضغط على التشغيل لإرسال المعاملة ورصد مخرجات الميثود المتعدد الأشكال.</p>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{polyLog}</p>
                      </div>
                    )}

                    {/* 10. Abstraction Simulator */}
                    {currentTopic.id === "abstraction" && (
                      <div className="space-y-4 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          
                          {/* Abstract Class Blueprint block */}
                          <div className="md:col-span-6 p-4 bg-slate-900 rounded-xl border border-orange-500/20 text-right space-y-2">
                            <span className="text-[9px] bg-orange-500/15 text-orange-400 font-extrabold px-1.5 py-0.5 rounded border border-orange-500/10">
                              مخطط التجريد (Abstract Class)
                            </span>
                            <span className="block text-xs font-black text-white text-left font-mono">class SecurityVerifier:</span>
                            <div className="space-y-1 font-mono text-[9px] leading-relaxed text-slate-400 text-left">
                              <p className="text-blue-400">+ logAttempt(): void (مكتملة الأركان)</p>
                              <p className="text-amber-500 italic">+ abstract verify(): boolean (مجردة وفارغة)</p>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed pt-1.5 border-t border-slate-800">
                              تجريد التفاصيل يجبر المطورين على كتابة دالة التحقق verify() إجبارياً وبنفس الاسم.
                            </p>
                          </div>

                          {/* Arrow */}
                          <div className="md:col-span-1 flex items-center justify-center">
                            <ArrowRight className="w-5 h-5 text-indigo-400 rotate-180 hidden md:block" />
                            <span className="text-[10px] text-indigo-400 font-bold md:hidden">التطبيق الفعلي (Implements):</span>
                          </div>

                          {/* Concrete Subclasses implemented */}
                          <div className="md:col-span-5 space-y-2">
                            <span className="text-[10px] text-slate-400 font-extrabold block">الكلاس المنفذ حالياً (Concrete Spec):</span>
                            
                            <div className="flex bg-[#1c1c22] p-1 rounded-lg border border-white/5">
                              <button 
                                onClick={() => { setAbstractConfig("face"); setAbstrLog("بصمة وجه ثلاثية الأبعاد: التزمت بكتابة دالة verify() واستدعت ميثود السجل الأب بنجاح."); }}
                                className={`flex-1 py-1.5 rounded text-[10px] font-black cursor-pointer ${abstractConfig === "face" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"}`}
                              >
                                FaceIDSecurity
                              </button>
                              <button 
                                onClick={() => { setAbstractConfig("finger"); setAbstrLog("بصمة الإصبع الحيوية: التزمت بكتابة دالة verify() لتحديث الذاكرة والاتصال بـ RAM."); }}
                                className={`flex-1 py-1.5 rounded text-[10px] font-black cursor-pointer ${abstractConfig === "finger" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"}`}
                              >
                                FingerprintSec
                              </button>
                            </div>

                            <div className="bg-slate-950 p-2 rounded text-[9px] font-mono text-emerald-400 text-left leading-relaxed whitespace-pre">
                              {abstractConfig === "face" ? (
                                `class FaceIDSecurity extends Verifier {
  // إلزامي برمجة verify()
  verify() { return true; }
}`
                              ) : (
                                `class FingerprintSec extends Verifier {
  // إلزامي برمجة verify()
  verify() { return true; }
}`
                              )}
                            </div>
                          </div>

                        </div>
                        <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded border border-white/5 leading-relaxed text-right">{abstrLog}</p>
                      </div>
                    )}

                    {/* 11. Dart Basics (Divide and Conquer) */}
                    {currentTopic.id === "dart-basics" && (
                      <div className="space-y-4 text-right">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-lg">محاكي ترابط الدوال واستراتيجية فرّق تسد</span>
                          <span className="text-xs text-slate-400 font-semibold">تغيير المتغيرات ومتابعة التشغيل المنهجي</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3 bg-slate-900/40 p-4 rounded-xl border border-white/5">
                            <div>
                              <label className="block text-xs font-bold text-slate-300 mb-1">البريد الإلكتروني للعميل validateClientInput:</label>
                              <input 
                                type="text"
                                value={dartEmail}
                                onChange={(e) => setDartEmail(e.target.value)}
                                className="w-full bg-slate-950 p-2 text-xs rounded border border-white/10 text-left font-mono text-white focus:outline-none focus:border-blue-500"
                                placeholder="name@domain.com"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-300 mb-0.5">القيمة المالية الأساسية rawAmount:</label>
                              <div className="flex items-center gap-2">
                                <input 
                                  type="number"
                                  value={dartAmount}
                                  onChange={(e) => setDartAmount(Number(e.target.value))}
                                  className="w-full bg-slate-950 p-2 text-xs rounded border border-white/10 text-left font-mono text-white focus:outline-none focus:border-blue-500"
                                />
                                <span className="text-xs text-slate-400 font-bold">ريال</span>
                              </div>
                            </div>

                            <button
                              onClick={runDartBasicsSimulation}
                              disabled={isDartBasicsRunning}
                              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer transition flex items-center justify-center gap-2 ${
                                isDartBasicsRunning 
                                  ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                                  : "bg-gradient-to-l from-sky-600 to-blue-600 hover:brightness-110 text-white shadow-lg shadow-sky-600/15"
                              }`}
                            >
                              <Play className="w-3.5 h-3.5" />
                              <span>{isDartBasicsRunning ? "جاري تشغيل المعالجة البروسيجرالية..." : "تشغيل ترابط الدوال واستدعاء main()"}</span>
                            </button>
                          </div>

                          {/* Graphical flow cards representing Dart procedures */}
                          <div className="space-y-2.5 flex flex-col justify-center">
                            <div className={`p-2.5 rounded-xl border transition duration-300 ${
                              dartBasicsActiveStep === 1 
                                ? "bg-blue-600/20 border-blue-500 text-white shadow" 
                                : "bg-slate-900/60 border-white/5 text-slate-400"
                            }`}>
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-mono font-bold">1. validateClientInput()</span>
                                <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded font-mono">Procedure</span>
                              </div>
                              <p className="text-[10px] mt-1">تتحقق من صحة بريد المدخل وموجبية المبلغ تلافياً للأخطاء الهيكلية.</p>
                            </div>

                            <div className={`p-2.5 rounded-xl border transition duration-300 ${
                              dartBasicsActiveStep === 2 
                                ? "bg-amber-600/20 border-amber-500 text-white shadow" 
                                : "bg-slate-900/60 border-white/5 text-slate-400"
                            }`}>
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-mono font-bold">2. calculateTax(0.15)</span>
                                <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded font-mono">Pure Function</span>
                              </div>
                              <p className="text-[10px] mt-1">تحسب بالتحديد والضبط الضريبة المضافة وتجبر المخرجات على الثبات.</p>
                            </div>

                            <div className={`p-2.5 rounded-xl border transition duration-300 ${
                              dartBasicsActiveStep === 3 
                                ? "bg-emerald-600/20 border-emerald-500 text-white shadow" 
                                : "bg-slate-900/60 border-white/5 text-slate-400"
                            }`}>
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-mono font-bold">3. processCheckoutProcedure()</span>
                                <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded font-mono">Coordinator</span>
                              </div>
                              <p className="text-[10px] mt-1">المحور الحاكم لربط كافة الاستدعاءات وعرض الفاتورة الصافية مخرجياً.</p>
                            </div>
                          </div>
                        </div>

                        {/* Simulator terminal log */}
                        <div className="bg-slate-950 p-3 rounded-lg border border-white/5 font-mono text-[10px] leading-relaxed text-slate-300 space-y-1">
                          <span className="block text-slate-500 font-bold border-b border-white/5 pb-1">شاشة مخرجات الـ Terminal (Dart SDK v3.x):</span>
                          <div className="max-h-[80px] overflow-y-auto space-y-1 pr-1 text-left" dir="ltr">
                            {dartBasicsLog.map((log, i) => (
                              <div key={i} className="whitespace-pre-wrap">{log}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 12. Dart OOP & Mixins */}
                    {currentTopic.id === "dart-oop-pro" && (
                      <div className="space-y-4 text-right">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-lg">التجميع الهيكلي والتكوين المرن (Dart Mixins)</span>
                          <span className="text-xs text-slate-400 font-semibold">تعدد الخصلات وتفادي تكرار الأكواد</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3 bg-slate-900/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
                            <div>
                              <span className="block text-xs font-bold text-slate-300 mb-2">1. اختر الخلطة البرمجية (with Mixin) المراد دمجها:</span>
                              <div className="grid grid-cols-3 gap-2">
                                <button
                                  onClick={() => setSelectedMixin("whatsapp")}
                                  className={`p-2 rounded-lg text-[10px] font-bold border cursor-pointer transition ${
                                    selectedMixin === "whatsapp" 
                                      ? "bg-slate-800 text-emerald-400 border-emerald-500/30" 
                                      : "bg-slate-950 text-slate-400 border-white/5 hover:text-slate-200"
                                  }`}
                                >
                                  WhatsappNotifier
                                </button>
                                <button
                                  onClick={() => setSelectedMixin("email")}
                                  className={`p-2 rounded-lg text-[10px] font-bold border cursor-pointer transition ${
                                    selectedMixin === "email" 
                                      ? "bg-slate-800 text-sky-400 border-sky-500/30" 
                                      : "bg-slate-950 text-slate-400 border-white/5 hover:text-slate-200"
                                  }`}
                                >
                                  EmailInvoice
                                </button>
                                <button
                                  onClick={() => setSelectedMixin("telegram")}
                                  className={`p-2 rounded-lg text-[10px] font-bold border cursor-pointer transition ${
                                    selectedMixin === "telegram" 
                                      ? "bg-slate-800 text-amber-400 border-amber-500/30" 
                                      : "bg-slate-950 text-slate-400 border-white/5 hover:text-slate-200"
                                  }`}
                                >
                                  TelegramAdmin
                                </button>
                              </div>
                            </div>

                            <button
                              onClick={runDartOopSimulation}
                              className="w-full py-2.5 px-4 text-center rounded-xl text-xs font-bold cursor-pointer transition bg-gradient-to-l from-indigo-600 to-blue-600 hover:brightness-110 text-white shadow-lg shadow-indigo-600/15"
                            >
                              🚀 استدعاء المترجم وتشييد نموذج الـ Mixin
                            </button>
                          </div>

                          {/* Graphical Diagram */}
                          <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center space-y-4">
                            <span className="text-[10px] font-bold text-slate-500">مخطط الكومة والوراثة المستحدث:</span>
                            <div className="flex flex-col items-center gap-2 w-full text-center">
                              <div className="w-4/5 py-1.5 px-3 bg-slate-900 border border-white/10 rounded-lg text-[10px] font-mono text-slate-300">
                                class GatewayPayment [Abstract]
                              </div>
                              <div className="w-1.5 h-3 bg-blue-500/40" />
                              <div className="w-11/12 p-3 bg-blue-950/40 border border-blue-500/30 rounded-xl relative">
                                <span className="absolute top-1 right-2 text-[8px] text-blue-400 font-bold">الكائن المتشكل</span>
                                <div className="text-xs font-mono font-bold text-white mb-1">class HyperPayService</div>
                                <div className="text-[9px] text-slate-400 font-semibold mb-2">يمتلك سمات الخصوصية والكبسلة</div>
                                
                                <div className="flex items-center justify-center gap-2">
                                  <span className="text-[8px] text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded font-mono">with {selectedMixin === "whatsapp" ? "WhatsappNotifier" : selectedMixin === "email" ? "EmailInvoiceNotifier" : "TelegramAdminNotifier"}</span>
                                  <span className="text-[8px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">Mixin</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Interactive output box */}
                        <div className="bg-slate-950 p-3 rounded-lg border border-white/5 font-mono text-[10px] leading-relaxed text-slate-300 space-y-1">
                          <span className="block text-slate-500 font-bold border-b border-white/5 pb-1">مخرجات تنفيذ ميثود executeTransfer() الفعلي:</span>
                          <pre className="whitespace-pre-wrap text-left text-indigo-300 max-h-[105px] overflow-y-auto" dir="ltr">
                            {dartOopLog}
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* 13. Flutter Widget Tree */}
                    {currentTopic.id === "flutter-tree" && (
                      <div className="space-y-4 text-right">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-lg">منشئ شجرة المكونات والـ Widget Tree الرسومي</span>
                          <span className="text-xs text-slate-400 font-semibold">تعديل شجرة الواجهة وملاحظة المعاينة الفورية</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          {/* Left: Options & Controls */}
                          <div className="md:col-span-4 bg-slate-900/40 p-4 rounded-xl border border-white/5 space-y-3">
                            <span className="block text-xs font-bold text-slate-300">أضف عناصر اختيارية لشجرة Scaffold:</span>
                            
                            <div className="space-y-2">
                              <label className="flex items-center justify-between p-2 bg-slate-950 rounded border border-white/5 cursor-pointer hover:bg-slate-900 transition flex-row">
                                <input 
                                  type="checkbox" 
                                  checked={hasDrawer} 
                                  onChange={(e) => setHasDrawer(e.target.checked)}
                                  className="rounded border-white/10 accent-blue-600 bg-slate-900 mr-2"
                                />
                                <span className="text-xs font-semibold text-slate-300">أضف القائمة الجانبية (Drawer Widget)</span>
                              </label>

                              <label className="flex items-center justify-between p-2 bg-slate-950 rounded border border-white/5 cursor-pointer hover:bg-slate-900 transition flex-row">
                                <input 
                                  type="checkbox" 
                                  checked={hasBottomNav} 
                                  onChange={(e) => setHasBottomNav(e.target.checked)}
                                  className="rounded border-white/10 accent-blue-600 bg-slate-900 mr-2"
                                />
                                <span className="text-xs font-semibold text-slate-300 text-right pr-2">شريط تنقل سفلي (BottomNav)</span>
                              </label>

                              <label className="flex items-center justify-between p-2 bg-slate-950 rounded border border-white/5 cursor-pointer hover:bg-slate-900 transition flex-row">
                                <input 
                                  type="checkbox" 
                                  checked={hasFab} 
                                  onChange={(e) => setHasFab(e.target.checked)}
                                  className="rounded border-white/10 accent-blue-600 bg-slate-900 mr-2"
                                />
                                <span className="text-xs font-semibold text-slate-300 text-right pr-2">زر عائم (FloatingActionButton)</span>
                              </label>
                            </div>

                            <p className="text-[10px] text-slate-400 leading-relaxed bg-slate-950/60 p-2.5 rounded border border-white/5">
                              ملاحظة: إضافة الميزات تعيد صياغة الشجرة فوراً بالذاكرة ويترجمها محرك الهواتف لرسم سائل للواجهة.
                            </p>
                          </div>

                          {/* Middle: Schematic representation of the widget tree */}
                          <div className="md:col-span-4 bg-slate-950/60 p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center space-y-2 min-h-[220px]">
                            <span className="text-[10px] font-bold text-slate-500">مخطط الشجرة الهرمية النشط (Widget Tree):</span>
                            
                            <div className="w-full text-center space-y-1 text-[9px] font-mono select-none">
                              <div className="py-1 bg-slate-900 border border-white/10 rounded">MaterialApp</div>
                              <div className="w-px h-2 bg-slate-700 mx-auto" />
                              <div className="py-1 bg-slate-800 border border-white/15 rounded text-white font-bold">Scaffold</div>
                              
                              <div className="flex gap-1 justify-center relative pt-2">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-2 border-t border-slate-700" />
                                
                                <div className="flex-1 py-1 bg-blue-900/40 border border-blue-500/20 rounded truncate text-blue-300">AppBar</div>
                                
                                {hasDrawer && (
                                  <div className="flex-1 py-1 bg-indigo-900/40 border border-indigo-500/30 rounded truncate text-indigo-300">Drawer</div>
                                )}
                                
                                <div className="flex-1 py-1 bg-emerald-900/40 border border-emerald-500/20 rounded truncate text-emerald-300">Body (Column)</div>
                              </div>

                              {(hasBottomNav || hasFab) && (
                                <div className="flex gap-1 justify-center relative pt-2">
                                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/5 h-2 border-t border-slate-700" />
                                  {hasFab && (
                                    <div className="flex-1 py-1 bg-amber-900/40 border border-amber-500/30 rounded truncate text-amber-300">FAB</div>
                                  )}
                                  {hasBottomNav && (
                                    <div className="flex-1 py-1 bg-red-900/45 border border-red-500/20 rounded truncate text-red-300">BottomNav</div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Right: Immersive mobile app mockup preview */}
                          <div className="md:col-span-4 flex justify-center">
                            <div className="w-48 h-64 bg-slate-900 border-4 border-slate-750 rounded-2xl relative shadow-xl overflow-hidden flex flex-col justify-between">
                              {/* Device top status bar */}
                              <div className="h-5 bg-slate-950 px-3 flex items-center justify-between text-[8px] text-slate-500 font-mono">
                                <span>3:05 PM</span>
                                <div className="w-2.5 h-1.5 bg-slate-650 rounded-sm" />
                              </div>

                              {/* Virtual Scaffold Screen */}
                              <div className="flex-1 flex flex-col relative bg-slate-950">
                                
                                {/* Simulated Widget: AppBar */}
                                <div className="h-8 bg-blue-600 flex items-center justify-between px-2 text-[10px] text-white font-bold select-none">
                                  <div className="flex items-center gap-1">
                                    {hasDrawer ? <Menu className="w-3 h-3 text-white mr-1" /> : <div className="w-3" />}
                                    <span>تعليم فلوتر</span>
                                  </div>
                                  <Search className="w-2.5 h-2.5 text-white/80" />
                                </div>

                                {/* Drawer Simulated Side Sheet */}
                                {hasDrawer && (
                                  <div className="absolute top-8 left-0 bottom-0 w-2/3 bg-slate-900 border-r border-white/10 z-20 shadow flex flex-col p-2 text-right">
                                    <span className="text-[9px] font-black text-white border-b border-white/5 pb-1">القائمة الفرعية:</span>
                                    <span className="text-[8px] text-slate-450 mt-2">📊 لوحة تتبع الدروس</span>
                                    <span className="text-[8px] text-slate-450 mt-1">🔧 إستراتيجية فرق تسد</span>
                                  </div>
                                )}

                                {/* Simulated Body Content */}
                                <div className="flex-1 p-2 flex flex-col justify-start space-y-1.5 text-right overflow-hidden select-none font-sans">
                                  <div className="p-1 px-1.5 bg-slate-900/80 rounded border border-white/5">
                                    <span className="block text-[8px] font-black text-sky-450">Body column:</span>
                                    <span className="text-[7px] text-slate-400 leading-tight block mt-0.5 font-medium">مرحبا بك في واجهة فلوتر المعمارية المستقرة.</span>
                                  </div>
                                  <div className="h-8 rounded bg-[#1c1c22] border border-white/5 flex items-center justify-center text-[8px] text-slate-500 font-bold">
                                    ويدجت الكود
                                  </div>
                                </div>

                                {/* Floating Action Button simulated overlay */}
                                {hasFab && (
                                  <div className="absolute bottom-2 left-2 w-7 h-7 bg-amber-500 rounded-full shadow-lg flex items-center justify-center text-slate-950 hover:brightness-110 cursor-pointer z-10 font-bold">
                                    +
                                  </div>
                                )}

                                {/* Simulated Bottom Navigation Bar */}
                                {hasBottomNav && (
                                  <div className="h-7 bg-[#121215] border-t border-white/5 flex items-center justify-around text-[7px] text-slate-450 py-1 font-semibold">
                                    <div className="flex flex-col items-center text-blue-450">
                                      <Menu className="w-2.5 h-2.5" />
                                      <span>الرئيسية</span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                      <BookOpen className="w-2.5 h-2.5" />
                                      <span>الدروس</span>
                                    </div>
                                  </div>
                                )}

                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 14. Flutter State management & Counter */}
                    {currentTopic.id === "flutter-state-pro" && (
                      <div className="space-y-4 text-right">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-lg">بيان تحديث الحالة اللحظي (setState Live Visualization)</span>
                          <span className="text-xs text-slate-400 font-semibold">تأثير setState على كفاءة إعادة رسم البيكسلات</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          {/* Controller clicker */}
                          <div className="md:col-span-5 bg-slate-900/40 p-4 rounded-xl border border-white/5 flex flex-col justify-around min-h-[160px]">
                            <div className="text-center space-y-2">
                              <span className="block text-[10px] font-bold text-slate-450 uppercase">الحالة الفعالة بالذاكرة: _counter</span>
                              <div className="text-4xl font-black text-blue-500 tracking-tight font-mono">{flutterCounter}</div>
                            </div>

                            <button
                              onClick={simulateSetStateRebuild}
                              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer transition flex items-center justify-center gap-1.5 ${
                                isRebuildingNode 
                                  ? "bg-slate-800 text-slate-400 cursor-not-allowed" 
                                  : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/15"
                              }`}
                            >
                              <Activity className={`w-4 h-4 ${isRebuildingNode ? "animate-spin" : "animate-pulse"}`} />
                              <span>استدعاء setState() وبث التبديل</span>
                            </button>
                          </div>

                          {/* Graphical Element tree showing rebuild highlight */}
                          <div className="md:col-span-7 bg-slate-950 p-4 rounded-xl border border-white/5 space-y-3">
                            <span className="block text-[10px] text-slate-500 text-center font-bold">الهيكل التنظيمي للرسم (Memory Element Tree):</span>
                            
                            <div className="flex flex-col items-center gap-1.5">
                              {/* Node 1 */}
                              <div className="w-1/2 py-2 text-center rounded border bg-slate-900 border-white/5 text-[9px] text-slate-500 font-mono">
                                MaterialApp [Static]
                              </div>
                              <div className="w-px h-2 bg-slate-800" />
                              
                              {/* Node 2 */}
                              <div className="w-3/5 py-2 text-center rounded border bg-slate-900 border-white/5 text-[9px] text-slate-500 font-mono">
                                Scaffold [Static]
                              </div>
                              <div className="w-px h-2 bg-slate-800" />

                              {/* Interactive Rebuilding Node */}
                              <div className={`w-3/4 p-2 text-center rounded-xl border transition-all duration-300 font-mono ${
                                isRebuildingNode 
                                  ? "bg-emerald-600/20 border-emerald-500 text-emerald-400 font-bold scale-[1.02]" 
                                  : "bg-slate-900 border-white/5 text-slate-450"
                              }`}>
                                <div className="flex items-center justify-center gap-1 text-[9px] font-bold">
                                  <span>StatefulWidget State (_counter)</span>
                                  {isRebuildingNode && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                                </div>
                                <div className={`text-[8px] mt-0.5 ${isRebuildingNode ? "text-emerald-350" : "text-slate-450"}`}>
                                  {isRebuildingNode ? "⚡ [REBUILD TRIGGERED] جاري إعادة رسم الأبناء فقط" : "مستعد"}
                                </div>
                              </div>
                              <div className="w-px h-2 bg-slate-800" />

                              {/* Target Node */}
                              <div className={`w-1/2 py-1.5 text-center text-[9px] font-mono rounded transition-all duration-300 ${
                                isRebuildingNode 
                                  ? "bg-slate-800 text-sky-400 border border-sky-400/40 scale-105" 
                                  : "bg-slate-900/60 border border-white/5 text-slate-500"
                              }`}>
                                TextWidget [refreshed]
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Informative log */}
                        <div className="bg-slate-950 p-3 rounded-lg border border-white/5 font-mono text-[10px] leading-relaxed text-slate-350 text-right">
                          <span className="block text-slate-500 font-bold border-b border-white/5 pb-1">سجل التتبع والمراقبة:</span>
                          <p className="mt-1 leading-relaxed text-slate-300">{flutterStateLog}</p>
                        </div>
                      </div>
                    )}

                    {/* 15. Flutter Divide & Conquer Architecture */}
                    {currentTopic.id === "flutter-divide-conquer" && (
                      <div className="space-y-4 text-right">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-lg">تصميم 'فرق تسد' للطبقات (Clean Architecture Tracker)</span>
                          <span className="text-xs text-slate-400 font-semibold">عزل وتمرير المهام عبر النماذج المستقلة</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                          {/* Controller panel */}
                          <div className="md:col-span-5 bg-slate-900/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
                            <div className="space-y-2">
                              <span className="block text-xs font-bold text-slate-300">أضف ودشن الاتصال متعدد الطبقات:</span>
                              <p className="text-[10px] text-slate-400 leading-relaxed">
                                تتبع كيف يتم عزل المهام وتفويضها بنظام مستقل تماما بدءا من ضغط المستخدم إلى الاتصال بالخوادم وعرض البيانات.
                              </p>
                            </div>

                            <button
                              onClick={runLayeredArchitectureSimulation}
                              disabled={activeLayerStep !== "idle"}
                              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer transition flex items-center justify-center gap-1.5 ${
                                activeLayerStep !== "idle" 
                                  ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                                  : "bg-gradient-to-l from-indigo-600 to-sky-600 hover:brightness-110 text-white shadow-lg shadow-indigo-600/15"
                              }`}
                            >
                              <Play className="w-3.5 h-3.5" />
                              <span>تتبع دفق الطلبات والترابط</span>
                            </button>
                          </div>

                          {/* Level boxes tracking diagram */}
                          <div className="md:col-span-7 space-y-2">
                            <div className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-between text-xs ${
                              activeLayerStep === "ui" || activeLayerStep === "success"
                                ? "bg-blue-600/20 border-blue-500 text-white font-bold scale-[1.01]" 
                                : "bg-slate-950/65 border-white/5 text-slate-450"
                            }`}>
                              <span className="font-mono">Layer 1: Presenter (ListView.builder)</span>
                              <span className="text-[10px] text-blue-400">واجهة العرض</span>
                            </div>

                            <div className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-between text-xs ${
                              activeLayerStep === "repo" || activeLayerStep === "success"
                                ? "bg-indigo-600/20 border-indigo-500 text-white font-bold scale-[1.01]" 
                                : "bg-slate-950/65 border-white/5 text-slate-450"
                            }`}>
                              <span className="font-mono">Layer 2: ProductRepository</span>
                              <span className="text-[10px] text-indigo-400">مستودع الموديولات</span>
                            </div>

                            <div className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-between text-xs ${
                              activeLayerStep === "model" || activeLayerStep === "success"
                                ? "bg-amber-600/20 border-amber-500 text-white font-bold scale-[1.01]" 
                                : "bg-slate-950/65 border-white/5 text-slate-450"
                            }`}>
                              <span className="font-mono">Layer 3: Product Model Parsing</span>
                              <span className="text-[10px] text-amber-400">صياغة الحقول وهيكلة الكينونة</span>
                            </div>

                            <div className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-between text-xs ${
                              activeLayerStep === "api" || activeLayerStep === "success"
                                ? "bg-emerald-600/20 border-emerald-500 text-white font-bold scale-[1.01]" 
                                : "bg-slate-950/65 border-white/5 text-slate-450"
                            }`}>
                              <span className="font-mono">Layer 4: HTTPS External JSON API</span>
                              <span className="text-[10px] text-emerald-400">خوادم الشبكة السحابية</span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive terminal readout for current step */}
                        <div className="bg-slate-950 p-3 rounded-lg border border-white/5 font-mono text-[10px] leading-relaxed text-slate-350 text-right">
                          <span className="block text-slate-500 font-bold border-b border-white/5 pb-1">تقرير تفكيك وتمرير الطلب:</span>
                          <p className="mt-1 text-slate-300 leading-relaxed">{architectLog}</p>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                {/* Theoretical breakdown & Industry standards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Practical & Industry usage */}
                  <div className="p-5 bg-blue-500/5 rounded-2xl border border-blue-500/10 space-y-1.5">
                    <h3 className="text-xs md:text-sm font-black text-blue-400 flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                      أين وكيف يستخدم في كبرى شركات التقنية والسوق؟
                    </h3>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed text-right font-medium">
                      {currentTopic.practicalUse}
                    </p>
                  </div>

                  {/* Why do we use it */}
                  <div className="p-5 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 space-y-1.5">
                    <h3 className="text-xs md:text-sm font-black text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      لماذا نستخدمه تحديداً؟ (الفوائد وعمر النظام)
                    </h3>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed text-right font-medium">
                      {currentTopic.whyUseIt}
                    </p>
                  </div>

                </div>

                {/* Deep engineering analysis & inner mechanics */}
                <div className="p-5 bg-slate-900/50 rounded-2xl border border-white/5 space-y-2">
                  <h3 className="text-xs md:text-sm font-bold text-white flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-blue-400" />
                    كيف تتدفق البيانات وتجري العمليات داخلياً؟ (سلوك الآلة):
                  </h3>
                  <div className="text-slate-300 text-xs md:text-sm leading-relaxed whitespace-pre-wrap bg-slate-950/70 p-4 rounded-xl font-normal border border-white/5 leading-relaxed">
                    {currentTopic.howItWorks}
                  </div>
                </div>

                {/* When to use guidelines comparison */}
                <div className="p-5 bg-amber-500/5 rounded-2xl border border-amber-500/10 space-y-1.5">
                  <h3 className="text-xs md:text-sm font-black text-amber-400 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-400" />
                    متى يتم اختيار هذا المفهوم تحديداً؟ والفرق عن البدائل ومكافحة التشتت:
                  </h3>
                  <p className="text-slate-300 text-xs md:text-sm leading-relaxed text-right font-medium">
                    {currentTopic.whenToUse}
                  </p>
                </div>

                {/* TypeScript Copyable Production-Grade Sandbox Code */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-300 flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-blue-400" />
                      شفرة برمجية كاملة وحصينة قابلة للتجربة والتطبيق المباشر (TypeScript):
                    </span>
                    
                    <button
                      onClick={() => copyToClipboard(currentTopic.id, currentTopic.code)}
                      className="inline-flex items-center gap-1.5 text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg hover:text-white transition cursor-pointer border border-white/5"
                    >
                      {copiedCodeId === currentTopic.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>تم النسخ بنجاح!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ الكود الكامل</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-slate-800">
                    <pre className="bg-slate-950 text-emerald-400 p-4 font-mono text-xs text-left overflow-x-auto leading-relaxed select-all" dir="ltr">{currentTopic.code}</pre>
                  </div>
                </div>

              </motion.div>
            ) : (
              <div className="text-center py-12 text-slate-500 text-xs">
                الرجاء اختيار أحد المفاهيم من اللوحة الجانبية لبدء فك شفرتها.
              </div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
