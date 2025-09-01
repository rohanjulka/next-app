import Layout from '../components/Layout';

const services = [
  {title: 'Custom Web Apps', desc: 'Scalable web applications using modern stacks.'},
  {title: 'E-commerce', desc: 'Robust online stores that convert.'},
  {title: 'SaaS Products', desc: 'Design and build subscription products.'},
  {title: 'API Development', desc: 'Reliable APIs and integrations.'},
  {title: 'Maintenance', desc: 'Ongoing support and feature development.'},
  {title: 'Consulting', desc: 'Product strategy and technical advisory.'},
];

export default function WhatWeDo() {
  return (
    <Layout>
      <section className="container py">
        <h1>What We Do</h1>
        <div className="grid-3">
          {services.map((s,i)=>(
            <div key={i} className="card"><h3>{s.title}</h3><p>{s.desc}</p></div>
          ))}
        </div>
      </section>
    </Layout>
  )
}
