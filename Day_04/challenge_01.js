// Problem: Sum of Array Elements

// একটি sumArray(numbers) function তৈরি করো, যেটি Array-এর সব Number যোগ করে total result return করবে।
// শর্ত:
// - for loop ব্যবহার করবে।
// - একটি accumulator variable ব্যবহার করবে।
// - numbers.length ব্যবহার করবে।
// - reduce() ব্যবহার করা যাবে না।
// Hint:

// আগে তুমি sumNumbers() এবং sumOddNumbers() তৈরি করেছ। এবার সেই logic ব্যবহার করবে, তবে Number-গুলো আসবে Array থেকে।

let all = [13,32,64,234,65];

const sumArray = (num) =>{
    let sumNum = 0;
    for(let i = 0;  i < num.length; i++){
        sumNum += num[i]
    }
    return sumNum;
};

console.log(sumArray(all));
