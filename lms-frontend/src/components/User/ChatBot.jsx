import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import qaData, { STOPWORDS } from "./qaData";
 
// --- Utilities ---
const normalize = (s) =>
  (s || "")
    .toLowerCase()
    .replace(/[.,!?;:'"()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
 
const tokenize = (s) => normalize(s).split(" ").filter(Boolean);
 
// Jaro-Winkler distance for typo tolerance
const jaroWinkler = (s1, s2) => {
  if (s1 === s2) return 1.0;
  if (s1.length === 0 || s2.length === 0) return 0.0;
  let m = 0;
  let t = 0;
  const s1_match = new Array(s1.length).fill(false);
  const s2_match = new Array(s2.length).fill(false);
  const max_dist = Math.floor(Math.max(s1.length, s2.length) / 2) - 1;
 
  for (let i = 0; i < s1.length; i++) {
    for (
      let j = Math.max(0, i - max_dist);
      j < Math.min(s2.length, i + max_dist + 1);
      j++
    ) {
      if (s1[i] === s2[j] && !s2_match[j]) {
        s1_match[i] = true;
        s2_match[j] = true;
        m++;
        break;
      }
    }
  }
 
  if (m === 0) return 0.0;
 
  const s1_matches = s1.split("").filter((_, i) => s1_match[i]);
  const s2_matches = s2.split("").filter((_, i) => s2_match[i]);
 
  for (let i = 0; i < m; i++) {
    if (s1_matches[i] !== s2_matches[i]) {
      t++;
    }
  }
 
  const jaro = (m / s1.length + m / s2.length + (m - t) / m) / 3;
  let prefix = 0;
  for (let i = 0; i < Math.min(4, s1.length, s2.length); i++) {
    if (s1[i] === s2[i]) {
      prefix++;
    } else {
      break;
    }
  }
  return jaro + prefix * 0.1 * (1 - jaro);
};
 
// EMI calculator (amount in ₹, annual rate %, months)
const calcEMI = (amount, annualRate, months) => {
  if (amount <= 0 || annualRate < 0 || months <= 0) return 0;
  const r = annualRate / (12 * 100);
  if (r === 0) return (amount / months).toFixed(2);
  const emi =
    (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  return emi.toFixed(2);
};
 
// Try to extract EMI parameters from text
const tryEMIFromText = (msg) => {
  const clean = normalize(msg);
  let amount = 0,
    rate = 0,
    tenure = 0;
 
  // Search for amount (e.g., 50k, 1 lakh, 100000)
  const amountMatch = clean.match(
    /(\d[\d,]*(?:\.\d+)?)\s*(k|l|lac|lakh|lakhs|cr|crore|crores)?/
  );
  if (amountMatch) {
    amount = parseFloat(amountMatch[1].replace(/,/g, ""));
    const unit = (amountMatch[2] || "").toLowerCase();
    if (["l", "lac", "lakh", "lakhs"].includes(unit)) amount *= 100000;
    else if (["k"].includes(unit)) amount *= 1000;
    else if (["cr", "crore", "crores"].includes(unit)) amount *= 10000000;
  }
 
  // Search for rate (e.g., 3%, 5 percent)
  const rateMatch = clean.match(/(\d+(?:\.\d+)?)\s*(?:%|percent)/);
  if (rateMatch) {
    rate = parseFloat(rateMatch[1]);
  }
 
  // Search for tenure (e.g., 3 months, 12 yrs)
  const tenureMatch = clean.match(
    /(\d+)\s*(months?|m(?!o)|mo|years?|y(?!r)|yrs?|yr)(?:\s|$)/
  );
  if (tenureMatch) {
    tenure = parseInt(tenureMatch[1]);
    const unit = (tenureMatch[2] || "months").toLowerCase();
    if (["year", "years", "y", "yr", "yrs"].includes(unit)) {
      tenure *= 12;
    }
  }
 
  if (amount > 0 && rate > 0 && tenure > 0) {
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
 
// --- Component ---
const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("loan_assistant_username") || "";
  });
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const [lastEmiParams, setLastEmiParams] = useState(null);
 
  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);
 
  // Set initial welcome message
  useEffect(() => {
    const initialMessage =
      (userName ? `Welcome back, ${userName}! ` : "Hello 👋 ") +
      "I'm your Loan Assistant. Ask me about loans, EMI, status, documents, or more.";
    setMessages([{ sender: "bot", text: initialMessage }]);
  }, []);
 
  // Build an index for smarter matching (runs once)
  const indexes = useMemo(() => {
    const keys = Object.keys(qaData);
    const keyTokens = new Map();
    const keywordToKeys = new Map();
 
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
 
  // Core response engine - IMPROVED VERSION
  const getBotResponse = (rawInput) => {
    const clean = normalize(rawInput);
    const cleanWords = tokenize(clean).filter((w) => !STOPWORDS.has(w));
 
    // 1) Direct EMI calculation from natural language (Highest Priority)
    const emiGuess = tryEMIFromText(clean);
    if (emiGuess) {
      setLastEmiParams({
        amount: emiGuess.amount,
        rate: emiGuess.rate,
        tenure: emiGuess.tenure,
      });
      return emiGuess.text;
    }
 
    // 2) Contextual EMI calculation (e.g., "at 5%")
    const rateMatch = clean.match(/(\d+(?:\.\d+)?)\s*%/);
    if (rateMatch && lastEmiParams) {
      const newRate = parseFloat(rateMatch[1]);
      if (newRate > 0) {
        const { amount, tenure } = lastEmiParams;
        const newEmi = calcEMI(amount, newRate, tenure);
        if (newEmi > 0) {
          setLastEmiParams({ amount, rate: newRate, tenure });
          return `For the same loan of ₹${amount.toLocaleString()} over ${tenure} months, your new EMI at ${newRate}% is ₹${newEmi} 💰.`;
        }
      }
    }
 
    // 3) Direct question about name
    if (clean.includes("what is my name")) {
      return userName
        ? `Your name is **${userName}**. How can I assist you, ${userName}?`
        : "I don't know your name yet. You can tell me by saying 'my name is John'.";
    }
 
    // 4) Name capture (high priority)
    const nameIntents = ["my name is", "i am", "this is", "call me", "name is"];
    for (const intent of nameIntents) {
      if (clean.startsWith(intent)) {
        const name = clean.replace(intent, "").trim().split(" ")[0] || "";
        if (name) {
          const proper = name.charAt(0).toUpperCase() + name.slice(1);
          setUserName(proper);
          localStorage.setItem("loan_assistant_username", proper);
          const tmpl = qaData[intent] || "Nice to meet you, {name}! 😊";
          return personalize(tmpl.replace("{name}", proper));
        }
      }
    }
 
    // 5) Simple commands
    if (["clear", "reset", "clear chat"].includes(clean)) {
      setMessages([
        { sender: "bot", text: "Chat cleared ✅. How can I help you now?" },
      ]);
      return "";
    }
 
    // 6) IMPROVED Smart Keyword Scoring with Better Matching
    const scoreMap = new Map();
 
    for (const key of indexes.keys) {
      const normalizedKey = normalize(key);
      const keyWords = tokenize(normalizedKey).filter((w) => !STOPWORDS.has(w));
      let score = 0;
 
      // **EXACT KEY MATCH** - Highest priority
      if (clean === normalizedKey) {
        score += 10;
      }
 
      // **EXACT PHRASE CONTAINMENT** - Very high priority
      if (clean.includes(normalizedKey) || normalizedKey.includes(clean)) {
        score += 8;
      }
 
      // **SUBSTRING MATCHES** - High priority
      if (
        clean.includes(normalizedKey.split(" ")[0]) &&
        normalizedKey.split(" ")[0].length > 2
      ) {
        score += 5;
      }
 
      // **JARO-WINKLER FOR TYPOS** - Reduced threshold for better matching
      const jwScore = jaroWinkler(clean, normalizedKey);
      if (jwScore > 0.7) {
        // LOWERED from 0.85 to 0.7
        score += jwScore * 4;
      }
 
      // **KEYWORD OVERLAP SCORING** - Improved logic
      let keywordMatches = 0;
      let partialMatches = 0;
 
      for (const userWord of cleanWords) {
        for (const keyWord of keyWords) {
          // Exact keyword match
          if (userWord === keyWord) {
            keywordMatches++;
          }
          // Partial keyword match (contains)
          else if (userWord.length > 3 && keyWord.includes(userWord)) {
            partialMatches++;
          }
          // Reverse partial match
          else if (keyWord.length > 3 && userWord.includes(keyWord)) {
            partialMatches++;
          }
          // Jaro-Winkler for individual keywords
          else if (jaroWinkler(userWord, keyWord) > 0.8) {
            partialMatches++;
          }
        }
      }
 
      // Calculate keyword overlap score
      if (keyWords.length > 0) {
        score += keywordMatches * 3 + partialMatches * 1.5;
        score += (keywordMatches / keyWords.length) * 2; // Boost for percentage match
      }
 
      // **COMMON SINGLE WORD MATCHES** - For simple queries
      if (cleanWords.length === 1 && keyWords.includes(cleanWords[0])) {
        score += 6;
      }
 
      if (score > 0) {
        scoreMap.set(key, score);
      }
    }
 
    // Find the best match with LOWERED threshold
    let bestMatchKey = "";
    let maxScore = 0;
 
    for (const [key, score] of scoreMap.entries()) {
      if (score > maxScore) {
        maxScore = score;
        bestMatchKey = key;
      }
    }
 
    // **LOWERED THRESHOLD** - From 2.5 to 1.5 for better matching
    if (maxScore > 1.5 && bestMatchKey) {
      return personalize(qaData[bestMatchKey]);
    }
 
    // 7) Enhanced fallback with suggestions
    const suggestions = [
      "loan application",
      "EMI calculation",
      "loan status",
      "documents required",
      "interest rates",
      "loan eligibility",
      "repayment",
      "contact support",
    ];
 
    const randomSuggestions = suggestions
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
 
    return `I'm still learning and don't have a specific answer for that. You can try asking about: ${randomSuggestions.join(
      ", "
    )}. Or contact our support team for more help! 🙏`;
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
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-200 hover:scale-105"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
 
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-96 h-[520px] bg-white shadow-2xl rounded-2xl flex flex-col border animate-in slide-in-from-bottom duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-t-2xl font-semibold flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span>Loan Assistant 🤖</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-blue-800 p-1 rounded transition-colors"
            >
              <X size={20} />
            </button>
          </div>
 
          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] whitespace-pre-wrap shadow-sm ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-md"
                      : "bg-white text-gray-800 rounded-bl-md border"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
 
          {/* Input */}
          <div className="flex border-t bg-white rounded-b-2xl">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={`Type your message${
                userName ? `, ${userName}` : ""
              }...`}
              className="flex-1 p-3 outline-none rounded-bl-2xl focus:ring-2 focus:ring-blue-200"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-blue-600 text-white px-4 py-3 rounded-br-2xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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