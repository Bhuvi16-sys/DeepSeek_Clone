"use client";

import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { useClerk, UserButton } from "@clerk/nextjs";
import { useAppContext } from "../context/AppContext";
import ChatLabel from "./ChatLabel";
import { useState } from "react";

const Sidebar = ({ expand, setExpand }) => {
  const { openSignIn } = useClerk()
  const { user } = useAppContext()
  const [openMenu, setOpenMenu] = useState({id: 0, open: false});

  return (
    <div
      className={`flex flex-col justify-between bg-[#212327] pt-7 transition-all duration-300 z-50 
      max-md:absolute max-md:h-screen
      ${expand ? "p-4 w-64" : "md:w-20 w-0 max-md:overflow-hidden"}`}
    >
      <div>
        <div
          className={`flex ${expand
              ? "flex-row gap-10 items-center"
              : "flex-col items-center gap-8"
            }`}
        >
          {/* Logo */}
          <Image
            className={expand ? "w-36" : "w-10"}
            src={expand ? assets.logo_text : assets.logo_icon}
            alt="logo"
            width={144}
            height={40}
          />

          {/* Toggle Button */}
          <div
            onClick={() => setExpand(!expand)}
            className="group relative flex items-center justify-center hover:bg-gray-500/20 transition-all duration-300 h-9 w-9 rounded-lg cursor-pointer"
          >
            <Image
              src={assets.menu_icon}
              alt="menu"
              className="md:hidden"
              width={24}
              height={24}
            />

            <Image
              src={expand ? assets.sidebar_close_icon : assets.sidebar_icon}
              alt="sidebar"
              className="hidden md:block w-7"
              width={28}
              height={28}
            />

            {/* Tooltip */}
            <div className="absolute hidden group-hover:block bg-black text-white text-xs px-2 py-1 rounded-md whitespace-nowrap -bottom-8 left-1/2 -translate-x-1/2">
              {expand ? "Close sidebar" : "Open sidebar"}

              <div className="absolute w-3 h-3 bg-black rotate-45 left-1/2 -top-1.5 -translate-x-1/2" />
            </div>
          </div>
        </div>

        {/* New Chat Button */}
        <button
          className={`mt-8 flex items-center justify-center cursor-pointer ${expand
              ? "bg-primary hover:opacity-90 rounded-2xl gap-2 p-2.5 w-max"
              : "group relative h-9 w-9 mx-auto hover:bg-gray-500/30 rounded-lg"
            }`}
        >
          <Image
            src={expand ? assets.chat_icon : assets.chat_icon_dull}
            alt="chat"
            className={expand ? "w-6" : "w-7"}
            width={28}
            height={28}
          />

          {/* Tooltip (collapsed state) */}
          {!expand && (
            <div className="absolute w-max -top-12 -right-12 opacity-0 group-hover:opacity-100 transition bg-black text-white text-sm px-3 py-2 rounded-lg shadow-lg pointer-events-none">
              New Chat
              <div className="w-3 h-3 absolute bg-black rotate-45 left-4 -bottom-1.5" />
            </div>
          )}

          {expand && <p className="text-sm font-medium text-white">New Chat</p>}
        </button>
        <div className={`mt-8 text-white/25 text-sm ${expand ? "block" : "hidden"}`}>
          <p className="my-1">Recents</p>
          {/* chatlabel */}
          <ChatLabel id={1} label="Recents" openMenu={openMenu} setOpenMenu={setOpenMenu}/>

        </div>
      </div>
      <div>
        <div className={`flex items-center cursor-pointer group relative ${expand ? "gap-1 text-sm p-2.5 border border-primary rounded-lg hover:bg-white/10 cursor-pointer " : "h-10 w-10 mx-auto hover:bg-gray-500/30 rounded-lg"}`}>
          <Image className={expand ? "w-5" : "w-6.5 mx-auto"} src={expand ? assets.phone_icon : assets.arrow_icon_dull} alt="" />
          <div className={`absolute -top-60 pb-8 ${!expand && "-right-40"}opacity-0 group-hover:opacity-100 hidden group-hover:block teansition`}>
            <div className="relative w-max bg-black text-white text-sm p-3 rounded-lg shadow-lg">
              <Image src={assets.qrcode} alt=" " className="w-44" />
              <p>
                Scan to get DeepSeek App
              </p>
              <div className={`w-3 h-3 absolute bg-black/90 rotate-45 ${expand ? "right-1/2" : "left-4"}-bottom-1.5`}>
              </div>
            </div>
          </div>
          {expand && <><span>Get App</span> <Image alt="" src={assets.new_icon} /></>}

        </div>
        <div onClick={user ? null : openSignIn}
          className={`flex items-center ${expand ? "hover:bg-white/10 rounded-lg " : "justify-center w-full"}gap-3 text-white/60 text-sm p-2 mt-2 cursor-pointer `}>
            {
              user ? <UserButton/> : <Image src={assets.profile_icon} alt="" className="w-7" />
            }
          
          {expand && <span className="ml-2 text-sm text-white/50">My Profile</span>}
        </div>
      </div>





    </div>
  );
};

export default Sidebar;
