"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { StudentPropTypes } from "@/constants/type";
import { CheckSquareIcon, CircleX } from "lucide-react";

const ViewModal = ({
  isOpen,
  studentData,
}: {
  isOpen: (item: boolean) => void;
  studentData?: StudentPropTypes;
}) => {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) {
      isOpen(false);
    }
  }, [isOpen, open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* <DialogTrigger asChild>
        <Button className="cursor-pointer">Add Student</Button>
      </DialogTrigger> */}
      <DialogContent className=" w-[700px] h-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold mb-4 text-center">
            View Profile Student
          </DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className=" bg-white absolute inset-0 flex flex-col gap-6 rounded-lg my-20 mx-10">
          <div className="flex flex-row gap-2 items-center">
            <Label className="underline">Name:</Label>
            <div className="text-gray-700">{studentData?.name}</div>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <Label className="underline">Username:</Label>
            <div className="text-gray-700">{studentData?.username}</div>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <Label className="underline">Email:</Label>
            <div className="text-gray-700">{studentData?.email}</div>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <Label className="underline">Phone number:</Label>
            <div className="text-gray-700">{studentData?.phone}</div>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <Label className="underline">Address:</Label>
            <div className="text-gray-700">{studentData?.address}</div>
          </div>
          <div className="flex flex-col gap-2">
            {/* <Label className="underline">Assign Lessons:</Label> */}
            <div className="flex justify-between ">
              <Label className="underline">Assign Lessons:</Label>
              <Label className="underline mr-4">Done:</Label>
            </div>
            <div className="border w-full h-40 rounded-lg p-2 overflow-scroll overflow-x-hidden text-gray-700">
              {studentData?.lesson?.map(
                (item: { title: string; done: string[] }, index) => (
                  <div
                    key={index}
                    className="flex flex-row justify-between my-2 border-b pb-1"
                  >
                    <div>- {item.title}</div>
                    <div>
                      {item?.done?.every(
                        (done) => done === studentData.phone
                      ) ? (
                        <CheckSquareIcon className="text-green-600" />
                      ) : (
                        <CircleX className="text-red-600" />
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
          <div className="w-full flex flex-row items-center justify-end gap-2 my-4">
            <DialogClose className="cursor-pointer bg-black py-2 px-5 rounded-lg text-white">
              Back
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewModal;
