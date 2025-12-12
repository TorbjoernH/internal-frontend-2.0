import Skill from "./Skill"

const SkillList = ({skills, selected, onChange}) => {
    return <div className="grid grid-cols-2 gap-1rem h-1.5rem pt-1.5rem">
                    {skills.map((skill) => 
                        <Skill 
                            key={skill.title} 
                            title={skill.title} 
                            level={skill.level} 
                            selected={selected} 
                            onChange={onChange}/>
                    )}
                </div>
}

export default SkillList