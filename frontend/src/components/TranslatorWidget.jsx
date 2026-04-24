import { useState } from "react";
import { Languages, ArrowRightLeft, Copy, CheckCheck, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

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

const TranslatorWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [fromLang, setFromLang] = useState("en");
  const [toLang, setToLang] = useState("ja");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const swapLangs = () => {
    setFromLang(toLang);
    setToLang(fromLang);
    setInputText(result);
    setResult(inputText);
  };

  const translate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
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
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) translate();
  };

  return (
    <div className="border-t border-base-300 bg-base-100">
      {/* Toggle bar */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-2 hover:bg-base-200 transition-colors text-sm font-medium text-base-content/70 hover:text-base-content"
      >
        <span className="flex items-center gap-2">
          <Languages className="size-4 text-primary" />
          Translator
        </span>
        {isOpen ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="px-4 pb-4 space-y-3">
          {/* Language selectors */}
          <div className="flex items-center gap-2">
            <select
              value={fromLang}
              onChange={(e) => setFromLang(e.target.value)}
              className="select select-bordered select-xs flex-1 text-xs"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>

            <button
              onClick={swapLangs}
              className="btn btn-ghost btn-xs btn-circle"
              title="Swap languages"
            >
              <ArrowRightLeft className="size-3.5" />
            </button>

            <select
              value={toLang}
              onChange={(e) => setToLang(e.target.value)}
              className="select select-bordered select-xs flex-1 text-xs"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </div>

          {/* Input */}
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            placeholder="Type text to translate… (Ctrl+Enter to translate)"
            className="textarea textarea-bordered w-full text-sm resize-none leading-snug"
          />

          {/* Translate button */}
          <button
            onClick={translate}
            disabled={loading || !inputText.trim()}
            className="btn btn-primary btn-sm w-full gap-2"
          >
            {loading ? (
              <><Loader2 className="size-4 animate-spin" /> Translating…</>
            ) : (
              <><Languages className="size-4" /> Translate</>
            )}
          </button>

          {/* Error */}
          {error && (
            <p className="text-error text-xs">{error}</p>
          )}

          {/* Result */}
          {result && (
            <div className="relative rounded-xl border border-base-300 bg-base-200 p-3 pr-10 text-sm leading-relaxed text-base-content">
              <p className="whitespace-pre-wrap break-words">{result}</p>
              <button
                onClick={copyResult}
                className="absolute top-2 right-2 btn btn-ghost btn-xs btn-circle"
                title="Copy translation"
              >
                {copied
                  ? <CheckCheck className="size-3.5 text-success" />
                  : <Copy className="size-3.5" />
                }
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TranslatorWidget;
