import SignInCard from '@/components/auth/SignUp'
import React from 'react'

const page = () => {
  return (
    <section className="bg-[#eef5ff]">
        <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
          <SignInCard />
        </div>
      </section>
  )
}

export default page