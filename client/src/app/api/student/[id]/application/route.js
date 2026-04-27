import { NextResponse } from "next/server";
import { BACKEND_URL } from "@/lib/config";

export async function GET(request, {params}) {
    const { id } = await params;

    const res = await fetch(`${BACKEND_URL}/Student/${id}/GetStudentApplication`);

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to get application for studentid:", id}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}

export async function PUT(request, {params}) {
    const { id } = await params;
    const body = await request.json();

    const res = await fetch(`${BACKEND_URL}/Student/${id}/UpdateApplication`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        let ah = await res.text();
        console.log(ah);
        return NextResponse.json({ error: "Failed to update application for studentid:", id}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}