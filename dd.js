// ==========================================
// Attempted Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
// ==========================================

// ------------------------------------------
// Task 1: Welcome Message
// ------------------------------------------
{
    console.log("--- Task 1: Welcome Message ---");
    console.log("Welcome to the Student Record System\n");
}

// ------------------------------------------
// Task 2: Declare and Update Variables
// ------------------------------------------
{
    console.log("--- Task 2: Declare & Update Variables ---");
    let systemName = "Student Record System";
    let totalStudents = 150;

    // Update total students
    totalStudents = 155;

    console.log("System Name:", systemName);
    console.log("Total Students:", totalStudents, "\n");
}

// ------------------------------------------
// Task 3: Identify Datatypes
// ------------------------------------------
{
    console.log("--- Task 3: Identify Datatypes ---");
    let studentMarks = 88.5; // Number
    let studentName = "Ruthvik Daniel Rajan"; // String
    let isEnrolled = true; // Boolean

    console.log("Datatype of studentMarks:", typeof studentMarks);
    console.log("Datatype of studentName:", typeof studentName);
    console.log("Datatype of isEnrolled:", typeof isEnrolled, "\n");
}

// ------------------------------------------
// Task 4: Perform a Calculation
// ------------------------------------------
{
    console.log("--- Task 4: Perform a Calculation ---");
    let marks1 = 85;
    let marks2 = 90;
    let marks3 = 78;

    let averageMarks = (marks1 + marks2 + marks3) / 3;
    console.log("The average marks of the 3 students is:", averageMarks, "\n");
}

// ------------------------------------------
// Task 5: Classify a Record
// ------------------------------------------
{
    console.log("--- Task 5: Classify a Record ---");
    let marks = 75;
    let passingScore = 40;

    if (marks >= passingScore) {
        console.log("Result: Pass\n");
    } else {
        console.log("Result: Fail\n");
    }
}

// ------------------------------------------
// Task 6: Iterate Over Records
// ------------------------------------------
{
    console.log("--- Task 6: Iterate Over Records ---");
    let students = [
        { name: "Pramith", marks: 85 },
        { name: "Shrijith", marks: 35 },
        { name: "Krishna", marks: 92 },
        { name: "Renim", marks: 78 }
    ];

    for (let i = 0; i < students.length; i++) {
        console.log("Student Name:", students[i].name, "| Marks:", students[i].marks);
    }
    console.log(""); // newline for spacing
}

// ------------------------------------------
// Task 7: Skip or Stop Early
// ------------------------------------------
{
    console.log("--- Task 7: Skip or Stop Early ---");
    let studentRecords = [
        { name: "Manoj", marks: 85 },
        { name: "Anson", marks: 35 },
        { name: "Dany", marks: 92 }
    ];

    for (let i = 0; i < studentRecords.length; i++) {
        if (studentRecords[i].marks < 40) {
            console.log(`Skipping ${studentRecords[i].name} (Marks too low)`);
            continue;
        }
        console.log(`${studentRecords[i].name} has passed with ${studentRecords[i].marks} marks.`);
    }
    console.log("");
}

// ------------------------------------------
// Task 8: Add & Find
// ------------------------------------------
{
    console.log("--- Task 8: Add & Find ---");
    let studentsArray = [
        { name: "Shaun", marks: 85 },
        { name: "Neeraj", marks: 92 }
    ];

    // Add a new student
    studentsArray.push({ name: "Ruthvik", marks: 95 });

    // Find student with highest marks
    let highestStudent = studentsArray[0];
    for (let i = 1; i < studentsArray.length; i++) {
        if (studentsArray[i].marks > highestStudent.marks) {
            highestStudent = studentsArray[i];
        }
    }

    console.log("Student with the highest marks:", highestStudent.name, "(", highestStudent.marks, ")\n");
}

// ------------------------------------------
// Task 9: Remove & Sort
// ------------------------------------------
{
    console.log("--- Task 9: Remove & Sort ---");
    let records = [
        { name: "Pramith", marks: 85 },
        { name: "Krishna", marks: 92 },
        { name: "Shrijith", marks: 78 }
    ];

    // Remove the last entry (Anson)
    records.pop();

    // Sort remaining students by marks (ascending)
    records.sort((a, b) => a.marks - b.marks);

    console.log("Sorted records after removal:", records, "\n");
}

// ------------------------------------------
// Task 10: Create and Print an Object
// ------------------------------------------
{
    console.log("--- Task 10: Create and Print an Object ---");
    let studentProfile = {
        firstName: "Pramith",
        lastName: "S",
        age: 20,
        course: "Node.js Fundamentals",
        isGraduated: false
    };

    console.log("First Name:", studentProfile.firstName);
    console.log("Last Name:", studentProfile.lastName);
    console.log("Age:", studentProfile.age);
    console.log("Course:", studentProfile.course);
    console.log("Graduated:", studentProfile.isGraduated);
}
