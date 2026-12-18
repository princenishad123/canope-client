import Faq from '@/components/Faq'
import CompareTable from '@/components/product/CompareTable'
import CtaBanner from '@/components/product/CtaBanner'
import Everyday from '@/components/product/Everyday'
import Experts from '@/components/product/Expert'
import HappyUsers from '@/components/product/HappyUsers'
import Journey from '@/components/product/Journey'
import OneBottle from '@/components/product/OneBottle'
import Polyphenols from '@/components/product/Polyphenols'
import ProductHero from '@/components/product/Product'
import ProductMarquee from '@/components/product/ProductMarquee'
import ProductStories from '@/components/product/ProductStrories'
import Reasons from '@/components/product/Reason'
import Stats from '@/components/product/States'
import Testimonial from '@/components/product/Testimonilas'
import QualitySource from '@/components/QualitySource'
import React from 'react'

const Checkout = () => {
  return (
    <div>
      <ProductHero/>
      <ProductStories/>
      <ProductMarquee/>
      <Polyphenols/>
      <HappyUsers/>
      <QualitySource/>
      <Experts/>
      <Testimonial/>
      <CompareTable/>
      <Stats/>
      <Everyday/>
      <Journey/>
      <CtaBanner/>
      <Reasons/>
      <OneBottle/>

      <Faq/>
    </div>
  )
}

export default Checkout