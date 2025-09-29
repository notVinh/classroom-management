"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { deleteStudent } from "@/lib/queries";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const DeleteModal = ({
  isOpen,
  studentPhone,
}: {
  isOpen: (item: boolean) => void;
  studentPhone?: string;
}) => {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      isOpen(false);
    }
  }, [isOpen, open]);

  const handleDelete = async () => {
    setLoading(true);
    const res = await deleteStudent(studentPhone || "");
    if (res.success) {
      setLoading(false);
      toast.success(res.message);
      router.refresh();
      setOpen(false);
    } else {
      setLoading(false);
      toast.error(res.message);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {/* <AlertDialogTrigger asChild>{children}</AlertDialogTrigger> */}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete student
            account and remove student data from database.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>
            {loading ? (
              <Image
                src="/icons/loading.svg"
                alt="loading"
                height={30}
                width={30}
              ></Image>
            ) : (
              "Continue"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteModal;
