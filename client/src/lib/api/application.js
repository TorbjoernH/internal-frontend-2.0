export async function fetchApplication(studentId) {
    const res = await fetch(`/api/student/${studentId}/application`);

    if (!res.ok) {
        throw new Error("Failed to fetch application");
    }

    return res.json();
}

export async function saveApplication(studentId, application) {
    const res = await fetch(`/api/student/${studentId}/application`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(application)
    });

    if (!res.ok) {
        throw new Error("Failed to save application");
    }
}

export async function fetchPersonality(studentId) {
    const res = await fetch(`/api/student/${studentId}/application/personality`);

    if (!res.ok) {
        throw new Error("Failed to fetch personality");
    }

    return res.json();
}

export async function savePersonality(studentId, personality) {
    const res = await fetch(`/api/student/${studentId}/application/personality`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(personality)
    });

    if (!res.ok) {
        throw new Error("Failed to save personality");
    }
}

export async function fetchExperience(studentId) {
    const res = await fetch(`/api/student/${studentId}/application/experience`);

    if (!res.ok) {
        throw new Error("Failed to fetch experience");
    }

    return res.json();
}

export async function saveExperience(studentId, experience) {
    console.log(experience);
    const res = await fetch(`/api/student/${studentId}/application/experience`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(experience)
    });

    if (!res.ok) {
        console.log(res);
        throw new Error("Failed to save experience");
    }
}

export async function fetchEducation(studentId) {
    const res = await fetch(`/api/student/${studentId}/application/education`);

    if (!res.ok) {
        throw new Error("Failed to fetch education");
    }

    return res.json();
}

export async function saveEducation(studentId, education) {
    const res = await fetch(`/api/student/${studentId}/application/education`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(education)
    });

    if (!res.ok) {
        throw new Error("Failed to save education");
    }
}