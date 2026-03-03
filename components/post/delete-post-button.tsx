"use client";

import { DeletePostButtonProps } from "@/lib/types";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";

function DeletePostButton({ postId }: DeletePostButtonProps) {
  return (
    <>
      <Button variant="destructive" size="sm">
        <Trash2 className="w-4 h-4 mr-2" />
        Delete
      </Button>
    </>
  );
}

export default DeletePostButton;
