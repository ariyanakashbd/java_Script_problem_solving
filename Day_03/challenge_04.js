// Problem: Find the Largest Number in an Array

// একটি findLargest(numbers) function তৈরি করো, যেটি একটি Array থেকে সবচেয়ে বড় Number খুঁজে return করবে।

// console.log(findLargest([10, 20, 5, 40, 15])); // 40
// console.log(findLargest([3, 8, 2, 9, 1]));     // 9
// console.log(findLargest([100, 50, 200]));     // 200
// console.log(findLargest([-5, -2, -10]));      // -2

// শর্ত:
// - for loop ব্যবহার করতে হবে।
// - if condition ব্যবহার করতে হবে।
// - Math.max() ব্যবহার করা যাবে না।
// - Array-এর সব Number check করতে হবে।

// Hint:
// প্রথমে Array-এর প্রথম Number-টিকে সবচেয়ে বড় ধরে নাও।
// let largest = numbers[0];
// এরপর loop দিয়ে বাকি Number-গুলোর সঙ্গে largest তুলনা করবে।

// একটি Array তৈরি করলাম, যার মধ্যে কয়েকটি Number আছে
let myarray = [10, 30, 15, 50, 20];

// findLargest নামে একটি Arrow Function তৈরি করলাম
// myarray হলো Function-এর Parameter
const findLargest = (myarray) => {

    // Array-এর প্রথম Number-টিকে আপাতত সবচেয়ে বড় ধরে নিলাম
    // myarray[0] মানে Array-এর প্রথম Number (10)
    let largest = myarray[0];

    // Array-এর দ্বিতীয় Number থেকে Loop শুরু করলাম
    // myarray.length মানে Array-তে মোট কয়টি Number আছে
    // i++ মানে প্রতিবার i-এর মান ১ করে বাড়বে
    for(let i = 1; i < myarray.length; i++){

        // বর্তমান Number largest-এর চেয়ে বড় কি না পরীক্ষা করলাম
        if(myarray[i] > largest){

            // বর্তমান Number বড় হলে সেটিকে নতুন largest বানালাম
            largest = myarray[i];

        };
    };

    // Loop শেষ হলে সবচেয়ে বড় Number Return করলাম
    return largest;
};

// Function Call করলাম এবং ফলাফল Console-এ দেখালাম
console.log(findLargest(myarray));
