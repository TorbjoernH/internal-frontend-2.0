"use client"

import InputField from "@/app/(global)/components/InputField";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { useEffect, useState } from "react";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";

const StandardInfoForm = ({sideMenuItems}) => {   
    const store = useInfoStore();
    const initialize = useInfoStore(
        state => state.initialize
      );
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        birthday: "",
        gender: "",
        address: "",
        city: "",
        zip: 0,
        homeAddress: "",
        homeCity: "",
        homeZip: 0,
        educationId: "",
        semester: 0,
        hasCar: false,
        transportRange: 0,
    });

    const [saved, setSaved] = useState(true);

    const handleChange = (id, value) => {
        setFormData((prev) => ({...prev, [id]: value}));
        if (saved) setSaved(false);
    }

    const handleSubmit = (e) => {
        if (e) e.preventDefault();

        console.log("Gemt:", formData)

        setSaved(true);
    }

    useEffect(() => {
        initialize(formData);
        console.log("Creating info store");
    }, [])

    return <div className="fullbleed">
        <form className="content-grid">
            <InputField type={"text"} id={"firstName"} placeholder={"Fornavn"} title={"Fornavn"} size={"s"} value={formData.firstName} onChange={handleChange}/>
            <InputField type={"text"} id={"lastName"} placeholder={"Efternavn"} title={"Efternavn"} size={"s"} value={formData.lastName} onChange={handleChange}/>

            <InputField type={"date"} id={"birthday"} placeholder={""} title={"Fødselsdag"} size={"s"} value={formData.birthday} onChange={handleChange}/>
            <InputField type={"select"} id={"gender"} title={"Køn"} size={"s"} options={["Mand", "Kvinde", "Andet"]} value={formData.gender} onChange={handleChange}/>

            <InputField type={"text"} id={"address"} placeholder={"Adresse"} title={"Adresse"} size={"l"} value={formData.address} onChange={handleChange}/>
            <InputField type={"text"} id={"city"} placeholder={"By"} title={"By"} size={"s"} value={formData.city} onChange={handleChange}/>
            <InputField type={"number"} id={"zip"} placeholder={"Postnummer"} title={"Postnummer"} size={"s"} value={formData.zip} onChange={handleChange}/>

            <InputField type={"text"} id={"homeAddress"} placeholder={"Hjemby Adresse"} title={"Hjemby Adresse"} size={"l"} value={formData.homeAddress} onChange={handleChange}/>
            <InputField type={"text"} id={"homeCity"} placeholder={"Hjemby"} title={"Hjemby"} size={"s"} value={formData.homeCity} onChange={handleChange}/>
            <InputField type={"number"} id={"homeZip"} placeholder={"Hjemby Postnummer"} title={"Hjemby Postnummer"} size={"s"} value={formData.homeZip} onChange={handleChange}/>

            <InputField type={"text"} id={"educationId"} placeholder={"Uddannelses ID"} title={"Uddannelses ID"} size={"s"} value={formData.educationId} onChange={handleChange}/>
            <InputField type={"number"} id={"semester"} placeholder={"Semester"} title={"Semester"} size={"s"} value={formData.semester} onChange={handleChange}/>
            <InputField type={"checkbox"} id={"hasCar"} title={"Har de bil?"} size={"s"} value={formData.hasCar} onChange={handleChange}/>
            <InputField type={"number"} id={"transportRange"} placeholder={"Transportvillighed"} title={"Transportvillighed"} size={"s"} value={formData.transportRange} onChange={handleChange}/>
        </form>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} type="submit" onClick={() => handleSubmit()}/>
    </div>
}

export default StandardInfoForm;

