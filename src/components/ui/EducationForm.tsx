import type { FormProps } from 'antd'
import { Button, Card, DatePicker, Form, Input, Space } from 'antd'
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'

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

const EducationForm: React.FC = () => (
  <Card type="inner" title="Образование">
    <Form name="education" onFinish={onFinish} autoComplete="off">
      <Form.List name="Education">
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
                  name={[name, 'institution']}
                  rules={[
                    {
                      required: true,
                      message: 'Missing first name',
                    },
                  ]}
                >
                  <Input placeholder="Название учреждения" />
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, 'studyPlace']}
                  rules={[
                    {
                      required: true,
                      message: 'Missing first ',
                    },
                  ]}
                >
                  <Input placeholder="Город учреждения" />
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, 'faculty']}
                  rules={[
                    {
                      required: true,
                      message: 'Missing first ',
                    },
                  ]}
                >
                  <Input placeholder="Название курса" />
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

export default EducationForm
