"use client";
import { markDone } from "@/lib/queries";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ConfirmDone = ({
  phoneNumber,
  lessonId,
  doneList,
}: {
  phoneNumber: string;
  lessonId: string;
  doneList?: string[];
}) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleConfirm = async () => {
    setLoading(true);
    const res = await markDone(phoneNumber, lessonId);
    if (res.success) {
      setLoading(false);
      toast.success(res.message);
      router.refresh();
    } else {
      setLoading(false);
      toast.error(res.message);
    }
  };

  return (
    <>
      {loading ? (
        <Image
          src="/icons/loading.svg"
          alt="loading"
          height={20}
          width={20}
        ></Image>
      ) : (
        <input
          checked={doneList?.includes(phoneNumber)}
          type="checkbox"
          className="w-5 h-5 cursor-pointer"
          onChange={handleConfirm}
        />
      )}
    </>
  );
};

export default ConfirmDone;
