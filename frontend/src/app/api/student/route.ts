import { Student } from "@/app/lib/type";

export async function GET(request:Request){

    const {searchParams} = new URL(request.url);
    const id = searchParams.get("id");
    const data = (await fetch('http://localhost:3000/api/students')).json() 
    const students = await data as Student[];

    let student = students.filter((student:Student) => student.matric_number == id)
    
    return new Response(JSON.stringify(student),{
        status: 200,
        headers: {'ContentType':'application/json'}
    })
}

export async function POST(request:Request) {

    const body = await request.json();
    
    return new Response(JSON.stringify(body),{
        status: 201,
        headers: {'ContentType':'application/json'}
    })
}