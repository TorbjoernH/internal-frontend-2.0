"use client"

import { useState } from "react";

const NavigationBar = ({categories}) => {

    const [tabState, setTabState] = useState("info");

    return ( 
        <div>
            <ul className="fullbleed flex items-center justify-around">
                {categories.map((category) => (
                    <li onClick={() => setTabState(category.name)} 
                        className={`cursor-pointer ${
                            tabState === category.name ? "font-bold" : ""
                            }`
                        }
                        key={category.name}
                    >
                        {category.title}
                    </li>
                ))}
            </ul>
            <div>
                {categories.map((category) => 
                    tabState === category.name && (
                        <div key={category.name}>{category.component}</div>
                    )
                )}
            </div>
        </div>
     );
}
 
export default NavigationBar;