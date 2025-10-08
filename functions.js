function checkTriangle() {
    let a = parseInt(document.getElementById("a").value);
    let b = parseInt(document.getElementById("b").value);
    let c = parseInt(document.getElementById("c").value);
    let result = document.getElementById("result");

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        result.textContent = "Введите все стороны!";
        return;
    }

    // Проверка существования треугольника
    if (a + b <= c || a + c <= b || b + c <= a) {
        result.textContent = "Такого треугольника не существует!";
        return;
    }

    if (a === b && b === c) {
        result.textContent = "Равносторонний треугольник";
    } else if (a === b || b === c || a === c) {
        result.textContent = "Равнобедренный треугольник";
    } else {
        result.textContent = "Разносторонний треугольник";
    }
}
