"use client"

import InputField from "@/app/(global)/components/InputField";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { useEffect, useState } from "react";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";

const StandardInfoForm = ({sideMenuItems}) => {   
    const information = useInfoStore(state => state.information);
    const updateInfo = useInfoStore(state => state.updateInfo);
    const saveInfo = useInfoStore(state => state.saveInfo);
    const saved = !useInfoStore(state => state.unsaved);
    
    // const{
    //     information,
    //     updateInfo,
    //     saveInfo,
    //     unsaved,
    // } = useInfoStore(state => ({
    //     information: state.information,
    //     updateInfo: state.updateInfo,
    //     saveInfo: state.saveInfo,

    //     unsaved: state.unsaved,
    // }))
    // const saved = !unsaved;

    // const [formData, setFormData] = useState(information);

    const handleChange = (id, value) => {
        updateInfo({ ...information, [id]: value });
    }

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveInfo();
    }

    return <div className="fullbleed">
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

