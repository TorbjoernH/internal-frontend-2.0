import Skill from "./Skill"

const SkillList = ({skills, selected}) => {
    return <div className="grid grid-cols-2 gap-1rem min-h-1.5rem m-[10px]">
                    {skills.map((skill) => 
                        <Skill 
                            key={skill.label}
                            skillId={skill.id}
                            label={skill.label} 
                            rating={skill.rating} 
                            selected={selected} 
                            tags={skill.tags}
                        />
                    )}
                </div>
}

export default SkillList