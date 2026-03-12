import { NextResponse } from "next/server";
import { BACKEND_URL } from "@/lib/config";

export async function PUT(request, {params}) {
    const { id } = await params;
    const body = await request.json();

    const res = await fetch(`${BACKEND_URL}/Student/${id}/UpdateStudentInformation`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        console.log("response: ",  res);
        return NextResponse.json({ error: "Failed to update information for studentid:" + id}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
    
}

export async function GET(request, {params}) {
    const { id } = await params;

    const res = await fetch(`${BACKEND_URL}/Student/${id}/GetStudentInformation`);

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to get information for studentid:", id}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}