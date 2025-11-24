import { useRef } from 'react'
import { Layout, Typography } from 'antd'
import BuilderForm from '../builder/BuilderForm'
import FloatButtons from '../ui/FloatButtons'
import { CvPreview } from '../CvPreview/CvPreview'
import { useReactToPrint } from 'react-to-print'

const { Content } = Layout

const contentStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '60px',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
  minHeight: '100dvh',
  lineHeight: '120px',
  color: '#fff',
  backgroundColor: 'grey',
  paddingTop: '30px',
  paddingBottom: '40px',
}

const layoutStyle: React.CSSProperties = {
  width: '100dvw',
}

const headerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: 'auto',
}

export function AppLayout() {
  const contentRef = useRef<HTMLDivElement>(null)
  const reactToPrintFn = useReactToPrint({ contentRef })
  return (
    <Layout style={layoutStyle}>
      <Layout.Header style={headerStyle}>
        <Typography.Title style={{ color: 'whitesmoke' }}>
          CV-APP
        </Typography.Title>
      </Layout.Header>
      <Content style={contentStyle}>
        <FloatButtons reactToPrintFn={reactToPrintFn} />
        <BuilderForm />
        <div ref={contentRef}>
          <CvPreview />
        </div>
      </Content>
    </Layout>
  )
}
