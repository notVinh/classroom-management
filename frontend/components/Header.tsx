"use client";
import Image from "next/image";
import React from "react";
import { Bell, Calendar } from "lucide-react";
import UserAvatar from "./UserAvatar";
import { userStore } from "@/lib/zustand/useUserStore";
import { Button } from "./ui/button";
import Link from "next/link";

const Header = () => {
  const { user } = userStore();
  return (
    <div className="flex justify-between items-center rounded-lg overflow-hidden bg-white h-1/12 ">
      <div className="w-56">
        <div className="flex justify-between p-2 bg-white rounded-lg">
          <Image
            src={"/images/logo.png"}
            alt="logo"
            width={40}
            height={40}
            className=" cursor-pointer w-auto h-auto"
          />
        </div>
      </div>
      <div className="flex justify-between flex-1 h-full">
        <div className="bg-white flex justify-center px-2 items-center rounded-lg gap-1">
          <Calendar className="w-5 h-5" />
          <div className="font-semibold text-sm">October 19, 2025</div>
        </div>
      </div>
      <Bell />
      <div className="border rounded-full mx-3">
        {user ? (
          <UserAvatar />
        ) : (
          <Button className="cursor-pointer" asChild>
            <Link href={"/login"}>Login</Link>
          </Button>
        )}
      </div>
    </div>
  );
};

export default Header;
