# Resume-Scanner

# 📝 Resume Optimizer (MERN + ATS + JD Scanner)

> An intelligent Resume Optimizer web app that scans your resume using real job descriptions, finds ATS keyword gaps, and provides targeted suggestions—built with the MERN stack.

![Banner](https://user-images.githubusercontent.com/placeholder/banner.png)

(https://resume-scanner-iota.vercel.app/)

## 🚀 Features

- **ATS Resume Parsing:** Upload your PDF resume, paste any job description, and analyze fit instantly.
- **Real JD Skill Extraction:** Extracts only true skill/tech keywords from the JD (not generic words).
- **ATS Score:** See how well your resume matches the job you want.
- **Missing Keywords:** Get a list of critical skills or technologies not present in your resume vs JD.
- **Actionable Suggestions:** Dynamic tips on how to improve content and add key sections/skills.
- **Modern UI:** Clean, responsive frontend (React + Tailwind CSS).
- **Open Source:** 100% free for learning and portfolio use.

---

## 🎥 Demo

![Demo GIF](https://user-images.githubusercontent.com/placeholder/demo.gif)

---

## 👨‍💻 Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Axios
- **Backend:** Node.js, Express, pdf-parse
- **Other:** Multer (file uploads), CORS
- **Hosting:** Vercel/Render (frontend), Render (backend)

---

## 🏗️ Project Structure

```
resume-optimizer/
├── client/          # React frontend (Vite)
├── server/          # Node + Express backend
│     ...
├── README.md
└── .gitignore
```

---

## ⚙️ Local Development

### 1. Clone the repository

```bash
git clone https://github.com/karthikgundelli/resume-optimizer.git
cd resume-optimizer
```

---

### 2. Backend Setup

```bash
cd server
npm install
node server.js
```
- Runs on: `http://localhost:5000`

---

### 3. Frontend Setup

In a new terminal:

```bash
cd client
npm install
npm run dev
```
- Runs on: `http://localhost:5173`

---

### 4. Usage

- Go to the frontend (typically `localhost:5173`)
- Upload your PDF resume
- Paste the **Job Description** for your target job
- Click **Analyze**
- See your ATS score, missing keywords, and actionable suggestions!

---

## 🌎 **Deploy Your App**

### **Frontend (client/)**

- [Vercel](https://vercel.com/) or [Render Static Site](https://render.com/docs/static-sites)
- Vercel: Set root as `client`, output as `dist`, build as `npm run build`

### **Backend (server/)**

- [Render Web Service](https://render.com/docs/deploy-node)
- Set root as `server`, start command `node server.js`

### **Connect Client API**
In `client/src/services/api.js`, update the backend API URL to match your hosted backend:
```js
// Example:
export const analyzeResume = async (formData) => {
  return axios.post('https://your-backend.onrender.com/api/analyze', formData, { ... });
};
```

---

## 🎯 Why is this Project Strong?

- **Real-world feature:** ATS, keyword extraction, dynamic suggestions—like real recruiter tools.
- **Modern MERN design:** Ready to explain in interviews and showcase to employers.
- **Shows DSA use:** Set/hash/array logic for keyword matching—mention in interviews
