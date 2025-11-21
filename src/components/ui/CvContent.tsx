import {
  Descriptions,
  Divider,
  Flex,
  Typography,
  type DescriptionsProps,
} from 'antd'

interface EducationItem {
  id: string
  institution: string
  studyPlace: string
  faculty: string
  startDate: number
  endDate: number
}

interface ExperienceItem {
  id: string
  position: string
  company: string
  cityName: string
  startDate: number | null
  endDate: number | null
}

interface Iprops {
  description: string
  education: EducationItem[]
  experience: ExperienceItem[]
}
const CvContent: React.FC<Iprops> = ({
  description,
  education,
  experience,
}) => {
  const educationItems: DescriptionsProps['items'] = education.map((edu) => ({
    key: edu.id,
    label: edu.institution,
    children: (
      <div
        style={{
          textAlign: 'left',
          background: '#EEEEEE',
          marginLeft: 'auto',
          width: '400px',
        }}
      >
        <div>
          <strong>Степень/Программа:</strong> {edu.studyPlace}
        </div>
        <div>
          <strong>Факультет:</strong> {edu.faculty}
        </div>
        <div>
          <strong>Период обучения:</strong> {edu.startDate}–{edu.endDate}
        </div>
      </div>
    ),
  }))

  const experienceItems: DescriptionsProps['items'] = experience.map((exp) => ({
    key: exp.id,
    label: exp.position,
    children: (
      <div
        style={{
          textAlign: 'left',
          background: '#EEEEEE',
          marginLeft: 'auto',
          width: '400px',
        }}
      >
        <div>
          <strong>Название компании:</strong> {exp.company}
        </div>
        <div>
          <strong>Город:</strong> {exp.cityName}
        </div>
        <div>
          <strong>Период:</strong> {exp.startDate}–{exp.endDate}
        </div>
      </div>
    ),
  }))

  return (
    <Flex vertical style={{ padding: 16 }}>
      {description && (
        <>
          <Typography.Title style={{ marginTop: '0px' }} level={3}>
            Описание
          </Typography.Title>
          <Typography.Paragraph>{description}</Typography.Paragraph>
          <Divider style={{ marginTop: '0px' }} />
        </>
      )}

      {education.length > 0 && (
        <>
          <Typography.Title style={{ marginTop: '0px' }} level={3}>
            Образование
          </Typography.Title>
          <Descriptions column={1} items={educationItems} />
        </>
      )}

      {experience.length > 0 && (
        <>
          <Typography.Title style={{ marginTop: '40px' }} level={3}>
            Опыт
          </Typography.Title>
          <Descriptions column={1} items={experienceItems} />
        </>
      )}
    </Flex>
  )
}

export default CvContent
