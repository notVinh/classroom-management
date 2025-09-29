"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

import { editProfile } from "@/lib/queries";
import toast from "react-hot-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { StudentPropTypes } from "@/constants/type";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { userStore } from "@/lib/zustand/useUserStore";

const EditModal = ({
  isOpen,
  studentData,
}: {
  isOpen: (item: boolean) => void;
  studentData?: StudentPropTypes | null;
}) => {
  const router = useRouter();
  const { setUser } = userStore();
  const [open, setOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<StudentPropTypes>({
    phone: studentData?.phone,
    name: studentData?.name,
    email: studentData?.email,
    address: studentData?.address || "",
  });

  useEffect(() => {
    if (!open) {
      isOpen(false);
    }
  }, [isOpen, open]);

  const handleSubmit = async () => {
    setLoading(true);
    const res = await editProfile(formData);
    if (res.success) {
      setLoading(false);
      setUser(res.user);
      toast.success(res.message);
      router.refresh();
      setOpen(false);
    } else {
      setLoading(false);
      toast.error(res.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* <DialogTrigger asChild>
        <Button className="cursor-pointer">Add Student</Button>
      </DialogTrigger> */}
      <DialogContent className=" w-[700px] h-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold mb-4 text-center">
            Edit Student
          </DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className=" bg-white absolute inset-0 flex flex-col gap-6 rounded-lg my-20 mx-10">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              value={formData?.name}
              type="name"
              id="name"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              value={formData?.email}
              type="email"
              id="email"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          {/* <div className="flex flex-col gap-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              value={formData?.phone}
              type="phone"
              id="phone"
              placeholder="eg. 0123456789"
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />
          </div> */}
          <div className="flex flex-row gap-2">
            <div className="flex flex-col gap-2 w-full">
              <Label htmlFor="address">Address</Label>
              <Input
                value={formData?.address}
                type="address"
                id="address"
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
            </div>
            {/* <div className="flex flex-col gap-2 w-1/2">
              <Label htmlFor="role">Role</Label>
              <Input type="role" id="role" placeholder="student" />
            </div> */}
          </div>
          <div className="w-full flex flex-row items-center justify-end gap-2 my-4">
            <Button className="cursor-pointer" onClick={handleSubmit}>
              {loading ? (
                <Image
                  src="/icons/loading.svg"
                  alt="loading"
                  height={30}
                  width={30}
                ></Image>
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditModal;
