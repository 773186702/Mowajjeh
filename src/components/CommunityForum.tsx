import React, { useState } from "react";
import { 
  MessageSquare, 
  Sparkles, 
  ThumbsUp, 
  Send, 
  User, 
  Tag, 
  MapPin, 
  AlertCircle,
  Clock
} from "lucide-react";
import { motion } from "motion/react";
import { ForumPost, ForumComment, UserCareerState } from "../types";

interface CommunityForumProps {
  userState: UserCareerState;
  forumPosts: ForumPost[];
  onAddPost: (postData: { title: string; content: string; category: string; authorName: string }) => Promise<void>;
  onAddComment: (postId: string, content: string, authorName: string) => Promise<void>;
  onTriggerAiComment: (postId: string) => Promise<void>;
  onVotePost: (postId: string) => Promise<void>;
}

export default function CommunityForum({ 
  userState, 
  forumPosts, 
  onAddPost, 
  onAddComment, 
  onTriggerAiComment, 
  onVotePost 
}: CommunityForumProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  
  // Post creation state
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostCat, setNewPostCat] = useState("career");
  const [newPostAuthor, setNewPostAuthor] = useState("شغوف بالتقنية");

  // Comment input state dictionary [postId: string] -> contentText
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [busyAiPosts, setBusyAiPosts] = useState<Record<string, boolean>>({});

  const categories = [
    { id: "all", label: "جميع النقاشات" },
    { id: "career", label: "التأهيل الوظيفي وسوق العمل" },
    { id: "algorithms", label: "الخوارزميات وهياكل البيانات" },
    { id: "oop", label: "البرمجة كائنية التوجه OOP" },
    { id: "entrepreneur", label: "ريادة الأعمال والـ MVP" },
    { id: "distraction", label: "الوقاية من التشتت والضياع" }
  ];

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    await onAddPost({
      title: newPostTitle.trim(),
      content: newPostContent.trim(),
      category: newPostCat,
      authorName: newPostAuthor.trim()
    });

    setNewPostTitle("");
    setNewPostContent("");
    setShowCreatePost(false);
  };

  const handlePostComment = async (postId: string) => {
    const text = commentInputs[postId] || "";
    if (!text.trim()) return;

    await onAddComment(postId, text, "مطور ممارس");
    setCommentInputs({ ...commentInputs, [postId]: "" });
  };

  const handleAskMowajjeh = async (postId: string) => {
    setBusyAiPosts({ ...busyAiPosts, [postId]: true });
    try {
      await onTriggerAiComment(postId);
    } catch (e) {
      console.error(e);
    } finally {
      setBusyAiPosts({ ...busyAiPosts, [postId]: false });
    }
  };

  // Filter posts
  const filteredPosts = activeCategory === "all" 
    ? forumPosts 
    : forumPosts.filter(p => p.category === activeCategory);

  return (
    <div id="forum-tab-content" className="space-y-8 text-right font-sans" dir="rtl">
      
      {/* Intro block */}
      <div id="forum-[intro]" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">مجتمع ومجلس مُوجّه لتبادل الخبرات والابتكار 🤝</h2>
          <p className="text-xs text-slate-500 mt-1">تشارك تجاربك مع زملائك، واطلب المشورة من موجهين حقيقيين ومصممين، أو استدعِ مُوجّه AI فوراً ليحلل منشورك ويكتب استجابة خبيرة.</p>
        </div>

        <button
          id="btn-toggle-create-post"
          onClick={() => setShowCreatePost(!showCreatePost)}
          className="bg-indigo-600 hover:bg-slate-900 transition text-white font-bold py-2.5 px-5 rounded-xl text-xs md:text-sm cursor-pointer inline-flex items-center gap-1.5 self-stretch md:self-auto justify-center"
        >
          <MessageSquare className="w-4 h-4" />
          <span>{showCreatePost ? "إغلاق نافذة الكتابة" : "كتابة منشور برمجي جديد"}</span>
        </button>
      </div>

      {/* Create post modal / expandable panel */}
      {showCreatePost && (
        <motion.div 
          id="create-post-panel"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-4 max-w-2xl mx-auto"
        >
          <h3 className="text-sm font-bold text-indigo-900 border-b border-indigo-50 pb-2">طرح نقاش تقني جديد:</h3>
          
          <form id="form-new-post" onSubmit={handleCreatePost} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.1">
                <label className="block text-xs font-bold text-slate-700">الاسم المستعار أو الحقيقي:</label>
                <input
                  type="text"
                  value={newPostAuthor}
                  required
                  onChange={(e) => setNewPostAuthor(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50 text-slate-700"
                />
              </div>

              <div className="space-y-1.1">
                <label className="block text-xs font-bold text-slate-700">قسم وموضوع النقاش:</label>
                <select
                  value={newPostCat}
                  onChange={(e) => setNewPostCat(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50 text-slate-800 font-bold"
                >
                  <option value="career" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>التأهيل الوظيفي وسوق العمل</option>
                  <option value="algorithms" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>الخوارزميات وهياكل البيانات</option>
                  <option value="oop" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>البرمجة كائنية التوجه OOP</option>
                  <option value="entrepreneur" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>ريادة الأعمال والـ MVP</option>
                  <option value="distraction" style={{ color: "#0f172a", backgroundColor: "#ffffff" }}>الوقاية من التشتت والضياع</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.1">
              <label className="block text-xs font-bold text-slate-700">عنوان المنشور:</label>
              <input
                type="text"
                value={newPostTitle}
                required
                onChange={(e) => setNewPostTitle(e.target.value)}
                placeholder="أوجز مشكلتك أو استفسارك هنا في جملة واضحة"
                className="w-full text-xs h-11 px-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50 text-slate-800"
              />
            </div>

            <div className="space-y-1.1">
              <label className="block text-xs font-bold text-slate-700">التفاصيل والوصف:</label>
              <textarea
                rows={5}
                value={newPostContent}
                required
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="تفاصيل مشكلتك، لغات البرمجة المستهدفة، التحدي الذي يواجهك"
                className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50 text-slate-700"
              />
            </div>

            <button
              id="btn-submit-post"
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl text-xs md:text-sm cursor-pointer shadow-md transition"
            >
              نشر الموضوع وتقسيمه في المجلس
            </button>
          </form>
        </motion.div>
      )}

      {/* Category Swiper switcher tabs */}
      <div id="forum-tabs" className="flex flex-wrap gap-2.5 border-b border-slate-100 pb-3">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl transition cursor-pointer ${
              activeCategory === cat.id 
                ? "bg-slate-900 text-white shadow-sm" 
                : "bg-white border border-slate-100 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Post cards list */}
      <div id="posts-list-container" className="space-y-6">
        {filteredPosts.length === 0 ? (
          <div className="bg-slate-50 p-12 rounded-2xl border border-dashed border-slate-200 text-center text-slate-400 text-xs">
            لا تتوفر منشورات برمجية في هذا القسم حالياً. كن أول المبادرين واطرح موضوعاً!
          </div>
        ) : (
          filteredPosts.map((post) => {
            const hasAiResponse = post.comments.some(c => c.authorRole === "ai_mowajjeh");

            return (
              <div 
                id={`post-card-${post.id}`}
                key={post.id} 
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4"
              >
                
                {/* Header author info */}
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-800">{post.authorName}</span>
                      <span className="block text-[9px] text-slate-400">
                        {post.authorRole === "student" && "طالب علم تقني"}
                        {post.authorRole === "mentor" && "موجه مهني ممارس"}
                        {post.authorRole === "professional" && "مبرمج خبير بالسوق"}
                        {post.authorRole === "ai_mowajjeh" && "أخصائي منصة مُوجّه"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-bold text-slate-600 flex items-center gap-1">
                      <Tag className="w-3 h-3 text-indigo-500" />
                      {categories.find(c => c.id === post.category)?.label || post.category}
                    </span>
                    <span className="text-[10px] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(post.timestamp).toLocaleDateString("ar-SA")}
                    </span>
                  </div>
                </div>

                {/* Title & Body */}
                <div className="space-y-2">
                  <h3 className="text-base md:text-lg font-bold text-slate-900 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed whitespace-pre-wrap">
                    {post.content}
                  </p>
                </div>

                {/* Vote and Comments metadata footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-50">
                  <div className="flex items-center gap-4 text-xs">
                    <button
                      onClick={() => onVotePost(post.id)}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 transition cursor-pointer font-bold"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{post.votes} إعجاب وتأييد</span>
                    </button>
                    
                    <span className="text-slate-400">|</span>
                    
                    <span className="text-slate-500 font-medium">
                      {post.comments.length} تعليقات ومراجعات
                    </span>
                  </div>

                  {/* Smart trigger to comment dynamically as AI Mowajjeh */}
                  {!hasAiResponse && (
                    <button
                      disabled={busyAiPosts[post.id]}
                      onClick={() => handleAskMowajjeh(post.id)}
                      className="inline-flex items-center gap-1.5 text-xs bg-indigo-50 hover:bg-slate-900 text-indigo-700 hover:text-white transition px-4 py-2 rounded-xl font-bold border border-indigo-100 shadow-sm cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                      <span>{busyAiPosts[post.id] ? "جاري كتابة مراجعة خبيرة..." : "استشر مُوجّه AI بلمسة واحدة"}</span>
                    </button>
                  )}
                </div>

                {/* Comments subsection display */}
                {post.comments.length > 0 && (
                  <div className="bg-slate-50 p-4 rounded-xl space-y-3.5">
                    {post.comments.map((comm) => {
                      const isAi = comm.authorRole === "ai_mowajjeh";

                      return (
                        <div 
                          key={comm.id} 
                          className={`p-3.5 rounded-lg border text-xs leading-relaxed text-right space-y-1.5 ${
                            isAi 
                              ? "bg-indigo-50/50 border-indigo-100 text-indigo-950" 
                              : "bg-white border-slate-100 text-slate-700"
                          }`}
                        >
                          <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold">
                            <span className={isAi ? "text-indigo-700 font-extrabold flex items-center gap-1" : "text-slate-700"}>
                              {isAi && <Sparkles className="w-3 h-3 text-indigo-600" />}
                              {comm.authorName}
                            </span>
                            <span>{new Date(comm.timestamp).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}</span>
                          </div>
                          <p className="whitespace-pre-wrap font-medium">{comm.content}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Quick add comment form */}
                <div id="add-comment-field-wrapper" className="flex gap-2.5 pt-2">
                  <input
                    type="text"
                    value={commentInputs[post.id] || ""}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    placeholder="سجل تعقيباً، فكرة أو نصيحة تكميلية..."
                    className="flex-1 text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 bg-slate-50"
                  />
                  <button
                    onClick={() => handlePostComment(post.id)}
                    className="bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700 transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
