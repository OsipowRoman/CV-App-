import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'
import type { FormProps } from 'antd'
import { Button, Card, DatePicker, Form, Input, Space } from 'antd'

type FieldType = {
  username?: string
  password?: string
  remember?: string
}

const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
  console.log('Success:', values)
}

const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
  console.log('Failed:', errorInfo)
}

const ExperienceForm: React.FC = () => (
  <Card type="inner" title="Опыт">
    <Form name="dynamic_form_nest_item" onFinish={onFinish} autoComplete="off">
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
                  <DatePicker placeholder="Дата начала" />
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, 'endDate']}
                  rules={[
                    {
                      required: true,
                      message: 'Missing first ',
                    },
                  ]}
                >
                  <DatePicker placeholder="Дата окончания" />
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
                Add field
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>
    </Form>
  </Card>
)

export default ExperienceForm
