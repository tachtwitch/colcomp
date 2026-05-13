import { Student } from "@/app/lib/type";

export async function GET(request:Request){
    const students = [
        {
            "id":0,
            "student_uri":"http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/#Omowaye_Damilare",
            "name":"Omowaye_Damilare",
            "matric_number":"2021-10470",
            "program_id":"BTechComputerScience",
            "department_id":"ComputerScienceDepartment",
            "current_gpa":4.25,
            "cumulative_current_gpa":4.15,
            "matriculation_date":"2021-10-01",
            "expected_graduation_date":"2026-07-30","level":"Level500Instance"},
        {
            "id":1,
            "student_uri":"http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/#Paul_Okon",
            "name":"Paul_Okon",
            "matric_number":"2022/10523",
            "program_id":"BTechComputerScience",
            "department_id":"ComputerScienceDepartment",
            "current_gpa":3.85,
            "cumulative_current_gpa":3.75,
            "matriculation_date":"2022-10-01","expected_graduation_date":"2027-07-30","level":"Level400Instance"},
        {
            "id":2,
            "student_uri":"http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/#Fatima_Aliyu",
            "name":"Fatima_Aliyu",
            "matric_number":"2023/10601",
            "program_id":"BTechCyberSecurity",
            "department_id":"CyberSecurityDepartment",
            "current_gpa":4.1,
            "cumulative_current_gpa":4.05,
            "matriculation_date":"2023-10-01",
            "expected_graduation_date":"2028-07-30",
            "level":"Level300Instance"},
        {
            "id":3,
            "student_uri":"http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/#John_Doe",
            "name":"John_Doe",
            "matric_number":"2022/11091",
            "program_id":"BTechComputerScience",
            "department_id":"ComputerScienceDepartment",
            "current_gpa":null,
            "cumulative_current_gpa":null,
            "matriculation_date":null,
            "expected_graduation_date":null,
            "level":null
        }
    ]
    
    return new Response(JSON.stringify(students),{
        status: 200,
        headers: {'ContentType':'application/json'}
    })
}