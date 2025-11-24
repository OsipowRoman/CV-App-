import { Layout } from 'antd'
import { useResumeStore } from '../../store/store'
import CvHeader from '../ui/CvHeader'
import CvSider from '../ui/CvSider'
import CvContent from '../ui/CvContent'

const { Header, Sider, Content } = Layout

const layoutStyle = {
  width: '793px',
  minHeight: '1122px',
  background: 'white',
}

const headerStyle: React.CSSProperties = {
  color: 'white',
  background: '#143e72',
  height: 130,
  paddingInline: 10,
  lineHeight: '64px',
  textAlign: 'left',
  alignContent: 'center',
}

const contentStyle: React.CSSProperties = {
  textAlign: 'center',
  minHeight: 120,
  lineHeight: '120px',
  background: '#eee',
}

const siderStyle: React.CSSProperties = {
  textAlign: 'center',
  lineHeight: '120px',
  background: '#ddd',
  backgroundColor: '#1677ff',
}

export function CvPreview() {
  const { personal, education, experience } = useResumeStore()

  return (
    <Layout style={layoutStyle}>
      <Header style={headerStyle}>
        <CvHeader
          name={personal.firstName}
          surname={personal.surname}
          patronymic={personal.patronymic}
          title={personal.title}
        />
      </Header>
      <Layout>
        <Sider style={siderStyle}>
          <CvSider
            photo={personal.photo}
            address={personal.address}
            phoneNumber={personal.phoneNumber}
            email={personal.email}
            age={personal.age}
            gender={personal.gender}
          />
        </Sider>
        <Content style={contentStyle}>
          <CvContent
            description={personal.description}
            education={education}
            experience={experience}
          />
        </Content>
      </Layout>
    </Layout>
  )
}
