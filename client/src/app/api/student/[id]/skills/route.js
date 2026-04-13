import { BACKEND_URL } from "@/lib/config";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    const { id } = await params; 

    const res = await fetch(`${BACKEND_URL}/Student/${id}/GetAllSkills`);
    if (!res.ok) {
        console.log("response: ",  res);
        return NextResponse.json({ error: "Failed to fetch skills for studentid:" + id}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}

export async function PUT(request, { params }) {
    const { id } = await params; 
    const body = await request.json();

    const res = await fetch(`${BACKEND_URL}/Student/${id}/UpdateSkills`, {
        method: "PUT",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        console.log("response: ",  res);
        return NextResponse.json({ error: "Failed to update skills for studentid:" + id}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}