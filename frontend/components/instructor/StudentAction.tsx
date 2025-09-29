"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getStudent } from "@/lib/queries";
import { EditIcon, Eye, Menu, Trash } from "lucide-react";
import { useState } from "react";
import { StudentPropTypes } from "@/constants/type";
import ViewModal from "./ViewModal";
import DeleteModal from "./DeleteModal";
import EditModal from "./EditModal";

export function StudentAction({
  currentStudent,
}: {
  currentStudent: StudentPropTypes;
}) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const [studentData, setStudentData] = useState();

  const handleView = async () => {
    const res = await getStudent(currentStudent.phone || "");
    if (res.success) {
      setStudentData({ ...res.student, lesson: res.lesson });
      setOpenView(true);
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Menu className="cursor-pointer" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem className="cursor-pointer" onClick={handleView}>
              View Profile
              <DropdownMenuShortcut>
                <Eye />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={() => setOpenEdit(true)}
            >
              Edit Profile
              <DropdownMenuShortcut>
                <EditIcon />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-red-600 hover:text-white hover:bg-red-600 cursor-pointer"
              onClick={() => setOpenDelete(true)}
            >
              Delete Student
              <DropdownMenuShortcut>
                <Trash className="text-red-600" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {openEdit && (
        <EditModal
          isOpen={(item) => setOpenEdit(item)}
          studentData={currentStudent}
        />
      )}
      {openView && (
        <ViewModal
          isOpen={(item) => setOpenView(item)}
          studentData={studentData}
        />
      )}
      {openDelete && (
        <DeleteModal
          isOpen={(item) => setOpenDelete(item)}
          studentPhone={currentStudent?.phone}
        />
      )}
    </>
  );
}
