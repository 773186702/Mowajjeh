import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const forumPosts = pgTable('forum_posts', {
  id: text('id').primaryKey(), // Using text to match db.json
  title: text('title').notNull(),
  content: text('content').notNull(),
  category: text('category').notNull(),
  authorName: text('author_name').notNull(),
  authorRole: text('author_role').notNull(),
  votes: integer('votes').default(0),
  timestamp: timestamp('timestamp').defaultNow(),
});

export const dailyArticles = pgTable('daily_articles', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  category: text('category').notNull(),
  readTime: text('read_time'),
  timestamp: timestamp('timestamp').defaultNow(),
});
