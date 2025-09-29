import { LoginForm } from "@/components/LoginForm";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import React from "react";

const SignIn = () => {
  return (
    <div className="h-full w-full pt-16 px-10 flex flex-col gap-2">
      <div className="w-full text-4xl font-bold text-gray-600 text-center">
        Login Your Account
      </div>
      <div className="w-full font-semibold text-gray-400 text-center">
        Please enter your username and password
      </div>
      <div className="my-10 flex flex-col items-center">
        <LoginForm />
        <div className="mt-5 mb-5 text-sm">
          Dont have account ?{" "}
          <Link href={"/sign-up"}>
            <span className="text-blue-500 font-bold cursor-pointer ">
              Register
            </span>
          </Link>
        </div>
        <Separator />
        <div>
          <div className="w-full text-xs text-center my-2">or login with</div>
          <div className="flex flex-row gap-1">
            <Button className=" bg-red-600 cursor-pointer" asChild>
              <Link href={"/login-gmail"}>Email Address</Link>
            </Button>
            <Button className=" bg-green-600 cursor-pointer" asChild>
              <Link href={"/login-phone"}>Phone Number</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
