
import React, { useState, useEffect } from "react";
import {
  FiX, FiUser, FiLink, FiCpu, FiMonitor,
  FiLogOut, FiGithub, FiMail, FiCalendar,
  FiHardDrive, FiCheck, FiPower, FiShield,
  FiChevronRight, FiExternalLink
} from "react-icons/fi";
import SettingsSkeleton from "../Skeleton/Settings_Skeleton ";

const API = import.meta.env.VITE_API_URL;

const DISCONNECT_BASE = "";
const STATUS_URL = `${API}/integrations/status`;

const CONNECT_URLS = {
  google: `${API}/auth/login`,
  github: `${API}/auth/github/login`,
  notion: `${API}/auth/notion/login`,
};

const PROVIDER_OF = {
  Google: "google",
  Gmail: "google",
  "Google Drive": "google",
  "Google Calendar": "google",
  GitHub: "github",
  Notion: "notion",
};

const integrations = [
  { name: "Google", description: "Google account authentication", icon: FiMail },
  { name: "GitHub", description: "Repositories and development tools", icon: FiGithub },
  { name: "Notion", description: "Workspace and pages", icon: FiLink },
  { name: "Gmail", description: "Read and manage emails", icon: FiMail },
  { name: "Google Drive", description: "Access your cloud files", icon: FiHardDrive },
  { name: "Google Calendar", description: "Manage your events", icon: FiCalendar },
];

