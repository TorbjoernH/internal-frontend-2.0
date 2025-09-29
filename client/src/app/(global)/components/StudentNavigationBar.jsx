import Link from "next/link";

const StudentNavigationBar = ({ categories }) => {
  return (
    <ul className="fullbleed flex items-center justify-around">
      {categories.map((category) => (
        <li key={category.name} >
          <Link href={category.path} className="hover:text-green-tertiary">{category.title}</Link>
        </li>
      ))}
    </ul>
  );
};

export default StudentNavigationBar;
