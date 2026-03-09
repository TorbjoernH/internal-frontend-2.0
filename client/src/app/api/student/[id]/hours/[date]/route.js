import { NextResponse } from "next/server";
import { BACKEND_URL } from "@/lib/config";

export async function PUT(request, { params }) {
    const { id, date } = params;

    const body = await request.json();

    const res = await fetch(`${BACKEND_URL}/Student/${id}/UpdateWork/${date}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to create workday with date:", date}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}