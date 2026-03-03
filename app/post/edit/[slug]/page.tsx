import Container from "@/components/layout/container";
import PostForm from "@/components/post/post-form";
import { auth } from "@/lib/auth";
import { getPostBySlug } from "@/lib/db/query";
import { redirect } from "next/dist/server/api-utils";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

async function EditPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || !session.user) {
    redirect("/");
  }

  const post = await getPostBySlug(slug);
  if (!post) {
    notFound();
  }
  if (post.authorId !== session?.user.id) {
    redirect("/");
  }

  return (
    <Container>
      <div className="max-w-2xl font-bold mb-6 mt-10 text-4xl">Edit Post</div>
      <PostForm
        isEditing={true}
        post={{
          id: post.id,
          title: post.title,
          description: post.description,
          content: post.content,
          slug: post.slug,
        }}
      />
    </Container>
  );
}

export default EditPostPage;
