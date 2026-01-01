// =========== Question 1 Logics =============
function getLength(){
    let text = document.getElementById("textLength").value;
    let textLength = text.length;
    document.getElementById("lengthNumber").innerHTML = textLength;
}

// =========== Question 2 Logics =============
function findWord() {
    let sentence = document.getElementById("sentence").innerText.toLowerCase();
    let word = document.getElementById("wordInput").value.toLowerCase();
    let result = sentence.includes(word);
    
    if (result) {
        alert(`The word "${word}" is included in the sentence.`);
        
    } else {
        alert(`The word "${word}" is not included in the sentence.`);
    }
}
// =========== Question 5 Logics =============
// ============ For ASC =========
let array1 = [25, 45, 66, 85, 90];
let array2 = [51, 63, 75, 87, 49];

document.getElementById("arr1").innerText = array1.join(", ");
document.getElementById("arr2").innerText = array2.join(", ");

function mergeSortAscending() {
    let mergedArray = array1.concat(array2);
    let result = mergedArray.sort();

    document.getElementById("result").innerHTML = result.join(", ");
}
// =========== Question 6 Logics =============
// =========== For DSC ==========

function mergeSortDescending() {
    let mergedArray = array1.concat(array2);
    let sortedArray = mergedArray.sort();
    let finalResult = sortedArray.reverse();
    document.getElementById("dscResult").innerHTML = finalResult.join(", ");
}
// ================= Question No 7 Logic ==========

// program to check if the string is palindrome or not

function checkPalindrome(string) {

    // find the length of a string
    const len = string.length;

    // loop through half of the string
    for (let i = 0; i < len / 2; i++) {

        // check if first and last string are same
        if (string[i] !== string[len - 1 - i]) {
            return 'It is not a palindrome';
        }
    }
    return 'It is a palindrome';
}

// take input
const string = prompt('Enter a string: ');

// call the function
const value = checkPalindrome(string);

console.log(value);



