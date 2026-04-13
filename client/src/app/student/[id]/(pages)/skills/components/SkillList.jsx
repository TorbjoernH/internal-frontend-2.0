import Skill from "./Skill"

const SkillList = ({skills, selected}) => {
    console.log(skills);
    return <div className="grid grid-cols-2 gap-1rem h-1.5rem pt-1.5rem">
                    {skills.map((skill) => 
                        <Skill 
                            key={skill.label}
                            id={skill.id}
                            label={skill.label} 
                            rating={skill.rating} 
                            selected={selected} 
                            tags={skill.tags}
                        />
                    )}
                </div>
}

export default SkillList