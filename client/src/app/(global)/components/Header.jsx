import Link from "next/link";
import logo from "../../../assets/Logo gennemsigtig hvid tekst.png";
import Image from "next/image";

const Header = ({username}) => {
    //const username = "";
    return ( 
        <header className="fullbleed flex items-center justify-between text-white bg-offblack-secondary p-0.5rem" >
            <Link href="/" target={"_blank"} rel={"noreferrer"} className="">
                <Image 
                    src={logo}
                    alt="Trailblaze logo"
                    width={100}
                    height={100}
                />
            </Link>
            <h4>
                {username}
            </h4>
            <button>
                LOG UD
            </button>
        </header>
     );
}
 
export default Header;