

const students = [
    
    {firstname:"Satya",age:25,marks:45},
    {firstname:"Deepika",age:25,marks:23},
    {firstname:"Sneha",age:25,marks:66},
    {firstname:"Balinder",age:25,marks:35}
]


const PassedStudents = students.filter(student=>student.marks>=36);
console.log(PassedStudents);
const FailedStudents = students.filter(student=>student.marks<36);
console.log(FailedStudents);
const PassedStudentsCap = (PassedStudents.map(student=>student.firstname.toUpperCase()))
console.log("Passed Students"+" "+PassedStudentsCap) ;
console.log("Failed Students"+" "+(FailedStudents.map(student=>student.firstname.toUpperCase())))


const totalmarks = PassedStudents.reduce( (acc,student) => acc+student.marks

,0);

console.log(totalmarks);