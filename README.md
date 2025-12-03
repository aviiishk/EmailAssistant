# 📧 EmailAssistant

EmailAssistant is an AI-powered tool that generates professional, context-aware replies for any email you paste.
It includes a **React web frontend**, a **Spring Boot backend**, and a **Chrome extension** that lets you generate replies directly inside Gmail or any webmail.

---

## 🚀 Features

* **AI-Generated Email Replies**
  Paste any email → get a clear, relevant, professional reply.

* **Multiple Tone Options**
  Choose reply tones such as:

  * Formal
  * Casual
  * Friendly
  * Concise

* **React Frontend**
  Clean UI to paste email, select tone, and generate replies instantly.

* **Chrome Extension**
  Use EmailAssistant inside Gmail without switching tabs.

* **Spring Boot Backend**
  Handles AI prompt processing and reply generation.

* **Fast & Lightweight**
  Built for speed and ease of use.

---

## 🧩 System Architecture

```
React Frontend  →  Spring Boot Backend  →  AI Reply Generator
       ↑                                           ↓
Chrome Extension  →  Calls Backend API to Generate Replies
```

---

## 📂 Project Structure

```
EmailAssistant/
 ├── backend/                # Spring Boot backend
 │    ├── src/
 │    ├── controllers/
 │    ├── services/
 │    ├── models/
 │    └── application.properties
 │
 ├── frontend/               # React frontend
 │    ├── src/
 │    ├── components/
 │    ├── pages/
 │    └── package.json
 │
 ├── chrome-extension/       # Chrome extension
 │    ├── manifest.json
 │    ├── popup.html
 │    ├── popup.js
 │    ├── style.css
 │    └── utils/
 │
 └── README.md
```

---

## ⚙️ Backend Setup (Spring Boot)

### 1. Navigate to backend folder

```bash
cd backend
```

### 2. Configure API keys (if using AI model)

Inside `application.properties`:

```properties
assistant.api.key=YOUR_API_KEY
```

### 3. Run backend

```bash
./mvnw spring-boot:run
```

---

## 💻 Frontend Setup (React)

### 1. Navigate to frontend folder

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the dev server

```bash
npm start
```

---

## 🧩 Chrome Extension Setup

1. Open **chrome://extensions**
2. Enable **Developer Mode**
3. Click **Load unpacked**
4. Select the `chrome-extension` folder
5. You’ll see the EmailAssistant icon appear in Chrome

---

## 🎯 How to Use

### **Web App**

1. Paste the email you received
2. Select the tone
3. Click **Generate Reply**
4. Copy the generated response and use it anywhere

### **Chrome Extension**

1. Open Gmail or any email website
2. Select or copy the email content
3. Open the extension
4. Generate reply instantly without switching tabs

---

## 🧰 Tech Stack

* **Frontend:** React
* **Backend:** Spring Boot
* **Chrome Extension:** HTML, CSS, JavaScript
* **AI Engine:** LLM-based text generation
* **Build Tools:** Maven, npm

---

## 🤝 Contributing

Contributions, ideas, and pull requests are welcome.

---

## 📄 License

MIT License.

