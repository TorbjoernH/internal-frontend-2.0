"use client"

import { useState } from "react";
import Modal from "./Modal";
import SaveButton from "../(global)/components/SaveButton";
import InputField from "../(global)/components/InputField";
import { createStudent } from "@/lib/api/student";
import { useRouter } from "next/navigation";

export default function HomeControls() {
    const router = useRouter();
    

    const [open, setOpen] = useState(false);
    const [student, setStudent] =  useState({
        generalInfo: {
            firstName: "",
            lastName: "",
            email: "",
            birthday: "",
            gender: null,
            phoneNumber: "",
            note: ""
        },
        address: {
            street: "",
            city: "",
            zip: 0,
            homeCity: "",
            homeCityAddress: "",
            homeCityZip: 0
        },
        transport: {
            hasCar: false,
            transportRange: 0,
        },
        education: {
            id: null,
            nameOfEducation: "",
            semester: 0,
            currentEducation: null
        }
    })

    const genderOptions = [
        { label: "Mand", value: 0 },
        { label: "Kvinde", value: 1 },
        { label: "Andet", value: 2 }
    ];


    const handleChange = (id, value, type) => {
        const [section, key] = id.split(".");

        let parsedValue = value;
        if (type === "number") parsedValue = Number(value);
        if (type === "checkbox") parsedValue = Boolean(value);

        setStudent(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [key]: parsedValue
            }
        }));
    }

    async function handleSubmit() {
        await createStudent(student);
        setOpen(false);
        router.refresh();
    }

    function updateQuery(params) {
        const query = new URLSearchParams(window.location.search);

        Object.entries(params).forEach(([key, value]) => {
            if (!value) {
                query.delete(key);
            } else {
                query.set(key, value);
            }
        });

        router.push(`?${query.toString()}`)
    }

    return (
        <>
            <div className="grid grid-cols-[7fr_1fr] gap-x-0.5rem">
                <input
                    type="search"
                    placeholder="SØG EFTER STUDERENDE"
                    className="bg-white bord"
                    onChange={(e) => updateQuery({ search: e.target.value })}
                />
                
                <button 
                    className="bg-white hover:bg-offwhite-primary hover:cursor-pointer"
                    onClick={() => setOpen(true)}
                >
                    +
                </button>
            </div>
            <div className="">

            <Modal isOpen={open} onClose={() => setOpen(false)} >
                <h2>
                    Opret ny studerende
                </h2>
                <form className="content-grid">
                    <InputField type={"text"} id={"generalInfo.firstName"} placeholder={"Fornavn"} title={"Fornavn"} size={"s"} value={student.generalInfo.firstName} onChange={handleChange}/>
                    <InputField type={"text"} id={"generalInfo.lastName"} placeholder={"Efternavn"} title={"Efternavn"} size={"s"} value={student.generalInfo.lastName} onChange={handleChange}/>

                    <InputField type={"text"} id={"generalInfo.email"} placeholder={"Email"} title={"Email"} size={"s"} value={student.generalInfo.email} onChange={handleChange}/>
                    <InputField type={"text"} id={"generalInfo.phoneNumber"} placeholder={"Telefon"} title={"Telefon"} size={"s"} value={student.generalInfo.phoneNumber} onChange={handleChange}/>

                    <InputField type={"date"} id={"generalInfo.birthday"} placeholder={""} title={"Fødselsdag"} size={"s"} value={student.generalInfo.birthday} onChange={handleChange}/>
                    <InputField type={"select"} id={"generalInfo.gender"} title={"Køn"} size={"s"} options={genderOptions} value={student.generalInfo.gender} onChange={(id, val) => handleChange(id, val, "number")}/>

                    <InputField type={"checkbox"} id={"transport.hasCar"} title={"Har de bil?"} size={"s"} value={student.transport.hasCar} onChange={(id, val) => handleChange(id, val, "checkbox")}/>
                    <InputField type={"number"} id={"transport.transportRange"} placeholder={"Transportvillighed"} title={"Transportvillighed"} size={"s"} value={student.transport.transportRange} onChange={(id, val) => handleChange(id, val, "number")}/>

                    <InputField type={"text"} id={"address.street"} placeholder={"Adresse"} title={"Adresse"} size={"l"} value={student.address.street} onChange={handleChange}/>
                    <InputField type={"text"} id={"address.city"} placeholder={"By"} title={"By"} size={"s"} value={student.address.city} onChange={handleChange}/>
                    <InputField type={"number"} id={"address.zip"} placeholder={"Postnummer"} title={"Postnummer"} size={"s"} value={student.address.zip} onChange={(id, val) => handleChange(id, val, "number")}/>

                    <InputField type={"text"} id={"address.homeCityAddress"} placeholder={"Hjemby Adresse"} title={"Hjemby Adresse"} size={"l"} value={student.address.homeCityAddress} onChange={handleChange}/>
                    <InputField type={"text"} id={"address.homeCity"} placeholder={"Hjemby"} title={"Hjemby"} size={"s"} value={student.address.homeCity} onChange={handleChange}/>
                    <InputField type={"number"} id={"address.homeCityZip"} placeholder={"Hjemby Postnummer"} title={"Hjemby Postnummer"} size={"s"} value={student.address.homeCityZip} onChange={(id, val) => handleChange(id, val, "number")}/>
                    <InputField type={"text"} id={"education.nameOfEducation"} placeholder={"Uddannelses ID"} title={"Uddannelses ID"} size={"s"} value={student.education.nameOfEducation} onChange={handleChange}/>
                    <InputField type={"number"} id={"education.semester"} placeholder={"Semester"} title={"Semester"} size={"s"} value={student.education.semester} onChange={(id, val) => handleChange(id, val, "number")}/>
                </form>
                <SaveButton onClick={handleSubmit}/>
            </Modal>
            </div>
        </>
    )
}