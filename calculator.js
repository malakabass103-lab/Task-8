// عناصر الشاشة
const display = document.getElementById("display");
const historyLine = document.getElementById("history");

// المتغيرات
let current = "0";      // الرقم الظاهر على الشاشة
let previous = "";      // الرقم الأول
let operator = "";      // العملية المختارة
let newNumber = false;  // هل نبدأ كتابة رقم جديد؟

// تحديث الشاشة
function updateDisplay() {
    display.textContent = current;
    historyLine.textContent = previous + " " + operator;
}

// إضافة رقم أو فاصلة عشرية
function addNumber(number) {
    if (newNumber) {
        current = "0";
        newNumber = false;
    }

    // منع تكرار الفاصلة، وتحديد طول الرقم
    if (number === "." && current.includes(".")) return;
    if (current.length >= 12) return;

    if (current === "0" && number !== ".") {
        current = number;
    } else {
        current = current + number;
    }
    updateDisplay();
}

// اختيار العملية الحسابية
function chooseOperator(sign) {
    if (current === "خطأ") return;

    // إذا كانت هناك عملية سابقة نحسبها أولًا
    if (operator !== "" && !newNumber) {
        calculate();
        if (current === "خطأ") return;
    }

    previous = current;
    operator = sign;
    newNumber = true;
    updateDisplay();
}

// حساب النتيجة
function calculate() {
    if (operator === "") return;

    const a = Number(previous);
    const b = Number(current);
    let result;

    if (operator === "+") {
        result = a + b;
    } else if (operator === "-") {
        result = a - b;
    } else if (operator === "×") {
        result = a * b;
    } else {
        result = a / b;
    }

    // القسمة على صفر
    if (operator === "÷" && b === 0) {
        current = "خطأ";
    } else {
        // تقريب النتيجة مثل 0.1 + 0.2
        current = String(Number(result.toPrecision(12)));
    }

    previous = "";
    operator = "";
    newNumber = true;
    updateDisplay();
}

// النسبة المئوية
function percent() {
    if (current === "خطأ") return;
    current = String(Number((Number(current) / 100).toPrecision(12)));
    updateDisplay();
}

// حذف آخر رقم
function deleteLast() {
    if (newNumber) return;
    current = current.slice(0, -1);
    if (current === "" || current === "-") {
        current = "0";
    }
    updateDisplay();
}

// مسح الكل
function clearAll() {
    current = "0";
    previous = "";
    operator = "";
    newNumber = false;
    updateDisplay();
}

// اختصارات لوحة المفاتيح
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === ".") {
        addNumber(key);
    } else if (key === "+" || key === "-") {
        chooseOperator(key);
    } else if (key === "*") {
        chooseOperator("×");
    } else if (key === "/") {
        event.preventDefault();
        chooseOperator("÷");
    } else if (key === "%") {
        percent();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Escape") {
        clearAll();
    } else if (key === "Backspace") {
        deleteLast();
    }
});
