import React from 'react'
import { DownloadOutlined } from '@ant-design/icons'
import { FloatButton, Popover } from 'antd'
import { useResumeStore } from '../../store/store'

const text = [
  <span>Показать пример</span>,
  <span>Скачать документ в PDF формате</span>,
]

type Iprops = {
  reactToPrintFn: () => void
}

const FloatButtons: React.FC<Iprops> = ({ reactToPrintFn }) => {
  const { addPreviewData } = useResumeStore()

  return (
    <>
      <FloatButton.Group shape="square" style={{ insetInlineEnd: 24 }}>
        <Popover placement="left" title={text[0]}>
          <FloatButton onClick={addPreviewData} />
        </Popover>
        <Popover placement="left" title={text[1]}>
          <FloatButton icon={<DownloadOutlined />} onClick={reactToPrintFn} />
        </Popover>
      </FloatButton.Group>
    </>
  )
}

export default FloatButtons
