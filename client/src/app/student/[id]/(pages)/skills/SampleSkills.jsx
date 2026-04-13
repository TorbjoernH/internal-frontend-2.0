import { SkillCategories } from "./SkillCategories";
import { DanishSkillCategoryTitles } from "./SkillCategories";
import { uuidv7 } from "uuidv7";


class Skill {
    constructor(label, rating, tags) {
        this.id = uuidv7();
        this.label = label;
        this.rating = rating;
        this.tags = tags;
    }
}

export const SampleSkills = [];

SkillCategories.forEach((category, index) => {
    for (let i = 1; i <= 5; i++) {
        SampleSkills.push({
            label: `${DanishSkillCategoryTitles[index]} ${i}`,
            rating: 3,
            tags: [category],
        });
    }

});



