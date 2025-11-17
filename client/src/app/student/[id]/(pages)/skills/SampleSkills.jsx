import { SkillCategories } from "./SkillCategories";
import { DanishSkillCategoryTitles } from "./SkillCategories";

class Skill {
    constructor(title, level, tags) {
        this.title = title;
        this.level = level;
        this.tags = tags;
    }
}

export const SampleSkills = [];

SkillCategories.forEach(category => {
    let index = SkillCategories.indexOf(category)
    const skills = [];

    for (let i = 1; i <= 5; i++) {
        skills.push(new Skill(DanishSkillCategoryTitles[index] + " " + i, 3, [category]))
    }

    SampleSkills.push(...skills);
})



