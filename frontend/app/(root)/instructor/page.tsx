"use client";
import { getAllStudent } from "@/lib/queries";
import { studentStore } from "@/lib/zustand/useStudentStore";
import React, { useEffect } from "react";

const InstructorDashboard = () => {
  const { setStudents } = studentStore();
  useEffect(() => {
    getAllStudent().then((item) => setStudents(item));
  }, [setStudents]);
  return (
    <div className="flex flex-row justify-center items-center h-full text-xl">
      Welcome to instructor dashboard
    </div>
  );
};

export default InstructorDashboard;
