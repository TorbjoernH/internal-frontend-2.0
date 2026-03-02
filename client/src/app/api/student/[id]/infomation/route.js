import { NextResponse } from "next/server";

const BACKEND_URL = "http://localhost:7092";

export async function GET(request, {params}) {
    const { id } = params;

    const res = await fetch(`${BACKEND_URL}/students/${id}/`)
    
}