// Problem: Find the Smallest Number in an Array

// একটি findSmallest(numbers) function তৈরি করো, যেটি Array থেকে সবচেয়ে ছোট Number খুঁজে return করবে।

// console.log(findSmallest([10, 20, 5, 40, 15])); // 5
// console.log(findSmallest([3, 8, 2, 9, 1]));     // 1
// console.log(findSmallest([100, 50, 200]));     // 50
// console.log(findSmallest([-5, -2, -10]));      // -10

// শর্ত:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - Math.min() ব্যবহার করা যাবে না।
// - Array-এর সব Number check করতে হবে।
// Hint: আগের Challenge-এর logic-ই ব্যবহার করবে। শুধু এবার সবচেয়ে বড় Number নয়, সবচেয়ে ছোট Number খুঁজতে হবে।

let myarray = [20,30,40,10,8,50];

const smallest = (myarray) =>{
    let arr = myarray[0];
    for(let i = 1; i < myarray.length; i++){
        if(myarray[i] < arr){
            arr = myarray[i];
        }
    }
    return arr;
};

console.log(smallest(myarray));
