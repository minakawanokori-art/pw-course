/*file lesson-03/04-object.js , thêm bài giải lần lượt cho các bài sau:
1. Tạo một object car với thuộc tính make=”Toyota”, model=”Corolla”, và
year=2021. Sau đó in ra năm sản xuất của xe.*/ 
const car={"make":"Toyota", "model":"Corolla","year":2021};

/*2. Tạo một object person có thuộc tính name, address (là một object lồng với các thuộc
tính street, city, country). In ra tên đường của người này. */
const person = {
  name: "Gdragon ",
  address: {
    street: "123 Đường Lê Lợi",
    city: "Đà Nẵng",
    country: "Korea"
  }
};

console.log(`Tên đường của ${person.name}: ${person.address.street}`);

/* Tạo một object student và truy cập đến điểm môn toán (math) sử dụng ngoặc vuông.
Biết object student bao gồm 2 thuộc tính: name và grades. Trong đó grades là một
object với 2 thuộc tính kiểu number: math và english*/

const student = {
  name: "Mina gawa",
  grades: {
    math: 9.5,
    english: 8.0
  }
};



// Bước 2: Truy cập điểm môn toán bằng ngoặc vuông
const mathGrade = student["grades"]["math"];
console.log(`Điểm môn Toán của ${student["name"]} là: ${mathGrade}`);

/*Tạo một object settings để quản lý cài đặt của ứng dụng với các thuộc tính như
volume, brightness. Thay đổi volume và in ra object mới. */
const settings = {
  volume: 70,
  brightness: 50,
  theme: "dark"
};

console.log("Cài đặt ban đầu:", settings);
settings.volume = 90; 
console.log("Cài đặt mới sau khi chỉnh Volume:", settings);


/*Tạo một object bike và sau đó thêm thuộc tính color vào object đó */
// Bước 1: Khởi tạo object bike với các thuộc tính cơ bản
const bike = {
  brand: "Honda",
  model: "CB150R"
};

bike.color = "Red";
console.log("Thông tin xe sau khi thêm màu:", bike);

/**Một trường học có các lớp học và học sinh như sau:
○ classA: An, Bình, Châu
○ classB: Đào, Hương, Giang
Hãy viết code để đáp ứng yêu cầu sau:
- Khai báo tên biến: school
- Tên class là tên thuộc tính, giá trị của các thuộc tính này là một mảng chứa
tên các học sinh */

const school = {
  classA: ["An", "Bình", "Châu"],
  classB: ["Đào", "Hương", "Giang"]
};
