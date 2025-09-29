"use client";
import React, { useEffect, useRef, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { SendHorizonalIcon, User } from "lucide-react";

import { io } from "socket.io-client";
import { getConversations, updateConversations } from "@/lib/queries";
import { MessagePropTypes } from "@/constants/type";

const socket = io(process.env.NEXT_PUBLIC_API_URL, {
  withCredentials: true,
});

const PersonTwo = ({ data }: { data: MessagePropTypes }) => (
  <div className="flex flex-row gap-1 text-gray-500">
    <div className="h-10 w-10 bg-white flex flex-row items-center justify-center rounded-full">
      <User />
    </div>
    <div className="bg-white justify-start max-w-96 rounded-lg p-2 break-all">
      {data.message}
    </div>
  </div>
);

const PersonOne = ({ data }: { data: MessagePropTypes }) => (
  <div className="flex flex-row gap-1 self-end text-white">
    <div className="bg-blue-400 justify-start max-w-96 rounded-lg p-2 break-all">
      {data.message}
    </div>
    <div className="h-10 w-10 bg-blue-400 flex flex-row items-center justify-center rounded-full">
      <User />
    </div>
  </div>
);

const ChatRep = ({
  phoneTo,
  phoneFrom,
}: {
  phoneTo?: string;
  phoneFrom?: string;
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [conversations, setConversations] = useState<
    Record<string, MessagePropTypes[]>
  >({});
  const [msg, setMsg] = useState("");

  const getDocId = (p1: string, p2: string) => {
    return [p1, p2].sort().join("_");
  };
  const currentDocId = getDocId(phoneFrom ?? "", phoneTo ?? "");

  const messages = React.useMemo(
    () => conversations[currentDocId] || [],
    [conversations, currentDocId]
  );

  useEffect(() => {
    const fetchConvo = async () => {
      if (
        typeof phoneTo === "string" &&
        phoneTo !== "" &&
        typeof phoneFrom === "string" &&
        phoneFrom !== ""
      ) {
        const res = await getConversations(phoneTo, phoneFrom);
        if (res) {
          setConversations((prev) => ({
            ...prev,
            [currentDocId]: Array.isArray(res.messages) ? res.messages : [],
          }));
        }
      }
    };
    if (
      typeof phoneTo === "string" &&
      phoneTo !== "" &&
      typeof phoneFrom === "string" &&
      phoneFrom !== ""
    )
      fetchConvo();
  }, [phoneTo, phoneFrom, currentDocId]);

  useEffect(() => {
    if (!phoneTo || !phoneFrom) return;

    const currentDocId = getDocId(phoneFrom, phoneTo);
    let timer: NodeJS.Timeout;

    if (messages.length > 0) {
      timer = setTimeout(async () => {
        try {
          await updateConversations(currentDocId, messages);
        } catch (err) {
          console.log(err);
        }
      }, 5000);
    }

    return () => {
      clearTimeout(timer);
      if (messages.length > 0) {
        (async () => {
          try {
            await updateConversations(currentDocId, messages);
          } catch (err) {
            console.log(err);
          }
        })();
      }
    };
  }, [phoneTo, phoneFrom, messages]);

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setConversations((prev) => ({
        [data.roomId]: Array.isArray(prev[data.roomId])
          ? [...prev[data.roomId], data]
          : [data],
      }));
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  const sendMessage = () => {
    if (msg.trim() !== "") {
      const newMsg = { from: phoneFrom, message: msg, isSeen: false };

      socket.emit("send_message", {
        ...newMsg,
        to: phoneTo,
        roomId: currentDocId,
      });

      setMsg("");
    }
  };

  const render = () => {
    return Array.isArray(messages)
      ? messages.map((item, index) =>
          item.from === phoneFrom ? (
            <PersonOne key={index} data={item} />
          ) : (
            <PersonTwo key={index} data={item} />
          )
        )
      : null;
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      <div className="flex flex-col gap-2 mt-1 h-[30rem] bg-gray-200 overflow-auto overflow-x-hidden px-1">
        {render()}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-3 bg-white flex flex-row gap-2 flex-1">
        <Textarea
          value={msg}
          placeholder="nhap tin nhan cua ban"
          className="h-20 max-h-20 min-h-20"
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />
        <div
          className="w-12 h-12 p-3 mx-2 border-2 rounded-full flex items-center justify-center cursor-pointer"
          onClick={sendMessage}
        >
          <SendHorizonalIcon />
        </div>
      </div>
    </>
  );
};

export default ChatRep;
