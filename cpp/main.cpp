#include <fstream>
#include <vector>
#include "algorithms.h"

int main() {
    std::ifstream in("../input/input.txt");
    if (!in) return 1;

    int algo;
    in >> algo;

    std::vector<int> data;
    int x;
    while (in >> x) data.push_back(x);
    in.close();

    if (data.empty()) return 1;

    if (algo == 1) bubbleSort(data);
    else if (algo == 2) insertionSort(data);
    else if (algo == 3) selectionSort(data);
    else return 1;

    std::ofstream out("../output/result.txt");
    for (int n : data) out << n << " ";
    out.close();

    return 0;
}
