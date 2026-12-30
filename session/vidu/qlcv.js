const formElement = document.querySelector("#form");
const inputElement = document.querySelector("#input");
const errorElement = document.querySelector("#error");

console.log(formElement, inputElement);

// Bắt sự kiện submit form
formElement.addEventListener("submit", function (event) {
  // Ngăn chặn sự kiện load lại trang trong form
  event.preventDefault();

  //   Validate dữ liệu đầu vào
  if (!inputElement.value) {
    //   Nếu không có giá trị, thì show lỗi ra
    errorElement.style.display = "block";
  } else {
    errorElement.style.display = "none";
  }
;
//gom tát cả các trường thành một đói tượng
const newJob = {
    id: Math.ceil(Math.random() * 10000000000),
    name: inputElement.value.trim(),
    status: false,
    
};
console.log("newJob:", newJob);
});
