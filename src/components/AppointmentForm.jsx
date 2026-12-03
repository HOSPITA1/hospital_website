import { useState } from 'react'
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react'
import { hospitalConfig } from '../config/hospitalConfig'

export default function AppointmentForm() {
  const [today] = useState(() => new Date().toISOString().split('T')[0])
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', department: '', doctor: '', date: '', time: '', type: 'New', reason: '' })
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const submit = (event) => {
    event.preventDefault()
    if (form.date < today) return
    setSent(true)
  }
  if (sent) return <div className="confirmation"><CheckCircle2 size={48}/><h3>Request received</h3><p>Thank you, {form.name}. Our patient services team will contact you to confirm availability. This request does not confirm an appointment.</p><button className="button button-outline" type="button" onClick={() => setSent(false)}>Submit another request</button></div>
  return (
    <form className="appointment-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Full name *<input required name="name" value={form.name} onChange={update} placeholder="Your full name"/></label>
        <label>Phone number *<input required name="phone" type="tel" value={form.phone} onChange={update} placeholder="+1 (555) 000-0000"/></label>
        <label>Email address *<input required name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com"/></label>
        <label>Department *<select required name="department" value={form.department} onChange={update}><option value="">Select department</option><option>Cardiology</option><option>Neurology</option><option>Paediatrics</option><option>Orthopaedics</option><option>General Medicine</option></select></label>
        <label>Preferred doctor<select name="doctor" value={form.doctor} onChange={update}><option value="">No preference</option><option>Dr. James Wilson</option><option>Dr. Maya Patel</option><option>Dr. Emily Carter</option><option>Dr. Robert Miles</option></select></label>
        <label>Appointment date *<input required name="date" type="date" min={today} value={form.date} onChange={update}/></label>
        <label>Preferred time *<select required name="time" value={form.time} onChange={update}><option value="">Select time</option><option>8:00 AM - 10:00 AM</option><option>10:00 AM - 12:00 PM</option><option>1:00 PM - 3:00 PM</option><option>3:00 PM - 5:00 PM</option></select></label>
        <label>Appointment type<select name="type" value={form.type} onChange={update}><option>New</option><option>Follow-up</option></select></label>
      </div>
      <label>Reason for appointment *<textarea required name="reason" value={form.reason} onChange={update} placeholder="Briefly describe the reason for your visit" rows="5"/></label>
      <button className="button" type="submit">Request Appointment</button>
      <div className="form-options"><a href={`mailto:${hospitalConfig.email}?subject=Appointment request`}><Mail size={17}/> Email us</a><a href={`https://wa.me/${hospitalConfig.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a></div>
    </form>
  )
}
