import { StudentPropTypes } from "@/constants/type";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StudentStoreState {
  students: StudentPropTypes[];
  setStudents: (students: StudentPropTypes[]) => void;
  clearStudents: () => void;
}

export const studentStore = create<StudentStoreState>()(
  persist(
    (set) => ({
      students: [],
      setStudents: (students: StudentPropTypes[]) => set({ students }),
      clearStudents: () => set({ students: [] }),
    }),
    {
      name: "student",
    }
  )
);
