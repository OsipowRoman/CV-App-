import { Typography } from 'antd'

interface Iprops {
  titleText: string
  value: string
}

const CvSiderText = ({ titleText, value }: Iprops) => {
  return (
    value && (
      <>
        <Typography.Title style={{ marginBottom: '0px' }} level={5}>
          <strong>{titleText}</strong>
        </Typography.Title>
        <Typography.Paragraph>{value}</Typography.Paragraph>
      </>
    )
  )
}

export default CvSiderText
