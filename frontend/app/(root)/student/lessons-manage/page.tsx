"use client";
import { SortSelect } from "@/components/SortSelect";
import ConfirmDone from "@/components/student/ConfirmDone";
import { Input } from "@/components/ui/input";
import { LessonPropTypes } from "@/constants/type";
import { getMyLessons } from "@/lib/queries";
import { changeTimestamp } from "@/lib/utils";
import { userStore } from "@/lib/zustand/useUserStore";
import React, { useEffect, useState } from "react";

const LessonsManage = () => {
  const { user } = userStore();

  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    const getLesson = async () => {
      const res = await getMyLessons(user?.phone);
      console.log(res);
      setLessons(res);
    };
    getLesson();
  }, [user]);

  return (
    <div className="flex flex-col h-full">
      <div className="border mx-24 my-5 rounded-lg p-5 h-11/12 ">
        <div className="text-2xl font-semibold py-2">My Lessons</div>
        <div className="flex flex-row justify-between items-center py-3">
          <div className="font-semibold">
            {lessons?.length > 0 ? lessons?.length : 0} lessons
          </div>
          <div className="flex flex-row gap-2">
            <Input placeholder="Search" />
            <SortSelect />
          </div>
        </div>
        <div className="flex flex-row py-4 bg-gray-100 text-gray-600">
          <div className="w-3/12 text-center">Title</div>
          <div className="w-3/12 text-center">Description</div>
          <div className="w-3/12 text-center">Assign Time</div>
          <div className="w-2/12 text-center">Confirm Done</div>
        </div>
        <div>
          {lessons?.length > 0 ? (
            lessons.map((item: LessonPropTypes, index: number) => (
              <div
                className="flex flex-row items-center py-3 text-gray-700 font-semibold border-b"
                key={index}
              >
                <div className="w-3/12 text-center">{item.title}</div>
                <div className="w-3/12 text-center">{item.description}</div>
                <div className="w-3/12 text-center cursor-pointer">
                  {changeTimestamp(item.createdAt || "")}
                </div>

                <div className="w-2/12 text-center flex flex-col items-center justify-center text-xl font-bold">
                  <ConfirmDone
                    phoneNumber={user?.phone}
                    lessonId={item.id || ""}
                    doneList={item.done || []}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className=" h-80 flex flex-row justify-center items-center">
              {` You don't have any homework, please wait your teacher.`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonsManage;
