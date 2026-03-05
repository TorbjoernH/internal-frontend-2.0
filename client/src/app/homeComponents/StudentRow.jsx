import Link from "next/link";

const StudentRow = ({id, number, test, name, status, salaryStatus}) => {
  console.log(id, number, test, name, status, salaryStatus)
  return (
    <Link
      className="grid grid-cols-[1fr_7fr_2fr_2fr] gap-x-0.5rem hover:bg-textlightblack"
      href={`/student/${id}`}
      target="_blank"
    >
      <h4 className="text-offwhite-primary p-0.5rem ">{number}</h4>
      <h4 className="text-offwhite-primary p-0.5rem">{name}</h4>
      <h4 className="text-offwhite-primary p-0.5rem">{status}</h4>
      <h4 className="text-offwhite-primary p-0.5rem">{salaryStatus}</h4>
    </Link>
  );
};

export default StudentRow;
