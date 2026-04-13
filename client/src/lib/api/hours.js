export async function fetchWorkdays(studentId) {
    const res = await fetch (`/api/student/${studentId}/hours`);

    if (!res.ok) {
        throw new Error("Failed to fetch work days");
    }

    return res.json();
}

export async function fetchMonthStatus(studentId, year, month) {
    const res = await fetch (`/api/student/${studentId}/hours/summary/${year}/${month}`);

    if (!res.ok) {
        throw new Error("Failed to fetch month status");
    }

    return res.json();
}

export async function createWorkDay(studentId, workDay) {
    const res = await fetch(`/api/student/${studentId}/hours`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(workDay)
    });

    if (!res.ok) {
        throw new Error("Failed to create work day");
    }

    return res.json();
}

export async function updateWorkDay(studentId, date, workDay) {
    const res = await fetch(`/api/student/${studentId}/hours/${date}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(workDay)
    });

    if (!res.ok) {
        throw new Error("Failed to update work day");
    }

    return res.json();
}