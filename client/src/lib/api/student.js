export async function fetchStudent(studentId) {
    const res = await fetch(`/api/student/${studentId}`);

    if (!res.ok) throw new Error("Failed to get student:" + studentId);

    return res.json();
}