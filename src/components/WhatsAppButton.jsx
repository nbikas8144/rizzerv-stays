import { MessageCircle } from 'lucide-react'
import { generalEnquiry } from '../services/bookingService'

export function WhatsAppButton() {
  return <a className="floating-whatsapp button-whatsapp" href={generalEnquiry} target="_blank" rel="noopener noreferrer"
    aria-label="Enquire on WhatsApp"><MessageCircle size={17} /></a>
}
