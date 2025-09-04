import React from 'react'
import { LogOut, PlusCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { signOut, getUser } from '../lib/auth'

export default function NavBar({ onNewCourse }) {
  const user = getUser()
  return (
    <motion.div
      className="glass fixed top-4 left-4 right-4 z-40 rounded-full px-4 py-2 flex items-center justify-between gap-3 shadow-glass shine"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
          <div className="w-5 h-5 rounded-lg bg-white/30"></div>
        </div>
        <span className="text-sm text-ink/80">Glassroom</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onNewCourse}
          className="glass px-3 py-1.5 rounded-full text-sm hover:scale-[1.02] active:scale-[0.99] transition gap-2 inline-flex items-center"
        >
          <PlusCircle size={16} /> New
        </button>
        <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur overflow-hidden ring-1 ring-white/20">
          <img alt="avatar" src={`https://api.dicebear.com/9.x/identicon/svg?seed=${user?.email || 'guest'}`} />
        </div>
        <button
          onClick={() => { signOut(); location.href = '/signin'; }}
          className="glass px-3 py-1.5 rounded-full text-sm hover:scale-[1.02] active:scale-[0.99] transition inline-flex items-center gap-1"
          title="Sign out"
        >
          <LogOut size={16} />
        </button>
      </div>
    </motion.div>
  )
}
