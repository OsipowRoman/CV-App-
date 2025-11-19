import { create } from 'zustand'

interface Personal {
  firstName: string
  surname: string
  patronymic: string
  title: string
  phoneNumber: number | null
  email: string
  age: number | null
  address: string
  gender: 'Мужской' | 'Женский' | null
  description: string
}

interface Education {
  id: string
  institution: string
  studyPlace: string
  faculty: string
  startDate: number
  endDate: number
  description: string
}

interface Experience {
  id: string
  position: string
  company: string
  cityName: string
  startDate: number | null
  endDate: number | null
}

interface ResumeState {
  personal: Personal
  education: Education[]
  experience: Experience[]
}

interface ResumeActions {
  updatePersonal: (data: Partial<Personal>) => void
}

const initialValues: ResumeState = {
  personal: {
    firstName: 'Роман',
    surname: 'Осипов',
    patronymic: 'Владимирович',
    title: 'Какой то человек',
    phoneNumber: 89933453456,
    email: 'testemail',
    age: 18,
    address: 'Пушкина дом колотушкина',
    gender: 'Мужской',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda ea aspernatur ut esse ipsam quaerat beatae, mollitia eos, ducimus molestias fugit aperiam maxime amet natus! Excepturi, expedita quasi architecto fugiat facilis vel iste et, dignissimos ab laboriosam blanditiis! Nostrum voluptatibus maxime perferendis reprehenderit distinctio suscipit quae nulla culpa ipsam quos.',
  },
  education: [],
  experience: [],
}


export const useResumeStore = create<ResumeState & ResumeActions>()((set) => ({
  ...initialValues,
  updatePersonal: (data) =>
    set((state) => ({
      personal: {
        ...state.personal,
        ...data,
      },
    })),
}))
