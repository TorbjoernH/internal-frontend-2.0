import Skill from "./Skill"

const SkillList = ({category, selected}) => {
    return <div className="grid grid-cols-2 gap-1rem h-1.5rem">
                    {category.map((skill) => 
                        <Skill key={skill.title} title={skill.title} level={skill.level} selected={selected}/>
                    )}
                </div>
}

export default SkillList