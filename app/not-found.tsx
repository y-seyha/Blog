"use client"; // ⚠️ This makes it a Client Component

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-900 px-4">
      <h1 className="text-6xl font-bold mb-4 animate-pulse text-red-500">
        404
      </h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-center text-gray-600 mb-6">
        Oops! The page you are looking for does not exist.
      </p>
      <Button
        onClick={() => router.push("/")}
        className="bg-blue-600 hover:bg-blue-700 text-white"
      >
        Go Back Home
      </Button>
    </div>
  );
}
