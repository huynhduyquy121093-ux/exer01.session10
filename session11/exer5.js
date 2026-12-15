let weight = Number(prompt("nhập cân nặng(kg):"));
let height = Number(prompt("nhập chiều cao(m):"));
let BMI = weight/(height*height);
console.log("BMI", BMI);

if (BMI < 18.5) {
    alert('thấp (gầy)');
} else if (BMI < 25) {
    alert('bình thường');
    }
     else if (BMI < 30) {
        alert('thừa cân');
     }
     else if (BMI < 35) {
        alert('béo phì loại 1');
     }
     else if (BMI < 40) {
        alert('béo phì loại 2');

     }
      else {
        alert('béo phì loại 3');
      }
      