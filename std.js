
const students = [
    { id: 1, name: "Alice", age: 22, grade: "A", enrolled: true },
    { id: 2, name: "Bob", age: 24, grade: "B", enrolled: false },
    { id: 3, name: "Charlie", age: 21, grade: "A", enrolled: true },
    { id: 4, name: "David", age: 23, grade: "C", enrolled: true },
    { id: 5, name: "Eva", age: 25, grade: "B", enrolled: false }
];

// 1.Print all student names.

console.log("-------------------student name----------------------");
students.forEach((std)=> console.log(std.name))

// 2.Print all students who are currently enrolled.

console.log("-------------------enrolled students----------------------");
  students.filter((std)=>std.enrolled==true)
  .forEach((std)=>console.log(std.name)
  )
// 3.Find the grade of the student with the name "David".
console.log("-------------------enrolled students----------------------");

students.filter((std)=>std.name=='David')
  .forEach((std)=>console.log(std.grade)
  )

// 4.Create a function to add a new student to the list.
console.log("-------------------new students----------------------");
function add(id,name,age,grade,enrolled)
{
 students.push({ id,name, age, grade, enrolled });
}
 add(6,"namitha",20,"A",true)
 console.log(students);
 

// 5.Write a function to remove a student by their ID.
console.log("-------------------removed students----------------------");
function remove(id) {
    let index = students.findIndex(std => std.id == id);

    if (index!= -1) {
        students.splice(index, 1);
        console.log("Student Removed");
    } else {
        console.log("Student Not Found");
    }
}
remove(2);
console.log(students);


// 6.Write a function to update the enrollment status of a student.
console.log("------------------- Update Enrollment ----------------------");

function update(id, enrolled) {
    let std = students.find(std => std.id == id);
    if (std) {
        std.enrolled = enrolled;
        console.log("Updated");
    } else {
        console.log("Student Not Found");
    }
}
update(4,false);
console.log(students);

// 7.List all students whose grade is "A".
console.log("---------------Grade A Students--------------------");
students.filter((std) => std.grade == "A")
.forEach((std) => console.log(std.name));

// 8.Calculate the average age of all enrolled students.
console.log("---------------average age of enrolled students--------------------");
enrolled = students.filter(std => std.enrolled);
  console.log(enrolled.reduce((total, std) =>total+std.age,0) /enrolled.length );
    

