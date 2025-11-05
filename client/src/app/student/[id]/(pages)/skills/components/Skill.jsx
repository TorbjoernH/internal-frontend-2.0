import InputField from "@/app/(global)/components/InputField";

const Levels = [
    "1", "2", "3", "4", "5"
];


const Skill = ({title, level, selected}) => {
    return <div className="flex gap-[5]">
        <p className="bg-offwhite-primary rounded-sm p-1rem  w-2xl flex items-center justify-center h-3rem">{title}</p>
        {selected? 
        <>
            <p className="flex items-center justify-center w-4rem h-3rem text-h5size bg-offblack-secondary text-white rounded-sm ">{level}</p>
            <button className="bg-red w-3rem h-3rem rounded-sm text-h1size font-bold flex items-center justify-center hover:cursor-pointer hover:border-4">-</button>
        </> 
        :
        <>
            <select className="flex items-center justify-center w-4rem h-3rem text-h5size bg-offblack-secondary rounded-sm text-white text-center">
                <option >1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </select> 
            <button className="bg-green-tertiary w-3rem h-3rem rounded-sm text-h1size font-bold flex items-center justify-center hover:cursor-pointer hover:border-4">+</button>
        </>
        }
    </div>
}

export default Skill;