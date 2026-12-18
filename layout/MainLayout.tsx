import React, { Suspense } from 'react'
import { ChildrenInterface } from '@/types/children.type'
import MainLayoutContent from './LayoutContent'


const MainLayout: React.FC<ChildrenInterface> = ({ children }) => {
  return (
    <Suspense fallback={<div />}>
      <MainLayoutContent>
        {children}
      </MainLayoutContent>
    </Suspense>
  )
}

export default MainLayout