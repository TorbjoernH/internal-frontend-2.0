import Link from "next/link";
import Image from "next/image";

const Header = () => {
    return ( 
        <header className="fullbleed flex items-center justify-between text-white bg-offblack-secondary" >
            <Link href="/" target={"_blank"} rel={"noreferrer"} className="">
                <Image 
                    src="/assets/Logo gennemsigtig hvid tekst.png"
                    alt="Trailblaze logo"
                    width={100}
                    height={100}
                />
            </Link>
            <h4>
                BRUGERNAVN
            </h4>
            <button>
                LOG UD
            </button>
        </header>
     );
}
 
export default Header;