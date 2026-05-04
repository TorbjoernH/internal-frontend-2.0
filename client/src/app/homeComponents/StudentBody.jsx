"use client"

import { useState } from "react";
import StudentRow from "./StudentRow";
import { useRouter, useSearchParams } from "next/navigation";

const StudentBody = ({students}) => {
  
  const [status, setStatus] = useState("status");
  
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get("sortBy");
  const currentOrder = searchParams.get("order") ?? "asc";

  function handleSort(field) {
      const newOrder =
          currentSort === field && currentOrder === "asc"
              ? "desc"
              : "asc";
        
      const query = new URLSearchParams(searchParams.toString());
      query.set("sortBy", field);
      query.set("order", newOrder);

      router.push(`?${query.toString()}`);
  }

  function getSortIndicator(field) {
    if (currentSort !== field) return "↕";
    return currentOrder === "asc" ? "↑" : "↓";
}

  return ( 
      <div className="bg-offblack-secondary grid w-full justify-self-center gap-0.5rem">

        <div className="grid grid-cols-[1fr_7fr_3fr] gap-x-0.5rem w-full">
          <h4 className="bg-white p-0.5rem hover:bg-textlightblack hover:cursor-pointer" onClick={() => handleSort("id")}>
            ID
            <span className="ml-0.5rem">{getSortIndicator("id")}</span>
          </h4>
          <h4 className="bg-white p-0.5rem hover:bg-textlightblack hover:cursor-pointer" onClick={() => handleSort("name")}>
            NAVN
            <span className="ml-0.5rem text-xs">{getSortIndicator("name")}</span>
          </h4>
          <select className="bg-white hover:bg-textlightblack hover:cursor-pointer" value={status} onChange={(e) => {setStatus(e.target.value)}}>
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
            statusType={status}
            status={student.status}
            salaryStatus={student.salaryStatus}
          />
        ))}
      </div>
  );
}

export default StudentBody;