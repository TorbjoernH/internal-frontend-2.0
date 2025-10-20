import Link from "next/link";
import SaveButton from "./SaveButton";

const StudentNavigationBar = ({ categories , sidebar = false}) => {
  return (
    <ul className={sidebar ? "col-start-3 h-screen gap-1rem flex flex-col align-top border-l-8 border-l-green-tertiary pt-4rem font-bold p-1rem" 
                           :"fullbleed flex items-center justify-around p-1rem border-b-offblack-secondary border-b-4"}>
      {categories.map((category) => (
        <li key={category.name} >
          <Link href={category.path} className="hover:text-green-tertiary">{category.title}</Link>
        </li>
      ))
    }
    {sidebar && (<SaveButton saved={false}/>)}
    
    </ul>
  );
};

export default StudentNavigationBar;
