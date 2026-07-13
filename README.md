# 🎯 Vantage — General-Purpose CV Skill-Gap Matcher & Recruiter Engine

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
</p>

Vantage is an explainable resume analysis, skill-gap matcher, and profile calibration dashboard. Built for candidates optimizing their resumes and recruiters calibrating candidates, it parses raw text and local digital documents (PDF/TXT) to calculate overall vocabulary alignment, extract matching and missing skills across multiple domains, identify passive action verbs, and compile tailored experience bullet recommendations to bridge profile gaps.

---

## ⚡ v2.0 Key Enhancements & Upgrades

* 📁 **Drag-and-Drop Document Parsing**: Ingest local digital documents (PDF and TXT formats) instantly. Simply drag a resume or job description from your desktop and drop it directly onto the cards. Features high-tech glowing border drag-states.
* 🌓 **Interactive Theme Engine**: Instantly toggle between a neon **Cyberpunk Tech-Blueprint Grid** and a clean, high-contrast **Corporate Slate Light Mode** directly from the header panel.
* 📂 **Markdown Report Exporter**: Download a complete diagnostic report containing matching metrics, categorizations, custom bullet lists, and action verb alternatives as a professionally formatted `.md` file with one click.
* 📈 **General-Purpose & Multi-Domain Taxonomy**: Supports not only Tech (Software & Data Science) but also core business sectors including **Marketing & Growth**, **Finance & Accounting**, **Sales & Business Development**, **HR & Operations**, **Methodologies & Management**, and **Leadership**.
* 📋 **Dynamic Experience Bullet Compiler**: Fallback bullet generators analyze the missing skill's category and generate diverse, context-appropriate sentences (e.g. using action verbs like *Utilized, Spearheaded, Automated, Coordinated, or Demonstrated*) rather than static templates.
* ⏱️ **Real-Time Word & Character Counters**: Monospace layout displays live word and character counts dynamically as users edit or upload content.
* 🧹 **Instant Reset Utility**: Clear and collapse active query results with a single click.

---

## 🛠️ Technology Stack

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Backend API** | FastAPI, Uvicorn | High-performance route serving and multipart form handlers |
| **Document Ingestion** | PyPDF | Local, secure, client-side PDF textual parsing |
| **Vector Similarity** | Cosine Similarity (TF-IDF model) | Vocabulary/Semantic matching computations |
| **Frontend UI** | HTML5, CSS3, ES6 JS | Fully responsive single-page web app with grid systems and custom scrollbars |

---

## ⚙️ How to Run Locally

### 1. Set Up Your Environment
Clone this repository, navigate to the folder, and create a virtual environment:
```powershell
python -m venv venv
venv\Scripts\activate      # On Windows
source venv/bin/activate  # On macOS/Linux
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Launch the Web Application
Start the FastAPI server:
```bash
python main.py
```

Open your browser and navigate to:
👉 **http://127.0.0.1:8002**

---

## 📂 Project Structure

```
├── static/                  # Frontend assets
│   ├── index.html           # Single-page app layout (HTML5)
│   ├── style.css            # Responsive styles and theme sheets
│   └── app.js               # Parsing, drag-and-drop, and exporter script
├── matcher.py               # Multi-domain similarity and matching engine
├── main.py                  # FastAPI route server
└── requirements.txt         # Project dependencies (FastAPI, pypdf, reportlab, etc.)
```
