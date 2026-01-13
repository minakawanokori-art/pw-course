const hight = 150;
const x = hight % 100;
const wight = (x * 9) / 10;
const wight_max = x;
const wight_min = (x * 8) / 10;
console.log("can nang ly tuong cua ban la:", wight);
console.log("can nang toi da cua ban la:", wight_max);
console.log("can nang toi thieu cua ban la:", wight_min);
// in ra trne cung 1 dong
console.log("lý tưởng: "+wight+" tối đa: "+ wight_max+" tối thiểu: "+wight_min);

