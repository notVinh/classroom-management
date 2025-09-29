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
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { addStudent } from "@/lib/queries";
import toast from "react-hot-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";

const CreateStudent = () => {
  const router = useRouter();
  const [open, setOpen] = useState();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleSubmit = async () => {
    setLoading(true);
    const res = await addStudent(formData.name, formData.email, formData.phone);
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
    <Dialog open={open} onOpenChange={() => setOpen}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer">Add Student</Button>
      </DialogTrigger>
      <DialogContent className=" w-[700px] h-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold mb-4 text-center">
            Add Student
          </DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className=" bg-white absolute inset-0 flex flex-col gap-6 rounded-lg my-20 mx-10">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              type="name"
              id="name"
              placeholder="eg. Dang Quang Vinh"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              type="email"
              id="email"
              placeholder="eg. vinh@gmail.com"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              type="phone"
              id="phone"
              placeholder="eg. 0123456789"
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />
          </div>
          <div className="flex flex-row gap-2">
            {/* <div className="flex flex-col gap-2 w-full">
              <Label htmlFor="address">Address</Label>
              <Input
                type="address"
                id="address"
                placeholder="eg. 23 Au Co, tp. Ho Chi Minh"
              />
            </div> */}
            {/* <div className="flex flex-col gap-2 w-1/2">
              <Label htmlFor="role">Role</Label>
              <Input type="role" id="role" placeholder="student" />
            </div> */}
          </div>
          <div className="w-full flex flex-row items-center justify-end gap-2 my-4">
            <Button variant={"secondary"} className="cursor-pointer">
              Clear
            </Button>
            <Button className="cursor-pointer" onClick={handleSubmit}>
              {loading ? (
                <Image
                  src="/icons/loading.svg"
                  alt="loading"
                  height={30}
                  width={30}
                ></Image>
              ) : (
                "Create"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateStudent;
