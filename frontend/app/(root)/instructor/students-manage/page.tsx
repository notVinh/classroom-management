import CreateStudent from "@/components/instructor/CreateStudent";
import { SortSelect } from "@/components/SortSelect";
import { StudentAction } from "@/components/instructor/StudentAction";
import { Input } from "@/components/ui/input";
import { StudentPropTypes } from "@/constants/type";
import { getAllStudent } from "@/lib/queries";
import React from "react";

const StudentsManage = async () => {
  const students = await getAllStudent();

  const studentColumn = ["Name", "Phone", "Email"];

  return (
    <div className="flex flex-col h-full">
      <div className="border mx-24 my-5 rounded-lg p-5 h-11/12 ">
        <div className="text-2xl font-semibold py-2">Manage Students</div>
        <div className="flex flex-row justify-between items-center py-3 mr-4">
          <div className="font-semibold">{students.length} students</div>
          <div className="flex flex-row gap-2">
            <CreateStudent />
            <Input placeholder="Search" />
            <SortSelect />
          </div>
        </div>
        <div className="flex flex-row py-4 bg-gray-100 text-gray-600 mr-4">
          {studentColumn.map((item, index) => (
            <div key={index} className="w-3/12 text-center">
              {item}
            </div>
          ))}
          <div className="w-1/12 text-center">Verify</div>
          <div className="w-2/12 text-center">Actions</div>
        </div>
        <div className=" h-[24rem] overflow-scroll overflow-x-hidden">
          {students &&
            students.map((item: StudentPropTypes, index: number) => (
              <div
                className="flex flex-row items-center py-3 text-gray-700 font-semibold border-b"
                key={index}
              >
                <div className="w-3/12 text-center">{item.name}</div>
                <div className="w-3/12 text-center">{item.email}</div>
                <div className="w-3/12 text-center">{item.phone}</div>
                <div className="w-1/12 text-center flex flex-col items-center justify-center">
                  <div
                    className={`w-2 h-2 ${
                      item.isVerify ? "bg-green-400" : "bg-gray-300"
                    } rounded-full`}
                  ></div>
                </div>
                <div className="w-2/12 text-center flex flex-col items-center justify-center text-xl font-bold">
                  <StudentAction currentStudent={item} />
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StudentsManage;
