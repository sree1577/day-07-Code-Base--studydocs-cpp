🧩 C++ + Web Sorting Visualizer
Codebase Study Project (P7 – 30 Days 30 Projects)

A hybrid C++ + Web project that demonstrates how high-performance C++ logic can be integrated with a modern web interface for visualization.
This project focuses on codebase understanding, modular design, and real-world architecture.

📌 Project Overview

This project implements a sorting algorithm in C++ and visualizes the sorted output using HTML, CSS, and JavaScript.

C++ → Handles core algorithm logic

Web (HTML/CSS/JS) → Handles visualization

File-based communication → Connects C++ with Web

🎯 Objectives

Study a real-world hybrid codebase

Understand separation of concerns

Practice C++ modular programming

Learn C++ ↔ Web integration

Build documentation-ready projects

🛠 Tech Stack
Layer	Technology
Core Logic	C++
Frontend	HTML
Styling	CSS
Interactivity	JavaScript
Integration	File-based I/O
📂 Project Structure
P7-Code-Base-Docs/
│
├── cpp/
│   ├── main.cpp
│   ├── algorithms.cpp
│   └── algorithms.h
│
├── web/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── output/
│   └── result.txt
│
└── README.md

🔁 Application Flow
User Interaction (Browser)
        ↓
JavaScript (Fetch Output)
        ↓
C++ Algorithm Execution
        ↓
File Output (result.txt)
        ↓
Web Visualization

🧠 C++ Code Explanation
main.cpp

Entry point of the application

Initializes input data

Calls sorting algorithm

Writes sorted result to file

algorithms.h

Declares sorting function

Enables modular design

algorithms.cpp

Implements Bubble Sort logic

🌐 Web Code Explanation
index.html

Defines UI layout

Contains button and visualization container

style.css

Handles layout and visual styling

Implements bar-based visualization

script.js

Fetches sorted output from file

Converts data to bars dynamically

Handles NaN-safe parsing

▶️ How to Run the Project
1️⃣ Compile & Run C++ Code
cd cpp
g++ main.cpp algorithms.cpp -o sort
./sort


✔ This generates output/result.txt

2️⃣ Run Web Interface (Important)

❌ Do NOT open index.html directly
✅ Use a local server

Option 1: VS Code Live Server (Recommended)

Right click index.html

Open with Live Server

Option 2: Python Server
cd web
python -m http.server 5500


Open in browser:

http://localhost:5500/index.html

🧪 Sample Output
result.txt
10 20 30 40 50

Web Visualization

Bars displayed in sorted order

Heights proportional to values

No NaN issues

⚠️ Common Issues & Fixes
Issue	Cause	Fix
No output in terminal	Output written to file	Check output/result.txt
NaN in UI	Extra spaces / fetch issue	Safe parsing in JS
File not found	Missing output folder	Create folder manually
Fetch blocked	Opened via file://	Use local server
🚀 Future Enhancements

Step-by-step sorting animation

Multiple sorting algorithms

UI input → C++ processing

WebAssembly (C++ → Browser)

Backend-based integration

🎓 Learning Outcomes

Real-world hybrid architecture

Clean C++ modular coding

Web visualization techniques

Debugging cross-layer issues

Writing professional documentation

👩‍💻 Author

Dhanyata Kothapalli
B.Tech Student | Aspiring Software Engineer
30 Days – 30 Projects Challenge