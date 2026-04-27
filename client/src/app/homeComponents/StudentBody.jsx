"use client"

import { useState } from "react";
import StudentRow from "./StudentRow";
import { fetchAllStudents } from "@/lib/api/student";

const StudentBody = ({students}) => {

  const [status, setStatus] = useState("status");
  
  


  return ( 
      <div className="bg-offblack-secondary grid w-full justify-self-center gap-0.5rem">

        <div className="grid grid-cols-[1fr_7fr_3fr] gap-x-0.5rem w-full">
          <h4 className="bg-white p-0.5rem">ID</h4>
          <h4 className="bg-white p-0.5rem">NAVN</h4>
          <select className="bg-white bord" value={status} onChange={(e) => {setStatus(e.target.value)}}>
            <option value="status">STATUS</option>
            <option value="salary">STATUS LØN</option>
          </select>
        </div>

        {students.map((student) => (
          <StudentRow
            key={student.id}
            id={student.id}
            number={student.studentNumber}
            name={`${student.firstName} ${student.lastName}`}
            foo={status}
            status={student.status}
            salaryStatus={student.salaryStatus}
          />
        ))}
      </div>
  );
}

export default StudentBody;