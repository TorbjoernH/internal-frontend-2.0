import { NextResponse } from "next/server";

const BACKEND_URL = "http://localhost:7092";

export async function GET(request, {params}) {
    const { id } = params; 

    const res = await fetch(`${BACKEND_URL}/Student/GetStudentById/${id}`);
    if (!res.ok) {
        console.log("response: ",  res);
        return NextResponse.json({ error: "Failed to fetch student with id:" + id}, { status: 500});
    }

    const data = await res.json();
    return NextResponse.json(data);
}