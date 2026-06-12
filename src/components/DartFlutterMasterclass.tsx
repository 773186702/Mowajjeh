import React, { useState, useEffect, useRef } from "react";
import { 
  BookOpen, 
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
  Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ConceptStep {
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

const DART_FLUTTER_CURRICULUM: ConceptStep[] = [
  {
    id: 1,
    title: "1. أساسيات لغة Dart وجريان المنطق",
    subtitle: "المرحلة التأسيسية: المتغيرات، الأنواع الصارمة، والدوال المعزولة",
    marketDemand: "التحقق من فهم معايير تهيئة الذاكرة وحساب الأنماط (Null-Safety) في المقابلات التقنية لشركات الاتصالات والحلول البرمجية.",
    theory: "تتميز لغة Dart بكونها لغة كتابة صارمة (Strongly-typed) وتدعم ميزة السلامة من القيم الفارغة الـ Null Safety بشكل افتراضي. فهم طريقة تعيين المتغيرات باستخدام final و const وحصانة الدوال يجعل كودك محمياً وسرييعاً جداً في معالجة البيانات قبل الانتقال للواجهات.",
    codeSnippet: `void main() {
  // تعريف متغير آمن لا يقبل قيمة فارغة
  final String developerName = "ليث";
  
  // متغير يقبل القيمة الفارغة عبر الرمز (?)
  int? dailyTasksCount;
  
  print("المهندس: $developerName");
  
  if (dailyTasksCount == null) {
    print("لا توجد مهام نشطة حالياً. تم تعيين 5 مهام افتراضية.");
    dailyTasksCount = 5;
  }
  
  // دالة مجهولة لمعالجة البيانات (فرق تسد)
  final double totalHours = calculateHours(dailyTasksCount);
  print("إجمالي ساعات التطوير المتوقعة: $totalHours ساعة.");
}

double calculateHours(int tasks) {
  const double baseHoursPerTask = 2.5;
  return tasks * baseHoursPerTask;
}`,
    quizQuestion: "ما هو الفارق الجوهري بين final و const في لغة Dart؟",
    quizOptions: [
      "المتغير final يتم حساب قيمته أثناء التشغيل (Runtime)، بينما const يتم حسابها أثناء الترجمة (Compile-time).",
      "المتغير const يمكن تعديل قيمته لاحقاً، بينما final ثابت تماماً.",
      "لا يوجد أي فرق بينهما وهما مجرد كلمتين لنفس الوظيفة تماماً.",
      "المتغير final يستخدم للكائنات المتداخلة فقط بينما const للمتغيرات البدائية."
    ],
    correctOptionIndex: 0,
    quizExplanation: "صحيح! الكلمة المفتاحية const تشير إلى ثوابت زمن الترجمة (Compile-time constants) مما يعني أنها تحجز مساحة الذاكرة الثابتة مسبقاً قبل تشغيل التطبيق لرفع كفاءة المعالجة، بينما final تحدد قيمة ثابتة لا تتغير ولكن يُحتسب منطقها عند وصول البرنامج للسطر المعني (Runtime).",
    practicalProject: {
      title: "آلة معالجة الفواتير وحساب الضرائب (Console App)",
      requirement: "اكتب كود Dart يقوم بتأسيس مصفوفة فواتير مع التحقق من سلامة الأرقام من القيم الفارغة، واحتسب إجمالي الفاتورة بعد تطبيق نسبة ضريبة 15%.",
      starterCode: `void main() {
  List<double?> rawPrices = [120.0, null, 340.5, 95.0, null];
  double taxRate = 0.15;
  
  // فكك المشكلة واكتب منطق فلترة الأسعار الصالحة وحساب الضرائب هنا
}`
    }
  },
  {
    id: 2,
    title: "2. البرمجة كائنية التوجه والخلائط (OOP & Mixins)",
    subtitle: "تنظيم الهيكل الكود الكلاسات الحصينة وتعدد الأشكال الاستثنائي",
    marketDemand: "الركيزة الأساسية لتمرير البيانات وبناء موديلات الـ OOP ومصادقة مستخدمي تطبيقات التوصيل والمتاجر.",
    theory: "بدلاً من كتابة كود عشوائي مبعثر، نتعلم تجميع الخواص والوظائف داخل فئات كائنية (Classes). كما توفر Dart ميزة خرافية متميزة وهي الـ Mixins (الخلائط) عبر الكلمة المفتاحية (with) لتمكين دمج وتوارث السلوكيات والوظائف عبر فئات منفصلة دون التسبب في مشكلة التوارث المتعدد المعقدة.",
    codeSnippet: `// كلاس أساسي مجرد
abstract class AppUser {
  String id;
  String email;
  AppUser(this.id, this.email);
  
  void showDetails();
}

// دمج السلوك الاختياري عبر Mixin
mixin LoggerMixin {
  void logAction(String action) {
    print("[سجل العمليات] \${DateTime.now()}: تم تنفيذ ($action)");
  }
}

// كلاس يرث ويمزج السلوكيات
class PremiumDeveloper extends AppUser with LoggerMixin {
  String specialSkill;
  
  PremiumDeveloper(String id, String email, this.specialSkill) : super(id, email);
  
  @override
  void showDetails() {
    print("العضوية الممتازة | البريد: $email \nالمهارة: $specialSkill");
    logAction("عرض تفاصيل المبرمج الممتاز");
  }
}

void main() {
  final dev = PremiumDeveloper("u-701", "laith@mowajjeh.com", "Flutter Widget Master");
  dev.showDetails();
}`,
    quizQuestion: "كيف تساعدنا الـ Mixins (with) في Dart في تجاوز عقبات الوراثة الأحادية؟",
    quizOptions: [
      "تتيح استخدام ملفات قواعد البيانات دون الحاجة لكلاسات إطلاقاً.",
      "تسمح للفئة باستعارة وإعادة استخدام دوال وهياكل من كلاسات وخلائط أخرى دون ترابط وراثة عمودي صارم.",
      "تقوم بتحويل الكود البرمجي تلقائياً إلى لغة جافا سكريبت لتشغيله على الويب.",
      "تقوم بحذف الكلاس الأصلي وترتيب العناصر في شجرة عشوائية."
    ],
    correctOptionIndex: 1,
    quizExplanation: "ممتاز! وبذلك نستطيع تغليف سلوكيات مرغوبة (كالتسجيل Logger، أو الاتصال بالشبكة NetworkService) وصبّها داخل الكلاسات التي تحتاجها فقط دون كسر سلسلة التوارث الرأسي الصارمة.",
    practicalProject: {
      title: "نظام التحقق من مستخدمي واجهة الفلاتر",
      requirement: "صمم نظام حماية مستخدم يحوي كلاس أساسي User ومزود السلوك LoggerMixin للتحقق وتخزين حركات الدخول.",
      starterCode: `mixin Validator {
  bool isValidEmail(String email) => email.contains('@');
}

// ابن الكلاس واستورد الخلائط البرمجية لتنفيذ المصادقة...`
    }
  },
  {
    id: 3,
    title: "3. شجرة الودجات وبناء الواجهات (Flutter Widget Tree)",
    subtitle: "تفكيك المنطق البصري: Stateless vs Stateful وهندسة التجاوب",
    marketDemand: "القدرة والمهارة على رسم وتفريع واجهات التطبيقات المعقدة بالكامل، وعزل المكونات (UI Componentization) لسهولة صيانتها وحقنها بالبيانات.",
    theory: "في Flutter، كل شيء عبارة عن Widget! تنقسم الودجات إلى Stateless (ثابتة بدون حالة متغيرة) و Stateful (ديناميكية تتغير صفاتها وتحديثاتها). تتكامل هذه العناصر في هيكلية 'شجرة الودجات' (Widget Tree). فهم التجميع والترتيب والتبطين باستخدام Row و Column و Stack يمنحك السيطرة الكاملة على التصميم ليتماشى مع مقاييس الهواتف.",
    codeSnippet: `import 'package:flutter/material.dart';

void main() => runApp(const MyMowajjehApp());

class MyMowajjehApp extends StatelessWidget {
  const MyMowajjehApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('مُوجِّه Dart & Flutter')),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.rocket_launch, size: 60, color: Colors.blue),
              const SizedBox(height: 15),
              const Text('شجرة الودجات تترابط بذكاء لمنع التشتت الفني'),
            ],
          ),
        ),
      ),
    );
  }
}`,
    quizQuestion: "ما هي الحالات التي يفضل فيها عزل كود الودجة الفرعية في كلاس كائن مستقل يرث StatelessWidget؟",
    quizOptions: [
      "لتجنب استدعاء دالة build بأكملها لكل الكود الرئيسي وتحسين كفاءة استهلاك الذاكرة (Memory profiling).",
      "لا توجد فائدة سوى زيادة عدد أسطر الملفات البرمجية.",
      "لحماية البرنامج من هجمات الاختراق وحقن قواعد البيانات بشكل تلقائي.",
      "عندما نريد تغيير واجهة الهاتف بالكامل إلى صفحات الويب."
    ],
    correctOptionIndex: 0,
    quizExplanation: "صحيح بنسبة 100%! تقسيم الواجهة الكبيرة إلى ودجات صغيرة مفرزة يقلل حجم شجرة الودجات التي يتم إعادة بنائها (Rebuilt) عند تحديث جزء بسيط، مما يجعل التطبيق فائق المرونة والسرعة في بيئات التشغيل.",
    practicalProject: {
      title: "بناء واجهة لوحة تحكم مهام متطورة متجاوبة",
      requirement: "صمم شجرة ودجات وهمية تحوي حاوية علوية لتعقب الساعات وحاوية سفلي لمهام لغة Dart.",
      starterCode: `// اكتب تركيب شجرة الودجات باستخدام Row و Column وبطاقات تفاعلية متجاوبة...`
    }
  },
  {
    id: 4,
    title: "4. إدارة الحالة الحيوية (Flutter State Management)",
    subtitle: "تحديث العناصر التفاعلية بديناميكية تامة والتغلب على فوضى الـ setState",
    marketDemand: "الشركات الكبيرة الخليجية لا تعتمد setState! يطلبون بشدة خبراء إدارة الحالة بـ Provider أو Riverpod أو BLoC لضمان الحصانة وجودة الاختبارات.",
    theory: "استخدام setState بشكل عشوائي يؤدي إلى إعادة بناء كامل الشاشة وإبطاء الأداء وتداخل المنطق البرمجي مع منطق العرض. لإدارة الحالة باحترافية، نقم بفصل منطق الأعمال (Business Logic) في كلاسات Provider أو مغيرات الحالة وإشعار المستمعين بتغيير الحالة لإعادة رسم الأجزاء المتأثرة للواجهة حصراً.",
    codeSnippet: `// إدارة الحالة باستخدام ChangeNotifier الصديق والأسهل للتعلم
import 'package:flutter/material.dart';

class TaskNotifier extends ChangeNotifier {
  final List<String> _tasks = ["تعلم كلاسات Dart", "فهم شجرة الودجات"];
  
  List<String> get tasks => _tasks;
  
  void addTask(String taskName) {
    if (taskName.isNotEmpty) {
      _tasks.add(taskName);
      // إشعار شجرة الودجات بإعادة رسم الودجات المستمعة فقط!
      notifyListeners();
    }
  }
}

// الاستخدام بداخل الواجهة عبر Consumer
// Consumer<TaskNotifier>(
//   builder: (context, notifier, child) => ListView.builder(...)
// )`,
    quizQuestion: "لماذا ترفض شركات التقنية والأنظمة الكبيرة الاعتماد على setState في مستويات الإنتاج الكبيرة؟",
    quizOptions: [
      "لأنها تخلط كود المعمارية العميقة بالواجهة، وتعيد بناء الشاشة بالكامل مما يرفع استهلاك الموارد وصعوبة الفحص البرمجي التلقائي (Testing).",
      "لأن setState غير مدعومة في أجهزة الآيفون الحديثة.",
      "لأنها تمنع المبرمجين من جلب الصور من السيرفرات.",
      "لأنها دالة تسبب حذف البيانات من الذاكرة العشوائية ومسح الكود فجأة."
    ],
    correctOptionIndex: 0,
    quizExplanation: "رائع! إجابة سديدة. فصل الحالة بمبدأ Separation of Concerns يمكّن من كتابة اختبارات مستقلة بدون محاكاة الشاشات (Unit Tests) ويمنع اللمس غير المقصود للشاشات الأخرى.",
    practicalProject: {
      title: "معالج تتبع العادات اليومية التفاعلي بـ Provider",
      requirement: "أنشئ كود يعبر عن ChangeNotifier لتتبع إنجاز العادات وتقديم تقرير لنسبة الإكمال.",
      starterCode: `class HabitTracker extends ChangeNotifier {
  // برمج مصفوفة العادات وحالة إنجازها وكيفية إخطار المستمعين هنا...
}`
    }
  },
  {
    id: 5,
    title: "5. جلب البيانات والمعمارية الهيكلية النظيفة",
    subtitle: "الاتصال بالـ REST APIs، تحليل بنى JSON، وبناء المستودعات الآمنة (Repository Pattern)",
    marketDemand: "المهارة التقنية الأكثر أهمية لربط أي تطبيق Flutter بخادم حقيقي، وإجراء عمليات التسجيل، والبيع، وعرض الإخطارات التفاعلية.",
    theory: "التطبيق الخارجي لا يقف بذاته؛ بل يحتاج طاقة جلب البيانات من الويب بالإنترنت وتوليد الكود المقاوم لتقطع الإرسال. نقسم الكود هنا باستخدام معمارية المستودعات (Repository Pattern): حيث يُعزل الاتصال بالسيرفر (Data Source) عن المنطق البرمجي، لنحصل على تطبيق حصين ومنظم يسهل ترقية أجزائه دون تداعي بقية الوظائف.",
    codeSnippet: `import 'dart:convert';
import 'package:http/http.dart' as http;

// موديل البيانات الكائني الآمن
class Course {
  final int id;
  final String title;
  
  Course({required this.id, required this.title});
  
  // دالة توليد كائن من ملف الـ JSON لعام 2026
  factory Course.fromJson(Map<String, dynamic> json) {
    return Course(
      id: json['id'] as int,
      title: json['title'] as String,
    );
  }
}

// مستودع البيانات المعزول (Repository) بمبدأ فرق تسد
class CourseRepository {
  Future<List<Course>> fetchCourses() async {
    final response = await http.get(Uri.parse('https://api.mowajjeh.com/courses'));
    
    if (response.statusCode == 200) {
      final List<dynamic> rawList = jsonDecode(response.body);
      return rawList.map((item) => Course.fromJson(item)).toList();
    } else {
      throw Exception('فشل جلب مسار التطوير من السيرفر المباشر.');
    }
  }
}`,
    quizQuestion: "ما هي الفائدة العملية الكبرى خلف تطبيق نمط المستودعات (Repository Pattern) في كود جلب بيانات تطبيقات الموبايل؟",
    quizOptions: [
      "تتيح تشغيل كود دارت في خلفية الهاتف حتى عند إطفاء الجهاز تماماً.",
      "فصل مصدر البيانات الخارجي عن منطق العمل، فلو أردنا استبدال السيرفر بملف كاش محلي (Hive) فلن نضطر لتعديل الواجهة أبداً.",
      "حذف السيرفر الرئيسي وإنشاء قواعد بيانات مجانية داخل الهاتف.",
      "توليد شجرة ودجات جديدة تلقائياً بدون كتابة أي سطر Flutter."
    ],
    correctOptionIndex: 1,
    quizExplanation: "أنت بطل ومهندس حقيقي! فصل المستودعات يضمن بقاء واجهات التطبيق مستقرة ومعزولة تماماً عن شكل وتفاصيل استدعاء السيرفرات مما يوفر مرونة قصوى لصناعة برمجيات جاهزة ومستقرة تجذب اهتمام المهندسين والمدراء التقنيين.",
    practicalProject: {
      title: "محاكي جلب مهام المعسكر البرمجي Dart & Flutter",
      requirement: "اكتب منطق لاستقبال واستخراج معلومات من مصفوفة JSON نصية وعرضها كبيانات كائنية بنمط آمن.",
      starterCode: `// اكتب كلاس النموذج البنيوي للمهمة CourseTask واستودع جلبها بنجاح...`
    }
  }
];

export default function DartFlutterMasterclass() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<number, boolean>>({});
  const [userSolutions, setUserSolutions] = useState<Record<number, string>>({});
  const [activeTab, setActiveTab] = useState<"theory" | "visualizer" | "quiz" | "project">("theory");
  
  // Custom states for Visual simulators
  const [dartConsoleOutput, setDartConsoleOutput] = useState<string[]>([]);
  const [isConsoleRunning, setIsConsoleRunning] = useState(false);
  const [clickedWidget, setClickedWidget] = useState<string>("App");
  const [activeCount, setActiveCount] = useState(0);
  const [rebuildBlinks, setRebuildBlinks] = useState<Record<string, boolean>>({});

  // ChatGPT State
  const [chats, setChats] = useState<any[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [loadingChat, setLoadingChat] = useState(false);
  const [sendingMsg, setSendingMsg] = useState(false);

  const consoleEndRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const stepData = DART_FLUTTER_CURRICULUM.find(s => s.id === currentStep)!;

  // Initialize teacher chat for Dart & Flutter
  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (currentChatId) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chats, currentChatId]);

  // Handle visual effects inside simulations
  const triggerRebuildBlink = (widgetName: string) => {
    setRebuildBlinks(prev => ({ ...prev, [widgetName]: true }));
    setTimeout(() => {
      setRebuildBlinks(prev => ({ ...prev, [widgetName]: false }));
    }, 450);
  };

  const fetchChats = async () => {
    try {
      setLoadingChat(true);
      const res = await fetch("/api/db/get");
      const data = await res.json();
      if (data && data.teacherChats) {
        const dfChats = data.teacherChats.filter((c: any) => c.track === "dart_flutter");
        if (dfChats.length > 0) {
          setChats(dfChats);
          setCurrentChatId(dfChats[0].id);
        } else {
          // Auto create a dedicated Dart & Flutter session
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
        body: JSON.stringify({ track: "dart_flutter" })
      });
      const data = await res.json();
      if (data && data.chat) {
        setChats(data.chats.filter((c: any) => c.track === "dart_flutter"));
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

    // Optimistically update local UI state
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
        setChats(data.chats.filter((c: any) => c.track === "dart_flutter"));
      }
    } catch (err) {
      console.error("Failed to send message to tutor:", err);
    } finally {
      setSendingMsg(false);
    }
  };

  const currentChatSession = chats.find(c => c.id === currentChatId);

  // Simulation runs
  const runDartSimulation = (stepId: number) => {
    setIsConsoleRunning(true);
    setDartConsoleOutput(["جاري الترجمة والتحقق من النحو...", "تأسيس بيئة تشغيل Dart Virtual Machine (DVM)..."]);
    
    setTimeout(() => {
      if (stepId === 1) {
        setDartConsoleOutput(prev => [
          ...prev,
          "[DVM INITIALIZED SUCCESSFULLY]",
          "المهندس: ليث",
          "لا توجد مهام نشطة حالياً. تم تعيين 5 مهام افتراضية.",
          "إجمالي ساعات التطوير المتوقعة: 12.5 ساعة.",
          "",
          "[حالة الخرج للبرنامج]: تم الانتهاء بنجاح. الكود سليم 100%!"
        ]);
      } else if (stepId === 2) {
        setDartConsoleOutput(prev => [
          ...prev,
          "[DVM INITIALIZED SUCCESSFULLY]",
          "العضوية الممتازة | البريد: laith@mowajjeh.com",
          "المهارة: Flutter Widget Master",
          "[سجل العمليات] 2026-06-12 01:40:00: تم تنفيذ (عرض تفاصيل المبرمج الممتاز)",
          "",
          "[حالة الخرج للبرنامج]: محاكاة الكبسط والتصنيف OOP ملائكية ونظيفة!"
        ]);
      } else if (stepId === 3) {
        setDartConsoleOutput(prev => [
          ...prev,
          "[FLUTTER ENGINE STARTING ON EMULATOR...]",
          "✓ Running app on 'Pixel 8 Pro' SDK 34 device",
          "✓ Hot Reload is active - Listening on port 3000",
          "✓ Painting Widget Tree in Skia/Impeller renderer...",
          "",
          "شجرة الودجات المكتوبة Stateless تترابط بأمر بناء واحد!"
        ]);
      } else if (stepId === 4) {
        setDartConsoleOutput(prev => [
          ...prev,
          "[FLUTTER ENGINE RUNNING - STATE SIMULATION]",
          "تم تأسيس ChangeNotifier المستقل.",
          "استماع المستهلك (Consumer) تفاعلي نشط.",
          "الحالة المبدئية: 2 مهام نشطة.",
          "عند النقد في المحاكي البصري، ستشاهد إشعار Listeners فوراً!"
        ]);
      } else {
        setDartConsoleOutput(prev => [
          ...prev,
          "[HTTP OUTBOUND REQUEST TARGETED]",
          "GET https://api.mowajjeh.com/courses ...",
          "← HTTP Status Code 200 (SUCCESS)",
          "← Raw JSON payload bytes parsed securely into Courses models List.",
          "Courses: [1: أساسيات Dart, 2: برمجة الخلائط و OOP...]",
          "",
          "[حالة الخرج]: تم استهلاك الـ Endpoint بالكامل بنمط سليم ومطهر!"
        ]);
      }
      setIsConsoleRunning(false);
    }, 1200);
  };

  // Automated templates for fast user prompting
  const quickPrompts = [
    { label: "شرح Mixins باللغة العربية", msg: "اشرح لي ما هي الـ Mixins في Dart بتميز كأني طفل، ومتى يفضل استخدامها مع Flutter؟" },
    { label: "كود واجهات Flutter متجاوب", msg: "اكتب لي كود شجرة ودجات متقدمة لصفحة شخصية Profile تحوي Row و Column و Stack لعام 2026." },
    { label: "معمارية معالجة الأخطاء", msg: "كيف نبرمج جلب في الهواتف بطريقة آمنة مع التعامل مع انقطاع الإنترنت بالكامل؟" }
  ];

  return (
    <div className="space-y-8 text-right" dir="rtl">
      
      {/* Visual Header Banner */}
      <div className="bg-gradient-to-r from-blue-900/50 via-indigo-950/40 to-slate-900 border border-blue-500/10 p-6 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-3 py-1 rounded-xl border border-blue-500/20 text-xs font-bold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>معسكر الاحتراف الحصري 2026</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">معسكر هندسة تطبيقات الموبايل Dart & Flutter 📱</h1>
            <p className="text-slate-400 text-xs md:text-sm mt-2 max-w-2xl leading-relaxed">
              تعلم بريادة وحصانة تامة دون قفز عشوائي. ابدأ بتعويض لغة Dart المتينة بالكامل لتبني الأساس السليم، ثم نرتقي معاً لتعلم Flutter وتشييد الودجات لتبهر شركات التوظيف.
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-3 rounded-2xl border border-slate-700 w-full md:w-auto justify-between md:justify-start">
            <span className="text-xs text-slate-400">الجهوزية والتدرج لعام 2026:</span>
            <span className="text-indigo-400 font-extrabold text-sm flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              مستمر خطوة بخطوة
            </span>
          </div>
        </div>
      </div>

      {/* Course Tracker Map - Refined, Clean, Professional UI/UX without Clutter */}
      <div className="bg-[#121215] border border-white/5 p-5 rounded-3xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4 border-b border-white/5 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white">خطوات المسار التعليمي المنهجي</h3>
            <p className="text-[11px] text-slate-400">انقر على أي مرحلة للانتقال مباشرة إلى دراسة وتجربة مفاهيمها</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="text-slate-400">المرحلة الحالية:</span>
            <span className="px-2.5 py-1 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-full font-bold">
              {currentStep} من {DART_FLUTTER_CURRICULUM.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {DART_FLUTTER_CURRICULUM.map((step) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`p-3 rounded-2xl border text-right transition cursor-pointer flex flex-col justify-between h-20 ${
                  isActive 
                    ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20" 
                    : isCompleted 
                    ? "bg-emerald-50/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400" 
                    : "bg-slate-50 border-slate-100 text-slate-600 dark:bg-slate-900/40 dark:border-white/5 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-[9px] font-mono tracking-widest uppercase opacity-75">Concept {step.id}</span>
                  {isCompleted ? (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  ) : !isActive ? (
                    <Lock className="w-3 h-3 opacity-60" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                  )}
                </div>
                <span className="text-xs font-extrabold line-clamp-1">{step.title.split(". ")[1] || step.title}</span>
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
                { id: "theory", label: "الشرح الأكاديمي", icon: BookOpen },
                { id: "visualizer", label: "محاكي شفرة Dart & Flutter", icon: Terminal },
                { id: "quiz", label: "تقييم الرسوخ", icon: HelpCircle },
                { id: "project", label: "التحدي التطبيقي", icon: Briefcase }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition cursor-pointer ${
                      isActive 
                        ? "bg-slate-800 text-white border-b-2 border-blue-500" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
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
                        <div className="text-slate-450 text-[11px] font-mono tracking-tight text-blue-400">{stepData.subtitle}</div>
                        <h2 className="text-xl md:text-2xl font-extrabold text-white mt-1">{stepData.title}</h2>
                      </div>

                      <div className="bg-blue-500/5 border border-blue-500/10 p-4 rounded-2xl flex items-start gap-3">
                        <Briefcase className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="text-xs font-bold text-blue-300">أداء وسوق العمل الخليجي والعالمي:</h4>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{stepData.marketDemand}</p>
                        </div>
                      </div>

                      <div className="prose prose-invert text-sm leading-relaxed text-slate-300 space-y-3">
                        <p>{stepData.theory}</p>
                      </div>

                      <div className="pt-4 border-t border-white/5">
                        <h4 className="text-xs font-bold text-slate-400 mb-2.5">الشفرة الأساسية المنهجية المعتمدة:</h4>
                        <div className="bg-[#09090b] border border-white/5 p-4 rounded-2xl font-mono text-xs text-slate-300 overflow-x-auto select-all relative group">
                          <span className="absolute top-2 left-2 text-[8px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded uppercase">Dart Source</span>
                          <pre className="mt-2">{stepData.codeSnippet}</pre>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* VISUALIZER TAB */}
                  {activeTab === "visualizer" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-base font-bold text-white">محاكي الكود التفاعلي لخطوة: {stepData.title}</h3>
                        <p className="text-xs text-slate-400 mt-1">تفاعل مع هذا المحاكي البصري لترى الكود يعمل وتدفق المنطق في الذاكرة.</p>
                      </div>

                      {/* Dynamic simulation based on the step */}
                      {currentStep === 1 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-blue-400 block">محاكي الذاكرة (Dart Null Safety Tracker):</span>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-950 p-3 rounded-xl border border-white/5 text-center">
                              <span className="text-[10px] text-slate-400 block uppercase">Non-Null variable: name</span>
                              <span className="text-sm font-bold text-white font-mono block mt-1">"ليث" ✅ (حماية تامة)</span>
                            </div>
                            <div className="bg-slate-950 p-3 rounded-xl border border-white/5 text-center">
                              <span className="text-[10px] text-slate-400 block">Nullable: dailyTasksCount</span>
                              <span className="text-sm font-bold text-yellow-400 font-mono block mt-1">null ⚠️ (يقبل الفراغ)</span>
                            </div>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed text-center">يقوم مترجم لغة Dart بضمان سلامة الكود من القيم الفارغة لمنع الانهيارات الشائعة (Null Pointer Exceptions)!</p>
                        </div>
                      )}

                      {currentStep === 2 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-blue-400 block">رسم مخطط الخلائط (Mixins Class Hierarchy):</span>
                          <div className="flex flex-col items-center gap-2">
                            <div className="bg-slate-800 text-blue-300 border border-blue-500/20 px-4 py-2 rounded-xl text-xs font-mono font-bold">
                              class AppUser (Abstract)
                            </div>
                            <div className="w-1 h-3 bg-slate-700" />
                            <div className="flex gap-2 items-center">
                              <div className="bg-[#121215] border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-mono">
                                with LoggerMixin  Logger
                              </div>
                              <span className="text-xs text-slate-500">+</span>
                              <div className="bg-[#121215] border border-blue-500/30 text-blue-400 px-3 py-1.5 rounded-lg text-xs font-mono">
                                extend AppUser
                              </div>
                            </div>
                            <div className="w-1 h-3 bg-slate-700" />
                            <div className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold font-mono">
                              class PremiumDeveloper
                            </div>
                          </div>
                        </div>
                      )}

                      {currentStep === 3 && (
                        <div className="bg-slate-905 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-blue-400 block">شجرة ودجات حية تفاعلية (Interactive Widget Tree Explorer):</span>
                          
                          <div className="bg-slate-950 p-4 rounded-xl border border-white/5 space-y-2.5">
                            <p className="text-[10px] text-slate-550 mr-1">انقر على المربعات لمحاكاة البناء ودراسة تداخل عناصر الدار وفلاتر:</p>
                            
                            {/* Visual Tree */}
                            <div className="flex flex-col items-center gap-1 font-mono text-[11px]">
                              {/* Root */}
                              <div 
                                onClick={() => { setClickedWidget("MyMowajjehApp"); triggerRebuildBlink("MyMowajjehApp"); }}
                                className={`px-4 py-1.5 rounded-lg cursor-pointer border transition-all ${
                                  clickedWidget === "MyMowajjehApp" ? "bg-blue-600 border-blue-400 text-white" : "bg-slate-900 text-slate-350 border-white/5 hover:bg-slate-800"
                                } ${rebuildBlinks["MyMowajjehApp"] ? "ring-2 ring-amber-400 animate-pulse" : ""}`}
                              >
                                MaterialApp
                              </div>
                              <div className="w-0.5 h-3 bg-slate-800" />
                              
                              {/* Level 2 */}
                              <div 
                                onClick={() => { setClickedWidget("Scaffold"); triggerRebuildBlink("Scaffold"); }}
                                className={`px-4 py-1.5 rounded-lg cursor-pointer border transition-all ${
                                  clickedWidget === "Scaffold" ? "bg-indigo-600 border-indigo-400 text-white" : "bg-slate-900 text-slate-350 border-white/5 hover:bg-slate-800"
                                } ${rebuildBlinks["Scaffold"] ? "ring-2 ring-amber-400 animate-pulse" : ""}`}
                              >
                                Scaffold
                              </div>
                              <div className="w-0.5 h-3 bg-slate-800" />
                              
                              {/* Level 3 */}
                              <div className="flex gap-4">
                                <div 
                                  onClick={() => { setClickedWidget("AppBar"); triggerRebuildBlink("AppBar"); }}
                                  className={`px-3 py-1 rounded-md cursor-pointer border transition-all ${
                                    clickedWidget === "AppBar" ? "bg-amber-600 border-amber-400 text-white" : "bg-slate-900 text-slate-400 border-white/5"
                                  } ${rebuildBlinks["AppBar"] ? "ring-2 ring-amber-200 animate-pulse" : ""}`}
                                >
                                  AppBar
                                </div>
                                <div 
                                  onClick={() => { setClickedWidget("Column"); triggerRebuildBlink("Column"); }}
                                  className={`px-3 py-1 rounded-md cursor-pointer border transition-all ${
                                    clickedWidget === "Column" ? "bg-emerald-600 border-emerald-400 text-white" : "bg-slate-900 text-slate-400 border-white/5"
                                  } ${rebuildBlinks["Column"] ? "ring-2 ring-amber-200 animate-pulse" : ""}`}
                                >
                                  Column
                                </div>
                              </div>
                              
                              {/* Level 4 inside Column */}
                              {clickedWidget === "Column" && (
                                <>
                                  <div className="w-0.5 h-3 bg-slate-800" />
                                  <div className="flex gap-2">
                                    <div className="bg-slate-800 px-2 py-0.5 rounded text-white text-[9px]">Text ("مُوجِّه Dart")</div>
                                    <div className="bg-slate-800 px-2 py-0.5 rounded text-white text-[9px]">Icon (Icons.rocket)</div>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          
                          <div className="p-3 bg-slate-900/60 rounded-xl border border-white/5 text-xs text-slate-300">
                            <strong>الودجة المحددة:</strong> <span className="font-mono text-indigo-400">{clickedWidget}</span>
                            <p className="mt-1 text-[11px] text-slate-400">
                              {clickedWidget === "MyMowajjehApp" ? "جذر التطبيق الذي يمهد الخواص الملموسة كالنواحي وحجم الخط." :
                               clickedWidget === "Scaffold" ? "ودجة الركيزة (الهيكل) الذي يستوعب البار العلوي وجسد التطبيق." :
                               clickedWidget === "AppBar" ? "شريط النوافذ العلوي الذي يحمل الشعار والتحكم السريع." :
                               "Column تفصل العناصر عمودياً بشكل رائع دون حدوث تداخلات."}
                            </p>
                          </div>
                        </div>
                      )}

                      {currentStep === 4 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-blue-400 block">محاكي إعادة بناء الواجهة (Reactivity & Rebuild Sandbox):</span>
                          
                          <div className="bg-slate-950 p-4 rounded-xl border border-white/5 flex items-center justify-around">
                            <div className="text-center">
                              <span className="text-[10px] text-slate-400 block">إجمالي عناصر المصفوفة</span>
                              <span className="text-2xl font-extrabold text-white font-mono mt-0.5 block">{activeCount + 2}</span>
                            </div>
                            
                            <button 
                              onClick={() => {
                                setActiveCount(c => c + 1);
                                triggerRebuildBlink("ConsumerBlock");
                              }}
                              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition shadow-lg shadow-blue-600/10"
                            >
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              <span>إضافة مهمة جديدة (notifyListeners)</span>
                            </button>
                          </div>

                          <div className="border border-white/5 p-4 rounded-xl space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-slate-400">مخطط الواجهة:</span>
                              <span className="text-[10px] text-emerald-400">✓ Consumer مستمع نشط</span>
                            </div>
                            
                            <div className={`p-4 rounded-xl border transition-all duration-300 ${
                              rebuildBlinks["ConsumerBlock"] ? "bg-amber-500/10 border-amber-400" : "bg-slate-950 border-white/5"
                            }`}>
                              <span className="text-[10px] text-slate-500 font-mono block">Inside UI Consumer build():</span>
                              <div className="mt-2 space-y-1.5 font-mono text-[11px] text-slate-300">
                                <div>• تعلم كلاسات Dart</div>
                                <div>• فهم شجرة الودجات</div>
                                {Array.from({ length: activeCount }).map((_, i) => (
                                  <div key={i} className="text-blue-400 animate-slide-in">• مهمة تدريبية مضافة رقم {i + 1}</div>
                                ))}
                              </div>
                            </div>
                            <span className="text-[9px] text-slate-500 block text-center">يرمش الصندوق بالأصفر لإبراز الودجة الوحيدة التي يتم إعادة بنائها، حاقناً أفضل أداء بالذاكرة!</span>
                          </div>
                        </div>
                      )}

                      {currentStep === 5 && (
                        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                          <span className="text-xs font-bold text-blue-400 block">هندسة سريان البيانات (Data Flow Simulator):</span>
                          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs font-mono text-center">
                            <div className="bg-[#121215] border border-white/10 p-3 rounded-xl w-full md:w-1/3">
                              <span className="text-slate-400 block">1. Remote Server</span>
                              <span className="text-emerald-400 font-bold block mt-1">{"{ JSON payload }"}</span>
                            </div>
                            <div className="text-slate-500">← GET request ←</div>
                            <div className="bg-blue-900/40 border border-blue-500/20 p-3 rounded-xl w-full md:w-1/3">
                              <span className="text-slate-350 block">2. CourseRepository</span>
                              <span className="text-blue-400 font-bold block mt-1">Course.fromJson()</span>
                            </div>
                            <div className="text-slate-500">→ objects native →</div>
                            <div className="bg-[#121215] border border-white/10 p-3 rounded-xl w-full md:w-1/3">
                              <span className="text-slate-450 block">3. Responsive UI</span>
                              <span className="text-indigo-400 font-bold block mt-1">ListView.builder()</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Run Console Block */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-400">سطر الخرج الرقمي للبرنامج:</span>
                          <button
                            onClick={() => runDartSimulation(currentStep)}
                            disabled={isConsoleRunning || clickedWidget === ""}
                            className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>تشغيل ومحاكاة الكود</span>
                          </button>
                        </div>
                        
                        <div className="bg-[#09090b] border border-white/5 rounded-2xl p-4 font-mono text-xs text-slate-350 min-h-[140px] flex flex-col justify-between">
                          <div className="space-y-1">
                            {dartConsoleOutput.length === 0 ? (
                              <span className="text-slate-600 block italic">انقر فوق "تعلم ومحاكاة الكود" لمشاهدة المترجم يعمل بالذاكرة...</span>
                            ) : (
                              dartConsoleOutput.map((line, idx) => (
                                <div key={idx} className={line.startsWith("[") ? "text-slate-500" : line.includes("error") ? "text-red-400" : "text-white"}>
                                  {line}
                                </div>
                              ))
                            )}
                          </div>
                          <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-2 text-[10px] text-slate-500">
                            <span>Dart DVM v3.5.26</span>
                            <span>UTC 2026-06-12</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}

                  {/* QUIZ TAB */}
                  {activeTab === "quiz" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-base font-bold text-white">اختبار تأكيد الفهم التقني ورسوخ الأفكار</h3>
                        <p className="text-xs text-slate-400 mt-1">اختبر معلوماتك لفتح وتجاوز المفهوم بدون القفز العشوائي.</p>
                      </div>

                      <div className="bg-[#09090b] border border-white/5 p-5 rounded-2xl space-y-4">
                        <span className="text-xs bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">سؤال تفكيري</span>
                        <h4 className="text-sm font-extrabold text-white leading-relaxed">{stepData.quizQuestion}</h4>
                        
                        <div className="space-y-2 pt-2">
                          {stepData.quizOptions.map((option, idx) => {
                            const isSelected = selectedAnswers[currentStep] === idx;
                            const isSubmitted = quizSubmitted[currentStep];
                            const isCorrect = idx === stepData.correctOptionIndex;

                            let optionStyle = "bg-slate-900/60 border-white/5 hover:bg-slate-800/60 text-slate-300";
                            if (isSelected) optionStyle = "bg-blue-600/10 border-blue-500 text-blue-300";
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
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-xl text-xs font-bold text-center cursor-pointer transition shadow-md"
                          >
                            تأكيد الإجابة
                          </button>
                        ) : (
                          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                            <div className="flex items-center gap-2">
                              {selectedAnswers[currentStep] === stepData.correctOptionIndex ? (
                                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                                  إجابة صحيحة ومتميزة!
                                </span>
                              ) : (
                                <span className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                                  أنتبه، لقد تم الوقوع في الفخ!
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed pt-1">{stepData.quizExplanation}</p>
                            
                            {/* Unlock button to advance logic */}
                            {selectedAnswers[currentStep] === stepData.correctOptionIndex && currentStep < 5 && (
                              <button
                                onClick={() => {
                                  setCurrentStep(prev => prev + 1);
                                  setActiveTab("theory");
                                }}
                                className="mt-3 inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-extrabold cursor-pointer"
                              >
                                <span>انتقل الآن خطوة بخطوة إلى المفهوم التالي</span>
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
                        <h3 className="text-base font-bold text-white">التحدي العملي التطبيقي لتطوير المهارة</h3>
                        <p className="text-xs text-slate-400 mt-1">اكتب وجرب الكود الحقيقي لتثبت لنفسك وشركات سوق العمل جودة علمك.</p>
                      </div>

                      <div className="bg-[#09090b] border border-white/5 p-5 rounded-2xl space-y-4">
                        <div className="space-y-1">
                          <span className="text-xs text-slate-500 block uppercase">اسم المهمة:</span>
                          <h4 className="text-sm font-extrabold text-white">{stepData.practicalProject.title}</h4>
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-300">
                          <strong className="text-blue-400 block">المطلوب عملياً:</strong>
                          <p className="leading-relaxed bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-slate-300">{stepData.practicalProject.requirement}</p>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-bold text-slate-400 block">محرر الحل المصغر (حل بيدك ولن تنسى):</span>
                          <textarea
                            value={userSolutions[currentStep] || stepData.practicalProject.starterCode}
                            onChange={(e) => {
                              const v = e.target.value;
                              setUserSolutions(prev => ({ ...prev, [currentStep]: v }));
                            }}
                            rows={8}
                            className="w-full bg-[#030303] text-slate-300 border border-slate-800 p-4 rounded-xl font-mono text-xs focus:ring-1 focus:ring-blue-500 outline-none text-left"
                            dir="ltr"
                          />
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              // Ask the AI to evaluate their solution
                              const sol = userSolutions[currentStep] || stepData.practicalProject.starterCode;
                              handleSendMessage(
                                undefined, 
                                `أنا حالياً أدرس خطوة "${stepData.title}" وبخصوص التحدي العملي "${stepData.practicalProject.title}"، قمت بكتابة الكود التالي:\n\n${sol}\n\nيرجى مراجعة الكود سطر بسطر وإعطائي تغذية راجعة مفصلة واحترافية وبأسلوب تعليمي وقور هل الكود سليم ومحسن؟`
                              );
                            }}
                            className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold text-center cursor-pointer transition shadow-md"
                          >
                            اطلب من الموجه تقييم وتحسين كودي 🤖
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
              <span>المفهوم البرمجي الحالي {currentStep} من 5</span>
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
                  disabled={currentStep === 5}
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

        {/* Right Column (ChatGPT detailed interface - 5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-[#121215]/80 border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[650px] relative">
            
            {/* ChatGPT Mode Header */}
            <div className="bg-[#09090b]/90 border-b border-white/5 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                  <MessageSquare className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-white">دردشة مُوجّه الذكية والمفصلة (ChatGPT Core v3.5)</h3>
                  <span className="text-[10px] text-slate-450 text-indigo-400 font-mono block">Dart & Flutter Focused Chatbot</span>
                </div>
              </div>
              
              <button
                onClick={handleCreateChat}
                title="إعادة تهيئة المحادثة الحالية"
                className="p-2 bg-slate-800/80 hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-slate-700 rounded-xl cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Chat message space */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {loadingChat ? (
                <div className="h-full flex flex-col items-center justify-center space-y-3">
                  <RefreshCw className="w-7 h-7 text-indigo-500 animate-spin" />
                  <span className="text-xs text-slate-400">جاري استدعاء المعلم البرمجي الخبير لـ Flutter...</span>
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
                        <div className="w-7 h-7 rounded-lg bg-blue-600 flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">
                          AI
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-lg bg-slate-700 flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">
                          ME
                        </div>
                      )}
                      
                      <div className={`p-4 rounded-3xl ${
                        isAi 
                          ? "bg-slate-900 border border-white/5 text-slate-100 rounded-tr-xs" 
                          : "bg-blue-600 text-white rounded-tl-xs"
                        } text-xs leading-relaxed whitespace-pre-wrap`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-xs italic">
                  لا توجد رسائل سابقة. كاتب رسالة ترحيبية في الذاكرة.
                </div>
              )}

              {/* Sending / Processing indicator */}
              {sendingMsg && (
                <div className="flex gap-3 max-w-[80%]">
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 flex-shrink-0 flex items-center justify-center text-white text-[10px]">
                    AI
                  </div>
                  <div className="bg-slate-900 border border-white/5 p-4 rounded-3xl text-slate-350 text-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0.4s]" />
                    <span className="text-[10px] text-slate-500">جاري تفكيك السؤال وكتابة كود نظيف ملموس...</span>
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Quick action prompts */}
            <div className="p-3 border-t border-white/5 bg-[#09090b]/40">
              <span className="text-[9px] text-slate-500 font-bold block mb-1.5 mr-1">أسئلة شائعة للمفهوم الحالي:</span>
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

            {/* Message input controls */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-900/60 border-t border-white/5">
              <div className="relative">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="اسأل موجه عن شيفرات الـ Dart والـ Flutter..."
                  className="w-full bg-[#030303] text-slate-300 border border-slate-700/60 rounded-2xl py-3.5 pl-12 pr-4 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
                
                <button
                  type="submit"
                  disabled={sendingMsg || !messageInput.trim()}
                  className="absolute left-2 top-2 p-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-45 text-white rounded-xl cursor-pointer"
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
