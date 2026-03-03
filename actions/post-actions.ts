"use server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { posts } from "@/lib/db/schema";
import { slugify } from "@/lib/utils";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { success } from "zod";

export async function createdPost(formData: FormData) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session?.user) {
      return {
        success: false,
        message: "You must be logged in to create a post ",
      };
    }

    //get form data
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const content = formData.get("content") as string;

    //crete slug for post title
    const slug = slugify(title);
    const existingPost = await db.query.posts.findFirst({
      where: eq(posts.slug, slug),
    });
    if (existingPost) {
      return {
        success: false,
        message:
          "A post with the same title is already existed! Please try again with different title",
      };
    }
    const [newPost] = await db
      .insert(posts)
      .values({
        title,
        description,
        content,
        slug,
        authorId: session.user.id,
      })
      .returning();

    //revalidate the homepage to get the latest posts
    revalidatePath("/");
    revalidatePath(`/posts/${slug}`);
    revalidatePath("/profile");

    return { success: true, message: "Post created successfully", slug };
  } catch (e) {
    console.log(e);
    return { success: false, message: "Post Failed" };
  }
}
