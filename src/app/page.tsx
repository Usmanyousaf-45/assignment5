import Image from 'next/image'
import React from 'react'

const HomePage = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Welcome to Our New Website</h1>
      <p className="mb-6">
        We create powerful web applications using the latest technologies like Next.js and Tailwind CSS.
      </p>
      <Image
        src="/hero.webp"
        alt="Home Banner"
        width={800}
        height={400}
        className="rounded shadow-md"
      />
    </div>
  )
}

export default HomePage
