'use client'

import { useWaitlist } from '@/contexts/WaitlistContext'
import WaitlistModal from './WaitlistModal'

export default function WaitlistModalWrapper() {
  const { isWaitlistOpen, closeWaitlist } = useWaitlist()
  
  return (
    <WaitlistModal 
      isOpen={isWaitlistOpen} 
      onClose={closeWaitlist} 
    />
  )
}
