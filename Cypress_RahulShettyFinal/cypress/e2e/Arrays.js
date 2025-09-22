const students = [
    {name : "Milan",
     score: 70
    },
    {name : "Gaurav",
     score: 90
    },
    {name : "Aishwarya",
     score: 35
    },
        {name : "Nikhil",
     score: 35
    },
        {name : "Kalyani",
     score: 50
    },
        {name : "Meera",
     score: 80
    }
] 

const passedStudents = students.filter(student => student.score >= 36);
const uppercaseNames = passedStudents.map(student => student.name.toUpperCase());
console.log(uppercaseNames);
console.log(students);
const totals = passedStudents.reduce((acc, student) => acc + student.score ,0 )
console.log(totals);

