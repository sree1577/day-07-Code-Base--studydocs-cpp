async function loadData() {
    const response = await fetch("../output/result.txt");
    const text = await response.text();
    const numbers = text.trim().split(" ").map(Number);

    const barsDiv = document.getElementById("bars");
    barsDiv.innerHTML = "";

    numbers.forEach(num => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = (num * 4) + "px";
        bar.innerText = num;
        barsDiv.appendChild(bar);
    });
}
