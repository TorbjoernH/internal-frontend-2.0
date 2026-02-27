import { create } from "zustand";
import { persist, createJSONStorage} from "zustand/middleware"

export const useSkillStore = create(
        persist(
            (set, get) => ({
                userId: null,
                activeSkills: [],
                suggestedSkills: [],
                unsaved: false,
                isInitialized: false,

                initialize: (userId, savedSkills) => {
                    
                    if (get().isInitialized) return;

                    set({
                        userId,
                        activeSkills: savedSkills,
                        unsaved: false,
                        isInitialized: true,
                    });
                },

                addSkill: (skill) => {
                    const active = get().activeSkills;

                    if (active.some((s) => s.title === skill.title)) return;
                    
                    set((state) => ({
                        activeSkills: [...state.activeSkills, skill],
                        unsaved: true,
                    }));
                },
                
                
                removeSkill: (title) => {
                    set((state) => ({
                        activeSkills: state.activeSkills.filter((s) => s.title !== title),
                        unsaved: true,
                    }));
                },

                saveSkills: () => {
                    set({
                        unsaved: false
                    })
                },
                

                setUnsaved: (value) => set({ unsaved: value}),
            }),
            {
                name: `skill-session`,
                storage: createJSONStorage(() => sessionStorage),

                partialize: (state) => ({
                    [`user-${state.userId}`]: {
                        activeSkills: state.activeSkills,
                        suggestedSkills: state.suggestedSkills,
                    },
                }),
            }
        )
    );
