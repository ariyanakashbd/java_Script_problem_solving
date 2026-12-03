// challenge two=============

// Problem 02: Check Even or Odd

//একটি Function তৈরি করবে, যার নাম হবে checkEvenOdd()।

// শর্ত:
// 1. Function একটি Number গ্রহণ করবে।
// 2. Number টি Even হলে "Even" Return করবে।
// 3. Number টি Odd হলে "Odd" Return করবে।

function checkEvenOdd(a) {
    if(a % 2 === 0 ){
        return "Even"
    }else{
        return "Odd"

    };
};

let result1 = checkEvenOdd(2);
let result2 = checkEvenOdd(5);
let result3 = checkEvenOdd(10);

console.log(result1,result2,result3);



