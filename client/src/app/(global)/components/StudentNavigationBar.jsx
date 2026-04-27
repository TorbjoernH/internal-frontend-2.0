"use client"

import Link from "next/link";
import SaveButton from "./SaveButton";
import { usePathname } from "next/navigation";
import StudentStatusSelect from "./StudentStatus";

const StudentNavigationBar = ({ categories, sidebar = false, showButton = true, onClick, type, saved}) => {
  
  const pathname = usePathname();
  
  return (
    <ul className={sidebar ? "col-start-3 h-screen gap-1rem flex flex-col align-top border-l-8 border-l-green-tertiary pt-4rem font-bold p-1rem" 
                           :"fullbleed flex items-center justify-around p-1rem border-b-offblack-secondary border-b-4"}>
      {categories.map((category) => {
        const isActive = pathname.includes(category.name);
        return (
          
          <li key={category.name} >
          <Link href={category.path} className={isActive ? "text-green-tertiary" : "hover:text-green-tertiary"}>{category.title}</Link>
        </li>
        )
      }
     )
    }
    {(sidebar && showButton) && (
      <>
        <SaveButton saved={saved} onClick={onClick} type={type}/>
        <StudentStatusSelect/>
      </>
      )
    }
    
    </ul>
  );
};

export default StudentNavigationBar;
