import { VerifyForm } from "@/components/VerifyForm";
import React from "react";

const SignIn = () => {
  return (
    <div className="h-full w-full pt-16 px-10 flex flex-col gap-2">
      <div className="w-full text-4xl font-bold text-gray-600 text-center">
        Setup Your Account
      </div>
      <div className="w-full font-semibold text-gray-400 text-center">
        Please enter your username and password
      </div>
      <div className="my-10 flex flex-col items-center">
        <VerifyForm />
      </div>
    </div>
  );
};

export default SignIn;
