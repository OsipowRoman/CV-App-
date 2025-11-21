import type { FormProps } from 'antd'
import { Card, Form, Input, Select } from 'antd'
import TextArea from 'antd/es/input/TextArea'
import { useResumeStore } from '../../store/store'

type FieldType = {
  firstName?: string
  surname?: string
  patronymic?: string
  title: string
  phoneNumber: number
  email: string
  age?: number
  address?: string
  gender?: 'Мужской' | 'Женский' | null
  description?: string
}

const PersonalForm: React.FC = () => {
  const updatePersonal = useResumeStore((state) => state.updatePersonal)

  const onValuesChange: FormProps<FieldType>['onValuesChange'] = (values) => {
    updatePersonal(values)
  }

  return (
    <Card type="inner" title="Личные данные" style={{ width: '100%' }}>
      <Form
        name="personal"
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 16 }}
        initialValues={{ remember: true }}
        onValuesChange={onValuesChange}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          name="firstName"
          rules={[{ required: true, message: 'Пожалуйста введите имя' }]}
        >
          <Input placeholder="Имя" />
        </Form.Item>

        <Form.Item<FieldType>
          name="surname"
          rules={[{ required: true, message: 'Пожалуйста введите фамилию' }]}
        >
          <Input placeholder="Фамилия" />
        </Form.Item>

        <Form.Item<FieldType>
          name="patronymic"
          rules={[{ required: true, message: 'Пожалуйста введите отчество!' }]}
        >
          <Input placeholder="Отчество" />
        </Form.Item>

        <Form.Item<FieldType>
          name="title"
          rules={[{ required: true, message: 'Пожалуйста введите заголовок' }]}
        >
          <Input placeholder="Заголовок" />
        </Form.Item>

        <Form.Item<FieldType>
          name="phoneNumber"
          rules={[
            {
              pattern: /^(\+7|8)?\d{10}$/,
              message: 'Введите корректный номер (10 цифр)',
            },
          ]}
        >
          <Input placeholder="Номер телефона" />
        </Form.Item>

        <Form.Item<FieldType> name="email">
          <Input type="email" placeholder="Email" />
        </Form.Item>

        <Form.Item<FieldType> name="address">
          <Input placeholder="Адрес" />
        </Form.Item>
        <Form.Item<FieldType>
          name="age"
          rules={[
            {
              required: true,
              message: 'Пожалуйста введите возраст',
            },
            () => ({
              validator(_, value) {
                const numValue = Number(value)
                if (isNaN(numValue)) {
                  return Promise.reject(
                    'Неправильно набран возраст, попробуйте цифры',
                  )
                }
                if (numValue < 16 || numValue > 120) {
                  return Promise.reject('Возраст должен быть от 16 до 120')
                }
                return Promise.resolve()
              },
            }),
          ]}
          getValueProps={(value) => ({ value: value || '' })}
        >
          <Input
            type="number"
            placeholder="Возраст"
            onChange={(e) => {
              const val = e.target.value
              return val === '' ? null : Number(val)
            }}
          />
        </Form.Item>

        <Form.Item<FieldType>
          name="gender"
          rules={[{ required: true, message: 'Выберите пол' }]}
        >
          <Select
            allowClear
            placeholder="Выберите пол"
            options={[
              { label: 'Мужской', value: 'Мужской' },
              { label: 'Женский', value: 'Женский' },
            ]}
          />
        </Form.Item>

        <Form.Item<FieldType> name="description">
          <TextArea placeholder="Коротко о себе" />
        </Form.Item>
      </Form>
    </Card>
  )
}

export default PersonalForm
