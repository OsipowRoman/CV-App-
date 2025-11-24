import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Card, DatePicker, Form, Input, Space } from 'antd'
import { useForm } from 'antd/es/form/Form'
import type { Dayjs } from 'dayjs'
import { useResumeStore } from '../../store/store'
import { useEffect } from 'react'
import dayjs from 'dayjs'

type FieldType = {
  id: string
  position: string
  company: string
  cityName: string
  startDate: Dayjs
  endDate: Dayjs
}

type ExperienceData = {
  Experience: FieldType[]
}

const ExperienceForm: React.FC = () => {
  const [form] = useForm<ExperienceData>()
  const { experience, addExperience, updateExperience, removeExperience } =
    useResumeStore()

  useEffect(() => {
    form.setFieldsValue({
      Experience:
        experience.map((exp) => ({
          ...exp,
          startDate: exp.startDate ? dayjs().year(exp.startDate) : dayjs(),
          endDate: exp.endDate ? dayjs().year(exp.endDate) : dayjs(),
        })) || [],
    })
  }, [experience, form])

  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      const experienceData = values.Experience.map((exp) => {
        return {
          ...exp,
          startDate: exp.startDate.year(),
          endDate: exp.endDate.year(),
          id: exp.id || `exp-${Date.now()}`,
        }
      })

      experienceData.forEach((expData) => {
        const existing = experience.find((e) => e.id === expData.id)
        existing
          ? updateExperience(expData.id, expData)
          : addExperience(expData)
      })

      experience.forEach((exp) => {
        if (!experienceData.find((e) => e.id === exp.id)) {
          removeExperience(exp.id)
        }
      })
    } catch (error) {
      console.log(error)
    }

    console.log(experience)
  }

  return (
    <Card
      type="inner"
      title="Опыт"
      extra={
        <Button type="primary" onClick={handleSave}>
          Сохранить
        </Button>
      }
    >
      <Form name="dynamic_form_nest_item" autoComplete="off" form={form}>
        <Form.List name="Experience">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Space
                  key={key}
                  style={{ display: 'flex', marginBottom: 8 }}
                  align="baseline"
                >
                  <Form.Item
                    {...restField}
                    name={[name, 'position']}
                    rules={[
                      {
                        required: true,
                        message: 'Напишите должность',
                      },
                    ]}
                  >
                    <Input placeholder="Должность на работе" />
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, 'company']}
                    rules={[
                      {
                        required: true,
                        message: 'Напишите название компании',
                      },
                    ]}
                  >
                    <Input placeholder="Название компании" />
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, 'cityName']}
                    rules={[
                      {
                        required: true,
                        message: 'Напишите название города',
                      },
                    ]}
                  >
                    <Input placeholder="Город" />
                  </Form.Item>

                  <Form.Item
                    {...restField}
                    name={[name, 'startDate']}
                    rules={[
                      {
                        required: true,
                        message: 'Missing first ',
                      },
                    ]}
                  >
                    <DatePicker
                      picker="year"
                      mode="year"
                      placeholder="Дата начала"
                    />
                  </Form.Item>
                  <Form.Item
                    {...restField}
                    name={[name, 'endDate']}
                    rules={[
                      {
                        required: true,
                        message: 'Missing first ',
                      },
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
                      disabledDate={(current) =>
                        current && current > dayjs().endOf('year')
                      }
                      placeholder="Дата окончания"
                    />
                  </Form.Item>

                  <MinusCircleOutlined onClick={() => remove(name)} />
                </Space>
              ))}
              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                >
                  Добавить поле
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
        <Button type="primary" htmlType="submit">
          Подтвердить
        </Button>
      </Form>
    </Card>
  )
}

export default ExperienceForm
