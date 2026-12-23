function isEven(number) {
    return number % 2 === 0;
}
let number = Number(prompt('Nhập vào số cần kiểm tra:')); 
if  (isEven(number)) {
    alert(number + " là số chẵn");
    
} else {
    alert(number + " là số lẻ");
}
