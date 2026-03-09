import { BACKEND_URL } from "@/lib/config";
import { NextResponse } from "next/server";

export async function GET(request, {params}) {
    const { id } = params; 
    
    const res = await fetch(`${BACKEND_URL}/Student/GetStudentById/${id}`);
    if (!res.ok) {
        
        return NextResponse.json({ error: "Failed to fetch student with id:" + id}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}

export async function DELETE(request, {params}) {
    const { id } = params;

    const res = await fetch(`${BACKEND_URL}/Student/DeleteStudent/${id}`, {method: "DELETE"});

    if(!res.ok) {
        return NextResponse.json({ error: "Failed to delete student with id:" + id}, { status: 500 })
    }
    
    

    return NextResponse.json({ status: res.status });
}