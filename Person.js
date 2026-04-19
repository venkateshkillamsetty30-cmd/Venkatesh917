
import Student from './Student.js';

class Person extends Student{

    constructor(name,age,grade){

        super(name,age);
        this.grade = grade;

    }

    getdetailsofstudent(){
       const studentdetails = super.getdetails();
       return `${studentdetails} grade:${this.grade}`

    }
}

export default Person;