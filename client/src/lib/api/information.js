export async function saveInformation(studentId, information) {
    const res = await fetch(`/api/student/${studentId}/information`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(information)
    });

    if (!res.ok) throw new Error("Failed to save information");
}

