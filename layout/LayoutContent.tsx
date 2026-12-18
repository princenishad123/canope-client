'use client'

import React from 'react'
import { usePathname } from 'next/navigation'

import Navbar from '@/components/Navbar'
import Footer from './Footer'
import ScrollToTop from '@/components/ui/ScrollTop'
import { ChildrenInterface } from '@/types/children.type'

const MainLayoutContent: React.FC<ChildrenInterface> = ({ children }) => {
  const pathname = usePathname()

  // Hide layout on sign-in page
  if (pathname.startsWith('/sign-in')) {
    return <>{children}</>
  }

  return (
    <div>
      <Navbar />

      <main className="pt-20 md:pt-28">
        {children}
      </main>

      <ScrollToTop />

      <Footer />
    </div>
  )
}

export default MainLayoutContent