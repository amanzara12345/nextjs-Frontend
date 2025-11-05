import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import Slider from '@/components/Slider'

function Page() {
  return (
    <div>
      <div className="w-300 ">
        <Slider />
      </div>
      <div className="h-170 bg-amber-400 w-300 flex flex-col items-center justify-center my-10 mx-auto font-bold text-4xl">
        Explore our blogs
        <Link href="Blogs">
          <Button className="bg-black text-white my-5">Explore</Button>
        </Link>
      </div>
    </div>
  )
}

export default Page
