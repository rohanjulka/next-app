import { useState } from 'react';
import Layout from '../components/Layout';

export default function Contact() {
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [status, setStatus] = useState('');

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(form)
      });
      if(res.ok){ setStatus('Thanks! We received your enquiry.'); setForm({name:'',email:'',message:''}); }
      else { setStatus('Failed to send.'); }
    } catch (err) {
      setStatus('Failed to send.');
    }
  }

  return (
    <Layout>
      <section className="container py">
        <h1>Contact Us</h1>
        <div className="two-col">
          <div>
            <p>Reach out for project inquiries or general questions.</p>
            <p><strong>Email:</strong> info@mycompany.com</p>
            <p><strong>Phone:</strong> +1 234 567 890</p>
          </div>
          <div>
            <form onSubmit={handleSubmit} className="form">
              <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
              <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
              <label>Message<textarea name="message" value={form.message} onChange={handleChange} required /></label>
              <button type="submit" className="btn">Send Enquiry</button>
              {status && <p className="status">{status}</p>}
            </form>
          </div>
        </div>
      </section>
    </Layout>
  )
}
