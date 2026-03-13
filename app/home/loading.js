import { PostSkeleton } from '@/components/skeletons/PostSkeleton'
import React from 'react'


export default function Loading() {
    return (
        <>
        <div className="max-w-4xl mx-auto pt-0  sm:px-2  gap-0 md:gap-8">
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
        </div >
      
    </>
  )
}
