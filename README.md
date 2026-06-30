# CWA SCIENCE CLASSES — Concept with Abhishek

Bihar Board **Class 9 to 12** ke liye PCM (Physics, Chemistry, Maths) coaching ki official website.
Faculty: **Abhishek Garg Sir** (ek hi teacher, PCM).

🌐 **Live Website:** _(deploy ke baad link yahan add hoga)_

## ✨ Features

- **3D Animated Hero** — white background, floating molecule/particle network (Three.js)
- **Animated Logo Text** — "CWA SCIENCE CLASSES" + "Concept with Abhishek" gradient & colour-change animation
- **Notice Marquee** — hero ke niche scrolling announcement bar
- **Batches** — Class 9, 10, 11, 12 (PCM); har batch ke andar:
  - 📹 Video Classes
  - 📄 PDF Notes
- **Weekly Test Result** — student apni Class + Mobile number bharke result dekh sakta hai
- **About Sir** — Abhishek Garg Sir ka section
- **Map View** — Google Maps embed (Maheshkhunt, Bihar)
- **Social Icons** — YouTube, Facebook, WhatsApp, Instagram, Telegram (footer me)
- **Footer** — Links, Classes, Admission Helpline (24/7), Address
- **100% Mobile-First** — 90% students mobile use karte hain, isliye fully responsive
- Floating WhatsApp button

## 📁 Structure

```
webapp/
├── index.html        # Main page
├── css/style.css     # All styles (3D, animations, responsive)
├── js/
│   ├── data.js       # ✏️ Content edit yahan: Batches, Notices, Results
│   └── main.js       # Logic: 3D bg, modal, result, animations
└── README.md
```

## ✏️ Content Kaise Edit Karein

Sab content **`js/data.js`** me hai:

1. **Notices (marquee)** → `NOTICES` array me text add/edit karein.
2. **Batches (Video + PDF)** → `BATCHES` array.
   - `video.url` me YouTube video/playlist link daalein.
   - `pdf.url` me PDF / Google Drive direct link daalein.
3. **Test Results** → `RESULTS` object.
   - Key format: `"class-mobile"` jaise `"10-9876543210"`.
   - Student website par yahi Class + Mobile bharega to result dikhega.

### Result Demo
- Class: **10**, Mobile: **0000000000** → demo result dikhega.

## 🚀 Local Run

```bash
cd webapp
python3 -m http.server 8080
# browser me kholein: http://localhost:8080
```

## 🛠️ Tech
Pure HTML + CSS + JavaScript + Three.js (CDN). Koi build step nahi — kahin bhi static host ho jaata hai.

---
📞 **Admission Helpline (24/7):** +91 6207434940
📍 Godavari Complex, Patel High School, Maheshkhunt, Bihar
