import { getDb } from './index.ts';
import { forumPosts } from './schema.ts';

export async function getForumPosts() {
  try {
    return await getDb().select().from(forumPosts);
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Database query failed.", { cause: error });
  }
}
