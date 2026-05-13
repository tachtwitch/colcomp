import { DegreeProgram } from "@/app/lib/type";

export async function GET(request:Request) {

    const programs:DegreeProgram[] =[
        {
            id: '0',
            program_name: "B.TECH ComputerScience",
            total_credits_required: 150,
            requirements: [],
            level:"100 Level"
        },
        {
            id: '1',
            program_name: "B.TECH Cybersecurity",
            total_credits_required: 150,
            requirements: [],
            level:"100 Level"
        },
        {
            id: '2',
            program_name: "B.TECH Software Engineering",
            total_credits_required: 150,
            requirements: [],
            level:"100 Level"
        },
        {
            id: '3',
            program_name: "B.TECH Data Science",
            total_credits_required: 150,
            requirements: [],
            level:"100 Level"
        },
        {
            id: '4',
            program_name: "B.TECH Information Technology",
            total_credits_required: 150,
            requirements: [],
            level:"100 Level"
        }
    ]

    return new Response(JSON.stringify(programs),{
        status: 200,
        headers: {'ContentType':'application/json'}
    })
}