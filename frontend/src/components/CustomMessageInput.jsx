import { useState } from "react";
import { MessageInput } from "stream-chat-react";
import {
  Languages,
  ArrowRightLeft,
  Loader2,
  CornerDownLeft,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "it", label: "Italian" },
  { code: "pt", label: "Portuguese" },
  { code: "ru", label: "Russian" },
  { code: "zh", label: "Chinese" },
  { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" },
  { code: "ar", label: "Arabic" },
  { code: "hi", label: "Hindi" },
  { code: "tr", label: "Turkish" },
  { code: "nl", label: "Dutch" },
  { code: "pl", label: "Polish" },
  { code: "sv", label: "Swedish" },
  { code: "da", label: "Danish" },
  { code: "fi", label: "Finnish" },
  { code: "id", label: "Indonesian" },
  { code: "vi", label: "Vietnamese" },
  { code: "th", label: "Thai" },
  { code: "uk", label: "Ukrainian" },
  { code: "he", label: "Hebrew" },
  { code: "fa", label: "Persian" },
];

const CustomMessageInput = () => {
  const [open, setOpen] = useState(false);
  const [fromLang, setFromLang] = useState("en");
  const [toLang, setToLang] = useState("ja");
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const swap = () => {
    setFromLang(toLang);
    setToLang(fromLang);
    setResult("");
  };

  const translate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setResult("");
    setError("");
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${fromLang}|${toLang}`
      );
      const data = await res.json();
      if (data.responseStatus === 200) {
        setResult(data.responseData.translatedText);
      } else {
        setError("Translation failed. Please try again.");
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  /* Copy translated text into the Stream input via clipboard + paste */
  const useTranslation = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      /* find Stream's textarea and paste */
      const ta = document.querySelector(".str-chat__textarea textarea");
      if (ta) {
        ta.focus();
        ta.select();
        document.execCommand("insertText", false, result);
      }
      setResult("");
      setInputText("");
    } catch {
      /* fallback: just show the text to copy manually */
    }
  };

  return (
    <div className="border-t border-base-300">

      {/* ── Translator strip ── */}
      {open && (
        <div className="px-3 pt-2.5 pb-2 bg-base-200/60 border-b border-base-300 space-y-2">

          {/* language row */}
          <div className="flex items-center gap-2">
            <select
              value={fromLang}
              onChange={(e) => { setFromLang(e.target.value); setResult(""); }}
              className="select select-bordered select-xs flex-1 text-xs"
            >
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>

            <button onClick={swap} className="btn btn-ghost btn-xs btn-circle" title="Swap">
              <ArrowRightLeft className="size-3.5" />
            </button>

            <select
              value={toLang}
              onChange={(e) => { setToLang(e.target.value); setResult(""); }}
              className="select select-bordered select-xs flex-1 text-xs"
            >
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </div>

          {/* text input + translate button */}
          <div className="flex gap-2">
            <textarea
              value={inputText}
              onChange={(e) => { setInputText(e.target.value); setResult(""); }}
              onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) translate(); }}
              rows={2}
              placeholder="Type text to translate… (Ctrl+Enter)"
              className="textarea textarea-bordered textarea-sm flex-1 resize-none text-sm leading-snug"
            />
            <button
              onClick={translate}
              disabled={loading || !inputText.trim()}
              className="btn btn-primary btn-sm self-stretch px-3"
            >
              {loading
                ? <Loader2 className="size-4 animate-spin" />
                : <Languages className="size-4" />}
            </button>
          </div>

          {/* error */}
          {error && <p className="text-error text-xs">{error}</p>}

          {/* result */}
          {result && (
            <div className="flex items-start gap-2 rounded-xl border border-base-300 bg-base-100 px-3 py-2">
              <p className="flex-1 text-sm leading-relaxed whitespace-pre-wrap break-words text-base-content">
                {result}
              </p>
              <button
                onClick={useTranslation}
                className="btn btn-success btn-xs gap-1 flex-shrink-0 mt-0.5"
                title="Paste into message box"
              >
                <CornerDownLeft className="size-3" /> Use
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── Toggle tab ── */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-2 px-4 py-1 text-xs font-medium text-base-content/50 hover:text-primary hover:bg-base-200/50 transition-colors"
      >
        <Languages className="size-3.5 text-primary" />
        <span>Translator</span>
        {open
          ? <ChevronDown className="size-3.5 ml-auto" />
          : <ChevronUp className="size-3.5 ml-auto" />}
      </button>

      {/* ── Stream's original MessageInput (+ button, emoji, send all intact) ── */}
      <MessageInput focus />
    </div>
  );
};

export default CustomMessageInput;
