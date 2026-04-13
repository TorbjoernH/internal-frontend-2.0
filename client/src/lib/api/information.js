import { mapStudentToInformation } from "./mappers/information";

export async function saveInformation(studentId, information) {
    const res = await fetch(`/api/student/${studentId}/information`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(information)
    });

    if (!res.ok) throw new Error("Failed to save information for studentId:", studentId);
}

export async function fetchInformation(studentId) {
    const res = await fetch(`/api/student/${studentId}/information`);
    
    if (!res.ok) {
        throw new Error("Failed to get information for studentid:", studentId);
    }

    const data = await res.json();

    return mapStudentToInformation(data);
}