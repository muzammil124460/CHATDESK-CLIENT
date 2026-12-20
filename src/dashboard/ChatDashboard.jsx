
import React, { useState, useEffect, useRef } from "react";
import SettingsModal from "./Setting";
import {
  FiGithub,
  FiPlus,
  FiSearch,
  FiMessageSquare,
  FiTrash2,
  FiMoreHorizontal,
  FiSettings,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiSend,
  FiPaperclip,
  FiMic,
  FiChevronDown,
  FiCode,
  FiZap,
  FiCommand,
  FiCheck,
  FiCpu,
  FiGrid,
  FiCopy,
  FiEdit3,
  FiStar,
  FiClock,
  FiSidebar,
  FiArrowUpRight,
  FiRefreshCw,
  FiShield,
} from "react-icons/fi";
import SidebarSkeleton from "../Skeleton/SidebarSkeleton";

import { SiGmail } from "react-icons/si";
const initialChats = {
  messages: [
   
  ],
}






const suggestions = [
  {
    icon: <FiCode />,
    title: "Write code",
    description: "Build APIs and solve programming problems.",
    prompt: "Help me build a REST API using FastAPI.",
  },
  {
    icon: <FiZap />,
    title: "Automate tasks",
    description: "Automate repetitive everyday workflows.",
    prompt: "How can I automate tasks using AI agents?",
  },
  {
    icon: <FiCommand />,
    title: "Learn something",
    description: "Understand technical concepts simply.",
    prompt: "Explain how multi-agent AI systems work.",
  },
  {
    icon: <FiGrid />,
    title: "Explore ideas",
    description: "Brainstorm and find better solutions.",
    prompt: "Give me ideas to improve my ChatDesk project.",
  },
];

function Avatar({ size = "h-10 w-10" }) {
  return (
    <div
      className={`${size} flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#818CF8] to-[#4F46E5] text-white shadow-lg shadow-indigo-500/20`}
    >
      <FiCpu className="text-xl" />
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 animate-fadeIn">
      <Avatar size="h-9 w-9" />
      <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#151E32] px-4 py-3">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#818CF8]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#818CF8] [animation-delay:150ms]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#818CF8] [animation-delay:300ms]" />
      </div>
    </div>
  );
}

  const getActionTheme = (action) => {
  const gmailActions = [
    "trash_email",
    "interrupts",
    "send_draft",
  ];

  const githubActions = [
    "create_issue",
    "update_issue",
  ];

  if (gmailActions.includes(action)) {
    return {
      name: "Gmail",
      icon: <SiGmail />,

      container:
         "border-white/20 bg-gray-100",

      header: "text-gray-800 ",
      iconBox: " shadow- bg-gray-300/10 text-red-600",
      accent: "text-black",
      actionBox: "border-white/20 bg-blue-500/[0.06]",

      button:
        "bg-white hover:bg-gray-100  text-gray-900",

      bubble:
        " bg-gradient-to-br from-white/[0.10] to-[#151E32]",
    };
  }

  if (githubActions.includes(action)) {
    return {
      name: "GitHub",
      icon: <FiGithub />,

      container:
        "border-white/15 bg-gradient-to-br from-white/[0.10] via-[#151E32] to-black/30",

      header: "text-white",
      iconBox: "border-white/15 bg-white/10 text-white",
      accent: "text-gray-200",
      actionBox: "border-white/15 bg-white/[0.05]",

      button:
        "bg-gradient-to-r from-gray-100 to-white hover:from-white hover:to-gray-200 text-black",

      bubble:
        "border-white/15 bg-gradient-to-br from-white/[0.08] to-[#151E32]",
    };
  }

  return {
    name: "Agent",
    icon: <FiShield />,

    container:
      "border-indigo-500/20 bg-gradient-to-br from-indigo-500/[0.12] via-[#151E32] to-[#0B1120]",

    header: "text-indigo-400",
    iconBox: "border-indigo-500/20 bg-indigo-500/10 text-indigo-400",
    accent: "text-indigo-400",
    actionBox: "border-indigo-500/20 bg-indigo-500/[0.06]",

    button:
      "bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white",

    bubble:
      "border-indigo-500/20 bg-gradient-to-br from-indigo-500/[0.10] to-[#151E32]",
  };
};
function Message({ message }) {
  const isUser = message.role === "user";

  const theme = getActionTheme(message.agent || message.action);
  const isAgentMessage = !isUser && message.agent;
  return (
    <div
      className={`flex gap-3 sm:gap-4 animate-fadeIn ${isUser ? "justify-end" : "justify-start"
        }`}
    >
      {!isUser && <Avatar size="h-9 w-9" />}

      <div
        className={`min-w-0 max-w-[88%] md:max-w-[78%] ${isUser
            ? "rounded-2xl rounded-tr-sm bg-[#6366F1] px-5 py-4 text-white"
            : `rounded-2xl border px-5 py-4 text-gray-200 ${
    isAgentMessage
      ? theme.bubble
      : "border-white/10 bg-[#151E32]/70"
  }`
          }`}
      >
        {!isUser && (
          <div className="mb-3 flex items-center gap-2">
           <span className={`text-sm font-semibold ${
  isAgentMessage ? theme.header : "text-white"
}`}>
  {isAgentMessage ? theme.name : "ChatDesk"}
</span>

{isAgentMessage && (
  <span className="text-lg">{theme.icon}</span>
)}
            <span className="rounded-md bg-[#6366F1]/15 px-2 py-1 text-[9px] font-bold tracking-wider text-[#A5B4FC]">
              AI ASSISTANT
            </span>
          </div>
        )}

        <div className="whitespace-pre-wrap break-words text-sm leading-7">
          {message.message?.split(/(```[\s\S]*?```)/g).map((part, i) => {
            if (part.startsWith("```")) {
              const code = part
                .replace(/^```\w*\n?/, "")
                .replace(/```$/, "");

              return (
                <div
                  key={i}
                  className="my-4 overflow-hidden rounded-xl border border-white/10 bg-[#080E1A]"
                >
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                    <span className="text-xs text-gray-400">Code</span>
                    <button
                      onClick={() =>
                        navigator.clipboard?.writeText(code)
                      }
                      className="text-gray-500 hover:text-white"
                      title="Copy code"
                    >
                      <FiCopy />
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4 text-xs leading-6 text-[#A5B4FC]">
                    <code>{code}</code>
                  </pre>
                </div>
              );
            }

            return <span key={i}>{part}</span>;
          })}
        </div>

        {!isUser && (
          <div className="mt-4 flex items-center gap-4 text-gray-500">
            <button
              onClick={() =>
                navigator.clipboard?.writeText(message.message)
              }
              title="Copy response"
              className="transition hover:text-white"
            >
              <FiCopy />
            </button>
            <button
              title="Regenerate response (demo)"
              className="transition hover:text-white"
            >
              <FiRefreshCw />
            </button>
            <span className="text-[10px]">ChatDesk AI</span>
          </div>
        )}
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#202D47]">
          <FiUser />
        </div>
      )}
    </div>
  );
}

