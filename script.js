let maxAbs = null;

while (true) {
    let input = prompt("Введите число (или 'stop' для завершения):");
    
    if (input === "stop") {
        break;
    }

    let number = Number(input);
    
    // проверяем, является ли введённое значение числом
    if (isNaN(number)) {
        continue; // игнорировать не числа
    }
    
    let absValue = Math.abs(number);
    
    if (maxAbs === null || absValue > Math.abs(maxAbs)) {
        maxAbs = number;
    }
}

if (maxAbs !== null) {
    alert("Наибольшее по модулю число: " + maxAbs);
} else {
    alert("Не было введено ни одного числа.");
}