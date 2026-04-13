import { create } from "zustand";
import { persist, createJSONStorage} from "zustand/middleware";
import { buildHoursIndex } from "@/app/student/[id]/(pages)/hours/BuildHoursIndex";
import { BuildMonthIndex } from "@/app/student/[id]/(pages)/hours/BuildMonthIndex";
import { extractMonths } from "@/app/student/[id]/(pages)/hours/ExtractMonths";

export const useHoursStore = create(
    persist(
        (set, get) => ({
            hoursIndex: {},
            isInitialized: false,
            unsaved: false,

            initialize: (hours) => {
                if (get().isInitialized) return;
                console.log(hours)
                const months = extractMonths(hours); // TEMP UNTIL API FOR GETTING ALL MONTHS
                const monthIndex = BuildMonthIndex(months);
                const index = buildHoursIndex(hours, monthIndex);

                set({
                    hoursIndex: index,
                    isInitialized: true,
                });
            },
            setunsaved: ((value) => {set({unsaved: value})}),

            setMonthStatus: (year, month, status) => {
                set (state => {
                    const newIndex = structuredClone(state.hoursIndex);

                    newIndex[year][month].status = status;

                    return {
                        hoursIndex: newIndex,
                        unsaved: true,
                    };
                })
            }

            
        }),
        {
            name: `hours`,
            storage: createJSONStorage(() => sessionStorage),

        }
    )
)