function Sidebar({
  chats,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
  mobileOpen,
  setMobileOpen,
  showsettingfun,
  scroll,
  


}) {
  const [search, setSearch] = useState("");
  const [menuId, setMenuId] = useState(null);
const [user, setUser] = useState({
  id: null,
  name: "",
  email: "",
  profile_picture: ""
});
  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(search.toLowerCase())
  );



  // create new chat function

  const getProfile = async () => {
  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/chat/profile`,
      {
        method: "GET",
        credentials: "include"
      }
    );

    const data = await res.json();

    if (res.status === 401) {
      window.location.replace("/");
      return null;
    }

    if (!res.ok) {
      throw new Error(data.detail || "Failed to fetch profile");
    }
    console.log("profile=>",data)

    return data;

  } catch (error) {
    console.log("Profile Error:", error);
    return null;
  }
};

useEffect(() => {
  const fetchProfile = async () => {
    const data = await getProfile();

    if (data) {



      setUser({
        id:data.id,
        name:data.name,
        email:data.email,
        profile_picture:data.profile_picture

        
      });
    }
  };

  fetchProfile()
  console.log("USER+>",user);
}, []);
  return (
    
      scroll ? (<SidebarSkeleton/>) :
      ( <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-white/[0.07] bg-[#151E32] transition-transform duration-300 lg:static lg:z-0 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        {/* Logo */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
          <div className="flex items-center gap-3">
            <Avatar />
            <div>
              <h1 className="text-xl font-bold">
                Chat<span className="text-[#818CF8]">Desk</span>
              </h1>
              <p className="text-[9px] tracking-[0.2em] text-gray-500">
                AI WORKSPACE
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="text-xl text-gray-400 lg:hidden"
          >
            <FiX />
          </button>
        </div>

        {/* New Chat */}
        <div className="px-4 pt-5">
          <button
            onClick={() => {
              onNewChat();
              setMobileOpen(false);
            }}
            className="flex w-full items-center justify-between rounded-xl bg-[#6366F1] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/30 transition hover:bg-[#4F46E5] active:scale-[0.98]"
          >
            <span className="flex items-center gap-3">
              <FiPlus className="text-lg" />
              New conversation
            </span>
            <span className="rounded-md bg-white/15 px-2 py-1 text-[9px]">
              NEW
            </span>
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pt-5">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0B1120]/70 px-3 py-3 focus-within:border-[#6366F1]/60">
            <FiSearch className="text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full bg-transparent text-xs text-white outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Chat History */}
        <div className="mt-7 flex-1 overflow-y-auto px-3">
          <div className="mb-3 flex items-center justify-between px-2">
            <p className="text-[10px] font-bold tracking-[0.16em] text-gray-500">
              RECENT CHATS
            </p>
            <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-gray-500">
              {chats.length}
            </span>
          </div>

          <div className="space-y-1">
            {filteredChats.map((chat) => (
              <div key={chat.id} className="group relative">
                <button
                  onClick={() => {
                    onSelect(chat.id);
                    setMobileOpen(false);
                    setMenuId(null);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${activeId === chat.id
                      ? "border border-[#6366F1]/20 bg-[#6366F1]/15 text-white"
                      : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                    }`}
                >
                  <FiMessageSquare className="shrink-0 text-sm" />
                  <span className="min-w-0 flex-1 truncate text-xs font-medium">
                    {chat.title}
                  </span>
                </button>

                <button
                  onClick={() =>
                    setMenuId(menuId === chat.id ? null : chat.id)
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-gray-500 opacity-0 transition hover:bg-white/10 hover:text-white group-hover:opacity-100"
                >
                  <FiMoreHorizontal />
                </button>

                {menuId === chat.id && (
                  <div className="absolute right-2 top-10 z-20 w-36 rounded-xl border border-white/10 bg-[#202D47] p-1 shadow-2xl">
                    <button
                      onClick={() => {
                        onDelete(chat.id);
                        setMenuId(null);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-red-400 hover:bg-red-500/10"
                    >
                      <FiTrash2 />
                      Delete chat
                    </button>
                  </div>
                )}
              </div>
            ))}

            {filteredChats.length === 0 && (
              <p className="px-3 py-5 text-center text-xs text-gray-500">
                No conversations found.
              </p>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="shrink-0 border-t border-white/[0.07] p-4">
          <button onClick={() => showsettingfun()} className="mb-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white">
            <FiSettings />
            Settings
          </button>
          {
            console.log(user,"--------------------------")
          }

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0B1120]/60 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl font-bold">
{user.name?.charAt(0) || "U"}          

  </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">
                {user?.name}
              </p>
              <p className="text-[10px] text-gray-500">
                Personal workspace
              </p>
            </div>
            <button
              title="Logout"
              onClick={() => (window.location.href = "/auth/logout")}
              className="text-gray-500 transition hover:text-white"
            >
              <FiLogOut />
            </button>
          </div>
        </div>
      </aside>
    </>)

    
   
  );
}

