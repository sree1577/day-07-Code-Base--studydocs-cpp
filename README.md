🧩 C++ + Web Sorting Visualizer

P7 – 30 Days 30 Projects | Codebase Study
A hybrid C++ + Web project that demonstrates how core logic written in C++ can be integrated with a web interface for visualization using HTML, CSS, and JavaScript.
This project focuses on codebase understanding, modular design, and real-world architecture.

📌 Project Overview
Sorting logic implemented in C++
Visualization done using HTML, CSS, JavaScript
Communication between C++ and Web via file-based I/O
C++ → Core algorithm
Web → UI & visualization

🎯 Objectives
Understand a real-world hybrid codebase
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

🔁 How It Works
User clicks button in browser
        ↓
JavaScript fetches output file
        ↓
C++ runs sorting algorithm
        ↓
Sorted data written to file
        ↓
Web displays visualization

🧠 C++ Code Summary

main.cpp
Program entry point
Calls sorting algorithm
Writes sorted output to file

algorithms.h
Function declaration

algorithms.cpp
Bubble Sort implementation

🌐 Web Code Summary

index.html
UI structure and controls

style.css
Page styling and bar visualization

script.js
Fetches sorted data
Converts values into bars
Handles NaN-safe parsing

▶️ How to Run
1️⃣ Compile & Run C++ Code
cd cpp
g++ main.cpp algorithms.cpp -o sort
./sort
✔ Generates output/result.txt
2️⃣ Run Web Interface (Important)
❌ Do NOT open index.html directly
✅ Use a local server
Option 1: VS Code Live Server (Recommended)
Right-click index.html → Open with Live Server
Option 2: Python Server
cd web
python -m http.server 5500
Open:
http://localhost:5500/index.html

🧪 Sample Output
result.txt
10 20 30 40 50


🚀 Future Improvements
Step-by-step sorting animation
Multiple sorting algorithms
UI input → C++ processing
WebAssembly integration

🎓 Learning Outcomes
Hybrid system architecture
Modular C++ coding
C++ ↔ Web integration
Debugging cross-layer issues
Writing clean project documentation

👩‍💻 Author
Dhanyata Kothapalli
B.Tech Student | 30 Days – 30 Projects Challenge
