import { useEffect } from 'react'
import { Form, Button, Card, Space, DatePicker, Input } from 'antd'
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'
import { useResumeStore } from '../../store/store'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'

type FieldType = {
  id: string
  institution: string
  studyPlace: string
  faculty: string
  startDate: Dayjs
  endDate: Dayjs
}

type EducationFormValues = {
  Education: FieldType[]
}

const EducationForm: React.FC = () => {
  const [form] = Form.useForm<EducationFormValues>()
  const { education, addEducation, updateEducation, removeEducation } =
    useResumeStore()

  useEffect(() => {
    form.setFieldsValue({
      Education: education.map((edu) => ({
        ...edu,
        startDate: dayjs().year(edu.startDate),
        endDate: dayjs().year(edu.endDate),
      })),
    })
  }, [education, form])

  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      const educationData = values.Education.map((edu) => ({
        ...edu,
        startDate: edu.startDate.year(),
        endDate: edu.endDate.year(),
        id: edu.id || `edu-${Date.now()}`,
      }))

      educationData.forEach((newEdu) => {
        const existing = education.find((e) => e.id === newEdu.id)
        existing ? updateEducation(newEdu.id, newEdu) : addEducation(newEdu)
      })

      education.forEach((edu) => {
        if (!educationData.find((e) => e.id === edu.id)) {
          removeEducation(edu.id)
        }
      })
    } catch (error) {
      console.error('Validation failed:', error)
    }
  }

  return (
    <Card
      type="inner"
      title="Образование"
      extra={
        <Button type="primary" onClick={handleSave}>
          Сохранить
        </Button>
      }
    >
      <Form form={form} autoComplete="off" initialValues={{ education }}>
        <Form.List name="Education">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Space
                  key={key}
                  align="baseline"
                  style={{ display: 'flex', marginBottom: 8 }}
                >
                  <Form.Item
                    {...restField}
                    name={[name, 'institution']}
                    rules={[
                      {
                        required: true,
                        message: 'Введите название учреждения',
                      },
                    ]}
                  >
                    <Input placeholder="Название учреждения" />
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, 'studyPlace']}
                    rules={[{ required: true, message: 'Укажите город' }]}
                  >
                    <Input placeholder="Город учреждения" />
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, 'faculty']}
                    rules={[
                      { required: true, message: 'Укажите специальность' },
                    ]}
                  >
                    <Input placeholder="Название специальности" />
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, 'startDate']}
                    rules={[
                      { required: true, message: 'Выберите дату начала' },
                    ]}
                  >
                    <DatePicker
                      picker="year"
                      placeholder="Начало"
                      disabledDate={(current) =>
                        current && current > dayjs().endOf('year')
                      }
                    />
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, 'endDate']}
                    rules={[
                      { required: true, message: 'Выберите дату окончания' },
                      ({ getFieldValue }) => ({
                        validator(_, value: Dayjs) {
                          const startDate = getFieldValue([
                            'Education',
                            name,
                            'startDate',
                          ])
                          if (
                            !value ||
                            !startDate ||
                            value.year() >= startDate.year()
                          ) {
                            return Promise.resolve()
                          }
                          return Promise.reject(
                            'Дата окончания не может быть раньше начала!',
                          )
                        },
                      }),
                    ]}
                  >
                    <DatePicker
                      picker="year"
                      placeholder="Окончание"
                      disabledDate={(current) =>
                        current && current > dayjs().endOf('year')
                      }
                    />
                  </Form.Item>

                  <MinusCircleOutlined
                    onClick={() => {
                      const id = form.getFieldValue(['Education', name, 'id'])
                      if (id) {
                        removeEducation(id)
                      }
                      remove(name)
                    }}
                  />
                </Space>
              ))}

              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                >
                  Добавить образование
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form>
    </Card>
  )
}

export default EducationForm
