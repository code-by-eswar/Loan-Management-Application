// qaData.js
// ✅ Optimized knowledge base for your Loan Assistant with improved matching
// Keys are now more natural language focused to match the improved algorithm
 
const qaData = {
  // ===== Greetings (30) =====
  hi: "Hello 👋, how can I assist you today?",
  hello: "Hi there! 😊 How can I help you?",
  hey: "Hey! What brings you here today?",
  "good morning": "Good morning ☀️! Hope you have a productive day.",
  "good afternoon": "Good afternoon 🌞! How can I assist?",
  "good evening": "Good evening 🌙! How was your day?",
  "good night": "Good night 🌃! Sleep well.",
  greetings: "Greetings! How can I help you?",
  namaste: "Namaste 🙏! How can I assist?",
  hola: "¡Hola! 👋 How can I help?",
  bonjour: "Bonjour 🇫🇷! How can I assist?",
  ciao: "Ciao 🇮🇹! How can I help?",
  "whats up": "All good here! How about you?",
  sup: "Not much 😎, how can I help?",
  yo: "Yo! 👊 How can I assist?",
  "how are you": "I'm doing great 🤖, thanks for asking!",
  thanks: "You're welcome 🙌!",
  "thank you": "Always happy to help! 😊",
  bye: "Goodbye 👋, have a great day!",
  "see you": "See you soon 👋!",
  "take care": "Take care of yourself! 💙",
  welcome: "Always welcome! 🤝",
  ok: "Got it 👍",
  okay: "Alright! ✅",
  fine: "Glad to hear that 😊",
  good: "That's great! 🎉",
  awesome: "Awesome! 🚀",
  great: "Great to know! 🌟",
  cool: "Cool 😎",
  nice: "Nice 👍",
 
  // ===== Dynamic Name Prompts (5) — handled in logic; responses templated =====
  "my name is": "Got it! 👋 Hi {name}, how can I help you today?",
  "i am": "Nice to meet you, {name}! 😊",
  "this is": "Hello {name}, how can I assist you today?",
  "call me": "Sure {name}, I'll remember that!",
  "name is": "Hi {name}, great to know you! 😊",
 
  // ===== Loan Application (Enhanced for natural language) =====
  "apply loan":
    "To apply for a loan, visit the 'Apply Loan' section and submit your details ➕.",
  "how to apply for loan":
    "Go to 'Apply Loan', fill in your details, and submit 📌.",
  "loan process":
    "Loan process: Apply → Officer Review → Admin Approval → Sanction Letter ✅.",
  "loan eligibility":
    "Eligibility depends on income, credit score, and loan type.",
  "am i eligible for loan":
    "Loan eligibility requires stable income, good credit score, and valid documents.",
  "what is loan eligibility":
    "Eligibility depends on income, credit score, and loan type.",
  "loan purpose":
    "Loans can be used for education, business, medical, or personal needs.",
  "required documents":
    "You need ID proof, income proof, and address proof 📑.",
  "loan documents":
    "Required documents: ID proof (Aadhaar/PAN), income proof, address proof 📑.",
  "documents needed":
    "You need ID proof, income proof, and address proof for loan application.",
  "how to apply":
    "Go to 'Apply Loan', enter details, upload documents, and submit 📝.",
  "loan application steps":
    "Steps: Fill form → Upload documents → Submit → Await review ✅.",
  "who can apply": "Anyone with stable income and good credit can apply.",
  "loan age limit": "Applicants must be 21–60 years old for most loans.",
  "income proof":
    "Income proof includes salary slips, ITR, or bank statements.",
  "id proof": "ID proof can be Aadhaar, PAN, or passport.",
  "address proof":
    "Address proof includes utility bills, Aadhaar, or rental agreement.",
  "loan amount limit":
    "Loan amounts: Personal (up to ₹10L), Home (up to ₹5Cr).",
  "minimum loan amount": "Minimum loan amount is ₹50,000 for personal loans.",
  "maximum loan amount": "Maximum loan amount depends on income and loan type.",
  "loan tenure": "Loan tenure ranges from 1–30 years based on loan type.",
  "loan application fee":
    "A non-refundable processing fee (0.5–2% of loan amount) applies.",
  "processing fee": "Processing fees range from 0.5–2% of the loan amount.",
  "loan rejection reasons":
    "Rejections occur due to low credit score, low income, or incomplete documents.",
  "improve loan eligibility":
    "Improve eligibility by boosting income, clearing debts, or improving credit score.",
  "joint loan": "Joint loans with a co-applicant increase eligibility.",
  "co-applicant":
    "A co-applicant shares loan responsibility and boosts approval chances.",
  "pre-approved loan":
    "Pre-approved loans are offered based on your banking history.",
  "instant loan":
    "Instant loans require high credit scores for quick processing.",
  "online loan application":
    "Apply online via the 'Apply Loan' section on our portal.",
  "offline loan application": "Visit a branch for offline loan applications.",
  "loan application status":
    "Check your application status in the 'Loan Status' tab 📊.",
 
  // ===== Loan Status (Enhanced) =====
  "loan status": "Check your loan status under the 'Loan Status' tab 📊.",
  "pending loan":
    "Pending status means your application is under officer review ⏳.",
  "approved loan":
    "Approved loans allow you to download the sanction letter ✅.",
  "rejected loan":
    "Rejected loans are declined after review; reasons are shared ❌.",
  "status meaning":
    "Statuses: PENDING (under review), APPROVED (accepted), REJECTED (declined).",
  "check loan status":
    "Track your application progress in the 'Loan Status' section.",
  "loan under review":
    "Under review means officers are verifying your documents.",
  "loan approved":
    "Approved loans allow sanction letter download from the dashboard.",
  "loan rejected":
    "Rejection reasons are sent via email or shown in the dashboard.",
  "loan status update":
    "Status updates are sent via email or dashboard notifications.",
  "loan status delay":
    "Delays may occur due to incomplete documents or high application volume.",
  "loan status pending":
    "Pending means your application awaits officer review.",
  "loan status approved": "Approved means admin has cleared your loan.",
  "loan status rejected": "Rejected means your loan didn't meet criteria.",
  "track loan": "Track your loan progress in the 'Loan Status' section.",
  "loan processing status": "View processing status in the dashboard.",
  "loan application progress":
    "Check application progress in the 'Loan Status' tab.",
  "loan status not updated":
    "If status isn't updated, contact support via Help Desk.",
  "loan status email": "Status updates are sent to your registered email.",
  "loan status sms": "SMS updates are sent for major status changes.",
 
  // ===== EMI (Enhanced with natural language) =====
  "emi schedule": "View your EMI schedule under 'EMI Schedule' 📅.",
  repayment: "Repay loans via EMIs; check schedule in the EMI section 💰.",
  "emi status": "EMI statuses: PAID, DUE, or OVERDUE.",
  "due date": "EMI due dates are listed in the 'EMI Schedule' 📅.",
  overdue: "Overdue EMIs incur late fees ⚠️.",
  "emi overdue": "Missed EMI payments are marked OVERDUE with penalties ⚠️.",
  "emi payment":
    "EMIs are tracked in the system; online payment coming soon 💳.",
  "emi calculator":
    "EMI = [P × R × (1+R)^N] ÷ [(1+R)^N – 1]. P=Principal, R=Rate/12, N=Tenure (months).",
  "calculate emi": "Use the EMI Calculator tool to compute your EMI 📊.",
  "how to calculate emi":
    "EMI = [P × R × (1+R)^N] ÷ [(1+R)^N – 1]. P=Principal, R=Rate/12, N=Tenure (months).",
  "emi due": "Due EMIs are listed in the 'EMI Schedule' section.",
  "emi paid": "Paid EMIs are marked as completed in the schedule.",
  "emi overdue fee": "Overdue EMIs incur a 1–2% monthly late fee.",
  "emi payment methods": "Pay EMIs via bank transfer or cheque currently.",
  "emi online payment": "Online EMI payment will be available soon.",
  "emi auto debit": "Set up auto-debit for EMIs via net banking.",
  "emi missed": "Missed EMIs are marked OVERDUE and attract penalties.",
  "emi grace period": "EMIs have a 5–7 day grace period for payment.",
  "emi prepayment": "Prepay EMIs to reduce interest or loan tenure.",
  "emi foreclosure": "Foreclose your loan by paying the full balance early.",
  "emi restructuring": "Request EMI restructuring via the Help Desk.",
  "emi tenure change": "Change EMI tenure by contacting the Help Desk.",
  "emi amount change": "EMI amount changes require loan restructuring.",
  "emi payment history": "View EMI payment history in the dashboard.",
  "emi reminder": "EMI reminders are sent via SMS and notifications.",
  "emi default": "Defaulting on EMIs impacts your credit score.",
  "emi calculation formula": "EMI formula: [P × R × (1+R)^N] ÷ [(1+R)^N – 1].",
  "emi interest component": "EMI includes principal and interest components.",
  "emi principal component": "Principal in EMI reduces the loan balance.",
  "emi payment delay": "Delayed EMI payments attract penalties.",
  "emi payment early": "Early EMI payments reduce interest costs.",
 
  // ===== Interest Rates (Enhanced) =====
  "interest rate": "Interest rates vary by loan type and tenure 📈.",
  "personal loan interest": "Personal loans have rates of 10–14%.",
  "home loan interest": "Home loans have lower rates of 7–9% 🏠.",
  "education loan interest":
    "Education loans have subsidized rates for students 🎓.",
  "business loan interest": "Business loan rates vary by amount and term 💼.",
  "fixed interest rate":
    "Fixed rates stay constant throughout the loan tenure.",
  "floating interest rate": "Floating rates vary with market conditions.",
  "interest rate calculation":
    "Interest is calculated on principal using simple or compound methods.",
  "simple interest": "Simple interest = Principal × Rate × Time.",
  "compound interest":
    "Compound interest = Principal × (1 + Rate)^Time – Principal.",
  "interest rate comparison": "Compare rates in the 'Loan Products' section.",
  "interest rate reduction": "Reduce interest by choosing shorter tenures.",
  "interest rate for women": "Women get 0.5% lower rates on select loans.",
  "interest rate for seniors": "Senior citizens may get subsidized rates.",
  "interest rate for nri": "NRIs face slightly higher rates due to risk.",
  "interest rate change": "Floating rates may change with RBI policies.",
  "interest rate lock": "Lock fixed rates at loan sanction time.",
  "interest rate subsidy": "Subsidies apply for education and priority loans.",
  "interest rate factors":
    "Rates depend on credit score, income, and loan type.",
  "interest rate tenure": "Longer tenures may have higher interest rates.",
 
  // ===== Loan Products (Enhanced) =====
  "loan types":
    "We offer Personal, Home, Education, and Business loans 🏠💼🎓.",
  "personal loan":
    "Personal loans cover travel, medical, or personal expenses.",
  "home loan": "Home loans help you buy or build houses 🏠.",
  "education loan": "Education loans support students with lower rates 🎓.",
  "business loan": "Business loans offer flexible terms for businesses 💼.",
  "vehicle loan": "Vehicle loans cover cars, bikes, and commercial vehicles.",
  "gold loan": "Gold loans are secured against gold jewelry.",
  "agriculture loan": "Agriculture loans support farmers with low rates.",
  "msme loan": "MSME loans help small businesses with flexible terms.",
  "startup loan": "Startup loans require a business plan and financials.",
  "wedding loan": "Wedding loans cover marriage-related expenses.",
  "medical loan": "Medical loans cover hospital and treatment costs.",
  "travel loan": "Travel loans fund vacations and trips.",
  "home renovation loan": "Home renovation loans fund repairs and upgrades.",
  "secured loan": "Secured loans require collateral (e.g., home loans).",
  "unsecured loan":
    "Unsecured loans don't need collateral (e.g., personal loans).",
  "short term loan": "Short-term loans have tenures of 1–5 years.",
  "long term loan": "Long-term loans extend up to 30 years.",
  "loan for professionals":
    "Professionals like doctors can get specialized loans.",
  "specialized loan programs":
    "We offer loans for specific groups like professionals and farmers.",
 
  // ===== BFS Domain Knowledge (Enhanced) =====
  npa: "NPA (Non-Performing Asset) is a loan overdue >90 days, impacting bank health.",
  kyc: "KYC (Know Your Customer) verifies identity to prevent fraud.",
  neft: "NEFT: National Electronic Funds Transfer, batch-processed fund transfers.",
  rtgs: "RTGS: Real-Time Gross Settlement for instant high-value transfers.",
  upi: "UPI: Unified Payments Interface for instant 24/7 mobile transfers 📱.",
  "credit score":
    "Credit score (300–900) measures creditworthiness; higher scores improve loan chances.",
  cibil: "CIBIL score is India's common credit score, ranging from 300–900.",
  "repo rate":
    "Repo Rate is RBI's lending rate to banks; lower rates mean cheaper loans.",
  inflation: "Inflation reduces money's value, affecting loan interest rates.",
  "mutual funds": "Mutual funds pool money to invest in stocks/bonds 📈.",
  "fixed deposit": "FD: Fixed investment with guaranteed interest returns.",
  "recurring deposit": "RD: Monthly deposits earning fixed interest.",
  "digital banking":
    "Digital banking offers services via net banking or mobile apps 📲.",
  imps: "IMPS: Immediate Payment Service for instant 24/7 transfers.",
  "bank statement": "Bank statement lists all your account transactions.",
  collateral: "Collateral is an asset pledged for a loan (e.g., house, gold).",
  foreclosure: "Foreclosure means paying off the full loan early.",
  prepayment: "Prepayment is paying part of the loan before the tenure ends.",
  moratorium: "Moratorium is a temporary pause on loan repayments ⏳.",
  "savings account":
    "Savings accounts offer interest and easy access to funds.",
  "current account": "Current accounts are for businesses with no interest.",
  "demat account": "Demat accounts hold shares and securities electronically.",
  "net banking":
    "Net banking enables online transactions and account management.",
  "mobile banking": "Mobile banking offers services via smartphone apps.",
  "credit card": "Credit cards allow borrowing with a repayment cycle.",
  "debit card": "Debit cards use funds directly from your account.",
  "atm card": "ATM cards are used for cash withdrawals and transactions.",
  overdraft: "Overdraft allows borrowing beyond your account balance.",
  "loan default":
    "Defaulting on a loan harms your credit score and may lead to recovery actions.",
  "credit limit": "Credit limit is the maximum you can borrow on a card.",
  "interest free period":
    "Credit cards offer a 45–50 day interest-free period.",
  "minimum balance": "Minimum balance is required to avoid account penalties.",
  "account closure": "Close your account via the branch or online portal.",
  nominee: "Nominee receives account benefits in case of death.",
  "joint account": "Joint accounts are shared by two or more individuals.",
  "fixed deposit interest":
    "FD interest rates range from 5–7% based on tenure.",
  "recurring deposit interest": "RD interest rates are similar to FDs.",
  "savings account interest": "Savings account interest is 3–4% per annum.",
  "mutual fund returns": "Mutual fund returns depend on market performance.",
  sip: "SIP: Systematic Investment Plan for regular mutual fund investments.",
  "equity funds": "Equity funds invest in stocks for high returns and risk.",
  "debt funds": "Debt funds invest in bonds for stable returns.",
  "hybrid funds": "Hybrid funds mix stocks and bonds for balanced risk.",
  "mutual fund risk": "Mutual funds carry market, credit, or liquidity risks.",
  nav: "NAV: Net Asset Value, the per-unit price of a mutual fund.",
  portfolio: "Portfolio is your collection of investments.",
  dividend: "Dividend is a share of company profits paid to shareholders.",
  "stock market": "Stock market trades company shares for investment.",
  bonds: "Bonds are debt instruments with fixed interest returns.",
  insurance: "Insurance protects against financial loss (e.g., life, health).",
 
  // ===== Officer Role (Enhanced) =====
  "officer review":
    "Loan officers review applications before admin approval 👨‍💼.",
  review:
    "Officers review your application and documents before admin approval 📝.",
  "officer remarks": "Officers add remarks on document or eligibility issues.",
  "officer action":
    "Officers verify and forward applications but don't approve loans.",
  "officer role": "Officers verify documents and check loan eligibility.",
  "officer verification":
    "Officers ensure documents are complete and authentic.",
  "officer delay":
    "Officer review delays may occur due to high application volume.",
  "officer contact": "Contact officers via the Help Desk for queries.",
  "officer document request":
    "Officers may request additional documents if needed.",
  "officer feedback": "Officer feedback is shared via email or dashboard.",
  "officer review time": "Officer reviews typically take 1–2 days.",
  "officer eligibility check":
    "Officers verify income and credit for eligibility.",
  "officer document verification": "Officers handle document verification.",
  "officer application status":
    "Officers update application status post-review.",
  "officer escalation": "Escalate officer issues via the Help Desk.",
 
  // ===== Admin Role (Enhanced) =====
  "admin approval": "Admins approve or reject loans after officer review ✅❌.",
  "admin action": "Admins have the authority to approve or reject loans.",
  "loan sanction": "Admin approval allows downloading the sanction letter 📄.",
  "admin role": "Admins make final decisions on loan approvals.",
  "admin rejection": "Admin rejections are final and notified via email.",
  "admin approval time": "Admin approval takes 24 hours post-officer review.",
  "admin feedback": "Admin feedback is shared via email or dashboard.",
  "admin contact": "Contact admins via the Help Desk for queries.",
  "admin document review": "Admins review officer-verified documents.",
  "admin loan status": "Admins update the final loan status.",
  "admin escalation": "Escalate admin issues via the Help Desk.",
  "admin sanction letter": "Admins issue sanction letters after approval.",
  "admin rejection reasons":
    "Rejection reasons are shared by admins via email.",
  "admin approval process": "Admins review and approve/reject applications.",
  "admin query": "Submit admin queries via the Help Desk.",
 
  // ===== Documents (Enhanced) =====
  "sanction letter":
    "Download your sanction letter from 'Loan Status' after approval 📄.",
  "upload documents": "Upload all required documents during loan application.",
  "document verification": "Officers verify documents before admin review.",
  "document list": "Required: ID proof, income proof, address proof.",
  "document format": "Upload documents in PDF or JPG format.",
  "document size": "Document size must not exceed 5MB.",
  "document upload error": "Check file format/size for document upload errors.",
  "document verification time": "Document verification takes 1–2 days.",
  "document rejection": "Documents are rejected if incomplete or unclear.",
  "document resubmission": "Resubmit documents via the dashboard if rejected.",
  "document status": "Check document status in the dashboard.",
  "document requirements":
    "Requirements vary (e.g., property papers for home loans).",
  "document authenticity": "Ensure documents are genuine to avoid rejection.",
  "document submission":
    "Submit documents during the loan application process.",
  "document upload limit": "Upload up to 10 documents per application.",
  "document types": "Types: Aadhaar, PAN, salary slips, ITR, utility bills.",
  "document for home loan": "Home loans need property papers and income proof.",
  "document for personal loan":
    "Personal loans need ID, income, and address proof.",
  "document for education loan":
    "Education loans need admission and income proof.",
  "document for business loan": "Business loans need ITR and business proof.",
 
  // ===== Dashboard & Features (Enhanced) =====
  dashboard: "Your dashboard displays Loan Status, EMI, and more 📊.",
  notifications:
    "Notifications alert you about EMI due dates and loan updates 🔔.",
  charts: "Pie charts show your loan and EMI summary 📈.",
  logout: "Log out using the top-right menu 🔒.",
  "dashboard overview": "Dashboard shows loans, EMIs, and notifications.",
  "dashboard access": "Access the dashboard after logging in.",
  "dashboard features": "Features: Loan status, EMI schedule, notifications.",
  "dashboard navigation": "Use the sidebar to navigate dashboard sections.",
  "dashboard update": "Dashboard updates in real-time with loan status.",
  "dashboard error": "Dashboard errors may require a refresh or support.",
  "notification settings": "Manage notifications in the dashboard settings.",
  "notification alerts": "Alerts are sent for EMI and status updates.",
  "notification disable": "Disable notifications in the dashboard settings.",
  "notification email": "Email notifications are sent for major updates.",
  "notification sms": "SMS notifications are sent for urgent alerts.",
  "chart types": "Charts include pie and bar for loan/EMI summaries.",
  "chart data": "Chart data shows loan and EMI breakdowns.",
  "chart update": "Charts update with new loan or EMI data.",
  "chart download": "Download charts from the dashboard.",
  "dashboard login": "Log in to access your dashboard.",
 
  // ===== Time & Processing (Enhanced) =====
  "loan processing time": "Loan processing takes 2–3 working days ⏳.",
  "processing time": "Loan processing typically takes 2–3 working days ⏳.",
  "review time": "Officer reviews take 1–2 days.",
  "approval time": "Admin approval takes 24 hours after officer review.",
  "sanction letter time":
    "Sanction letter is issued within 5 seconds of approval.",
  "loan disbursement time": "Loan disbursement takes 1–2 days post-approval.",
  "emi schedule time": "EMI schedule is generated after sanction.",
  "application processing time": "Applications are processed in 2–3 days.",
  "document processing time": "Document processing takes 1–2 days.",
  "status update time": "Status updates take 2-3 seconds",
  "notification time": "Notifications are sent instantly for updates.",
  "payment processing time": "EMI payments take 1–3 days to process.",
  "cheque processing time": "Cheque payments take 3–5 days.",
  "online payment time": "Online payments will be instant when available.",
  "loan rejection time": "Rejection notifications are sent within 24 hours.",
 
  // ===== Technical / Errors (Enhanced) =====
  error: "For errors, check your input or try again later.",
  "400 error":
    "400 error: Bad request – ensure all fields are filled correctly.",
  "network issue": "Check your internet connection for network issues 🌐.",
  "server down": "If the server is down, try again later ⏳.",
  "login failed": "Login failed ❌ – verify your email or OTP.",
  "invalid otp": "Invalid OTP; request a new one 🔑.",
  timeout: "Session timed out; please log in again ⏳.",
  "500 error": "500 error: Server issue; try again later.",
  "403 error": "403 error: Access denied; check your credentials.",
  "404 error": "404 error: Page not found; check the URL or menu.",
  "502 error": "502 error: Server gateway issue; try again later.",
  "503 error": "503 error: Service unavailable; try again later.",
  "connection error": "Connection error; check your internet.",
  "slow loading": "Slow loading may be due to network or server issues.",
  "page not loading": "If a page doesn't load, refresh or try later.",
  "upload error": "Upload errors occur due to incorrect file format or size.",
  "payment error": "Payment errors may stem from bank issues; contact support.",
  "emi payment error": "EMI payment errors require bank or support contact.",
  "notification error":
    "Notification errors may be due to settings; check dashboard.",
  "login error": "Login errors occur due to incorrect email or OTP.",
  "otp not received": "If OTP isn't received, check email or resend.",
  "email not received": "Check spam/junk for emails or contact support.",
  "sms not received":
    "If SMS isn't received, verify your number or contact support.",
  "invalid input": "Invalid input; ensure all fields have correct data.",
  "form error": "Form errors occur due to missing or incorrect data.",
  "submission error": "Submission errors may require a retry or support.",
  "server error": "Server errors mean try again later.",
  "technical issue": "Report technical issues to support via Help Desk.",
  "app crash": "If the app crashes, reinstall or contact support.",
  "browser issue": "Use Chrome or Firefox for the best experience.",
 
  // ===== Extra Help (Enhanced) =====
  "contact support": "Reach support via the Help Desk or call 📞.",
  "customer care": "Call customer care for urgent issues ☎️.",
  "help desk": "Visit the Help Desk for FAQs and live support.",
  faq: "FAQs cover loans, EMI, and dashboard queries.",
  guidelines: "User guidelines are in the Help section 📘.",
  "support contact": "Contact support via email, phone, or Help Desk.",
  "support hours": "Support is available 9 AM–6 PM, Monday–Saturday.",
  "support email": "Email support at support@bank.com.",
  "support phone": "Call support at 1800-123-4567.",
  "live chat": "Live chat is available in the Help Desk section.",
  "support ticket": "Raise a support ticket via the Help Desk.",
  "support response time": "Support responds within 24–48 hours.",
  "support escalation": "Escalate unresolved issues via the Help Desk.",
  "support feedback": "Provide feedback via the Help Desk.",
  "support query": "Submit queries via the Help Desk or email.",
  "support for loans": "Loan support is available via the Help Desk.",
  "support for emi": "EMI support is available via the Help Desk.",
  "support for documents": "Document support is available via the Help Desk.",
  "support for technical issues":
    "Technical support is available via the Help Desk.",
  "support for payments": "Payment support is available via the Help Desk.",
  "support for dashboard": "Dashboard support is available via the Help Desk.",
  "support for notifications":
    "Notification support is available via the Help Desk.",
  "support for login": "Login support is available via the Help Desk.",
  "support for otp": "OTP support is available via the Help Desk.",
  "support for errors": "Error support is available via the Help Desk.",
 
  // ===== Miscellaneous (Enhanced) =====
  "loan benefits": "Loans offer financial flexibility and quick disbursal.",
  "loan risks": "Loans carry risks like interest costs and default penalties.",
  "bank services": "Services include loans, deposits, and digital banking.",
  "account benefits": "Accounts offer interest, easy access, and security.",
  "investment options": "Options include FDs, RDs, mutual funds, and stocks.",
  "financial advice": "Contact advisors via Help Desk for financial planning.",
  "loan repayment benefits": "Timely repayment boosts your credit score.",
  "loan default risks":
    "Defaulting harms credit score and may lead to legal action.",
  "bank security": "All transactions are secured with encryption.",
  "customer feedback": "Share feedback via the Help Desk to improve services.",
};
 
// Minimal stopwords for better keyword scoring (expand if needed)
export const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "am",
  "was",
  "were",
  "be",
  "been",
  "being",
  "i",
  "me",
  "my",
  "you",
  "your",
  "yours",
  "we",
  "our",
  "ours",
  "they",
  "their",
  "them",
  "and",
  "or",
  "but",
  "if",
  "then",
  "else",
  "for",
  "to",
  "of",
  "on",
  "in",
  "at",
  "by",
  "with",
  "about",
  "into",
  "from",
  "as",
  "it",
  "that",
  "this",
  "these",
  "those",
  "please",
  "pls",
  "could",
  "would",
  "should",
  "can",
  "tell",
  "explain",
  "what",
  "when",
  "where",
  "why",
  "how",
  "do",
  "does",
  "did",
  "will",
  "shall",
  "may",
  "might",
  "much",
  "many",
  "more",
  "less",
]);
 
export default qaData;