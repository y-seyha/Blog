import { PostContentProps } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "../ui/card";
import { formatDate } from "@/lib/utils";
import { Button } from "../ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";
import DeletePostButton from "./delete-post-button";

function PostContent({ post, isAuthor }: PostContentProps) {
  return (
    <Card>
      <CardHeader className="text-3xl ">{post.title}</CardHeader>

      <CardDescription className="px-6">
        By {post.author.name} - {formatDate(post.createdAt)}
      </CardDescription>
      <CardContent>
        <p className="text-muted-foreground text-lg mb-6">{post.description}</p>
        <p className="text-black font-bold text-4xl mb-6">{post.content}</p>
      </CardContent>

      {isAuthor && (
        <CardFooter className="flex gap-2">
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href={`/post/edit/${post.slug}`}>
                <Pencil className="w-4 h-4 mr-2" />
                Edit
              </Link>
            </Button>

            <DeletePostButton postId={post.id} />
          </div>
        </CardFooter>
      )}
    </Card>
  );
}

export default PostContent;