export default function SettingsModal({
  onClose,
  connectedAccounts = {},
  onDisconnect = () => {},
  onLogout = () => {},
}) {
  const [activeTab, setActiveTab] = useState("accounts");
  const [confirmAccount, setConfirmAccount] = useState(null);
  const [disconnecting, setDisconnecting] = useState(false);
  const [error, setError] = useState("");
  const [scroll, set_scroll] = useState(false);

  const [user, setUser] = useState({
    id: null,
    name: "",
    email: "",
    profile_picture: ""
  });

  const [providerStatus, setProviderStatus] = useState({
    google:
      connectedAccounts.Google ??
      connectedAccounts.Gmail ??
      connectedAccounts["Google Drive"] ??
      connectedAccounts["Google Calendar"] ??
      false,
    github: connectedAccounts.GitHub ?? false,
    notion: connectedAccounts.Notion ?? false,
  });

  // --------------------------------
  // Load integration status
  // --------------------------------

  useEffect(() => {
    let cancelled = false;

    const loadStatus = async () => {
      set_scroll(true);

      try {
        const res = await fetch(STATUS_URL, {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) return;

        const data = await res.json();

        if (cancelled) return;

        setProviderStatus((prev) => ({
          google: data.google ?? prev.google,
          github: data.github ?? prev.github,
          notion: data.notion ?? prev.notion,
        }));

      } catch (e) {
        console.error("Status load error:", e);
      } finally {
        if (!cancelled) {
          set_scroll(false);
        }
      }
    };

    loadStatus();

    return () => {
      cancelled = true;
    };
  }, []);

  const tabs = [
    { id: "profile", label: "Profile", icon: FiUser },
    { id: "accounts", label: "Connected accounts", icon: FiLink },
    { id: "ai", label: "AI preferences", icon: FiCpu },
    { id: "appearance", label: "Appearance", icon: FiMonitor },
    { id: "account", label: "Account", icon: FiShield },
  ];

  const isConnected = (name) =>
    providerStatus[PROVIDER_OF[name]] ?? false;

  // --------------------------------
  // Connect
  // --------------------------------

  const handleConnect = (name) => {
    const provider = PROVIDER_OF[name];
    const url = CONNECT_URLS[provider];

    if (!url) {
      console.error("No connect URL for", name);
      return;
    }

    window.location.href = url;
  };

  // --------------------------------
  // Disconnect Google / GitHub / Notion
  // --------------------------------

  const handleDisconnect = async () => {
    const name = confirmAccount;
    const provider = PROVIDER_OF[name];

    if (!provider) return;

    setDisconnecting(true);
    setError("");

    try {
      const res = await fetch(
        `${API}${DISCONNECT_BASE}/${provider}/disconnect`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data?.detail || `Disconnect failed (${res.status})`
        );
      }

      // Update provider status
      setProviderStatus((prev) => ({
        ...prev,
        [provider]: false,
      }));

      // Update parent component
      onDisconnect(name);

      setConfirmAccount(null);

    } catch (e) {
      console.error("Disconnect error:", e);
      setError(e.message || "Network error. Please try again.");

    } finally {
      setDisconnecting(false);
    }
  };

  const closeConfirm = () => {
    if (disconnecting) return;

    setConfirmAccount(null);
    setError("");
  };

  // --------------------------------
  // Get user profile
  // --------------------------------

  const getProfile = async () => {
    try {
      const res = await fetch(
        `${API}/chat/profile`,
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

      console.log("profile=>", data);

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
        // Markdown URL ko direct image URL mein convert karo
        const picture = data.profile_picture || "";
        const imageUrl =
          picture.match(/\((https?:\/\/[^)]+)\)/)?.[1] || picture;

        setUser({
          id: data.id,
          name: data.name,
          email: data.email,
          profile_picture: imageUrl
        });
      }
    };

    fetchProfile();
  }, []);

  // --------------------------------
  // Logout from ChatDesk
  // --------------------------------

  const Logout_fun = async () => {
    try {
      setError("");

      const res = await fetch(`${API}/disconnect`, {
        method: "DELETE",
        credentials: "include"
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.detail || "Logout failed");
      }

      onLogout();
      window.location.replace("/");

    } catch (err) {
      console.error("Logout error:", err);
      setError(err.message || "Unable to logout");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-6 animate-fadeIn"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >

      {
        scroll ?
        <SettingsSkeleton/>
        :
        <div className="w-full max-w-4xl h-[min(680px,90vh)] bg-[#151E32] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:flex-row">

        {/* Sidebar */}
        <aside className="w-full sm:w-64 bg-[#10192B] border-b sm:border-b-0 sm:border-r border-white/[0.07] p-4 sm:p-5 shrink-0">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-white text-lg font-semibold">Settings</h2>
              <p className="text-xs text-slate-500 mt-1">Manage your workspace</p>
            </div>
            <button onClick={onClose} className="sm:hidden text-slate-400 hover:text-white">
              <FiX size={20} />
            </button>
          </div>

          <nav className="flex sm:flex-col gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    activeTab === tab.id
                      ? "bg-[#6366F1]/15 text-[#A5B4FC]"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden sm:block mt-auto pt-8">
            <div className="p-3 rounded-xl bg-white/[0.035] border border-white/[0.06]">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <FiShield className="text-indigo-400" />
                Your account security
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Manage your connected services securely.
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
          <header className="flex items-center justify-between px-5 sm:px-7 py-5 border-b border-white/[0.07]">
            <div>
              <h3 className="text-white font-semibold text-base">
                {tabs.find(t => t.id === activeTab)?.label}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Customize your ChatDesk experience.
              </p>
            </div>
            <button
              onClick={onClose}
              className="hidden sm:flex p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.07]"
            >
              <FiX size={19} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-5 sm:p-7">

            {activeTab === "profile" && (
              <section>
                <h4 className="text-white font-medium mb-5">Personal information</h4>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xl font-semibold">
                    {user.profile_picture ? (
                      <img
                        src={user.profile_picture}
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      user.name?.charAt(0) || "U"
                    )}
                  </div>
                  <div>
                    <p className="text-white font-medium">{user.name}</p>
                    <p className="text-sm text-slate-400">{user.email}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  Your profile information is managed by your ChatDesk account.
                </p>
              </section>
            )}

            {activeTab === "accounts" && (
              <section>
                <div className="mb-5">
                  <h4 className="text-white font-medium">Your integrations</h4>
                  <p className="text-sm text-slate-400 mt-1">
                    Manage services connected to your ChatDesk agents.
                  </p>
                </div>

                <div className="space-y-3">
                  {integrations.map((item) => {
                    const Icon = item.icon;
                    const connected = isConnected(item.name);

                    return (
                      <div
                        key={item.name}
                        className="flex items-center justify-between gap-3 p-4 rounded-xl border border-white/[0.07] bg-[#0B1120]/40 hover:border-indigo-400/30 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 shrink-0 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300">
                            <Icon size={19} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm text-white font-medium">{item.name}</p>
                            <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {connected ? (
                            <button
                              onClick={() => {
                                setError("");
                                setConfirmAccount(item.name);
                              }}
                              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-red-300 bg-red-400/10 hover:bg-red-400/20 transition-colors"
                            >
                              <FiPower size={13} />
                              Disconnect
                            </button>
                          ) : (
                            <button
                              onClick={() => handleConnect(item.name)}
                              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-indigo-200 bg-indigo-400/10 hover:bg-indigo-400/20 transition-colors"
                            >
                              <FiLink size={13} />
                              Connect
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {activeTab === "ai" && (
              <section>
                <h4 className="text-white font-medium mb-2">AI preferences</h4>
                <p className="text-sm text-slate-400 mb-5">
                  Configure how ChatDesk responds to your requests.
                </p>
                <div className="p-4 rounded-xl border border-white/[0.07] bg-[#0B1120]/40">
                  <p className="text-sm text-white">Response style</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Configure your preferred response style in your AI settings.
                  </p>
                </div>
              </section>
            )}

            {activeTab === "appearance" && (
              <section>
                <h4 className="text-white font-medium mb-2">Appearance</h4>
                <p className="text-sm text-slate-400 mb-5">
                  ChatDesk currently uses your dark navy and indigo theme.
                </p>
                <div className="flex items-center gap-3 p-4 rounded-xl border border-indigo-400/30 bg-[#0B1120]/40">
                  <div className="w-8 h-8 rounded-lg bg-[#0B1120] border border-white/10" />
                  <div className="w-8 h-8 rounded-lg bg-[#151E32]" />
                  <div className="w-8 h-8 rounded-lg bg-[#6366F1]" />
                  <div>
                    <p className="text-sm text-white">Dark Indigo</p>
                    <p className="text-xs text-slate-500">Current theme</p>
                  </div>
                  <FiCheck className="ml-auto text-indigo-400" />
                </div>
              </section>
            )}

            {activeTab === "account" && (
              <section>
                <h4 className="text-white font-medium mb-2">Account actions</h4>
                <p className="text-sm text-slate-400 mb-5">
                  Manage your ChatDesk session.
                </p>
                <button
                  onClick={Logout_fun}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-red-400/20 bg-red-400/[0.05] hover:bg-red-400/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FiLogOut className="text-red-400" />
                    <div className="text-left">
                      <p className="text-sm text-red-300 font-medium">Logout from ChatDesk</p>
                      <p className="text-xs text-slate-500 mt-1">End your current session</p>
                    </div>
                  </div>
                  <FiChevronRight className="text-slate-500" />
                </button>
              </section>
            )}
          </div>
        </main>
      </div>
      }

      {/* Disconnect confirmation */}
      {confirmAccount && (
        <div className="fixed inset-0 z-[110] bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#151E32] border border-white/10 p-6 shadow-2xl">
            <h3 className="text-white font-semibold">Disconnect {confirmAccount}?</h3>
            <p className="text-sm text-slate-400 mt-2">
              The related ChatDesk integration may stop working until you connect it again.
            </p>

            {PROVIDER_OF[confirmAccount] === "google" && (
              <p className="text-xs text-slate-500 mt-2">
                This disconnects your whole Google connection: Google, Gmail, Drive and Calendar.
              </p>
            )}

            {error && <p className="text-xs text-red-300 mt-3">{error}</p>}

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={closeConfirm}
                disabled={disconnecting}
                className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDisconnect}
                disabled={disconnecting}
                className="px-4 py-2 rounded-lg text-sm bg-red-500 hover:bg-red-600 text-white disabled:opacity-60"
              >
                {disconnecting ? "Disconnecting..." : "Disconnect"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
