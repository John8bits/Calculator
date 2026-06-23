// let fnum = document.getElementById("first").value.trim();
// let snum = document.getElementById("second").value.trim();

// let fnumc = parseFloat(fnum);
// let snumc = parseFloat(snum);

let addi = document.getElementById("add");
addi.addEventListener("click", add);

let sub = document.getElementById("subtract");
sub.addEventListener("click", subtract);

let mul = document.getElementById("multiply");
mul.addEventListener("click", multiply);

let div = document.getElementById("divide");
div.addEventListener("click", divide);

function getNumbers() {
    const firstInput = document.getElementById("first").value.trim();
    const secondInput = document.getElementById("second").value.trim();

    if (firstInput === "" && secondInput === "") {
        Swal.fire({
            icon: "warning",
            title: "Empty Inputs",
            text: "Please enter both numbers."
        });
        return null;
    }

    if (firstInput === "") {
        Swal.fire({
            icon: "warning",
            title: "First Number Required",
            text: "Please enter the first number."
        });
        return null;
    }

    if (secondInput === "") {
        Swal.fire({
            icon: "warning",
            title: "Second Number Required",
            text: "Please enter the second number."
        });
        return null;
    }

    const fnum = parseFloat(firstInput);
    const snum = parseFloat(secondInput);

    if (isNaN(fnum) && isNaN(snum)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Inputs",
            text: "Both values must be valid numbers."
        });
        return null;
    }

    if (isNaN(fnum)) {
        Swal.fire({
            icon: "error",
            title: "Invalid First Number",
            text: "Please enter a valid first number."
        });
        return null;
    }

    if (isNaN(snum)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Second Number",
            text: "Please enter a valid second number."
        });
        return null;
    }

    if (fnum < 0 && snum < 0) {
        Swal.fire({
            icon: "warning",
            title: "Negative Numbers",
            text: "Both numbers cannot be negative."
        });
        return null;
    }

    if (fnum < 0) {
        Swal.fire({
            icon: "warning",
            title: "Negative Number",
            text: "First number cannot be negative."
        });
        return null;
    }

    if (snum < 0) {
        Swal.fire({
            icon: "warning",
            title: "Negative Number",
            text: "Second number cannot be negative."
        });
        return null;
    }

    return { fnum, snum };
}

function add() {
    const nums = getNumbers();
    if (!nums) return;
    res.innerText = `Sum: ${nums.fnum + nums.snum}`;
}

function subtract() {
    const nums = getNumbers();
    if (!nums) return;
    res.innerText = `Difference: ${nums.fnum - nums.snum}`;
}

function multiply() {
    const nums = getNumbers();
    if (!nums) return;
    res.innerText = `Product: ${nums.fnum * nums.snum}`;
}

function divide() {
    const nums = getNumbers();
    if (!nums) return;

    if (nums.snum === 0) {
        Swal.fire({
            icon: "error",
            title: "ERROR",
            text: "Cannot divide by zero."
        });
        return;
    }

    res.innerText = `Quotient: ${nums.fnum / nums.snum}`;
}



/* function subtract() {
     const { fnum, snum } = getNumbers();
     res.innerText = `Difference: ${fnum - snum}`;
 }
 
 function multiply() {
     const { fnum, snum } = getNumbers();
     res.innerText = `Product: ${fnum * snum}`;
 }
 
 function divide() {
     const { fnum, snum } = getNumbers();
     res.innerText = `Quotient: ${fnum / snum}`;
 }*/
