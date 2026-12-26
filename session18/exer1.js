//tạo đối tượng thông tin một người và truy xuất//

const person = {
    id: 1,
    name: "Nguyen Van A",
    age: 20,
    gender: "nam",
    mark: 8,
} 
console.log(person.id);
console.log(person.name);
console.log(person.age);
console.log(person.gender);
console.log(person.mark);
 //tao object newstudent
 const students = [
    {
    id: 1,
    name: "Nguyen Van A",
    age: 20,
    gender: "nam",
    mark: 8,
 },
 {
    id: 2,
    name: "Nguyen Van B",
    age: 20,
    gender: "nam",
    mark: 9,
},
 {
    id: 3,
    name: "Nguyen Van C",
    age: 20,
    gender: "nam",
    mark: 10
}
 ];
console.log(students[0], students[1], students[2]);
//tìm ra học sinh có điểm cao nhất và lấy ra thông tin của học sinh đó:
let maxStudent = students[0];
for (let i = 1; i < students.length; i++) {

  if (students[i].mark > maxStudent.mark) {
    maxStudent = students[i];
  }
}
  console.log('học sinh có điểm cao nhất là:');
  console.log(maxStudent);

