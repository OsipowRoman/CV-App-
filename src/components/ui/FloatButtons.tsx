import React from 'react'
import { QuestionCircleOutlined } from '@ant-design/icons'
import { FloatButton, Popover } from 'antd'

const text = <span>Скачать документ в PDF формате</span>

const FloatButtons: React.FC = () => (
  <>
    <FloatButton.Group shape="square" style={{ insetInlineEnd: 24 }}>
      <FloatButton icon={<QuestionCircleOutlined />} />
      <Popover placement="left" title={text}>
        <FloatButton />
      </Popover>
    </FloatButton.Group>
  </>
)

export default FloatButtons

//  <Popover placement="left" title={text} content={content}>
//             <Button>Left</Button>
//   </Popover>
