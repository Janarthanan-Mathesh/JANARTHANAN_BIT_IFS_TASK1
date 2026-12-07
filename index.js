// Mini Project - Student Result Program

let studentCount = Number(window.prompt("Enter Student Count: "));

for(let n=0;n<studentCount;n++){
    let username = window.prompt("Enter your name: ");

    let studentName = document.createElement('h3');
    studentName.textContent = `${n+1}. Student Name: ${username}`;
    document.body.appendChild(studentName);

    let total = 0;
    let isPassed = true;

    for(let i=0;i<5;i++){
        let marks = Number(window.prompt(`Enter ${username}'s subject ${i+1} mark: `));
        
        let submark = document.createElement('p');
        submark.textContent = `Mark of Subject - ${i+1}: ${marks}`;
        document.body.appendChild(submark);

        if(marks < 35){
            isPassed = false;
        } 

        total += marks;
    }

    let totalMarks = document.createElement('p');
    totalMarks.textContent = `Total marks: ${total} / 500`;
    document.body.appendChild(totalMarks);

    let percentage = (total / 500) * 100;
    let p = document.createElement('p');
    p.textContent = `Percentage: ${percentage}%`;
    document.body.appendChild(p);

    let grade = "";

    if(!isPassed){
        grade = 'F';
    } else if(percentage >= 90){
        grade = 'A';
    } else if(percentage >= 80){
        grade = 'B';
    } else if(percentage >= 70){
        grade = 'C';
    } else if(percentage >= 60){
        grade = 'D';
    } else {
        grade = 'E';
    }

    let gradeMarks = document.createElement('p');
    gradeMarks.textContent = `Grade: ${grade}`;
    document.body.appendChild(gradeMarks);

    let statu = isPassed ? 'PASS' : 'FAIL';
    let s = document.createElement('p');
    s.textContent = `Status: ${statu}`;
    document.body.appendChild(s);

    let line = document.createElement('hr');
    document.body.appendChild(line);
}