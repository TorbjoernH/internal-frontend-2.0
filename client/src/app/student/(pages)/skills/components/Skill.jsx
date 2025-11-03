import InputField from "@/app/(global)/components/InputField";

const Levels = [
    "1", "2", "3", "4", "5"
];


const Skill = ({title, level, selected}) => {
    return <div className="flex ">
        <p className="bg-offwhite-primary rounded-sm p-1rem h-1.5rem w-2xl flex items-center justify-center">{title}</p>
        {selected? 
        <>
            <p className="flex items-center justify-center w-4rem bg-offblack-secondary text-white rounded-sm ">{level}</p>
            <button className="bg-red w-4rem rounded-sm">-</button>
        </> 
        :
        <>
            <select className="flex items-center justify-center w-4rem bg-offblack-secondary rounded-sm text-white text-center">
                <option >1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </select> 
            <button className="bg-green-tertiary w-4rem rounded-sm">+</button>
        </>
        }
    </div>
}

export default Skill;