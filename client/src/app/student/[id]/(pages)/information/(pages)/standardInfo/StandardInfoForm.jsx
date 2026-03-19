"use client"

import InputField from "@/app/(global)/components/InputField";
import StudentNavigationBar from "@/app/(global)/components/StudentNavigationBar";
import { useInfoStore } from "@/app/(global)/store/useInfoStore";
import { fetchStudent } from "@/lib/api/student";
import { useStudentStore } from "@/app/(global)/store/useStudentStore";
import { fetchInformation } from "@/lib/api/information";

const StandardInfoForm = ({sideMenuItems}) => {
    const information = useInfoStore(state => state.information);
    const updateInfo = useInfoStore(state => state.updateInfo);
    const saveInfo = useInfoStore(state => state.saveInfo);
    const saved = !useInfoStore(state => state.unsaved);
    const studentId = useStudentStore(state => state.studentId);

    async function testGet() {
        const testId = "019d0602-cce8-73fd-9d14-accbf8624752";
        try {
            const response = await fetchInformation(testId);

            console.log(response);
        } catch (err) {
            console.error(err);
        }

    }
    
    const handleChange = (compositeId, value, type = "text") => {
        console.log(compositeId);
        const [section, key] = compositeId.split('.');

        let parsedValue = value;
        if (type === "number") parsedValue = Number(value);
        else if (type === "checkbox") parsedValue = Boolean(value);
        

        updateInfo(section, key, parsedValue);
    }

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        saveInfo(studentId);
    }

    const genderOptions = [
        { label: "Mand", value: 0 },
        { label: "Kvinde", value: 1 },
        { label: "Andet", value: 2 }
    ];

    return <div className="fullbleed">
        <button className="hover:cursor-pointer hover:border-2" onClick={testGet}>TEST GET</button>
        <form className="content-grid">
            <InputField type={"text"} id={"generalInfo.firstName"} placeholder={"Fornavn"} title={"Fornavn"} size={"s"} value={information.generalInfo.firstName} onChange={handleChange}/>
            <InputField type={"text"} id={"generalInfo.lastName"} placeholder={"Efternavn"} title={"Efternavn"} size={"s"} value={information.generalInfo.lastName} onChange={handleChange}/>

            <InputField type={"text"} id={"generalInfo.email"} placeholder={"Email"} title={"Email"} size={"s"} value={information.generalInfo.email} onChange={handleChange}/>
            <InputField type={"text"} id={"generalInfo.phoneNumber"} placeholder={"Telefon"} title={"Telefon"} size={"s"} value={information.generalInfo.phoneNumber} onChange={handleChange}/>

            <InputField type={"date"} id={"generalInfo.birthday"} placeholder={""} title={"Fødselsdag"} size={"s"} value={information.generalInfo.birthday} onChange={handleChange}/>
            <InputField type={"select"} id={"generalInfo.gender"} title={"Køn"} size={"s"} options={genderOptions} value={information.generalInfo.gender} onChange={(id, val) => handleChange(id, val, "number")}/>

            <InputField type={"checkbox"} id={"transport.hasCar"} title={"Har de bil?"} size={"s"} value={information.transport.hasCar} onChange={(id, val) => handleChange(id, val, "checkbox")}/>
            <InputField type={"number"} id={"transport.transportRange"} placeholder={"Transportvillighed"} title={"Transportvillighed"} size={"s"} value={information.transport.transportRange} onChange={(id, val) => handleChange(id, val, "number")}/>

            <InputField type={"text"} id={"address.street"} placeholder={"Adresse"} title={"Adresse"} size={"l"} value={information.address.street} onChange={handleChange}/>
            <InputField type={"text"} id={"address.city"} placeholder={"By"} title={"By"} size={"s"} value={information.address.city} onChange={handleChange}/>
            <InputField type={"number"} id={"address.zip"} placeholder={"Postnummer"} title={"Postnummer"} size={"s"} value={information.address.zip} onChange={(id, val) => handleChange(id, val, "number")}/>

            <InputField type={"text"} id={"address.homeCityAddress"} placeholder={"Hjemby Adresse"} title={"Hjemby Adresse"} size={"l"} value={information.address.homeCityAddress} onChange={handleChange}/>
            <InputField type={"text"} id={"address.homeCity"} placeholder={"Hjemby"} title={"Hjemby"} size={"s"} value={information.address.homeCity} onChange={handleChange}/>
            <InputField type={"number"} id={"address.homeCityZip"} placeholder={"Hjemby Postnummer"} title={"Hjemby Postnummer"} size={"s"} value={information.address.homeCityZip} onChange={(id, val) => handleChange(id, val, "number")}/>
            <InputField type={"text"} id={"education.nameOfEducation"} placeholder={"Uddannelses ID"} title={"Uddannelses ID"} size={"s"} value={information.education.nameOfEducation} onChange={handleChange}/>
            <InputField type={"number"} id={"education.semester"} placeholder={"Semester"} title={"Semester"} size={"s"} value={information.education.semester} onChange={(id, val) => handleChange(id, val, "number")}/>

            
        </form>
      <StudentNavigationBar categories={sideMenuItems} sidebar={true} saved={saved} type="submit" onClick={handleSubmit}/>
    </div>
}

export default StandardInfoForm;
