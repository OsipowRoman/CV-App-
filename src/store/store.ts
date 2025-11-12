import { create } from "zustand";

interface Personal {
    firstName: string,
    surname: string,
    patronymic: string,

}

interface Education {
    id: number,
    institution: string,
    startDate: number,
    endDate: number,
    description: string,
}

interface Experience {
    id: string,
    company: string,

}

interface Resume {
    personal: Personal,
    education: Education[],
    experience: Experience[],
    skills: [],
    addExperience: () => void,
}

export const resumeStore = create<Resume>((set) => ({
    personal: {
        firstName: "",
        surname: "",
        patronymic: "",
    },
    education: [],
    experience: [],
    skills: [],
    addExperience: () => set((state) => ({
        experience: [
            ...state.experience, 
            {
                id: Date.now.toString(),
                company: "",
            }
        ]
    }))

}))

