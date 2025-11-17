import { Layout, Typography } from 'antd';
import BuilderForm from '../builder/BuilderForm';
import FloatButtons from '../ui/FloatButtons';

const { Content } = Layout;


const contentStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: "center",
  alignItems: "center",
  textAlign: 'center',
  minHeight: "100dvh",
  lineHeight: '120px',
  color: '#fff',
  backgroundColor: 'grey',
  paddingTop: "30px"
};

const layoutStyle: React.CSSProperties = {
  width: '100dvw',

};

const headerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}

export function AppLayout() {

    return (
      <Layout style={layoutStyle}>
        <Layout.Header style={headerStyle}>
          <Typography.Title
            style={{color: "whitesmoke"}}
          >
            CV-APP
          </Typography.Title>
        </Layout.Header>
        <Content style={contentStyle}>
            <FloatButtons/>
            <BuilderForm/>
        </Content>
      </Layout>
    )
}