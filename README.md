# Nested Question Form (Frontend + Backend)

## 📌 Overview
This project implements a **dynamic nested question form** where users can create parent questions and recursively add child questions based on conditions. The application supports infinite nesting, automatic hierarchical numbering, deletion of questions, and review of submitted data.

To satisfy the deliverable requirement, a **minimal Node.js/Express backend** is included to handle form submission requests.

---

## ✨ Features

### Frontend (React)
- Add parent questions dynamically
- Support for nested child questions (recursive)
- Conditional child question creation for True/False questions
- Automatic hierarchical numbering (Q1, Q1.1, Q1.1.1, etc.)
- Delete parent or child questions (including subtrees)
- Review mode after submission
- Local storage persistence
- Improved and user-friendly UI

### Backend (Node.js / Express)
- Lightweight Express server
- REST API to receive submitted form data
- JSON-based request handling
- No database required (in-memory handling)

---

## 🛠️ Tech Stack
- **Frontend:** React, JavaScript, CSS
- **Backend:** Node.js, Express
- **Tools:** npm, VS Code

---

## 📁 Project Structure

