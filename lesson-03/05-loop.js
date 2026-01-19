//1. Tính tổng từ 1 đến 100.
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum = sum + i;
}
console.log("Tong tu 1 den 100 la", sum);

//In bảng cửu chương từ 2 đến 9.

for (let i = 2; i <= 9; i++) {
  console.log(` Bảng cửu chương ${i} `);

  // Vòng lặp trong: nhân i với các số từ 1 đến 10
  for (let j = 1; j <= 10; j++) {
    let tich = i * j;
    console.log(`${i} x ${j} = ${tich}`);
  }

  console.log("");
}

////Tạo một mảng chứa các số lẻ từ 1 đến 99.
const arr = [];
for (let i = 1; i <= 99; i = i + 2) {
  arr.push(i);
}
console.log("Mang so le la:", arr);
/**In ra 10 email dựa trên tên người dùng và số thứ tự (ví dụ:
user1@example.com, user2@example.com, ..., user10@example.com). */
for (let i = 1; i <= 10; i++) {
  console.log(`user${i}@example.com`);
}
/**Tính tổng doanh thu của 12 tháng trong năm dựa trên mảng doanh thu đã cho và
in ra tổng doanh thu. Biết cấu trúc object của mảng doanh thu như sau:
{“month”: 2, “total”: 100} */

const doanhThu = [
  { month: 1, total: 100 },
  { month: 2, total: 200 },
  { month: 3, total: 150 },
  { month: 4, total: 300 },
  { month: 5, total: 250 },
  { month: 6, total: 400 },
  { month: 7, total: 350 },
  { month: 8, total: 500 },
  { month: 9, total: 450 },
  { month: 10, total: 600 },
  { month: 11, total: 550 },
  { month: 12, total: 700 },
];
let tongDoanhThu = 0;
for (let i = 0; i < doanhThu.length; i++) {
  tongDoanhThu = tongDoanhThu + doanhThu[i].total;
}
console.log("Tong soanh thu 12 thnag la:", tongDoanhThu);
