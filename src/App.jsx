
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './App.css'
import Hero from './components/Hero'

const sectionReveal = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

const containerStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardReveal = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: 'easeOut' } },
}

const hoverEffect = {
  whileHover: { y: -8, scale: 1.02, rotateX: 2 },
  transition: { type: 'spring', stiffness: 220, damping: 18 },
}

const aboutSkills = [
  'Artificial Intelligence',
  'Machine Learning',
  'Cybersecurity',
  'Internet of Things',
  'Embedded Systems',
  'Frontend Development',
  'Modern Web Technologies',
]

const innovations = [
  {
    id: '01',
    title: 'STEGANOGRAPHY FOR MULTIMEDIA',
    text: 'A secure multimedia system capable of hiding encrypted information within digital images while preserving quality and usability.',
  },
  {
    id: '02',
    title: 'AI-POWERED PHISHING DETECTION & PREVENTION',
    text: 'An intelligent cybersecurity platform capable of identifying and preventing sophisticated phishing attacks using Artificial Intelligence and Machine Learning.',
  },
  {
    id: '03',
    title: 'SMART BLIND STICK',
    text: 'An IoT-powered assistive system designed to help visually impaired individuals navigate safely using sensors and intelligent obstacle detection.',
  },
  {
    id: '04',
    title: 'ESP32 WIRELESS SECURITY RESEARCH',
    text: 'A research project exploring wireless communication vulnerabilities, security concepts, and defensive strategies using ESP32-based experimentation.',
  },
  {
    id: '05',
    title: 'ALCOHOL DETECTION ATTENDANCE SYSTEM',
    text: 'An intelligent attendance management system capable of detecting alcohol consumption before recording attendance, improving safety and accountability.',
  },
  {
    id: '06',
    title: 'AI-POWERED HOSPITAL ASSISTANT',
    text: 'An intelligent healthcare assistant that automates appointments, doctor availability tracking, emergency support, and patient guidance through conversational AI.',
  },
  {
    id: '07',
    title: 'CYBERSECURITY OPERATIONS PLATFORM',
    text: 'A unified cybersecurity platform for network scanning, phishing detection, vulnerability analysis, malware scanning, and security management.',
  },
  {
    id: '08',
    title: 'AI-DRIVEN STUDENT PROJECT ECOSYSTEM',
    text: 'A mentorship-driven platform focused on guiding students in building innovative AI, IoT, Cybersecurity, and Embedded Systems projects from concept to deployment.',
  },
]

const workshops = [
  {
    title: 'INTERNET OF THINGS WORKSHOP',
    meta: 'Workshop 01',
    topics: ['ESP32 Development', 'Sensor Integration', 'Embedded Systems', 'Smart Automation', 'Real-World IoT Applications'],
  },
  {
    title: 'AGENTIC AI WORKSHOP',
    meta: 'Workshop 02',
    duration: '4 Days',
    topics: ['AI Agents', 'Workflow Automation', 'Autonomous Systems', 'Real-World AI Applications'],
  },
]

const achievements = [
  {
    id: '01',
    title: 'INNOCLASH CHAMPION',
    text: 'Winner of InnoClash at RIT, recognized for developing innovative technology solutions and problem-solving excellence.',
  },
  {
    id: '02',
    title: 'INNOVATORS DAY CHAMPION',
    text: 'Winner of Innovators Day at Anand Institute of Higher Technology for presenting impactful and practical engineering solutions.',
  },
  {
    id: '03',
    title: 'CO-FOUNDER OF TAEKNI',
    text: 'Co-founded Taekni with a vision to promote innovation, technology, and hands-on learning among aspiring developers and engineers.',
  },
  {
    id: '04',
    title: 'THE MENTOR',
    text: 'Successfully conducted IoT and Agentic AI workshops, helping students gain practical experience through real-world projects.',
  },
  {
    id: '05',
    title: 'THE COMPETITOR',
    text: 'Participated in 7+ hackathons, continuously challenging skills in innovation, teamwork, and rapid problem-solving.',
  },
  {
    id: '06',
    title: 'THE BUILDER',
    text: 'Successfully guided and delivered 16+ academic and industry-oriented projects across multiple technology domains.',
  },
  {
    id: '07',
    title: 'THE INNOVATOR',
    text: 'Developed solutions spanning Artificial Intelligence, Cybersecurity, IoT, Healthcare Automation, and Embedded Systems.',
  },
  {
    id: '08',
    title: 'THE LEARNER',
    text: 'Continuously exploring emerging technologies, transforming knowledge into practical solutions, and pushing the boundaries of innovation.',
  },
]

