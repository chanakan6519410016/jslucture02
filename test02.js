//Global คือ ใช้ที่ไหนก็ได้
//Local คือ ใช้เฉพาะภายใน Code Block { ........ } นั้น ๆ เท่านั้น

// Variable ตัวแปร
var data1 = 111; // เลี่ยงได้เลี่ยง    เปลี่ยนค่าได้ เป็น Global
let data2 = 222; //แนะนำ          เลี่ยงค่าได้  เป็น Local
const data3 = 333; //แนะนำ        เปลี่ยนค่าไม่ได้ เป็น Local
 
console.log(data1);
console.log(data2);
console.log(data3);
 
console.log("-----------------");
 
{
  var data4 = 444;
  let data5 = 555;
  const data6 = 666;
  console.log(data1);
  console.log(data2);
  console.log(data3);
  console.log(data4);
  console.log(data5);
  console.log(data6);
}
 

 