import { Metadata } from 'next'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Home - Stefan',
  description: 'Welcome to Stefan - Discover custom-made digital artworks with Stefan, your freelance web designer and developer from West Friesland.',
}

export default function Home() {
  return (
    <div id="wrapper">
      <div id="main">
        <div className="inner">
          <Header />
          
          <section id="banner">
            <div className="content">
              <header>
                <h1>Hi, I'm Stefan</h1>
                <p>A technical researcher in the tech field.</p>
              </header>
              <p>About five years ago, I started diving deep into programming, and I've been building ever since. Most of my projects are web apps written in TypeScript and JavaScript, with React and Next.js, styled with CSS and Sass. I use Java with Spring Boot for backend work, and Python for data science, small games and machine learning experiments. I also build mobile apps in Dart with Flutter, and program Arduino sensors and touch screens in C++. I enjoy choosing the right language for each idea and learning something new with every project.</p>
              <ul className="actions">
                <li><Link href="/about" className="button big">Learn More</Link></li>
              </ul>
            </div>
            <div className="banner-visual">
              <Image
                src="/images/milky-way.jpg"
                alt="Milky Way above Boney Mountain at night"
                width={1800}
                height={1350}
                className="banner-image"
                priority
              />
            </div>
          </section>

          <section>
            <header className="major">
              <h2>Technological Impact</h2>
            </header>
            <div className="features">
              <article>
                <span className="icon icon-gem"></span>
                <div className="content">
                  <h3>Data Science and AI</h3>
                  <p>Delving into Data Science and Data Visualization has allowed me to transform complex datasets into clear, insightful visual reports. Learning to program AI with TensorFlow has opened up new possibilities to develop concepts for customized AI solutions that support intelligent, data-driven decision-making.</p>
                </div>
              </article>
              <article>
                <span className="icon icon-paper-plane"></span>
                <div className="content">
                  <h3>Growth Beyond Code</h3>
                  <p>It's amazing how these experiences not only advance my professional skills but also enhance my problem-solving abilities in everyday life. Sometimes discipline is more present on some days than others, and that's okay.</p>
                </div>
              </article>
              <article>
                <span className="icon icon-rocket"></span>
                <div className="content">
                  <h3>Infrastructure Research</h3>
                  <p>I'm not just focused on developing technology but also on understanding and innovating it. I've extended my research initiatives to include modern server technologies like VPS (Virtual Private Servers) to host robust, scalable applications that are accessible worldwide.</p>
                </div>
              </article>
              <article>
                <span className="icon icon-signal"></span>
                <div className="content">
                  <h3>Skills</h3>
                  <p>I work mainly in TypeScript, JavaScript, Python and Java, along with HTML, CSS and Sass, Dart, and C++ for Arduino. I build web apps with React and Next.js, backends with Spring Boot, and mobile apps with Flutter. I also work with TensorFlow and data visualization in Tableau Public. My web development focuses on responsive design, UX/UI and cross-browser compatibility, with Git and VS Code as my everyday tools.</p>
                </div>
              </article>
            </div>
          </section>

          <section>
            <header className="major">
              <h2>More</h2>
            </header>
            <div className="posts">
              <article>
                <Link href="/about" className="image">
                  <Image src="/images/pic13.jpg" alt="" width={400} height={300} />
                </Link>
                <h3>About</h3>
                <p>Read here to learn more about me.</p>
                <ul className="actions">
                  <li><Link href="/about" className="button">More</Link></li>
                </ul>
              </article>
              <article>
                <Link href="/certificates" className="image">
                  <Image src="/images/pic15.jpg" alt="" width={400} height={300} />
                </Link>
                <h3>Certificates</h3>
                <p>Learn more about my certificates</p>
                <ul className="actions">
                  <li><Link href="/certificates" className="button">More</Link></li>
                </ul>
              </article>
              <article>
                <Link href="/projects" className="image">
                  <Image src="/images/pic19.jpg" alt="" width={400} height={300} />
                </Link>
                <h3>Projects</h3>
                <p>My projects</p>
                <ul className="actions">
                  <li><Link href="/projects" className="button">More</Link></li>
                </ul>
              </article>
              <article>
                <Link href="/models" className="image">
                  <Image src="/images/pic20.jpg" alt="" width={400} height={300} />
                </Link>
                <h3>3d library</h3>
                <p>Some of my 3d models</p>
                <ul className="actions">
                  <li><Link href="/models" className="button">More</Link></li>
                </ul>
              </article>
            </div>
          </section>
        </div>
      </div>
      <Sidebar />
    </div>
  )
}
