import { create } from 'zustand'
import photo from '../assets/i.webp'

interface Personal {
  photo: string | File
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
  addEducation: (data: Education) => void
  updateEducation: (id: string, data: Partial<Education>) => void
  removeEducation: (id: string) => void
  addExperience: (data: Experience) => void
  updateExperience: (id: string, data: Partial<Experience>) => void
  removeExperience: (id: string) => void
  addPreviewData: () => void
}

const initialValues: ResumeState = {
  personal: {
    photo: '',
    firstName: '',
    surname: '',
    patronymic: '',
    title: '',
    phoneNumber: null,
    email: '',
    age: null,
    address: '',
    gender: null,
    description: '',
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
  addEducation: (data) =>
    set((state) => ({
      education: [...state.education, data],
    })),
  updateEducation: (id, data) =>
    set((state) => ({
      education: state.education.map((edu) =>
        edu.id === id ? { ...edu, ...data } : edu,
      ),
    })),
  removeEducation: (id) =>
    set((state) => ({
      education: state.education.filter((edu) => edu.id !== id),
    })),

  addExperience: (data) =>
    set((state) => ({
      experience: [...state.experience, data],
    })),
  updateExperience: (id, data) =>
    set((state) => ({
      experience: state.experience.map((edu) =>
        edu.id === id ? { ...edu, ...data } : edu,
      ),
    })),
  removeExperience: (id) =>
    set((state) => ({
      education: state.education.filter((edu) => edu.id !== id),
    })),
  addPreviewData: () => {
    set(() => ({
      personal: {
        photo: photo,
        firstName: 'Иван',
        surname: 'Иванов',
        patronymic: 'Иванович',
        title: 'Какой то человек',
        phoneNumber: 89933453456,
        email: 'testemail',
        age: 18,
        address: 'Пушкина дом колотушкина',
        gender: 'Мужской',
        description:
          'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda ea aspernatur ut esse ipsam quaerat beatae, mollitia eos, ducimus molestias fugit aperiam maxime amet natus! Excepturi, expedita quasi architecto fugiat facilis vel iste et, dignissimos ab laboriosam blanditiis! Nostrum voluptatibus maxime perferendis reprehenderit distinctio suscipit quae nulla culpa ipsam quos.',
      },
      education: [
        {
          id: 'edu-1',
          institution: 'МГУ им. Ломоносова',
          studyPlace: 'Бакалавриат',
          faculty: 'Факультет вычислительной математики и кибернетики',
          startDate: 2015,
          endDate: 2019,
        },
        {
          id: 'edu-2',
          institution: 'Яндекс.Практикум',
          studyPlace: 'Веб-разработчик',
          faculty: 'Программа профессиональной переподготовки',
          startDate: 2022,
          endDate: 2023,
        },
      ],
      experience: [
        {
          id: 'exp-1',
          position: 'Frontend-разработчик',
          company: 'ООО "Технологии будущего"',
          cityName: 'Москва',
          startDate: 2019,
          endDate: 2021,
        },
        {
          id: 'exp-2',
          position: 'Senior React Developer',
          company: 'Альфа-Банк',
          cityName: 'Санкт-Петербург',
          startDate: 2021,
          endDate: 2023,
        },
        {
          id: 'exp-3',
          position: 'Team Lead',
          company: 'VK',
          cityName: 'Казань',
          startDate: 2023,
          endDate: 2025,
        },
      ],
    }))
  },
}))
