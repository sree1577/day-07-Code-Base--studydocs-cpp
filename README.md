🧩 C++ + Web Sorting Visualizer

P7 – 30 Days 30 Projects | Codebase Study

A high-level, interactive web-based sorting visualizer that demonstrates how classic sorting algorithms work internally through real-time animations and user-driven input.

This project focuses on algorithm understanding, clean UI design, runtime visualization, and modular frontend architecture, making it suitable for learning, portfolios, and technical interviews.

### 📌 Project Overview

- Sorting logic implemented using JavaScript
- Visualization handled using HTML, CSS, and DOM manipulation
- Runtime user input (manual & auto-generated)
- Real-time step-by-step sorting animation
- Focus on clarity, correctness, and user experience

Algorithm → Logic  
Web UI → Visualization & Interaction

### 🎯 Objectives

- Understand sorting algorithms visually
- Practice clean, modular JavaScript logic
- Build an interactive, user-friendly visualizer
- Learn how UI state and animations are managed in real applications
- Create documentation-ready, portfolio-quality projects

### 🛠 Tech Stack

Layer            Technology
Core Logic       JavaScript
Frontend         HTML5
Styling          CSS3
Interactivity    JavaScript (ES6)
Visualization    DOM Manipulation

### 📂 Project Structure
P7-Code-Base-Docs/
├── cpp/
│   ├── main.cpp
│   ├── algorithms.cpp
│   └── algorithms.h
├── web/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md

### 🔁 How It Works

User enters input / auto-generates data
        ↓
JavaScript validates input
        ↓
Bars are generated dynamically
        ↓
Sorting algorithm runs step-by-step
        ↓
Bars animate in real time

✔ No backend  
✔ No file-based I/O  
✔ No manual execution  
✔ True runtime visualization 

### 🌐 Web Code Summary

script.js
- Implements Bubble Sort, Insertion Sort, and Selection Sort
- Handles input validation
- Controls animation speed
- Manages UI state during sorting
- Updates DOM in real time for visualization

index.html
- Defines UI structure
- Input fields for numbers
- Algorithm and speed selection
- Control buttons (Visualize, Auto Generate, Reset)

style.css
- Modern, clean UI styling
- Responsive layout
- Color-coded bars for clarity
- Visual emphasis on comparisons and swaps

### ▶️ How to Run

Method 1: Using Live Server (Recommended)

1. Open the project folder in Visual Studio Code
2. Install the Live Server extension
3. Right-click on index.html
4. Select "Open with Live Server"

Method 2: Open Directly in Browser

1. Navigate to the project folder
2. Double-click index.html

✔ No compilation required  
✔ No server-side setup  
✔ Works in any modern browser  

### 🧪 Sample Usage

Manual Input:
45 12 78 34 23

Auto Generate:
- Click "Auto Generate"
- Random numbers are generated automatically

Controls:
- Select sorting algorithm
- Choose animation speed
- Click "Visualize" to start sorting

### 🚀 Future Improvements

- Add Quick Sort and Merge Sort
- Side-by-side algorithm comparison
- Time and space complexity visualization
- Dark / Light theme toggle
- Mobile responsiveness
- Deploy using GitHub Pages

### 🎓 Learning Outcomes

- Strong understanding of sorting algorithms
- Real-time visualization of algorithm behavior
- UI state management during async operations
- Writing clean, modular, readable JavaScript
- Translating abstract algorithm logic into visual learning tools
- Creating high-quality technical documentation