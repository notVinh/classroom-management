"use client";
import { Button } from "@/components/ui/button";
import { userStore } from "@/lib/zustand/useUserStore";
import Link from "next/link";

export default function Home() {
  const { user } = userStore();
  return (
    <div className="flex flex-col items-center justify-center h-full gap-3">
      <div className="font-bold text-3xl text-gray-600">
        Welcome to Classroom Management{user ? `, ${user.name}` : ""}
      </div>
      {user?.role ? (
        <div className="text-lg">
          {user?.role === "student"
            ? `Your are Student, please check your features`
            : `Your are Instructor, please check your features`}
        </div>
      ) : (
        <div className="text-lg">Please log in to use all features</div>
      )}
      {!user && (
        <Button className="cursor-pointer" asChild>
          <Link href={"/login"}>Login</Link>
        </Button>
      )}
    </div>
  );
}
