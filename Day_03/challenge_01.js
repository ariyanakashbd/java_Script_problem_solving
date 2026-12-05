// Problem: Count Even Numbers

// একটি countEvenNumbers(n) function তৈরি করো।
// Function-টি 1 থেকে n পর্যন্ত যতগুলো Even Number আছে, সেগুলোর সংখ্যা গণনা করে return করবে।

// শর্ত:
// - for loop ব্যবহার করতে হবে।
// - if condition ব্যবহার করতে হবে।
// - Even Number চেক করতে % operator ব্যবহার করবে।
// - মোট Even Number-এর সংখ্যা return করবে।

let number = 50;

const countEvenNumbers = (number) =>{
    let count = 0
    for(let i = 1; i <= number; i++){
        if(i % 2 === 0){
            count ++
        };
    };
    return count;
};
console.log(countEvenNumbers(number));

