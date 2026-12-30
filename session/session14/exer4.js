const original = {
  name: 'Bob',
  age: 30,
  address: {
    city: 'Đà nẵng',
  },
};

// copy object
const copy = JSON.parse(JSON.stringify(original));

original.address.city = 'Đà nẵng';

// thay đổi thuộc tính name ở đối tượng copy
copy.name = 'Charlie';

// in cả 2 đối tượng
console.log(original);
console.log(copy);