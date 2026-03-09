import { NextResponse } from "next/server";
import { BACKEND_URL } from "@/lib/config";

export async function GET(request, {params}) {
    const { id, year, month } = params;

    const res = await fetch (`${BACKEND_URL}/Student/${id}/GetMonthSummary/${year}/${month}`)

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to get month:", month, year}, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}