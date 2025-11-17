import { create } from "zustand";

interface Personal {
    firstName: string,
    surname: string,
    patronymic: string,
    phoneNumber: number | null,
    age: number,
    gender: "Мужской" | "Женский" | null,
    description: string
}

interface Education {
    id: number,
    institution: string,
    studyPlace: string,
    faculty: string,
    startDate: number,
    endDate: number,
    description: string,
}

interface Experience {
    id: string,
    position: string,
    company: string,
    cityName: string,
    startDate: number | null,
    endDate: number | null,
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
        phoneNumber: null,
        age: 0,
        gender: null,
        description: '',
    },
    education: [],
    experience: [],
    skills: [],
    addExperience: () => set((state) => ({
        experience: [
            ...state.experience, 
            {
                id: Date.now.toString(),
                position: "",
                company: "",
                cityName: "",
                startDate: null,
                endDate: null
            }
        ]
    }))

}))

