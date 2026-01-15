let delay = 350;
let isSorting = false;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function disableControls(state) {
    document.querySelectorAll("input, select, button")
        .forEach(el => el.disabled = state);
}

function updateInfo() {
    const algo = document.getElementById("algorithm").value;

    const map = {
        bubble: ["Bubble Sort", "O(n²)", "Stable, In-Place"],
        insertion: ["Insertion Sort", "O(n²)", "Stable, In-Place"],
        selection: ["Selection Sort", "O(n²)", "Not Stable, In-Place"]
    };

    document.getElementById("algoName").innerText = map[algo][0];
    document.getElementById("complexity").innerText = map[algo][1];
    document.getElementById("type").innerText = map[algo][2];
}

function generateRandom() {
    if (isSorting) return;

    const count = Math.floor(Math.random() * 5) + 8;
    const nums = [];

    for (let i = 0; i < count; i++) {
        nums.push(Math.floor(Math.random() * 90) + 10);
    }

    document.getElementById("numbers").value = nums.join(" ");
    drawBars(nums);
}

function resetAll() {
    if (isSorting) return;
    document.getElementById("numbers").value = "";
    document.getElementById("bars").innerHTML = "";
}

function drawBars(arr) {
    const bars = document.getElementById("bars");
    bars.innerHTML = "";

    arr.forEach(n => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = n * 3 + "px";
        bar.textContent = n;
        bars.appendChild(bar);
    });
}

async function startSort() {
    if (isSorting) return;

    const input = document.getElementById("numbers").value.trim();
    const algo = document.getElementById("algorithm").value;
    delay = Number(document.getElementById("speed").value);

    const parts = input.split(/\s+/);
    if (parts.length > 15) {
        alert("Maximum 15 numbers allowed.");
        return;
    }

    const arr = [];
    for (let p of parts) {
        if (isNaN(p)) {
            alert(`Invalid input: ${p}`);
            return;
        }
        arr.push(Number(p));
    }

    drawBars(arr);
    isSorting = true;
    disableControls(true);

    if (algo === "bubble") await bubbleSort(arr);
    else if (algo === "insertion") await insertionSort(arr);
    else await selectionSort(arr);

    disableControls(false);
    isSorting = false;
}

/* SORTING FUNCTIONS WITH HIGHLIGHTING */

async function bubbleSort(arr) {
    const bars = document.getElementsByClassName("bar");

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            bars[j].style.background = "#f59e0b";
            bars[j + 1].style.background = "#f59e0b";

            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapBars(bars[j], bars[j + 1]);
                await sleep(delay);
            }

            bars[j].style.background = "#60a5fa";
            bars[j + 1].style.background = "#60a5fa";
        }
        bars[arr.length - i - 1].style.background = "#8b5cf6";
    }
}

async function insertionSort(arr) {
    const bars = document.getElementsByClassName("bar");

    for (let i = 1; i < arr.length; i++) {
        let j = i;
        while (j > 0 && arr[j - 1] > arr[j]) {
            swapBars(bars[j], bars[j - 1]);
            [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
            await sleep(delay);
            j--;
        }
    }
}

async function selectionSort(arr) {
    const bars = document.getElementsByClassName("bar");

    for (let i = 0; i < arr.length; i++) {
        let min = i;
        bars[min].style.background = "#f97316";

        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[min]) min = j;
        }

        swapBars(bars[i], bars[min]);
        [arr[i], arr[min]] = [arr[min], arr[i]];
        await sleep(delay);
        bars[i].style.background = "#8b5cf6";
    }
}

function swapBars(bar1, bar2) {
    const h = bar1.style.height;
    const t = bar1.textContent;

    bar1.style.height = bar2.style.height;
    bar1.textContent = bar2.textContent;

    bar2.style.height = h;
    bar2.textContent = t;
}
