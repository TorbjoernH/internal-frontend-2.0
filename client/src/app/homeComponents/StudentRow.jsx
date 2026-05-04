import Link from "next/link";
import { StudentStatus, SalaryStatus } from "../(global)/store/Statuses";

const StudentRow = ({id, number, name, statusType, status, salaryStatus}) => {

  const displayStatus = statusType === "status" ? StudentStatus[status] : SalaryStatus[salaryStatus]

  return (
    <Link
      className="grid grid-cols-[1fr_7fr_3fr] gap-x-0.5rem hover:bg-textlightblack"
      href={`/student/${id}`}
      target="_blank"
    >
      <h4 className="text-offwhite-primary p-0.5rem ">{number}</h4>
      <h4 className="text-offwhite-primary p-0.5rem">{name}</h4>
      <h4 className="text-offwhite-primary p-0.5rem">{displayStatus}</h4>
    </Link>
  );
};

export default StudentRow;
