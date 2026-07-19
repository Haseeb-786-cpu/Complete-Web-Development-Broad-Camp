console.log("This is Module");

function average(arr) {
    let sum = 0;
    arr.array.forEach(element => {
        sum += element;
    });
    return sum / arr.lenght;
}

// module.exports = {
//      avg: average,
//      name: "Harry",
//      repo: "GitHub"
//  } 

module.exports.name = "Harry";