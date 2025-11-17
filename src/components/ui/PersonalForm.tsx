import type { FormProps } from 'antd';
import { Card, Form, Input, Select } from 'antd';
import TextArea from 'antd/es/input/TextArea';

type FieldType = {
    firstName?: string,
    surname?: string,
    patronymic?: string,
    phoneNumber: number,
    age?: number,
    adress?: string,
    gender?: "Мужской" | "Женский" | null,
    description?: string
};

const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
  console.log('Success:', values);
};

const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

const PersonalForm: React.FC = () => (
    <Card
        type='inner'
        title= 'Личные данные'
        style={{width: "100%"}}
    >
        <Form
            name="personal"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 16 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <Form.Item<FieldType>
            name="firstName"
            rules={[{ required: true, message: 'Пожалуйста введите имя' }]}
            >
            <Input placeholder='Имя'/>
            </Form.Item>

            <Form.Item<FieldType>
            name="surname"
            rules={[{ required: true, message: 'Пожалуйста введите фамилию' }]}
            >
            <Input placeholder='Фамилия' />
            </Form.Item>

            <Form.Item<FieldType>
            name="patronymic"
            rules={[{ required: true, message: 'Пожалуйста введите отчество!' }]}
            >
            <Input placeholder='Отчество' />
            </Form.Item>

            <Form.Item<FieldType>
                name="phoneNumber"
                rules={[
                    {
                        type: "number",
                        message: 'Некорректный номер'
                    }
                ]}
                >
            <Input placeholder='Номер телефона' />
            </Form.Item>

            <Form.Item<FieldType>
                name="adress"
                >
                <Input placeholder='Адрес'/>
            </Form.Item>

            <Form.Item<FieldType>
            name="age"
            rules={[{ required: true, message: 'Пожалуйста введите возраст' }]}
            >
            <Input placeholder='Возраст' />
            </Form.Item>
            
            <Form.Item name="gender"  rules={[{ required: true }]}>
                <Select
                allowClear
                placeholder="Пожалуйста выберите пол"
                options={[
                    { label: 'Мужской', value: 'male' },
                    { label: 'Женский', value: 'female' },
                ]}
                />
            </Form.Item>

            <Form.Item<FieldType>
                name="description"
                >
                <TextArea placeholder='Коротко о себе'/>
            </Form.Item>
            
        </Form>
    </Card>
);

export default PersonalForm;