import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout>
      <section className="container py">
        <h1>About Us</h1>
        <div className="two-col">
          <div>
            <p>We are a team of engineers and designers passionate about building products that solve real problems.</p>
            <p>Founded with a mission to help businesses succeed online, we combine strategy, design, and engineering.</p>
          </div>
          <div>
            <img src="/team.jpg" alt="Team" className="rounded"/>
          </div>
        </div>
      </section>
    </Layout>
  )
}
