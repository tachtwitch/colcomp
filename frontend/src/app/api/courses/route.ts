import { Course } from "@/app/lib/type"

export async function GET(request:Request) {
    
    const courses:Course[] = [
        {
            id: '0',
            course_code: "AMS101",
            title: "INTRODUCTION TO CALCULUS",
            credit_value: 3,
            offered_in_semester: "First Semester",
            prerequisites: [],
            program_id: "mathematics",
            level: 100
        },
        {
            id: '1',
            course_code: "CSS101",
            title: "INTRODUCTION TO Computer Science",
            credit_value: 3,
            offered_in_semester: "First Semester",
            prerequisites: [],
            program_id:"ComputerScience",
            level: 100
        },
        {
            id: '2',
            course_code: "CSC102",
            title: "INTRODUCTION TO Computer Science II",
            credit_value: 3,
            offered_in_semester: "Second Semester",
            prerequisites: [],
            program_id:"ComputerScience",
            level: 200
        },
        {
            id: '3',
            course_code: "AMS102",
            title: "INTRODUCTION TO CALCULUS II",
            credit_value: 3,
            offered_in_semester: "Second Semester",
            prerequisites: [],
            program_id:"mathematics",
            level: 200
        },
        {
            id: '4',
            course_code: "CSC301",
            title: "Data Structures and Algorithms",
            credit_value: 3,
            offered_in_semester: "First Semester",
            prerequisites: [],
            program_id:"ComputerScience",
            level: 300
        },
        {
            id: '5',
            course_code: "CSC402",
            title: "SIWESS",
            credit_value: 6,
            offered_in_semester: "Second Semester",
            prerequisites: [],
            program_id:"Computer Science",
            level: 400
        },
        {
            id: '6',
            course_code: "CSC401",
            title: "Intoduction to Database Management Systems",
            credit_value: 3,
            offered_in_semester: "First Semester",
            prerequisites: [],
            program_id:"computer Science",
            level: 400
        },
        {
            id: '7',
            course_code: "CSC501",
            title: "COMPUTER NETWORK",
            credit_value: 3,
            offered_in_semester: "First Semester",
            prerequisites: [],
            program_id:"Computer Science",
            level: 500
        },
        {
            id: '8',
            course_code: "CSC502",
            title: "Data Communications",
            credit_value: 3,
            offered_in_semester: "Second Semester",
            prerequisites: [],
            program_id:"ComputerScience",
            level: 500
        },
    ]

    return new Response(JSON.stringify(courses),{
        status: 200,
        headers: {'ContentType':'application/json'}
    })
}