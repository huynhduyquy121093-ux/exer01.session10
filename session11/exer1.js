let year = Number(prompt('nhập năm cần kiểm tra:'));
if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
  alert('{year} là năm nhuận');
} else {
  alert('{year} không phải năm nhuận');
}
