"use client";

import { useState } from "react";

type DisplayMode = "all-marks" | "naked";

type WordToken = {
  id: string;
  surface: string; // with nikud + trop
  base: string; // stripped of marks
};

const SAMPLE_LINE: WordToken[] = [
  {
    id: "bereishit-1",
    surface: "בְּרֵאשִׁ֖ית",
    base: "בראשית",
  },
  {
    id: "bara-1",
    surface: "בָּרָ֣א",
    base: "ברא",
  },
  {
    id: "elohim-1",
    surface: "אֱלֹהִ֑ים",
    base: "אלהים",
  },
];

export default function Home() {
  const [mode, setMode] = useState<DisplayMode>("all-marks");
  const [activeWordId, setActiveWordId] = useState<string | null>(null);

  const handleWordPressStart = (id: string) => {
    if (mode === "naked") {
      setActiveWordId(id);
    }
  };

  const handleWordPressEnd = () => {
    if (mode === "naked") {
      setActiveWordId(null);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex items-center justify-center px-4 py-8">
      <main className="w-full max-w-3xl rounded-2xl bg-white shadow-sm border border-zinc-200 p-6 flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">תיקון</h1>
          <p className="text-sm text-zinc-600">
            נסיון ראשוני להצגת טקסט בעברית עם ניקוד וטעמים, עם מצב מלא ומצב "ערום".
          </p>
        </header>

        <section className="flex items-center gap-3 self-start">
          <span className="text-sm">מצב תצוגה:</span>
          <button
            type="button"
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              mode === "all-marks"
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-800 border-zinc-300"
            }`}
            onClick={() => setMode("all-marks")}
          >
            עם ניקוד וטעמים
          </button>
          <button
            type="button"
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              mode === "naked"
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-800 border-zinc-300"
            }`}
            onClick={() => setMode("naked")}
          >
            מצב ערום
          </button>
        </section>

        <section className="mt-2">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-6 text-lg leading-relaxed">
            <p className="flex flex-wrap gap-x-2 gap-y-3">
              {SAMPLE_LINE.map((word) => {
                const isActive = word.id === activeWordId;
                const text =
                  mode === "all-marks" || (mode === "naked" && isActive)
                    ? word.surface
                    : word.base;

                return (
                  <span
                    key={word.id}
                    className={`cursor-pointer select-none px-1 rounded-md transition-colors ${
                      isActive && mode === "naked"
                        ? "bg-amber-100 border border-amber-300"
                        : "hover:bg-zinc-100"
                    }`}
                    onMouseDown={() => handleWordPressStart(word.id)}
                    onMouseUp={handleWordPressEnd}
                    onMouseLeave={handleWordPressEnd}
                    onTouchStart={() => handleWordPressStart(word.id)}
                    onTouchEnd={handleWordPressEnd}
                  >
                    {text}
                  </span>
                );
              })}
            </p>
          </div>

          <p className="mt-3 text-xs text-zinc-500">
            במצב "ערום" לחץ/גע במילה כדי לראות אותה עם ניקוד וטעמים, ושחרר כדי לחזור למצב ערום.
          </p>
        </section>
      </main>
    </div>
  );
}
