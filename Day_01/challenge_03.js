//Problem 03: Find the Largest Number

// একটি Function তৈরি করবে, যার নাম findLargest()।

// শর্ত:
// 1. Function তিনটি Number গ্রহণ করবে।
// 2. তিনটি Number-এর মধ্যে সবচেয়ে বড় Number Return করবে।

function findLargest (a,b,c){
    if(a > b && a > c){
        return a
    }else if(b > a && b > c){
        return b
    }else{
        return c
    }
};

let result1 = findLargest(6,43,65)
let result2 = findLargest(2,6,8)
let result3 = findLargest(6,9,2)

console.log(result1,result2,result3);

function numbers (a,b,c,d){
    if (a > b && b > c && c > d) {
        
    }
}