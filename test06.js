//for-in ใช้กับ arry
let arr = [10, 20, 30, 40, 50];

//การใช้งาน array ในการเข้าถึงแต่ละข้อมูล
console.log(arr[1])
console.log(arr[4])
console.log(arr)
arr[3] = 444
console.log(arr)
console.log('--------------')

//การเข้าถึงทุกข้อมูลใน array -> for-of
for(let yyy of arr){
    console.log(yyy * 10 )
}
console.log('--------------')
//การเข้าถึงทุกข้อมูลใน array -> for-in
for(let zzz in arr){
    console.log(arr[zzz]) * 10
}