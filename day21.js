//1 Create an object book with keys: title, author, and pages.
// Print the author name using both dot and bracket notation.
const book={
    tittle:"The Moon",
    Author:"Joel",
    pages:200
};
console.log(book.Author);
console.log(book["Author"]);

//2 Create an object user with properties name and age.
// Add a new property email and update the age.

const user={
    name:"Darvin",
    Age:50
}
// Add a email
user.email="darvin@gmail.com";
console.log(user.email);

//update a Age
user.Age=20;
console.log(user.Age);

// print whole the object
console.log(user)

//3. Create an object student with 3 subjects and marks.
// Loop through and print each subject with its mark.

const student={
    Maths:80,
    Java:87,
    Oops:86
}
for (let mark in student) {
  console.log(mark, student[mark]);
}


// 4. Create an object calculator with methods:
// add(a,b) → returns sum
//sub(a,b) → returns difference
//Call both methods and print results.

const calculator={
    Add:function(a,b){
        console.log("Add"+(a,b))
    },
    Sub:function(a,b){
        console.log("Sub"+(a-b))
    }
}
calculator.Add(10,20);
calculator.Sub(20,10);

//5.  Task 5 – Using this
//Create an object employee with properties name and salary.
//Add a method details() that prints "Name: ___, Salary: ___" using this.
const employee={
    name:"Godson",
    Salary:100000,
    details:function(){
        console.log("Name: "+this.name +", Salary: "+this.Salary );
    }
}
employee.details();

//6. Task 6 – Object.keys() / values()
//Create an object mobile and print all its keys and values using built-in methods.

const mobile={
    Name:"Joel",
    Age:20
}
console.log(Object.keys(mobile));
console.log(Object.values(mobile));

//7.Create an object student with nested details

const students={
  name: "Kavi",
  marks: 
  { maths: 80, science: 90 }
}
console.log("Science: "+students.marks.science);




