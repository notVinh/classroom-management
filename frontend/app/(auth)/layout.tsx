"use client";
import { userStore } from "@/lib/zustand/useUserStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

type AuthLayoutProps = {
  children: React.ReactNode;
};

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const { user } = userStore();
  const router = useRouter();
  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [router, user]);
  return (
    <main className="bg-gradient-to-r from-teal-400 to-yellow-200 bg-opacity-10 min-h-screen flex justify-center items-center">
      <div className="w-[60rem] h-[35rem] bg-white relative rounded-xl flex flex-row overflow-hidden">
        <div className=" w-1/2 h-full flex justify-center items-center ">
          {/* <div className="absolute top-0 left-0 m-2 text-gray-500">
            Back to homepage
          </div> */}
          <Image
            src={"/images/sign-in-wall.jpg"}
            alt="signin"
            width={500}
            height={300}
            className="w-auto h-auto"
            priority
          ></Image>
        </div>
        <div className=" w-1/2 h-full flex justify-center items-center">
          <div className="m-3 w-full h-full">{children}</div>
        </div>
      </div>
    </main>
  );
};

export default AuthLayout;
