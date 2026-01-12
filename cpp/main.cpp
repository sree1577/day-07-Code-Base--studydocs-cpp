#include <iostream>
#include <fstream>
#include <vector>
#include "algorithms.h"

int main() {
    std::vector<int> data = {50, 20, 40, 10, 30};

    bubbleSort(data);

    std::ofstream outFile("../output/result.txt");
    if (!outFile) {
        std::cerr << "Error: output folder missing!" << std::endl;
        return 1;
    }

    for (size_t i = 0; i < data.size(); i++) {
        outFile << data[i];
        if (i != data.size() - 1)
            outFile << " ";
    }
    outFile.close();

    // 👇 PRINT TO TERMINAL
    std::cout << "Sorted Output: ";
    for (int n : data) std::cout << n << " ";
    std::cout << std::endl;

    return 0;
}
