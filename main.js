function cacl() {
  const cucl = prompt("Введите число");

  if (cucl === null) {
    return;
  }

  const num = Number(cucl);

  if (isNaN(num)) {
    alert("Введите только числа");
  } else if (num % 2 == 0) {
    alert("четное");
  } else {
    alert("нечетное");
  }
}


cacl();