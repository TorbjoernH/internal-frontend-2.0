export async function fetchStudent(studentId) {
    const res = await fetch(`/api/student/${studentId}`);

    if (!res.ok) throw new Error("Failed to get student:" + studentId);

    return res.json();
}

export async function createStudent(body) {
    const res = await fetch(`/api/student`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        throw new Error("Failed to create student");
    }
}

export async function fetchAllStudents() {
    const res = await fetch(`${process.env.BACKEND_URL}/Student/GetAllStudents`);

    if (!res.ok) throw new Error("Failed to get all students");

    return res.json();
}

export async function removeStudent(studentId) {
    const res = await fetch(`/api/student/${studentId}`, {
        method: 'DELETE'
    });

    if (!res.ok) {
        throw new Error("Failed to delete student with id:", studentId);
    }
}