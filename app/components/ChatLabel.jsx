import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const ChatLabel = ({ id, label = "Chat Name Here", openMenu, setOpenMenu }) => {
  const isOpen = openMenu.id === id && openMenu.open;

  return (
    <div className="group flex items-center justify-between p-2 text-white/80 hover:bg-white/10 rounded-lg text-sm cursor-pointer">
      <p className="truncate max-w-[75%]">{label}</p>

      {/* Three dots button */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setOpenMenu(
            isOpen ? { id: 0, open: false } : { id: id, open: true }
          );
        }}
        className="relative flex items-center justify-center h-6 w-6 aspect-square hover:bg-black/80 rounded-lg"
      >
        <Image
          src={assets.three_dots}
          alt="menu"
          width={16}
          height={16}
          className="w-4"
        />

        {/* Dropdown */}
        <div
          className={`absolute -right-36 top-6 bg-gray-700 rounded-xl w-max p-2 ${
            isOpen ? "block" : "hidden"
          }`}
        >
          <div className="flex items-center gap-3 hover:bg-white/10 px-3 py-2 rounded-lg">
            <Image
              src={assets.pencil_icon}
              alt="rename"
              width={16}
              height={16}
              className="w-4"
            />
            <p>Rename</p>
          </div>

          <div className="flex items-center gap-3 hover:bg-white/10 px-3 py-2 rounded-lg">
            <Image
              src={assets.delete_icon}
              alt="delete"
              width={16}
              height={16}
              className="w-4"
            />
            <p>Delete</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatLabel;
