// ChatBot.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import qaData, { STOPWORDS } from "./qaData";
 
// ---------- Utilities ----------
const normalize = (s) =>
  (s || "")
    .toLowerCase()
    .replace(/[.,!?;:'"()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
 
const tokenize = (s) =>
  normalize(s)
    .split(" ")
    .filter(Boolean);
 
// EMI calculator (amount in ₹, annual rate %, months)
const calcEMI = (amount, annualRate, months) => {
  const r = annualRate / (12 * 100);
  if (r === 0) return (amount / months).toFixed(2);
  const emi =
    (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  return emi.toFixed(2);
};
 
// Try to extract "amount, rate, tenure"
const tryEMIFromText = (msg) => {
  // Examples it understands:
  // "10 lakh at 12% for 5 years", "500000 @ 10.5% 60 months", "7l 11% 2 yrs"
  const m = normalize(msg).match(
    /(\d+(?:\.\d+)?)\s*(l|lac|lakh|lakhs|k|thousand|cr|crore|crores)?[^0-9%]*(\d+(?:\.\d+)?)\s*%[^0-9]*(\d+(?:\.\d+)?)\s*(m|mo|month|months|y|yr|yrs|year|years)?/
  );
  if (!m) return null;
 
  let amount = parseFloat(m[1]);
  const unit = m[2] || "";
  const rate = parseFloat(m[3]);
  let tenure = parseFloat(m[4]);
  const tUnit = m[5] || "months";
 
  // amount unit conversion
  const u = unit;
  if (["l", "lac", "lakh", "lakhs"].includes(u)) amount *= 100000;
  else if (["k", "thousand"].includes(u)) amount *= 1000;
  else if (["cr", "crore", "crores"].includes(u)) amount *= 10000000;
 
  // tenure unit conversion
  if (["y", "yr", "yrs", "year", "years"].includes(tUnit)) tenure *= 12;
 
  if (amount && rate && tenure) {
    const emi = calcEMI(amount, rate, tenure);
    return {
      amount,
      rate,
      tenure,
      emi,
      text: `For a loan of ₹${amount.toLocaleString()} at ${rate}% for ${tenure} months, your EMI is ₹${emi} 💰.`,
    };
  }
  return null;
};
 
// ---------- Component ----------
const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
 
  // Name memory — persist across page reloads
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("loan_assistant_username") || "";
  });
 
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text:
        (userName ? `Welcome back, ${userName}! ` : "Hello 👋 ") +
        "I'm your Loan Assistant. Ask me about loans, EMI, status, documents, or more.",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
 
  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);
 
  // Build an index for smarter matching (runs once)
  const indexes = useMemo(() => {
    const keys = Object.keys(qaData);
 
    const keyTokens = new Map(); // key => Set(tokens)
    const keywordToKeys = new Map(); // token => Set(keys)
 
    for (const key of keys) {
      const toks = new Set(tokenize(key).filter((t) => t && !STOPWORDS.has(t)));
      keyTokens.set(key, toks);
      toks.forEach((tok) => {
        if (!keywordToKeys.has(tok)) keywordToKeys.set(tok, new Set());
        keywordToKeys.get(tok).add(key);
      });
    }
    return { keyTokens, keywordToKeys, keys };
  }, []);
 
  // Replace {name} placeholders
  const personalize = (text) => text.replaceAll("{name}", userName || "there");
 
  // Core response engine
  const getBotResponse = (rawInput) => {
    const clean = normalize(rawInput);
    const words = tokenize(clean).filter((w) => !STOPWORDS.has(w));
 
    // 1) Name capture (high priority)
    const nameIntents = ["my name is", "i am", "this is", "call me", "name is"];
    for (const intent of nameIntents) {
      if (clean.startsWith(intent)) {
        // Pick first real-looking word after intent
        const name =
          clean
            .replace(intent, "")
            .trim()
            .split(" ")[0] || "";
        if (name) {
          const proper = name.charAt(0).toUpperCase() + name.slice(1);
          setUserName(proper);
          localStorage.setItem("loan_assistant_username", proper);
          // Use the template from qaData for that intent if present
          const tmpl = qaData[intent] || "Nice to meet you, {name}! 😊";
          return personalize(tmpl.replace("{name}", proper));
        }
      }
    }
 
    // 2) Simple commands
    if (["clear", "reset", "clear chat"].includes(clean)) {
      setMessages([
        { sender: "bot", text: "Chat cleared ✅. How can I help you now?" },
      ]);
      return "";
    }
 
    // 3) EMI detection from natural language
    const emiGuess = tryEMIFromText(clean);
    if (emiGuess) return emiGuess.text;
 
    // 4) Exact phrase match
    if (qaData[clean]) return personalize(qaData[clean]);
 
    // 5) Starts-with / contains phrase match (medium confidence)
    const phraseHits = [];
    for (const key of indexes.keys) {
      const k = normalize(key);
      if (clean.startsWith(k) || clean.includes(k)) {
        phraseHits.push({ key, score: 2 + k.length * 0.01 });
      }
    }
 
    // 6) Keyword scoring (multi-match). Whole-word only.
    const scoreMap = new Map(); // key => score
    for (const w of words) {
      const keysForWord = indexes.keywordToKeys.get(w);
      if (!keysForWord) continue;
      for (const key of keysForWord) {
        const prev = scoreMap.get(key) || 0;
        scoreMap.set(key, prev + 1); // 1 point per keyword hit
      }
    }
 
    // Add small bonus for keys with more specific tokens
    for (const [key, tokens] of indexes.keyTokens.entries()) {
      if (scoreMap.has(key)) {
        scoreMap.set(
          key,
          scoreMap.get(key) + Math.min(tokens.size * 0.05, 0.5)
        );
      }
    }
 
    // Merge phrase hits into score map
    for (const ph of phraseHits) {
      scoreMap.set(ph.key, (scoreMap.get(ph.key) || 0) + ph.score);
    }
 
    // Rank & pick top
    const ranked = [...scoreMap.entries()]
      .filter(([, s]) => s > 0.5)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5) // up to 5 best responses
      .map(([key]) => personalize(qaData[key]));
 
    if (ranked.length > 0) {
      // Deduplicate identical responses and join nicely
      const unique = [...new Set(ranked)].slice(0, 3); // show up to 3
      return unique.join("\n\n");
    }
 
    // 7) Fallback
    return "Sorry, I didn’t understand that. Try asking about loans, EMI, documents, or support (e.g., 'apply loan', 'check loan status', 'emi payment') 🙏";
  };
 
  const handleSend = () => {
    if (!input.trim()) return;
    const userText = input;
    const reply = getBotResponse(userText);
 
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    if (reply) {
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    }
    setInput("");
  };
 
  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
 
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-96 h-[520px] bg-white shadow-2xl rounded-2xl flex flex-col border">
          {/* Header */}
          <div className="bg-blue-600 text-white px-4 py-3 rounded-t-2xl font-semibold flex justify-between items-center">
            Loan Assistant 🤖
            <button onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>
 
          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg max-w-[80%] whitespace-pre-wrap ${
                  msg.sender === "user"
                    ? "bg-blue-100 self-end ml-auto"
                    : "bg-gray-100 self-start"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
 
          {/* Input */}
          <div className="flex border-t">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={`Type your message${
                userName ? `, ${userName}` : ""
              }`}
              className="flex-1 p-2 outline-none rounded-bl-2xl"
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-4 py-2 rounded-br-2xl hover:bg-blue-700 transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};
 
export default ChatBot;