function ChatArea({ chat, Messages, onSend, loading, onNewChat,approval ,set_approval }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
const [isEditingApproval, setIsEditingApproval] = useState(false);
const [editedInstruction, setEditedInstruction] = useState("");
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [Messages?.messages, loading]);

  console.log("chat message", Messages)
  console.log("chat ", chat)


  const isEmpty = !Messages || Messages.messages?.length === 0;

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend("message", null, input.trim());
    setInput("");
  };



  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-y-scroll bg-[#0B1120]">
      {/* Header */}
      <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#151E32] text-[#818CF8]">
            <FiMessageSquare />
          </div>

          <div>
            <h2 className="max-w-[180px] truncate text-sm font-semibold text-white md:max-w-xs">
              {isEmpty ? "New Conversation" : chat?.title}
            </h2>
            <p className="mt-0.5 text-[10px] text-gray-500">
              Your AI workspace
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-3 py-1.5 text-[10px] text-green-400 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
            Online
          </span>

          <button
            onClick={onNewChat}
            title="New chat"
            className="rounded-xl border border-white/10 bg-[#151E32] p-2.5 text-gray-400 transition hover:border-[#6366F1]/40 hover:text-white"
          >
            <FiPlus />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-8 md:px-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          {isEmpty ? (
            <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
              <div className="relative mb-7">
                <div className="absolute inset-0 animate-pulse rounded-full bg-[#6366F1]/20 blur-2xl" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-[#818CF8]/30 bg-gradient-to-br from-[#6366F1]/30 to-[#151E32] shadow-xl shadow-indigo-500/20">
                  <FiCpu className="text-4xl text-[#A5B4FC]" />
                </div>
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#818CF8]">
                Welcome to ChatDesk
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                What can I help you
                <span className="mt-2 block bg-gradient-to-r from-[#818CF8] to-[#C4B5FD] bg-clip-text text-transparent">
                  with today?
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500">
                Ask questions, write code, automate tasks, and
                manage your connected applications with AI.
              </p>

              <div className="mt-12 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
                {suggestions.map((item) => (
                  <button
                    key={item.title}
                    onClick={() => onSend(item.prompt)}
                    className="group rounded-2xl border border-white/[0.07] bg-[#151E32]/70 p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[#6366F1]/50 hover:bg-[#151E32]"
                  >
                    <div className="mb-4 text-xl text-[#818CF8] transition group-hover:scale-110">
                      {item.icon}
                    </div>
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {item.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {Messages?.messages?.map((message) => (
                <Message key={message.id} message={message} />
              ))}
              {loading && <TypingIndicator />}
            </>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      

<div className="shrink-0 px-4 pb-5 pt-3 md:px-10 md:pb-8 ">
  <div className="mx-auto max-w-4xl ">

    <div
      className={`rounded-2xl border p-4 shadow-xl transition-all duration-300 ${
        approval?.active
          ? getActionTheme(approval.data.action).container
          : "border-white/10 bg-[#151E32]"
      }`}
    >

      {approval?.active ? (
        (() => {
          const action = approval.data.action;
          const theme = getActionTheme(action);

          const handleReject = () => {
            onSend("response", "rejected", null);
            set_approval({ ...approval, active: false });
            setIsEditingApproval(false);
          };

          const handleApprove = () => {
            const instruction =
              editedInstruction.trim() || null;

            let action = editedInstruction.trim()?"edit":"approved"

            onSend("response",action, instruction);
            set_approval({ ...approval, active: false });
            setIsEditingApproval(false);
          };

         

          return (
            <div className="space-y-5  ">

              {/* HEADER */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border text-2xl ${theme.iconBox}`}>
                    {theme.icon}
                  </div>

                  <div>
                    <h3 className={`text-sm font-bold ${theme.header}`}>
                      {theme.name} Approval
                    </h3>

                    <p className="text-xs text-gray-400">
                      Waiting for your permission
                    </p>
                  </div>

                </div>

                <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs text-yellow-800">
                  Pending
                </span>
              </div>

              {/* MESSAGE */}
              <div className="rounded-xl border border-white/10 bg-white/80 shadow p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Message
                </p>

                <p className="text-sm leading-7 text-black">
                  {approval.data.message}
                </p>
              </div>

              {/* ACTION */}
              <div className={`rounded-xl border p-4 ${theme.actionBox}`}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Requested Action
                </p>

                <p className={`font-mono text-sm font-semibold ${theme.accent}`}>
                  {action}
                </p>
              </div>

              {/* OPERATION DETAILS */}
              {
                approval.data.body &&<div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Operation Details
                </p>

                <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-[#0B1120]/80 p-4 text-xs leading-6 text-gray-300">
                  {typeof approval.data.body === "string"
                    ? approval.data.body
                    : JSON.stringify(approval.data.body ?? {}, null, 2)}
                </pre>
              </div>
              }
              

              {/* EDIT */}
              {isEditingApproval && (
                <div className="rounded-xl border border-yellow-500 bg-blue-500/[0.06] p-4">
                  <p className="mb-3 text-xs  text-blue-300">
                    Edit Instructions
                  </p>

                  <textarea
                    value={editedInstruction}
                    onChange={(e) => setEditedInstruction(e.target.value)}
                    rows={4}
                    placeholder="Write modified instructions..."
                    className="w-full resize-y rounded-lg shadow bg-white p-3 text-sm text-gray-800 outline-none focus:border-gray-500"
                  />
                  <button onClick={()=>handleApprove()} className=" w-full rounded bg-blue-400  text-white font-bold hover:cursor-pointer px-2 py-1">Send</button>
                </div>
              )}

              {/* BUTTONS */}
              <div className="grid grid-cols-3 gap-2">

                <button
                  onClick={handleReject}
                  className="flex items-center justify-center gap-2 rounded-xl   px-3 py-3 text-xs font-semibold text-gray-400 transition hover:bg-gray-500/20"
                >
                  <FiX /> Reject
                </button>

                <button
                  onClick={() => {
                    if (!isEditingApproval) {
                      setEditedInstruction(approval.data.message);
                    }

                    setIsEditingApproval(!isEditingApproval);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-indigo-500/20 font-bold bg-white px-3 py-3 text-xs  text-gray-900 transition  hover:bg-gray-100  "
                >
                  <FiEdit3 /> Edit
                </button>

                <button
                  onClick={handleApprove}
                  className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-bold transition ${theme.button}`}
                >
                  <FiCheck /> Approve
                </button>

              </div>
            </div>
          );
        })()
      ) : (

        /* NORMAL CHAT INPUT */
        <>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            rows={2}
            placeholder="Message ChatDesk..."
            className="max-h-40 min-h-[55px] w-full resize-none bg-transparent px-2 py-2 text-sm leading-6 text-white outline-none placeholder:text-gray-500"
          />

          <div className="flex items-center justify-between border-t border-white/[0.07] pt-3">
            <span className="text-[10px] text-gray-500">
              AI agents ready to assist
            </span>

            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4F46E5] disabled:opacity-40"
            >
              Send <FiSend />
            </button>
          </div>
        </>
      )}

    </div>

    <p className="mt-3 text-center text-[10px] text-gray-600">
      ChatDesk can make mistakes. Verify important information.
    </p>

  </div>
</div>


    </div>
  );
}



export default function ChatDashboard() {
  const [chats, setChats] = useState(initialChats);
  const [get_thread, set_thread] = useState([])
  const [activeId, setActiveId] = useState(1);
  const [loading, setLoading] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [ sidebase_scroll,set_sidebare_scroll] = useState(false)


  const [approval, set_approval] = useState({
    active: false,
    data: {
      "message": "",
      "action": "",
      "body": ""
    }
  })
  const activeChat = get_thread.find((chat) => chat.id === activeId);



  const createNewChat = async () => {


    try {

      let response = await fetch(`${import.meta.env.VITE_API_URL}/threads/`, {

        method: "POST",
        credentials: "include",
      })

      if (!response.ok) {

        console.log("new chat error")

        return {
          message: "new chat did`nt created"
        }
      }

      let newchatData = await response.json()

      console.log("new message created", newchatData)

      const newChat = {
        id: newchatData?.thread_id,
        title: newchatData?.title,
      };

      set_thread((prev) => [newChat, ...prev]);
      setActiveId(newChat.id);
      setLoading(false);


      return {
        id: newchatData?.thread_id,
        title: newchatData?.title,
      }

    } catch {

    }


  };

  const deleteChat = async (id) => {

    try {

      let response = await fetch(`${import.meta.env.VITE_API_URL}/threads/${id}`, {
        method: "DELETE",
        credentials: "include"
      })

      if (!response.ok) {

        return { message: "chat did not delete" }
      }

      console.log("chat deleted ")
      fetchThreads()


      setLoading(false);

      return { message: "Success" }

    } catch (e) {
      return {
        message: "delete chat erro " + e
      }
    }

  };


  const sendMessage = async (action, status = null, instruction = null) => {
    try {
      let chatId = activeId;
      console.log("action:"+action,"status",status,"instruction",instruction)

      if (!chatId || !get_thread.some((chat) => chat.id === chatId)) {
        const chat_data = await createNewChat();

        chatId = chat_data?.id;
        setActiveId(chatId);
      }

      const userMessage = {
        action,
        status,
        instruction,
        thread_id: chatId,

      };

      const new_message = {
        id: Date.now() + 1,
        role: "user",
        message: instruction,
        thread_id: chatId

      }
      console.log("new_message", new_message)
      setChats((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          {
            ...new_message,
          },
        ],
      }));
            setLoading(true);


      console.log("chat humane added")

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/chat/chat`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(userMessage)
        }
      );


      setLoading(false);




      // // // Demo response. Connect your FastAPI endpoint here.
      // // setTimeout(() => {
      // //   const assistantMessage = {
      // //     id: Date.now() + 1,
      // //     role: "assistant",
      // //     content: generateResponse(content),
      // //   };


   if (!response.ok) {
  console.error("API Error:", response.status);
  setLoading(false);
  return;
}
     


const result = await response.json();
 let assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: "SO Sorry",
      };
if (result.type === "response") {
  assistantMessage = {
    id: Date.now() + 1,
    role: "assistant",
    message: result.message,
    thread_id: chatId,
  };

} else if (result.type === "approval_required") {

  assistantMessage = {
    id: Date.now() + 1,
    role: "assistant",
    message: result.message,
    thread_id: chatId,
  };

  set_approval({
    active: true,
    data: {
      message: result.message,
      action: result.action,
      body: result.body,
    },
  });
}

console.log("reposne =>",result)

setChats((prev) => ({
  ...prev,
  messages: [...prev.messages, assistantMessage],
}));

setLoading(false);









     


      //     console.log("API Response:", result);

    } catch (e) {
      console.log("Error from chat:", e);
    }
  };





  const showsettingfun = () => {
    setShowSettings(!showSettings)
  }


  const get_messsages=async()=>{

    try{
      console.log("activeChat",activeChat)

      let res = await fetch(`${import.meta.env.VITE_API_URL}/chats/${activeChat?.id}`,{
        method:"GET",
        credentials:"include"
      })


      if(!res.ok){
        console.log("message did not fetch")

        return "message did not fetch"
      }

      let response = await res.json()

      console.log("messages=>",response)

      setChats(response)



    }catch(err){
      console.log("get messages error = >"+err)
      setChats(initialChats)
      return
    }
  }


 const fetchThreads = async () => {
  set_sidebare_scroll(true);
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/threads/`, {
      method: "GET",
      credentials: "include",
    });
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const list = await response.json();
    set_thread(list);
    return list;                       // <- list return karo
  } catch (error) {
    console.error("Error fetching threads:", error);
    return null;
  } finally {
    set_sidebare_scroll(false);        // error par bhi skeleton hat jaayega
  }
};
const initDone = useRef(false);

  useEffect(() => {
  if (initDone.current) return;        // StrictMode ke double run se bachata hai
  initDone.current = true;

  (async () => {
    const list = await fetchThreads();
    if (list && list.length === 0) {   // sirf tab jab ek bhi thread nahi
      await createNewChat();
    }
  })();
}, []);

  useEffect(()=>{

    get_messsages()
  },[activeChat])



const is_token = async () => {
  console.log("is_token is activate");

  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/auth/me`,
      {
        method: "GET",
        credentials: "include"
      }
    );

    const response = await res.json();

    if (!res.ok) {
      console.log("Status:", res.status);
      console.log("Error:", response.detail);

      if (res.status === 401) {
        window.location.replace("/");
      }

      return;
    }

    console.log("User:", response.user);

  } catch (err) {
    console.log("Error:", err);
  }
};

useEffect(() => {
  const getProfile = async () => {
  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/auth/profile`,
      {
        method: "GET",
        credentials: "include"
      }
    );

    const data = await res.json();

    if (res.status === 401) {
      window.location.replace("/");
      return null;
    }

    if (!res.ok) {
      throw new Error(data.detail || "Failed to fetch profile");
    }

    return data.user;

  } catch (error) {
    console.log("Profile Error:", error);
    return null;
  }
};  is_token();
}, []);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#0B1120] font-sans text-[#F8FAFC]">
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-5 z-30 rounded-xl border border-white/10 bg-[#151E32] p-2.5 text-white lg:hidden"
        aria-label="Open sidebar"
      >
        <FiMenu />
      </button>

      <Sidebar
        chats={get_thread}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          setLoading(false);
        }}
        onNewChat={createNewChat}
        onDelete={deleteChat}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        showsettingfun={showsettingfun}
        scroll={sidebase_scroll}
      />

      <ChatArea
        chat={activeChat}
        Messages={chats}
        onSend={sendMessage}
        loading={loading}
        onNewChat={createNewChat}
           approval={approval}
  set_approval={set_approval}

      />

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          user={{
            name: "Muzammil",
            email: "your-email@example.com",
          }}
          connectedAccounts={{
            Google: true,
            GitHub: true,
            Notion: false,
            Gmail: true,
            "Google Drive": true,
            "Google Calendar": true,
          }}
          onDisconnect={(account) => {
            console.log("Disconnect account:", account);
          }}
          onLogout={() => {
            console.log("Logout from ChatDesk");
          }}
        />
      )}
    </div>
  );
}
