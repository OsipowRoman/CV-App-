import React from 'react'
import { QuestionCircleOutlined } from '@ant-design/icons'
import { FloatButton, Popover } from 'antd'
import { useResumeStore } from '../../store/store'

const text = [
  <span>Загрузить пример</span>,
  <span>Скачать документ в PDF формате</span>,
]

const FloatButtons: React.FC = () => {
  const { addPreviewData } = useResumeStore()

  return (
    <>
      <FloatButton.Group shape="square" style={{ insetInlineEnd: 24 }}>
        <Popover placement="left" title={text[0]}>
          <FloatButton
            onClick={addPreviewData}
            icon={<QuestionCircleOutlined />}
          />
        </Popover>
        <Popover placement="left" title={text[1]}>
          <FloatButton />
        </Popover>
      </FloatButton.Group>
    </>
  )
}

export default FloatButtons

//  <Popover placement="left" title={text} content={content}>
//             <Button>Left</Button>
//   </Popover>