const techStacks = [
  {
    title: 'ARTIFICIAL INTELLIGENCE',
    items: ['Machine Learning', 'Agentic AI', 'Computer Vision', 'Automation Systems', 'Prompt Engineering'],
  },
  {
    title: 'CYBERSECURITY',
    items: ['Network Security', 'Phishing Detection', 'Security Research', 'Vulnerability Assessment', 'Threat Analysis'],
  },
  {
    title: 'INTERNET OF THINGS',
    items: ['ESP32', 'Arduino', 'Sensor Integration', 'Smart Automation', 'IoT Architecture'],
  },
  {
    title: 'EMBEDDED SYSTEMS',
    items: ['Embedded C', 'Microcontrollers', 'Hardware Interfacing', 'Electronic Prototyping', 'Real-Time Systems'],
  },
  {
    title: 'FRONTEND DEVELOPMENT',
    items: ['Next.js', 'React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'BACKEND DEVELOPMENT',
    items: ['Python', 'Flask', 'REST APIs', 'Authentication Systems', 'Database Integration'],
  },
  {
    title: 'DATABASES & CLOUD',
    items: ['MongoDB', 'Firebase', 'MySQL', 'Cloud Services', 'Real-Time Data Management'],
  },
  {
    title: 'TOOLS & WORKFLOW',
    items: ['Git & GitHub', 'VS Code', 'Postman', 'Figma', 'Linux', 'Project Development Lifecycle'],
  },
]

function App() {
  const shellRef = useRef(null)
  const testimonialVideoRef = useRef(null)
  const achievementVideoRef = useRef(null)

  useEffect(() => {
    const shell = shellRef.current
    if (!shell) return

    const parallaxNodes = shell.querySelectorAll('[data-parallax]')

    const onScroll = () => {
      const scrollY = window.scrollY
      parallaxNodes.forEach((node) => {
        const speed = Number(node.getAttribute('data-parallax')) || 0
        node.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const videos = [testimonialVideoRef.current, achievementVideoRef.current].filter(Boolean)
    if (!videos.length) return

    let scrollTimer = null
    const wasPlayingMap = new WeakMap()

    const onScrollForVideo = () => {
      videos.forEach((v) => {
        if (!v.paused) {
          wasPlayingMap.set(v, true)
          v.pause()
        }
      })

      if (scrollTimer) clearTimeout(scrollTimer)
      scrollTimer = setTimeout(() => {
        videos.forEach((v) => {
          const rect = v.getBoundingClientRect()
          const inView = rect.top < (window.innerHeight || document.documentElement.clientHeight) && rect.bottom > 0
          if (inView && wasPlayingMap.get(v)) {
            v.play().catch(() => {})
          }
          wasPlayingMap.set(v, false)
        })
      }, 250)
    }

    window.addEventListener('scroll', onScrollForVideo, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScrollForVideo)
      if (scrollTimer) clearTimeout(scrollTimer)
    }
  }, [])

  return (
    <div className="portfolio-shell" ref={shellRef}>
      <Hero />

      <main className="portfolio-main">
        <section className="cinematic-section about-section" id="about">
          <div className="section-backdrop backdrop-left" data-parallax="0.03">SANJAY</div>
          <div className="about-layout">
            <motion.div className="section-copy" variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
              <p className="section-kicker">THE MAN BEHIND THE MACHINE</p>
              <h2 className="section-title">SANJAY</h2>
              <p className="section-subtitle typewriter">He is innovation. He is resilience.</p>
              <p className="section-paragraph">
                Born from curiosity and forged through countless hours of building, learning, and experimenting, Sanjay is a technology innovator driven by the pursuit of meaningful impact.
              </p>
              <p className="section-paragraph">
                His journey began with a simple question: “What if technology could solve real-world problems?” That question became a mission.
              </p>
              <p className="section-paragraph">
                Through years of dedication, failed prototypes, sleepless nights, hackathons, workshops, and real-world development, he transformed ideas into practical solutions across Artificial Intelligence, Cybersecurity, Internet of Things, and Embedded Systems.
              </p>
              <p className="section-paragraph">
                Today, he serves as the Co-Founder of Taekni, a technology-driven initiative focused on innovation, learning, and creating impactful digital solutions.
              </p>
              <div className="skill-chip-grid">
                {aboutSkills.map((skill) => (
                  <span className="skill-chip" key={skill}>{skill}</span>
                ))}
              </div>
              <p className="section-paragraph strong">
                He believes innovation is not about following trends. It is about building what does not yet exist.
              </p>
            </motion.div>

            <motion.figure className="about-portrait" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
              <img src="/images/about.jpeg" alt="Sanjay portrait" loading="lazy" />
              <figcaption>THE SHADOW OF INNOVATION</figcaption>
            </motion.figure>
          </div>
        </section>

        <section className="cinematic-section allies-section" id="allies">
          <div className="section-backdrop backdrop-center" data-parallax="0.02">ALLIES</div>
          <motion.div className="section-copy" variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <p className="section-kicker">THE ALLIES</p>
            <h2 className="section-title">GOTHAM TIMES</h2>
            <p className="section-subtitle typewriter">Voices from the city acknowledging the work.</p>
            <p className="section-paragraph">Selected endorsements and testimonials from collaborators, students, and partners.</p>
          </motion.div>

          <motion.div className="casefile-grid allies-grid" variants={containerStagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.article className="casefile-card" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
              <div className="casefile-top"><span>GOTHAM TIMES</span><span>ENDORSED</span></div>
              <h3>"Learning Beyond The Project"</h3>
              <blockquote className="testimonial-quote">The project was more than a submission—it was a gateway to understanding technology in a practical way. Complex concepts were broken down into simple explanations, making learning enjoyable and effective. Every discussion brought new ideas, deeper understanding, and valuable insights that continue to help long after the project was completed.</blockquote>
              <p className="casefile-quote">— Shobana, IoT Project Student</p>
            </motion.article>

            <motion.article className="casefile-card" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
              <div className="casefile-top"><span>GOTHAM TIMES</span><span>ENDORSED</span></div>
              <h3>"Knowledge Delivered With Clarity"</h3>
              <blockquote className="testimonial-quote">What began as an IoT project became a complete learning experience. Every concept was explained patiently, every doubt was answered, and every challenge was transformed into an opportunity to learn. The guidance received not only improved technical knowledge but also built confidence in presenting and communicating ideas.</blockquote>
              <p className="casefile-quote">— Nivedha, IoT Project Student</p>
            </motion.article>

            <motion.article className="casefile-card" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
              <div className="casefile-top"><span>GOTHAM TIMES</span><span>ENDORSED</span></div>
              <h3>"A Mentor Who Builds Confidence"</h3>
              <blockquote className="testimonial-quote">The software project was developed with professionalism and explained with remarkable clarity. From planning and implementation to real-world applications, every stage was guided carefully. The experience provided practical knowledge, strengthened technical skills, and improved confidence in tackling future challenges.</blockquote>
              <p className="casefile-quote">— Sanjiv, Software Project Student</p>
            </motion.article>
            
            <motion.article className="casefile-card" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
              <div className="casefile-top"><span>ECHOES OF IMPACT</span><span>ENDORSED</span></div>
              <h3>"Echoes of Impact"</h3>
              <div className="video-wrap">
                <video ref={testimonialVideoRef} className="testimonial-video" controls playsInline preload="metadata" poster="/images/video-poster.jpg">
                  <source src="/testimonals/testimonal4.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="casefile-quote">— Video Testimonial</p>
            </motion.article>
          </motion.div>
        </section>

        <section className="cinematic-section creations-section" id="innovations">
          <div className="section-backdrop backdrop-center" data-parallax="0.02">INNOVATIONS</div>
          <motion.div className="section-copy" variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <p className="section-kicker">THE CREATIONS</p>
            <h2 className="section-title">INNOVATIONS</h2>
            <p className="section-subtitle typewriter">Every invention begins with a problem. Every solution begins with a question.</p>
            <p className="section-paragraph">
              Each project represents a challenge accepted, a lesson learned, and an opportunity transformed into reality.
            </p>
          </motion.div>

          <motion.div className="casefile-grid" variants={containerStagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {innovations.map((innovation) => (
              <motion.article className="casefile-card" key={innovation.id} variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
                <div className="casefile-top">
                  <span>CASE {innovation.id}</span>
                  <span>CLASSIFIED</span>
                </div>
                <h3>{innovation.title}</h3>
                {innovation.quote && <p className="casefile-quote">“{innovation.quote}”</p>}
                <p>{innovation.text}</p>
                {innovation.details && (
                  <ul className="casefile-details">
                    {innovation.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
                <div className="casefile-scanline" />
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className="cinematic-section mentor-section" id="workshops">
          <div className="section-backdrop backdrop-right" data-parallax="0.025">KNOWLEDGE</div>
          <motion.div className="section-copy" variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <p className="section-kicker">THE MENTOR</p>
            <h2 className="section-title">KNOWLEDGE</h2>
            <p className="section-subtitle typewriter">Knowledge gains value when it is shared.</p>
            <p className="section-paragraph">
              Beyond building technology, Sanjay believes in empowering future innovators through practical learning experiences.
            </p>
          </motion.div>

          <motion.div className="timeline-grid" variants={containerStagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {workshops.map((workshop) => (
              <motion.article className="timeline-card" key={workshop.title} variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
                <span className="timeline-tag">{workshop.meta}</span>
                <h3>{workshop.title}</h3>
                {workshop.duration && <p className="timeline-duration">Duration: {workshop.duration}</p>}
                <ul>
                  {workshop.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </motion.article>
            ))}

            <motion.article className="stat-board" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
              <p className="timeline-tag">Workshop Statistics</p>
              <div className="stat-grid">
                <div><strong>2</strong><span>Batches</span></div>
                <div><strong>8</strong><span>Students / Batch</span></div>
                <div><strong>Hands-On</strong><span>Training</span></div>
                <div><strong>Project-Based</strong><span>Learning</span></div>
              </div>
            </motion.article>
          </motion.div>
        </section>

        <section className="cinematic-section legacy-section" id="achievements">
          <div className="section-backdrop backdrop-left" data-parallax="0.02">ACHIEVEMENTS</div>
          <motion.div className="section-copy" variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <p className="section-kicker">THE LEGACY</p>
            <h2 className="section-title">ACHIEVEMENTS</h2>
            <p className="section-subtitle typewriter">Success is earned through persistence.</p>
            <p className="section-paragraph">
              Every achievement represents a challenge accepted and a milestone conquered.
            </p>
          </motion.div>

          <motion.article className="achievement-feature" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.25 }}>
            <div className="achievement-feature-media">
              <img src="/images/award1.jpeg" alt="Achievement award" loading="lazy" />
              <div className="achievement-feature-overlay" aria-hidden="true" />
            </div>
            <div className="achievement-feature-copy">
              <p className="achievement-kicker">GOTHAM HONOR FILE</p>
              <h3>THE SHIELD OF EXCELLENCE</h3>
              <p>Recognized for innovation, consistency, and impact, this achievement marks a milestone in a journey built through discipline and bold execution. Innoclash '26 International Hackathon at Rajalakshmi Institute of Technology.</p>
              <div className="achievement-video-wrap">
                <video ref={achievementVideoRef} className="achievement-video" controls playsInline preload="metadata">
                  <source src="/images/awardvidoe.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </motion.article>

          <motion.div className="plaque-grid" variants={containerStagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {achievements.map((achievement) => (
              <motion.div className="plaque-card" key={achievement.id} variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.2 }}>
                <span className="plaque-index">ACHIEVEMENT {achievement.id}</span>
                <h3>{achievement.title}</h3>
                <p>{achievement.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="cinematic-section arsenal-section" id="tech">
          <div className="section-backdrop backdrop-center" data-parallax="0.02">TECH STACK</div>
          <motion.div className="section-copy" variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <p className="section-kicker">THE ARSENAL</p>
            <h2 className="section-title">TECH STACK</h2>
            <p className="section-subtitle typewriter">Every creator is defined by the tools they master.</p>
            <p className="section-paragraph">
              A focused arsenal spanning software, intelligence, electronics, and defense.
            </p>
          </motion.div>

          <div className="tech-grid">
            {techStacks.map((stack) => (
              <motion.article className="tech-card" key={stack.title} variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.2 }}>
                <h3>{stack.title}</h3>
                <div className="badge-row">
                  {stack.items.map((item) => <span key={item} className="tech-badge">{item}</span>)}
                </div>
                <div className="skill-meter"><span /></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="cinematic-section signal-section" id="contact">
          <div className="section-backdrop backdrop-right" data-parallax="0.015">CONTACT</div>
          <motion.div className="section-copy" variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <p className="section-kicker">THE SIGNAL</p>
            <h2 className="section-title">CONTACT</h2>
            <p className="section-subtitle typewriter">Every great innovation begins with a conversation.</p>
          </motion.div>

          <div className="contact-grid">
            <motion.div className="contact-card" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.2 }}>
              <div className="contact-line"><span>Name</span><strong>Sanjay</strong></div>
              <div className="contact-line"><span>Email</span><strong><a href="mailto:sanjayramesh2702@gmail.com">sanjayramesh2702@gmail.com</a></strong></div>
              <div className="contact-line"><span>Phone</span><strong>+91 7200809026</strong></div>
              <div className="contact-line"><span>Role</span><strong>Co-Founder, Taekni</strong></div>
              <div className="contact-line"><span>Location</span><strong>Chennai, Tamil Nadu, India</strong></div>
            </motion.div>

            <motion.form className="contact-form" variants={cardReveal} initial="hidden" whileInView="visible" whileHover={hoverEffect.whileHover} transition={hoverEffect.transition} viewport={{ once: true, amount: 0.2 }}>
              <label>
                Name
                <input type="text" placeholder="Your name" />
              </label>
              <label>
                Email
                <input type="email" placeholder="Your email" />
              </label>
              <label>
                Message
                <textarea rows="5" placeholder="Write your signal..." />
              </label>
              <button type="button">Send Signal</button>
            </motion.form>
          </div>
        </section>

        <footer className="cinematic-footer">
          <div className="footer-particles" aria-hidden="true" />
          <p className="footer-name">SANJAY</p>
          <h2>THE DIGITAL KNIGHT</h2>
          <p className="footer-quote">
            He is innovation. He is resilience. Born from curiosity. Forged through challenges. Driven by purpose. While others wait for the future to arrive, he is already building it.
          </p>
          
        </footer>
      </main>
    </div>
  )
}

export default App