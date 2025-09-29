"use client";
import React, { useEffect, useState } from "react";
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
import { Textarea } from "../ui/textarea";
import { assignLesson, getAllStudent } from "@/lib/queries";
import { LessonPropTypes, StudentPropTypes } from "@/constants/type";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Image from "next/image";

const CreateLessons = () => {
  const router = useRouter();

  const [open, setOpen] = useState();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const [createItem, setCreateItem] = useState<LessonPropTypes>({
    studentPhone: [],
    title: "",
    description: "",
  });

  useEffect(() => {
    getAllStudent().then((item) => setStudents(item));
  }, []);

  const handleCreateLesson = async () => {
    if (createItem.title || createItem.description) {
      setLoading(true);
      const res = await assignLesson(createItem);
      if (res.success) {
        setLoading(false);
        router.refresh();
        toast.success(res.message);
      } else {
        setLoading(false);
        toast.error(res.message);
      }
    } else {
      toast.error("You must fill all field");
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => setOpen}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer">Assign Lesson</Button>
      </DialogTrigger>
      <DialogContent className=" w-[700px] h-[700px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold mb-4 text-center">
            Assign Lesson
          </DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className=" bg-white absolute inset-0 flex flex-col gap-6 rounded-lg my-20 mx-10 ">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              value={createItem.title}
              type="title"
              id="title"
              placeholder="eg. Math One"
              onChange={(e) =>
                setCreateItem({ ...createItem, title: e.target.value })
              }
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="desc">Desciption</Label>
            <Textarea
              value={createItem.description}
              placeholder="Type desciption here."
              className="h-20"
              onChange={(e) =>
                setCreateItem({ ...createItem, description: e.target.value })
              }
            />
          </div>
          <div className="flex flex-col gap-2 w-full ">
            <Label htmlFor="desc">Choose Student</Label>
            <div className="overflow-y-scroll overflow-x-hidden h-72 border p-2 rounded-lg">
              {students.map((item: StudentPropTypes, index) => (
                <div
                  key={index}
                  className="flex flex-row justify-between pr-4 my-3 "
                >
                  <div>{item.name}</div>
                  <input
                    type="checkbox"
                    className="cursor-pointer"
                    onChange={(e) => {
                      const isExist = createItem.studentPhone.includes(
                        item.phone || ""
                      );
                      if (e.target.checked && !isExist) {
                        setCreateItem({
                          ...createItem,
                          studentPhone: [
                            ...createItem.studentPhone,
                            item.phone || "",
                          ],
                        });
                      } else if (!e.target.checked && isExist) {
                        const exc = createItem.studentPhone.filter((phone) => {
                          return phone !== item.phone;
                        });
                        setCreateItem({
                          ...createItem,
                          studentPhone: exc,
                        });
                      }
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="w-full flex flex-row items-center justify-end gap-2">
            <Button
              variant={"secondary"}
              className="cursor-pointer"
              onClick={() =>
                setCreateItem({ ...createItem, title: "", description: "" })
              }
            >
              Clear
            </Button>
            <Button className="cursor-pointer" onClick={handleCreateLesson}>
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

export default CreateLessons;
