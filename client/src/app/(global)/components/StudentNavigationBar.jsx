import Link from "next/link";
import SaveButton from "./SaveButton";

const StudentNavigationBar = ({ categories , sidebar = false, showButton = true, onClick, type, saved}) => {
  return (
    <ul className={sidebar ? "sidebar col-start-3 h-screen gap-1rem flex flex-col align-top border-l-8 border-l-green-tertiary pt-4rem font-bold p-1rem" 
                           :"fullbleed flex items-center justify-around p-1rem border-b-offblack-secondary border-b-4"}>
      {categories.map((category) => (
        <li key={category.name} >
          <Link href={category.path} className="hover:text-green-tertiary">{category.title}</Link>
        </li>
      ))
    }
    {(sidebar && showButton) && (<SaveButton saved={saved} onClick={onClick} type={type}/>)}
    
    </ul>
  );
};

export default StudentNavigationBar;
