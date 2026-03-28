# Smart Attendance Tracker 🚀

The **Smart Attendance Tracker** is a web-based application designed to help students monitor their attendance percentage, identify shortage risks, and plan class attendance more effectively.

## ❗ Problem Statement
- Students don’t track attendance regularly
- They realize shortage too late
- No system tells:
  - “Can I skip class?”
  - “How many classes do I need to attend?”
- 👉 This leads to detention or exam issues

## ✅ Proposed Solution
- Real-time attendance calculation
- Automatic status detection (Low / Safe)
- Smart prediction:
  - How many classes can be skipped
  - How many are required to improve attendance

## ⚙️ System Overview
1. **Frontend**: User enters Subject name, Total classes, and Attended classes.
2. **Backend**: Processes data, calculates percentage, status, and bunk allowance.

## 🧠 Core Logic
- **📊 Attendance Calculation**: Ratio of attended to total classes shown as a percentage.
- **🚨 Status Detection**: 
  - < 75% → Low Attendance
  - 75–85% → Average
  - \> 85% → Safe
- **🔥 Bunk Calculation (Key Feature)**: Calculates the maximum number of classes a student can skip while maintaining a minimum of 75%.

## 🛠️ Technologies Used
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **API Communication**: REST APIs

## 💡 Key Features
- Add multiple subjects
- Real-time attendance calculation
- Smart alerts system
- Bunk prediction logic
- Simple and user-friendly interface

## 🚀 Getting Started
1. Clone the repository
2. Install dependencies: `npm install`
3. Start the server: `node server.js`
4. Open `http://localhost:3000` in your browser
