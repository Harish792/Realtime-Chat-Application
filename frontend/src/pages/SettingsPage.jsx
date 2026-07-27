import { useThemeStore } from "../store/useThemeStore";
import { Send } from "lucide-react";

const THEMES = [
  "light",
  "dark",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "halloween",
  "garden",
  "forest",
  "aqua",
  "lofi",
  "pastel",
  "fantasy",
  "wireframe",
  "black",
  "luxury",
  "dracula",
  "cmyk",
  "autumn",
  "business",
  "acid",
  "lemonade",
  "night",
  "coffee",
  "winter",
  "dim",
  "nord",
  "sunset",
];

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="min-h-screen overflow-y-auto pt-20 px-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="bg-base-300 rounded-2xl p-6 space-y-6">
          <div className="space-y-1">
            <h1 className="text-xl font-bold">Theme Selector</h1>
            <p className="text-sm text-base-content/60">Choose a theme for your chat interface</p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {THEMES.map((t) => (
              <button
                key={t}
                className={`
                  group flex flex-col items-center gap-1.5 p-2 rounded-lg transition-colors
                  ${theme === t ? "bg-base-200 ring-2 ring-primary" : "hover:bg-base-200/50"}
                `}
                onClick={() => setTheme(t)}
              >
                <div className="relative h-8 w-full rounded-md overflow-hidden" data-theme={t}>
                  <div className="absolute inset-0 grid grid-cols-4 gap-px p-1">
                    <div className="rounded bg-primary"></div>
                    <div className="rounded bg-secondary"></div>
                    <div className="rounded bg-accent"></div>
                    <div className="rounded bg-neutral"></div>
                  </div>
                </div>
                <span className="text-[10px] font-medium truncate w-full text-center">
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </span>
              </button>
            ))}
          </div>

          {/* Preview Section */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold">Live Preview</h3>
            <div className="rounded-xl border border-base-content/10 bg-base-100 p-4 shadow-md overflow-hidden">
              <div className="max-w-md mx-auto space-y-4">
                {/* Header preview */}
                <div className="flex items-center gap-3 border-b border-base-content/10 pb-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-content font-bold">
                    J
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">John Doe</h4>
                    <p className="text-[11px] text-base-content/50">Online</p>
                  </div>
                </div>

                {/* Messages preview */}
                <div className="space-y-3 min-h-[120px] max-h-[120px] overflow-y-auto">
                  <div className="chat chat-start">
                    <div className="chat-bubble text-xs">Hey! How have you been?</div>
                  </div>
                  <div className="chat chat-end">
                    <div className="chat-bubble text-xs">Doing great! Exploring these cool themes.</div>
                  </div>
                </div>

                {/* Input preview */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    className="input input-bordered input-sm flex-1"
                    placeholder="Type a message..."
                    readOnly
                  />
                  <button className="btn btn-primary btn-sm btn-circle">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
