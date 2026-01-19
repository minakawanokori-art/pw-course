/**Viết hàm multiply nhận 2 tham số a và b, in ra kết quả nhân của chúng. Gọi hàm với
2 cặp giá trị khác nhau. */
function Tich (a,b){
console.log("Tich cua 2 so a va b la:", a*b);
};
Tich(10,5)
Tich(7,9);

/**Viết hàm findMin nhận 3 tham số a, b, c, trả về giá trị nhỏ nhất. Gọi hàm và in kết quả
với 2 bộ số khác nhau. */
function findMin(a,b,c){
    let min =a;
    if(b<min){
       min=b;
    }
    if(c<min){
        min=c;
    }
    return min;
    }
    console.log("Gia trij nho nhat cua mang la:", findMin(6,2,8));
    console.log("Gia trij nho nhat cua mang la:", findMin(0,12,89));

