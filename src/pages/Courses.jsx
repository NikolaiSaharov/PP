import React from 'react'
import CourseCard from '../components/CourseCard'
import GlassCard from '../components/GlassCard'
import { motion } from 'framer-motion'

const sample = [
  { title: 'Algebra II', teacher: 'Ms. Nguyen', color: 'linear-gradient(135deg,#1b8,#0af)' },
  { title: 'World History', teacher: 'Mr. Carter', color: 'linear-gradient(135deg,#a0f,#f59)' },
  { title: 'Physics', teacher: 'Dr. Patel', color: 'linear-gradient(135deg,#0aa,#0f8)' },
  { title: 'Literature', teacher: 'Mrs. Rossi', color: 'linear-gradient(135deg,#f70,#f39)' },
  { title: 'Biology', teacher: 'Dr. Kim', color: 'linear-gradient(135deg,#6cf,#49f)' },
  { title: 'Art & Design', teacher: 'Ms. Lopez', color: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
]

export default function Courses() {
  return (
    <div className="space-y-6">
      <GlassCard className="flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold">Welcome back 👋</div>
          <div className="text-muted text-sm">Here are your classes</div>
        </div>
        <div className="text-xs glass rounded-full px-3 py-1">Dark · Liquid Glass</div>
      </GlassCard>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      >
        {sample.map((c, i) => (
          <motion.div key={i} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
            <CourseCard {...c} onClick={() => alert('Open course (placeholder)')} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
