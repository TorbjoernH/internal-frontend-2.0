import Link from "next/link";

const StudentRow = (props) => {
  return (
    <li>
      <Link
        className="grid grid-cols-[1fr_7fr_2fr_2fr] gap-x-0.5rem hover:bg-textlightblack"
        href={`/student/${props.id}`}
        target="_blank"
      >
        <h4 className="text-offwhite-primary p-0.5rem ">{props.id}</h4>
        <h4 className="text-offwhite-primary p-0.5rem">{props.name}</h4>
        <h4 className="text-offwhite-primary p-0.5rem">{props.status}</h4>
        <h4 className="text-offwhite-primary p-0.5rem">{props.salaryStatus}</h4>
      </Link>
    </li>
  );
};

export default StudentRow;
