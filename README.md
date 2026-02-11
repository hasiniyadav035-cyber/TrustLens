
# 🛡️ TrustLens – Fake Review & Bias Detection UI

**Trust but verify.** In an era where 5-star ratings can be bought and sentiment can be manufactured, TrustLens provides the investigative tools to separate authentic customer feedback from coordinated manipulation.

## 🚀 The Pitch
Most anti-fraud tools are "black boxes" that give a simple 'True/False' verdict. **TrustLens** focuses on **explainability**. It doesn't just tell you a review is suspicious; it visually maps the *patterns of deception*—from coordinated review bursts to repetitive linguistic "fingerprints"—empowering investigators to make data-backed decisions.

---

## 🧩 The Problem
1.  **Astroturfing:** Coordinated campaigns that flood products with synthetic praise.
2.  **Review Bursts:** Unnatural spikes in volume that signal paid promotion or bot activity.
3.  **Linguistic Bias:** Overly generic, "templated" language that lacks specific user experience details.
4.  **Decision Fatigue:** Consumers and businesses are overwhelmed by volume, making it impossible to manually verify integrity.

---

## ✨ Core Features

### 📥 Universal Ingest
*   **Smart Paste:** Paste raw text directly from Amazon, Yelp, or Google Reviews.
*   **CSV Support:** Upload bulk datasets for high-throughput batch analysis.

### 📊 Forensic Dashboard
*   **Authenticity Index:** A 0-100% confidence score driven by deep linguistic analysis.
*   **Burst Timeline:** A bar chart visualization identifying inorganic "velocity spikes" in review dates.
*   **Sentiment Profile:** A comparative view of emotional distribution to detect "unnatural positivity."

### 🔍 Explanatory Analysis
*   **Manipulation Tags:** Real-time flagging of "Repetitive Phrasing," "Generic Praise," or "Coordinated Timing."
*   **AI Insight Panel:** Deep-dive explanations for *why* the AI flagged specific content as biased or fake.

---

## 🛠️ Technical Architecture

### Tech Stack
*   **Frontend:** React 19 + TypeScript (Typed data models for predictable integrity).
*   **Styling:** Tailwind CSS (Modern, responsive, glassmorphism UI).
*   **Visuals:** Recharts (High-performance, SVG-based data visualization).
*   **AI Engine:** Google Gemini API (`gemini-3-flash-preview`) for sub-second analysis of complex textual patterns.

### Design Principles
*   **Separation of Concerns:** Clean boundary between `services` (API logic), `components` (UI), and `types` (Data schema).
*   **Responsive UX:** Optimized for both desktop deep-dives and quick mobile checks.
*   **Feedback Loops:** Instant visual updates during the scanning process to maintain user engagement.

---

## 📂 Project Structure
```text
.
├── components/          # Reusable UI components
│   ├── Dashboard.tsx    # Summary & results orchestration
│   ├── ReviewInput.tsx  # Ingest logic (Text/CSV)
│   └── Visuals.tsx      # Recharts implementation
├── services/            # API integration
│   └── geminiService.ts # Gemini prompt engineering & JSON parsing
├── types.ts             # Global TypeScript interfaces
├── index.html           # Entry HTML with Import Maps
└── index.tsx           # React mounting point
```

## 📈 Future Roadmap
- [ ] **URL Scraping:** Automatic fetching of reviews via direct product links.
- [ ] **Competitor Benchmarking:** Compare review integrity across multiple brands.
- [ ] **Browser Extension:** On-the-fly integrity scores while browsing e-commerce sites.

---

**Built with Precision. Driven by Integrity.**
