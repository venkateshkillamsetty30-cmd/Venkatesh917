
class Student {

constructor(firstname,age){


    this.firstname = firstname,
    this.age=age
}

getdetails(){

    return `Name: ${this.firstname} ,Age: ${this.age}`;
}


}

export default Student;