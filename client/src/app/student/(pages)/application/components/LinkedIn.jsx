"use client";

import linkedInLogo from "../../../../../assets/LI-In-Bug.png";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const LinkedIn = () => {

    const [url, setUrl] = useState("https://localhost:3000");

    const UpdateLinkedIn = (event) => {
        let anchor = event.target.value;
        if (anchor !== "" && anchor.includes("www.linkedin.com")) {

            if (!/^https?:\/\//i.test(anchor)) {
                anchor = "https://" + anchor;
            }
            setUrl(anchor);
        } else {
            setUrl("#");
            console.log("Ugyldigt link");
        }
    }

    return <div className="flex flex-col col-span-5">
        <label htmlFor="linkedIn-link" className="font-bold">LinkedIn profil</label>
        <div className="flex flex-row gap-0.5rem">
            <input type="text" id="linkedIn-link" placeholder="LinkedIn profil" className="input w-full" onChange={UpdateLinkedIn}/>
            <Link href={url} target="_blank">
                <Image src={linkedInLogo} alt="LinkedIn" height={40} className="h-3.5rem"/>
            </Link>
        </div>
    </div>
}



export default LinkedIn;