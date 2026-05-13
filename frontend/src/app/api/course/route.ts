import { Course } from "@/app/lib/type";

export async function GET(request:Request) {

    return new Response(JSON.stringify("course"),{
        status: 200,
        headers: {'ContentType':'application/json'}
    })
}