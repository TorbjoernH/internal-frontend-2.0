"use client"

import InputField from "@/app/(global)/components/InputField";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { useEffect, useState } from "react";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";
import { fetchStudent } from "@/lib/api/student";

const StandardInfoForm = ({sideMenuItems}) => {   
    const information = useInfoStore(state => state.information);
    const updateInfo = useInfoStore(state => state.updateInfo);
    const saveInfo = useInfoStore(state => state.saveInfo);
    const saved = !useInfoStore(state => state.unsaved);

    async function testGet() {
        const testId = "019c2816-0e22-76a8-b2a5-9ef328055bae";
        try {
            const response = await fetchStudent(testId);

            console.log(response);
        } catch (err) {
            console.error(err);
        }

    }
    
    const handleChange = (id, value) => {
        updateInfo({ ...information, [id]: value });
    }

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveInfo();
    }

    return <div className="fullbleed">
        <button className="hover:cursor-pointer hover:border-2" onClick={testGet}>TEST GET</button>
        <form className="content-grid">
            <InputField type={"text"} id={"firstName"} placeholder={"Fornavn"} title={"Fornavn"} size={"s"} value={information.firstName} onChange={handleChange}/>
            <InputField type={"text"} id={"lastName"} placeholder={"Efternavn"} title={"Efternavn"} size={"s"} value={information.lastName} onChange={handleChange}/>

            <InputField type={"date"} id={"birthday"} placeholder={""} title={"Fødselsdag"} size={"s"} value={information.birthday} onChange={handleChange}/>
            <InputField type={"select"} id={"gender"} title={"Køn"} size={"s"} options={["Mand", "Kvinde", "Andet"]} value={information.gender} onChange={handleChange}/>

            <InputField type={"text"} id={"address"} placeholder={"Adresse"} title={"Adresse"} size={"l"} value={information.address} onChange={handleChange}/>
            <InputField type={"text"} id={"city"} placeholder={"By"} title={"By"} size={"s"} value={information.city} onChange={handleChange}/>
            <InputField type={"number"} id={"zip"} placeholder={"Postnummer"} title={"Postnummer"} size={"s"} value={information.zip} onChange={handleChange}/>

            <InputField type={"text"} id={"homeAddress"} placeholder={"Hjemby Adresse"} title={"Hjemby Adresse"} size={"l"} value={information.homeAddress} onChange={handleChange}/>
            <InputField type={"text"} id={"homeCity"} placeholder={"Hjemby"} title={"Hjemby"} size={"s"} value={information.homeCity} onChange={handleChange}/>
            <InputField type={"number"} id={"homeZip"} placeholder={"Hjemby Postnummer"} title={"Hjemby Postnummer"} size={"s"} value={information.homeZip} onChange={handleChange}/>

            <InputField type={"text"} id={"educationId"} placeholder={"Uddannelses ID"} title={"Uddannelses ID"} size={"s"} value={information.educationId} onChange={handleChange}/>
            <InputField type={"number"} id={"semester"} placeholder={"Semester"} title={"Semester"} size={"s"} value={information.semester} onChange={handleChange}/>
            <InputField type={"checkbox"} id={"hasCar"} title={"Har de bil?"} size={"s"} value={information.hasCar} onChange={handleChange}/>
            <InputField type={"number"} id={"transportRange"} placeholder={"Transportvillighed"} title={"Transportvillighed"} size={"s"} value={information.transportRange} onChange={handleChange}/>
        </form>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} type="submit" onClick={handleSubmit}/>
    </div>
}

export default StandardInfoForm;

