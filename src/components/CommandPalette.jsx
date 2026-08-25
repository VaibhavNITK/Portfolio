import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme, THEMES } from "../context/ThemeContext";
import { personalInfo } from "../constants";

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  // Listen for Cmd+K or Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const actions = [
    {
      category: "Navigation",
      title: "Go to Home (3D Scene)",
      icon: "🏠",
      run: () => {
        navigate("/");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      title: "About & Experience",
      icon: "👨‍💻",
      run: () => {
        navigate("/about");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      title: "Featured Projects",
      icon: "🚀",
      run: () => {
        navigate("/projects");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      title: "Contact & Direct Messaging",
      icon: "💬",
      run: () => {
        navigate("/contact");
        setIsOpen(false);
      },
    },
    {
      category: "Quick Actions",
      title: copied ? "Email Copied to Clipboard! ✓" : `Copy Email (${personalInfo.email})`,
      icon: "✉️",
      run: handleCopyEmail,
    },
    {
      category: "Social",
      title: "Open GitHub Profile",
      icon: "⚡",
      run: () => {
        window.open(personalInfo.github, "_blank");
        setIsOpen(false);
      },
    },
    {
      category: "Social",
      title: "Open LinkedIn Profile",
      icon: "💼",
      run: () => {
        window.open(personalInfo.linkedin, "_blank");
        setIsOpen(false);
      },
    },
    ...THEMES.map((t) => ({
      category: "Themes",
      title: `Switch Theme to ${t.name}`,
      icon: t.icon,
      run: () => {
        toggleTheme(t.id);
        setIsOpen(false);
      },
    })),
  ];

  const filteredActions = actions.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* Quick Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 backdrop-blur-xl px-3.5 py-2 rounded-full border border-slate-700 dark:border-slate-200 shadow-2xl hover:scale-105 active:scale-95 transition-all text-xs font-black"
        title="Quick Command Menu (Press ⌘K)"
      >
        <span>⚡</span>
        <span className="hidden sm:inline">Command Palette</span>
        <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-800 dark:bg-slate-200 rounded border border-slate-700 dark:border-slate-300">
          ⌘K
        </kbd>
      </button>

      {/* Command Palette Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            {/* Search Input */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <span className="text-lg">🔍</span>
              <input
                type="text"
                autoFocus
                placeholder="Type a command, page name, or action... (Esc to exit)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-slate-900 dark:text-white focus:outline-none placeholder-slate-400 dark:placeholder-slate-500"
              />
              <kbd className="px-2 py-0.5 text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded">
                ESC
              </kbd>
            </div>

            {/* Command List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredActions.map((action, i) => (
                <button
                  key={i}
                  onClick={action.run}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors group text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{action.icon}</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {action.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {action.category}
                  </span>
                </button>
              ))}

              {filteredActions.length === 0 && (
                <div className="py-8 text-center text-xs font-bold text-slate-400">
                  No matching commands found.
                </div>
              )}
            </div>

            {/* Footer Tip */}
            <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[10px] font-bold text-slate-400">
              <span>Tip: Press ⌘K or Ctrl+K anytime</span>
              <span>Vaibhav Agrawal Portfolio</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CommandPalette;
