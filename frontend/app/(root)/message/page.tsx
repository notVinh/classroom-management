"use client";
import ChatRep from "@/components/ChatRep";
import { UserPropTypes } from "@/constants/type";
import { getUser } from "@/lib/queries";
import { userStore } from "@/lib/zustand/useUserStore";
import { User } from "lucide-react";
import React, { useEffect, useState } from "react";

const Message = () => {
  const { user: nime } = userStore();
  const [user, setUser] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await getUser();
      if (nime?.role === "student") {
        const newData = res?.user?.filter(
          (item: UserPropTypes) => item.role === "instructor"
        );
        setUser(newData);
      } else {
        const newData = res?.user?.filter(
          (item: UserPropTypes) => item.role === "student"
        );
        setUser(newData);
      }
    };
    fetchUser();
  }, [nime]);

  const [select, setSelect] = useState<UserPropTypes>();
  return (
    <div className=" h-full flex flex-row">
      <div className=" m-2 w-1/4 border rounded-lg p-2">
        {user?.map((item: UserPropTypes, index: number) => (
          <div
            key={index}
            className={`h-24 bg-gray-100 rounded-lg p-2 cursor-pointer border-2 flex ${
              select && item?.phone === select?.phone ? "border-amber-400" : ""
            } mb-2`}
            onClick={() => setSelect(item)}
          >
            <div className="flex flex-row justify-start items-center gap-3">
              <div className="h-12 w-12 bg-white border-2 flex flex-row justify-center items-center rounded-full">
                <User />
              </div>
              <div className="overflow-hidden">
                <div className="text-xl font-semibold ">{item?.name}</div>
                <div className="italic">{item?.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {select ? (
        <div className="m-2 w-3/4 border rounded-lg flex flex-col overflow-hidden bg-gray-200">
          <div className="bg-white h-16 flex flex-row gap-2">
            <div className="h-12 w-12 flex flex-row items-center justify-center bg-white border-2 rounded-full m-1">
              <User />
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-xl font-semibold">{select?.name}</div>
              <div className="flex flex-row items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <div>online</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <ChatRep phoneTo={select?.phone} phoneFrom={nime?.phone} />
          </div>
        </div>
      ) : (
        <div className="flex flex-row items-center justify-center w-3/4 text-2xl">
          Choose one person to start the conversation
        </div>
      )}
    </div>
  );
};

export default Message;
