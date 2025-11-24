import { Divider, Flex, Image, Typography } from 'antd'
import CvSiderText from './CvSiderText'
import { endingsYears } from '../../utils/endingYear'
import { useEffect, useState } from 'react'

interface Iprops {
  photo: string | File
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
  padding: '20px',
  paddingBottom: '0px',
  paddingTop: '0px',
  textAlign: 'left',
}

const CvSider: React.FC<Iprops> = (props) => {
  const [image, setImage] = useState<string>('')

  useEffect(() => {
    let objectUrl = ''

    if (props.photo instanceof File) {
      objectUrl = URL.createObjectURL(props.photo)
      setImage(objectUrl)
    } else {
      setImage(props.photo)
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [props.photo])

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
      value:
        props.age === null
          ? ''
          : props.age?.toString() + ' ' + endingsYears(props.age || 0),
    },
    { key: 'gender', label: 'Пол', value: props.gender || '' },
  ]

  return (
    <Flex style={style}>
      {image && (
        <div style={{ marginBottom: 20, textAlign: 'center' }}>
          <Image
            src={image}
            alt="Фото пользователя"
            style={{
              width: 150,
              height: 150,
              objectFit: 'cover',
              margin: '0 auto',
              marginTop: '20px',
            }}
          />
        </div>
      )}
      <Typography.Title style={{ marginTop: '0px' }} level={4}>
        Персональные данные
      </Typography.Title>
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
