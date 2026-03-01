import { cn } from "@/lib/utils";
import React from "react";

interface ContianerProps {
  children: React.ReactNode;
  className?: string;
}
export default function Container({ children, className }: ContianerProps) {
  return (
    <div className={cn("container mx-auto px-4", className)}>{children}</div>
  );
}
