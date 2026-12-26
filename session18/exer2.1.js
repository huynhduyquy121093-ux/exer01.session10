let products = [
    { id: 1, name: 'Milk', count: 100},
    { id: 2, name: 'Orange', count: 100},
    { id: 3, name: 'Butter', count: 100},
];
let newProducts = {
    id: 4, name: 'Mango', count: 100
    };
    products.push( newProducts );
    console.log(products);
     
    //xóa đối tượng có id=2
    
    products = products.filter(function(product) {
        return product.id !== 2;

    });
    console.log(products);
    
    //Truy vấn đến đối tượng có id là 3, sau đó cập nhật lại giá trị count = 0
     
    const targetProducts = products.find(function(item) {
        return item.id === 3;

    });
    if (products) {
        products.count = 0;
    }
    
    //Cho từ khóa “Butter”. Kiểm tra từ khóa có trong mảng “products” hay không? Nếu Có in toàn bộ thông tin, nếu Không hiển thị thông báo “Không có dữ liệu bạn tìm kiếm”
    
    let result = products.find(function(item) {
        return item.name === "Butter";
    })
     if (result) {
        console.log('thông tin sản phẩm:');
        console.log(result);
     } else {
        console.log('không có sản phẩm bạn tìm kiếm');
     }