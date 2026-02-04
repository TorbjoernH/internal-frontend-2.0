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

SkillCategories.forEach((category, index) => {
    for (let i = 1; i <= 5; i++) {
        SampleSkills.push({
            title: `${DanishSkillCategoryTitles[index]} ${i}`,
            level: 3,
            tags: [category],
        });
    }

});



