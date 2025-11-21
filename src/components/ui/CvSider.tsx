import { Divider, Flex, Typography } from 'antd'
import CvSiderText from './CvSiderText'
import { endingsYears } from '../../utils/endingYear'

interface Iprops {
  address: string
  phoneNumber: number | null
  email: string
  age: number | null
  gender: 'Мужской' | 'Женский' | null
}

const style: React.CSSProperties = {
  height: '100%',
  flexDirection: 'column',
  background: '#ddd',
  padding: '30px',
  paddingTop: '0px',
  textAlign: 'left',
}

const CvSider: React.FC<Iprops> = (props) => {
  const fields: {
    key: keyof Iprops
    label: string
    value: string
  }[] = [
    { key: 'address', label: 'Адрес', value: props.address },
    {
      key: 'phoneNumber',
      label: 'Телефон',
      value: props.phoneNumber?.toString() || '',
    },
    { key: 'email', label: 'Email', value: props.email },
    {
      key: 'age',
      label: 'Возраст',
      value: props.age?.toString() + ' ' + endingsYears(props.age || 0) || '',
    },
    { key: 'gender', label: 'Пол', value: props.gender || '' },
  ]

  return (
    <Flex style={style}>
      <Typography.Title level={4}>Персональные данные</Typography.Title>
      <Divider style={{ margin: 0 }} />

      <section style={{ textAlign: 'left' }}>
        {fields.map((fields) => {
          return (
            <CvSiderText
              key={fields.key}
              titleText={fields.label}
              value={fields.value}
            />
          )
        })}
      </section>
    </Flex>
  )
}

export default CvSider
