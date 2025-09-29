"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { ArrowLeftToLineIcon, ArrowRightToLineIcon } from "lucide-react";
import { Button } from "./ui/button";
import { instructorSideItem, studentSideItem } from "@/constants/sidebarItem";
import { userStore } from "@/lib/zustand/useUserStore";

const Sidebar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const { user } = userStore();

  const changeSidebar = () => {
    if (user?.role === "student") {
      return studentSideItem;
    } else {
      return instructorSideItem;
    }
  };

  return (
    <>
      {user && (
        <div className=" bg-white rounded-lg transition-transform duration-300 flex flex-col justify-between">
          <div className="flex flex-col gap-2 p-3 ">
            {changeSidebar().map((item, index) => (
              <Link
                key={index}
                href={item?.url || "#"}
                className={`my-1 p-3 h-10 rounded-md cursor-pointer flex items-center gap-5 text-gray-600 font-semibold hover:bg-gray-200 ${
                  pathname === item.url ? " bg-gray-300 text-white" : ""
                }`}
              >
                <Image
                  src={`/icons/${item?.icon}.svg`}
                  width={20}
                  height={20}
                  alt="sidebaricon"
                ></Image>
                {isOpen && <div className="w-32">{item.name}</div>}
              </Link>
            ))}
          </div>
          <Button
            className="m-2 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <ArrowLeftToLineIcon /> : <ArrowRightToLineIcon />}
          </Button>
        </div>
      )}
    </>
  );
};

export default Sidebar;
