import Head from 'next/head'
import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout>
      <Head><title>Home - MyCompany</title></Head>
      <section className="hero">
        <div className="container">
          <h1>We build delightful digital products</h1>
          <p className="lead">Custom web and mobile applications, product design, and growth consulting.</p>
          <a className="btn" href="/contact">Get in touch</a>
        </div>
      </section>

      <section className="services container">
        <h2>Our Services</h2>
        <div className="grid-3">
          <div className="card"><h3>Web Development</h3><p>Modern, responsive websites and web applications.</p></div>
          <div className="card"><h3>Mobile Apps</h3><p>iOS & Android apps with smooth UX and performance.</p></div>
          <div className="card"><h3>Design</h3><p>Product and UI/UX design that converts users.</p></div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h3>Ready to start your project?</h3>
          <a className="btn btn-light" href="/contact">Contact Us</a>
        </div>
      </section>
    </Layout>
  )
}
