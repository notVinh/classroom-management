"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { CheckSquareIcon, CircleX } from "lucide-react";
import { LessonPropTypes } from "@/constants/type";
import { studentStore } from "@/lib/zustand/useStudentStore";
import { deleteLesson } from "@/lib/queries";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";

const ProgressAssign = ({ lessons }: { lessons: LessonPropTypes }) => {
  const router = useRouter();
  const [open, setOpen] = useState<boolean>();
  const { students } = studentStore();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    const res = await deleteLesson(lessons?.title || "");
    if (res.success) {
      setLoading(false);
      setOpen(false);
      toast.success(res.message);
      router.refresh();
    } else {
      setLoading(false);
      toast.error(res.message);
    }
  };

  console.log(students);

  return (
    <div>
      <Dialog open={open} onOpenChange={() => setOpen}>
        <DialogTrigger asChild>
          <Button className="cursor-pointer">Detail</Button>
        </DialogTrigger>
        <DialogContent className=" w-[700px] h-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold mb-4 text-center">
              Assign Lessons
            </DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>

          <div className=" bg-white absolute inset-0 flex flex-col gap-1 rounded-lg my-20 mx-10 justify-between">
            <div className="flex flex-col gap-4 border p-3">
              <div className="flex justify-between text-lg font-semibold">
                <div>Assign</div>
                <div className="pr-3">Done</div>
              </div>
              <div className="flex flex-col gap-4 h-60 overflow-x-hidden overflow-y-auto pr-3">
                {lessons?.studentPhone?.map((item, index) => {
                  const currentStudent = students?.find(
                    (student) => student.phone === item
                  );
                  return (
                    <div
                      className="flex justify-between border-b py-1"
                      key={index}
                    >
                      <div>{currentStudent?.name}</div>
                      {lessons?.done?.every((dones) => dones === item) ? (
                        <CheckSquareIcon className="text-green-600" />
                      ) : (
                        <CircleX className="text-red-600" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="w-full flex flex-row items-center justify-between gap-2 my-4">
              {`${lessons?.done ? lessons?.done?.length : 0} / ${
                lessons?.studentPhone?.length
              }`}
              {` `}
              students have done
              <Button
                className="cursor-pointer bg-red-600 text-white hover:bg-white hover:text-red-600 border"
                onClick={handleDelete}
              >
                {loading ? (
                  <Image
                    src="/icons/loading.svg"
                    alt="loading"
                    height={30}
                    width={30}
                  ></Image>
                ) : (
                  "Delete"
                )}
              </Button>
              <Button className="cursor-pointer">Done</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProgressAssign;
