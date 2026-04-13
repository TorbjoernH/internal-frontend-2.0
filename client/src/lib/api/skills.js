export async function saveSkills(studentId, skills) {
    const res = await fetch(`/api/student/${studentId}/skills`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(skills)
    });

    if (!res.ok) {
        throw new Error("Failed to save skills");
    }
}

export async function getSkills(studentId) {
    const res = await fetch(`/api/student/${studentId}/skills`);

    if (!res.ok) {
        throw new Error("Failed to get skills for studentid", studentId);
    }

    return res.json(); 
}