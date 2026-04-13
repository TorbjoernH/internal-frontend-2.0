"use client";

import linkedInLogo from "../../../../../../assets/LI-In-Bug.png";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const LinkedIn = ({id, value, onChange}) => {

    //const [url, setUrl] = useState("https://localhost:3000");

    const handleChange = (e) => {
        onChange?.(id, e.target.value);
    };

    const updateLinkedIn = (e) => {
        let anchor = e.target.value.trim();
        if (anchor !== "" && anchor.includes("linkedin.com")) {
            if (!/^https?:\/\//i.test(anchor)) {
                anchor = "https://" + anchor;
            }
            onChange?.(id, anchor);
        } else {
            onChange?.(id, "");
            console.log("Ugyldigt link");
        }
    }

    return <div className="flex flex-col col-span-5">
        <label htmlFor="linkedIn-link" className="font-bold">LinkedIn profil</label>
        <div className="flex flex-row gap-0.5rem">
            <input type="text" id="linkedInLink" placeholder="LinkedIn profil" className="input w-full" value={value || ""} onChange={handleChange} onBlur={updateLinkedIn}/>
            <Link href={value || "#"} target="_blank">
                <Image src={linkedInLogo} alt="LinkedIn" height={40}/>
            </Link>
        </div>
    </div>
}



export default LinkedIn;