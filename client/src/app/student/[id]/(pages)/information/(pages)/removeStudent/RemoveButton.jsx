"use client"

import { removeStudent } from "@/lib/api/student";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";

const RemoveButton = (id) => {
    const removeStudent = useStudentStore(state => state.removeStudent);

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        removeStudent();
    }

    return (
        <div className="p-1.5rem">
            <button className="w-full h-4rem mt-6rem bg-callToAction rounded-xs font-bold text-h5size bg-red hover:cursor-pointer hover:border-2" onClick={handleSubmit}>Fjern student</button>
        </div>
    );
}

export default RemoveButton;
