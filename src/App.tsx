import React, { useState, useEffect } from "react";
import { 
  Compass, 
  Sparkles, 
  LayoutDashboard, 
  GitMerge, 
  Binary, 
  UserCheck, 
  BookOpen, 
  MessageSquare,
  Volume2,
  Flame,
  User,
  Menu,
  X,
  MapPin,
  Sun,
  Moon,
  Smartphone,
  Globe,
  LogIn,
  LogOut
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserCareerState, CareerRoadmap, ForumPost, RoadmapMilestone, TrackType, DailyArticle } from "./types";

// Firebase Imports
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, collection, onSnapshot, getDocs } from "firebase/firestore";
import { auth, db, googleProvider, OperationType, handleFirestoreError } from "./firebase";
import { defaultUserState, defaultForumPosts, defaultDailyArticles } from "./defaultData";

// Import modular components
import Dashboard from "./components/Dashboard";
import RoadmapView from "./components/RoadmapView";
import Decomposer from "./components/Decomposer";
import Academy from "./components/Academy";
import InterviewQuiz from "./components/InterviewQuiz";
import ExplainCode from "./components/ExplainCode";
import CommunityForum from "./components/CommunityForum";
import DartFlutterMasterclass from "./components/DartFlutterMasterclass";
import WebDeveloperRoadmap from "./components/WebDeveloperRoadmap";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userState, setUserState] = useState<UserCareerState | null>(null);
  const [customRoadmaps, setCustomRoadmaps] = useState<Record<string, CareerRoadmap>>({});
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([]);
  const [dailyArticles, setDailyArticles] = useState<DailyArticle[]>([]);
  const [loadingDb, setLoadingDb] = useState(true);
  
  // Real database authenticated user
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Theme control: dark/light modes
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("mowajjeh_theme");
    return (saved === "light" ? "light" : "dark") as "dark" | "light";
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("mowajjeh_theme", theme);
  }, [theme]);

  // Firebase connection test and init
  useEffect(() => {
    const testConnection = async () => {
      try {
        const { getDocFromServer } = await import("firebase/firestore");
        await getDocFromServer(doc(db, "test", "connection"));
      } catch (error) {
        if (error instanceof Error && error.message.includes("offline")) {
          console.warn("Firebase client is currently in offline fallback mode.");
        }
      }
    };
    testConnection();
  }, []);

  // Sync real-time forum posts and daily articles
  useEffect(() => {
    const unsubPosts = onSnapshot(collection(db, "forumPosts"), async (snapshot) => {
      if (snapshot.empty) {
        // Seed initial forum posts
        for (const post of defaultForumPosts) {
          try {
            await setDoc(doc(db, "forumPosts", post.id), post);
          } catch (e) {
            console.error("Error seeding forum post:", e);
          }
        }
      } else {
        const posts: ForumPost[] = [];
        snapshot.forEach((doc) => {
          posts.push(doc.data() as ForumPost);
        });
        // Sort by timestamp
        posts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setForumPosts(posts);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, "forumPosts");
    });

    const unsubArticles = onSnapshot(collection(db, "dailyArticles"), async (snapshot) => {
      if (snapshot.empty) {
        // Seed initial articles
        for (let i = 0; i < defaultDailyArticles.length; i++) {
          try {
            await setDoc(doc(db, "dailyArticles", `article-${i}`), defaultDailyArticles[i]);
          } catch (e) {
            console.error("Error seeding article:", e);
          }
        }
      } else {
        const articles: DailyArticle[] = [];
        snapshot.forEach((doc) => {
          articles.push(doc.data() as DailyArticle);
        });
        setDailyArticles(articles);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, "dailyArticles");
    });

    return () => {
      unsubPosts();
      unsubArticles();
    };
  }, []);

  // Sync authenticated userState and roadmaps
  useEffect(() => {
    let unsubUserState: (() => void) | null = null;
    let unsubRoadmaps: (() => void) | null = null;

    setLoadingDb(true);

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (unsubUserState) unsubUserState();
      if (unsubRoadmaps) unsubRoadmaps();

      if (currentUser) {
        const docRef = doc(db, "userStates", currentUser.uid);
        unsubUserState = onSnapshot(docRef, async (snapshot) => {
          if (snapshot.exists()) {
            setUserState(snapshot.data() as UserCareerState);
          } else {
            // Seed initial state
            const initialObj = {
              ...defaultUserState,
              userId: currentUser.uid,
              streak: 3
            };
            try {
              await setDoc(docRef, initialObj);
            } catch (err) {
              console.error("Failed to seed user career profile:", err);
            }
            setUserState(initialObj);
          }
          setLoadingDb(false);
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, `userStates/${currentUser.uid}`);
        });

        // Sync roadmaps
        const roadmapsColRef = collection(db, "userStates", currentUser.uid, "customRoadmaps");
        unsubRoadmaps = onSnapshot(roadmapsColRef, (snapshot) => {
          const loadedRoadmaps: Record<string, CareerRoadmap> = {};
          snapshot.forEach((doc) => {
            loadedRoadmaps[doc.id] = doc.data() as CareerRoadmap;
          });
          setCustomRoadmaps(loadedRoadmaps);
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, `userStates/${currentUser.uid}/customRoadmaps`);
        });

      } else {
        // Logged out / Guest Mode
        const saved = localStorage.getItem("mowajjeh_guest_state");
        if (saved) {
          try {
            setUserState(JSON.parse(saved));
          } catch {
            setUserState(defaultUserState);
          }
        } else {
          setUserState(defaultUserState);
        }

        const savedRoadmaps = localStorage.getItem("mowajjeh_guest_roadmaps");
        if (savedRoadmaps) {
          try {
            setCustomRoadmaps(JSON.parse(savedRoadmaps));
          } catch {
            setCustomRoadmaps({});
          }
        } else {
          setCustomRoadmaps({});
        }

        setLoadingDb(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubUserState) unsubUserState();
      if (unsubRoadmaps) unsubRoadmaps();
    };
  }, []);

  const handleGoogleLogin = async () => {
    try {
      setAuthLoading(true);
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Authentication error during Google login:", error);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      setAuthLoading(true);
      await signOut(auth);
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUpdateUserState = async (newState: Partial<UserCareerState>) => {
    if (!userState) return;
    const mergedState = { ...userState, ...newState };
    setUserState(mergedState);

    if (user) {
      try {
        const docRef = doc(db, "userStates", user.uid);
        await setDoc(docRef, mergedState, { merge: true });
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `userStates/${user.uid}`);
      }
    } else {
      localStorage.setItem("mowajjeh_guest_state", JSON.stringify(mergedState));
    }
  };

  const handleUpdateRoadmap = async (track: string, milestones: RoadmapMilestone[]) => {
    const updatedRoadmap: CareerRoadmap = {
      ...(customRoadmaps[track] || {
        track: track as TrackType,
        title: `مسار ${track}`,
        description: "مسار مخصص تم تطويره بالذكاء الاصطناعي",
        level: userState?.experienceLevel || "beginner"
      }),
      milestones
    };

    setCustomRoadmaps(prev => ({
      ...prev,
      [track]: updatedRoadmap
    }));

    if (user) {
      try {
        await setDoc(doc(db, "userStates", user.uid, "customRoadmaps", track), updatedRoadmap);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `userStates/${user.uid}/customRoadmaps/${track}`);
      }
    } else {
      const savedRoadmaps = localStorage.getItem("mowajjeh_guest_roadmaps") || "{}";
      try {
        const parsed = JSON.parse(savedRoadmaps);
        parsed[track] = updatedRoadmap;
        localStorage.setItem("mowajjeh_guest_roadmaps", JSON.stringify(parsed));
      } catch (err) {
        console.error("Local roadmaps storage error:", err);
      }
    }
  };

  const handleAddPost = async (postData: { title: string; content: string; category: string; authorName: string }) => {
    const newPostId = "post-" + Date.now();
    const author = user ? (user.displayName || "طالب علم تقني") : (postData.authorName || "زائر التقنية");
    const newPost: ForumPost = {
      id: newPostId,
      title: postData.title,
      content: postData.content,
      category: postData.category as any,
      authorName: author,
      authorRole: "student",
      votes: 0,
      timestamp: new Date().toISOString(),
      comments: []
    };

    setForumPosts(prev => [newPost, ...prev]);

    try {
      await setDoc(doc(db, "forumPosts", newPostId), newPost);
    } catch (e) {
      console.warn("Guest write prevented by core rules, requesting sign in optionally:", e);
    }
  };

  const handleAddComment = async (postId: string, content: string, authorName: string) => {
    const author = user ? (user.displayName || "طالب علم تقني") : (authorName || "زائر التقنية");
    const newComment = {
      id: "comment-" + Date.now(),
      authorName: author,
      authorRole: "student" as const,
      content,
      timestamp: new Date().toISOString()
    };

    const post = forumPosts.find(p => p.id === postId);
    if (!post) return;

    const updatedComments = [...(post.comments || []), newComment];
    
    try {
      await updateDoc(doc(db, "forumPosts", postId), {
        comments: updatedComments
      });
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `forumPosts/${postId}`);
    }
  };

  const handleTriggerAiComment = async (postId: string) => {
    const post = forumPosts.find(p => p.id === postId);
    if (!post) return;

    if (post.comments?.some(c => c.authorRole === "ai_mowajjeh")) return;

    try {
      const response = await fetch("/api/db/trigger-ai-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, title: post.title, content: post.content, category: post.category })
      });
      const data = await response.json();
      if (data && data.aiCommentText) {
        const aiComment = {
          id: "comment-ai-" + Date.now(),
          authorName: "مُوجِّه التقني (AI)",
          authorRole: "ai_mowajjeh" as const,
          content: data.aiCommentText,
          timestamp: new Date().toISOString()
        };

        const updatedComments = [...(post.comments || []), aiComment];
        await updateDoc(doc(db, "forumPosts", postId), {
          comments: updatedComments
        });
      }
    } catch (e) {
      console.error("Failed to fetch smart AI reply:", e);
    }
  };

  const handleVotePost = async (postId: string) => {
    const post = forumPosts.find(p => p.id === postId);
    if (!post) return;

    try {
      await updateDoc(doc(db, "forumPosts", postId), {
        votes: (post.votes || 0) + 1
      });
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `forumPosts/${postId}`);
    }
  };

  const sidebarTabs = [
    { id: "dashboard", label: "الرئيسية ومكافحة التشتت", icon: LayoutDashboard },
    { id: "roadmaps", label: "مسارات التأهيل المهني", icon: Compass },
    { id: "dart_flutter", label: "مسار Dart & Flutter", icon: Smartphone },
    { id: "web_dev", label: "مسار تطوير الويب", icon: Globe },
    { id: "decomposer", label: "مفكك المشاريع البرمجية", icon: GitMerge },
    { id: "academy", label: "أكاديمية اللغة والبيانات", icon: Binary },
    { id: "quiz", label: "محاكي مقابلات التوظيف", icon: UserCheck },
    { id: "explain", label: "مرشد البرمجة والذكاء الاصطناعي", icon: BookOpen },
    { id: "forum", label: "مجتمع ومجلس النقاش", icon: MessageSquare },
  ];

  if (loadingDb || !userState) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center font-sans text-right" dir="rtl">
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-bold text-slate-350">جاري تأسيس منصة مُوجّه وبث أسرار سوق العمل والخبرات التدريبية...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans" dir="rtl">
      
      {/* Upper header */}
      <header className="sticky top-0 z-50 bg-[#121215]/60 backdrop-blur-md text-white shadow-2xl border-b border-white/5 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <button 
            id="mobile-menu-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setActiveTab("dashboard")}>
            <div className="p-1.5 bg-gradient-to-tr from-blue-600 to-blue-500 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-base md:text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-slate-200">مُوجّه التقني</span>
              <span className="hidden sm:inline text-[9px] bg-blue-600/10 text-blue-400 font-bold px-2 py-0.5 rounded border border-blue-500/20 mr-1.5">الشرق الأوسط 2026</span>
            </div>
          </div>
        </div>

        {/* User streak & theme selection & active metadata indicators */}
        <div className="flex items-center gap-3 text-sm font-bold">
          
          {/* Beautiful and High Contrast Dark/Light mode toggle button */}
          <button
            id="theme-toggle-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2.5 bg-slate-800/80 hover:bg-indigo-600 hover:text-white text-amber-400 border border-slate-700 rounded-xl flex items-center justify-center cursor-pointer transition shadow-md"
            title={theme === "dark" ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400 animate-pulse" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-700" />
            )}
          </button>
          
          <div className="hidden md:flex items-center gap-1 bg-slate-800/80 text-red-500 border border-slate-700/60 rounded-xl px-3 py-1.5">
            <Flame className="w-4 h-4 text-red-500 animate-bounce" />
            <span>{(userState?.streak ?? 0)} أيام جهوزية</span>
          </div>

          {authLoading ? (
            <div className="inline-flex items-center gap-1.5 bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-slate-400 animate-pulse">
              جاري التحقق...
            </div>
          ) : user ? (
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-750 text-xs text-slate-300">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ""} referrerPolicy="no-referrer" className="w-4 h-4 rounded-full" />
                ) : (
                  <User className="w-3.5 h-3.5 text-blue-400" />
                )}
                <span className="hidden sm:inline">مرحباً بك:</span>
                <span className="text-white max-w-[120px] truncate font-bold">
                  {user.displayName || "طالب علم"}
                </span>
              </div>
              <button 
                onClick={handleSignOut}
                className="p-1.5 bg-red-950/40 hover:bg-red-900 border border-red-900/30 text-red-400 hover:text-white rounded-xl transition cursor-pointer"
                title="تسجيل الخروج"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleGoogleLogin}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-xl border border-blue-500/20 text-xs transition cursor-pointer font-bold shadow-md shadow-blue-600/10"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>دخول بـ Google</span>
            </button>
          )}
        </div>
      </header>

      {/* Main workspace layout */}
      <div className="flex-1 flex relative">
        
        {/* DESKTOP SIDEBAR (Visible on md+) */}
        <aside id="desktop-sidebar" className="hidden md:block w-72 bg-[#121215] text-slate-300 border-l border-white/5 py-6 px-4 space-y-6 flex-shrink-0">
          <div className="px-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">الركائز والمهارات الذكية:</span>
          </div>

          <nav className="space-y-1.5">
            {sidebarTabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  id={`sidebar-tab-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                  }}
                  className={`w-full inline-flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs md:text-sm font-bold text-right transition cursor-pointer ${
                    isActive 
                      ? "bg-blue-600 text-white font-extrabold shadow-lg shadow-blue-600/20 border border-blue-500/30" 
                      : "hover:bg-slate-800/60 hover:text-white text-slate-400"
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? "text-white" : "text-blue-400"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-white/5 px-3 text-slate-400 text-xs leading-normal">
            <p className="font-semibold text-slate-300">إستراتيجية "فرق تسد" 🛡️</p>
            <p className="text-[10px] leading-relaxed mt-1 text-slate-500">تجزئة المشكلة الصعوبة إلى مشاكل أصغر وتقسيمها إلى وظائف مستقلة لضمان التفوق البرمجي والخبرة المهنية.</p>
          </div>
        </aside>

        {/* MOBILE DRAWER (Visible when hamburger clicked) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              id="mobile-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 right-0 z-40 w-72 bg-[#121215] text-slate-300 p-6 space-y-6 md:hidden shadow-3xl border-r border-white/5 animate-none"
              dir="rtl"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="font-extrabold text-white text-sm">مستكشف المنصة الفوري</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1.5">
                {sidebarTabs.map(tab => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full inline-flex items-center gap-3 px-4 py-3.5 rounded-xl text-xs font-bold text-right transition cursor-pointer ${
                        isActive 
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/10 border border-blue-500/20" 
                          : "hover:bg-slate-800 text-slate-300"
                      }`}
                    >
                      <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-white" : "text-blue-400"}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="py-4 border-t border-white/5 text-[10px] space-y-1">
                <span className="text-slate-500 font-bold block">مؤشر الاستمرارية للتأهيل:</span>
                <span className="text-white block font-semibold">{(userState?.streak ?? 0)} أيام تشغيل آمنة</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Backdrop for mobile drawer */}
        {mobileMenuOpen && (
          <div 
            onClick={() => setMobileMenuOpen(false)} 
            className="md:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-xs" 
          />
        )}

        {/* PRIMARY MAIN PANEL SCREEN VIEW (65%+) */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.08)_0%,_#09090b_50%)]">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === "dashboard" && (
                <Dashboard 
                  userState={userState} 
                  onUpdateState={handleUpdateUserState} 
                  dailyArticles={dailyArticles}
                  setDailyArticles={setDailyArticles}
                  onNavigateTo={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              )}

              {activeTab === "roadmaps" && (
                <RoadmapView 
                  userState={userState}
                  customRoadmaps={customRoadmaps}
                  onUpdateState={handleUpdateUserState}
                  onUpdateRoadmap={handleUpdateRoadmap}
                />
              )}

              {activeTab === "dart_flutter" && (
                <DartFlutterMasterclass />
              )}

              {activeTab === "web_dev" && (
                <WebDeveloperRoadmap />
              )}

              {activeTab === "decomposer" && (
                <Decomposer />
              )}

              {activeTab === "academy" && (
                <Academy />
              )}

              {activeTab === "quiz" && (
                <InterviewQuiz />
              )}

              {activeTab === "explain" && (
                <ExplainCode />
              )}

              {activeTab === "forum" && (
                <CommunityForum 
                  userState={userState}
                  forumPosts={forumPosts}
                  onAddPost={handleAddPost}
                  onAddComment={handleAddComment}
                  onTriggerAiComment={handleTriggerAiComment}
                  onVotePost={handleVotePost}
                />
              )}
            </motion.div>
          </AnimatePresence>

        </main>

      </div>

      {/* Footer credits line */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-500 py-6 text-center text-xs">
        <p>© 2026 مُوجّه التقني (Mowajjeh) - جميع الحقوق البرمجية والتأصيلية محفوظة. الرفيق الشامل للتعلم الذاتي التفاعلي وسوق العمل.</p>
      </footer>

    </div>
  );
}
