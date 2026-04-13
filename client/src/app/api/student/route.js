import { BACKEND_URL } from "@/lib/config";
import { NextResponse } from "next/server";


export async function GET(request, { params }) {
    const res = await fetch(`${BACKEND_URL}/Student/GetAllStudents`);

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to get all students"}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}

export async function PUT(request, { params }) {
    const body = await request.json();


    const res = await fetch(`${BACKEND_URL}/Student/CreateStudent`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to create student"}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}