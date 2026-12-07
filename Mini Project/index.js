// Mini Project - Student Result Program

class Student{
    constructor(studentName, marks, total, isPassed){
        this.studentName = studentName;
        this.marks = marks;
        this.total = total;
        this.isPassed = isPassed;
    }

    appendElement(tag, text){
        let mark = document.createElement(tag);
        mark.textContent = text;
        document.body.appendChild(mark);
    }

    displayName(){
        this.appendElement('h2', `Student Name: ${this.studentName}`);
    }

    displayMarks(){
        for(let i=0; i<this.marks.length; i++){
            this.appendElement('p', `Mark of Subject - ${i+1}: ${this.marks[i]}`);
        }
    }

    displayTotal(){
        this.appendElement('p', `Total marks: ${this.total}`);
    }

    calculatePercentage(){
        let percent = (this.total / 500) * 100;
        return percent;
    }

    displayPercentage(){
        this.appendElement('p', `Percentage: ${this.calculatePercentage()} %`);
    }
    
    calculateGrade(){
        if(!this.isPassed){
            return 'F';
        } else if(this.calculatePercentage() >= 90){
            return 'A';
        } else if(this.calculatePercentage() >= 75){
            return 'B';
        } else if(this.calculatePercentage() >= 60){
            return 'C';
        } else {
            return 'D';
        }
    }

    displayGrade(){
        this.appendElement('p', `Grade: ${this.calculateGrade()}`);
    }

    displayStatus(){
        let status = this.isPassed ? 'PASS' : 'FAIL';
        this.appendElement('p', `Status: ${status}`);
    }

    displayLine(){
        this.appendElement('hr', '');
    }

    
}

let studentCount = Number(window.prompt('Enter no of Students: '));
for(let i=0; i<studentCount; i++){
    let studentName = window.prompt('Enter your name: ');
    let marks = [];
    let total = 0;
    let isPassed = true;

    for(let i=0; i<5; i++){
        let mark = Number(window.prompt(`Enter Subject ${i+1}'s mark: `));
        marks.push(mark);

        if(mark < 35){isPassed = false;}
        total += mark;

    }

    const student = new Student(studentName, marks, total, isPassed);
    student.displayName();
    student.displayMarks();
    student.displayTotal();
    student.displayPercentage();
    student.displayGrade();
    student.displayStatus();
    student.displayLine();

}



// let studentCount = Number(window.prompt("Enter Student Count: "));

// for(let n=0;n<studentCount;n++){
//     let username = window.prompt("Enter your name: ");

//     let studentName = document.createElement('h3');
//     studentName.textContent = `${n+1}. Student Name: ${username}`;
//     document.body.appendChild(studentName);

//     let total = 0;
//     let isPassed = true;

//     for(let i=0;i<5;i++){
//         let marks = Number(window.prompt(`Enter ${username}'s subject ${i+1} mark: `));
        
//         let submark = document.createElement('p');
//         submark.textContent = `Mark of Subject - ${i+1}: ${marks}`;
//         document.body.appendChild(submark);

//         if(marks < 35){
//             isPassed = false;
//         } 

//         total += marks;
//     }

//     let totalMarks = document.createElement('p');
//     totalMarks.textContent = `Total marks: ${total} / 500`;
//     document.body.appendChild(totalMarks);

//     let percentage = (total / 500) * 100;
//     let p = document.createElement('p');
//     p.textContent = `Percentage: ${percentage}%`;
//     document.body.appendChild(p);

//     let grade = "";

//     if(!isPassed){
//         grade = 'F';
//     } else if(percentage >= 90){
//         grade = 'A';
//     } else if(percentage >= 80){
//         grade = 'B';
//     } else if(percentage >= 70){
//         grade = 'C';
//     } else if(percentage >= 60){
//         grade = 'D';
//     } else {
//         grade = 'E';
//     }

//     let gradeMarks = document.createElement('p');
//     gradeMarks.textContent = `Grade: ${grade}`;
//     document.body.appendChild(gradeMarks);

//     let statu = isPassed ? 'PASS' : 'FAIL';
//     let s = document.createElement('p');
//     s.textContent = `Status: ${statu}`;
//     document.body.appendChild(s);

//     let line = document.createElement('hr');
//     document.body.appendChild(line);
// }


