import Link from "next/link";

const NavigationBar = ({categories}) => {


    return ( 
        <div>
            <ul className="fullbleed flex items-center justify-around">
                {categories.map((category) => (
                    <li 
                        key={category.name}>
                        <Link href={category.path}>
                            {category.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
     );
}
 
export default NavigationBar;