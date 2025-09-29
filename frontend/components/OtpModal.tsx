import React, { useEffect, useState } from "react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { verifyOTP } from "@/lib/queries";
import toast from "react-hot-toast";
import { userStore } from "@/lib/zustand/useUserStore";

const OtpModal = ({
  rep,
  isOpen,
  type,
}: {
  rep: string;
  isOpen: (item: boolean) => void;
  type: "email" | "phone";
}) => {
  const router = useRouter();
  const [otp, setOtp] = React.useState("");
  const [open, setOpen] = useState(true);

  const { setUser } = userStore();

  useEffect(() => {
    isOpen(open);
  }, [open, isOpen]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (otp.length === 6) {
      timer = setTimeout(async () => {
        const res = await verifyOTP(rep, Number(otp), type);
        if (res.success && res.user.role === "student") {
          router.push("/student");
          setUser(res.user);
          toast.success(res.message);
        } else if (res.success && res.user.role === "instructor") {
          router.push("/instructor");
          setUser(res.user);
          toast.success(res.message);
        } else {
          toast.error(res.message);
        }
      }, 500);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [otp, rep, router, type, setUser]);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px] w-72 h-72">
        <DialogHeader>
          <DialogTitle>OTP</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className="w-72 h-72 bg-white absolute m-auto inset-0 flex flex-col justify-between items-center rounded-lg p-5">
          <div className="w-full flex flex-col items-center justify-center">
            <div className="text-xl font-semibold mb-4 ">Enter OTP</div>
            <div className="  mb-4">
              Code is sent to <span className="font-semibold">{rep}</span>{" "}
            </div>
          </div>
          <InputOTP maxLength={6} value={otp} onChange={setOtp}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>

          <div className="w-full flex flex-col items-center justify-center">
            <div className=" mb-4">
              {`Didn't receive the code? `}
              <span className="text-orange-500 cursor-pointer underline">
                Resend
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OtpModal;
