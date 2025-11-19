import { Divider, Flex, Typography } from 'antd'

interface Iprops {
  address: string
  phoneNumber: number | null
  email: string
}

const style: React.CSSProperties = {
  flexDirection: 'column',
  background: '#ddd',
  padding: '30px',
  paddingTop: '0px',
}

const CvSider: React.FC<Iprops> = ({ address, phoneNumber, email }) => {
  return (
    <Flex style={style}>
      <Typography.Title level={4}>Персональные данные</Typography.Title>
      <Divider />

      <section style={{ textAlign: 'left' }}>
        {address && (
          <>
            <Typography.Title level={5}>
              <strong>Адрес</strong>
            </Typography.Title>
            <Typography.Paragraph>{address}</Typography.Paragraph>
          </>
        )}

        {phoneNumber && (
          <>
            <Typography.Title level={5}>
              <strong>Номер телефона</strong>
            </Typography.Title>
            <Typography.Paragraph>{phoneNumber}</Typography.Paragraph>
          </>
        )}

        {email && (
          <>
            <Typography.Title level={5}>
              <strong>Email</strong>
            </Typography.Title>
            <Typography.Paragraph>{email}</Typography.Paragraph>
          </>
        )}
      </section>
    </Flex>
  )
}

export default CvSider
