"use client";
import { getAllStudent } from "@/lib/queries";
import { studentStore } from "@/lib/zustand/useStudentStore";
import React, { useEffect } from "react";

const GetAllStudent = () => {
  const { setStudents } = studentStore();
  useEffect(() => {
    getAllStudent().then((item) => setStudents(item));
  }, [setStudents]);

  return <div></div>;
};

export default GetAllStudent;
