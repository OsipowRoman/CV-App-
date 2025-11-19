import { Flex, Typography } from 'antd'
import type React from 'react'

interface Iprops {
  name: string
  surname: string
  patronymic: string
  title: string
}

const style: React.CSSProperties = {
  flexDirection: 'column',
  alignContent: 'center',
}

const CvHeader: React.FC<Iprops> = ({ name, surname, patronymic, title }) => {
  return (
    <Flex style={style}>
      <Typography.Title style={{ margin: 0, color: '#eee' }}>
        {[surname, name, patronymic].join(' ')}
      </Typography.Title>
      <Typography.Title style={{ margin: 0, color: '#eee' }} level={3}>
        {title}
      </Typography.Title>
    </Flex>
  )
}

export default CvHeader
