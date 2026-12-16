import Header from "@/components/Header";
import ArticleCard from "@/components/ArticleCard";
import MarathiArticles from "@/components/MarathiArticles";
import { articles } from "@/data/articles";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> ACADEMICian · OBSERVER · WRITER</p>
            <h1>Ideas deserve<br /><em>to be explored.</em></h1>
            <p className="hero-intro">
              I’m Kaushik M. Harne, an Assistant Professor with an interest in writing about
              society, education and the questions that shape our everyday lives.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#writing">Explore my writing <span>↘</span></a>
              <a className="text-link" href="#about">A little about me <span>↗</span></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Editorial typography artwork">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-quote">“</div>
            <p className="art-words">THINK.<br /><i>QUESTION.</i><br />WRITE.</p>
            <span className="art-caption">NOTES ON THE WORLD AROUND US</span>
            <span className="art-index">EST. IN CURIOSITY — 01</span>
          </div>
          <div className="hero-bottom">
            <span>BASED IN MAHARASHTRA, INDIA</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="motion-section" aria-labelledby="motion-title">
          <div className="motion-heading">
            <div>
              <div className="section-kicker">A FEW IDEAS IN MOTION</div>
              <h2 id="motion-title">Stories don’t sit <em>still.</em></h2>
            </div>
            <p>Small, looping visual notes on the things<br />that keep us curious.</p>
          </div>
          <div className="motion-grid">
            <article className="motion-card">
              <div className="motion-scene scene-pages" aria-hidden="true">
                <span className="scene-glow" />
                <span className="scene-page page-back" />
                <span className="scene-page page-front" />
                <span className="scene-line line-one" />
                <span className="scene-line line-two" />
                <span className="scene-line line-three" />
                <span className="scene-caption">A mind in motion</span>
              </div>
              <div className="motion-card-label"><span>01 / READING</span><span>Open a new page ↗</span></div>
            </article>
            <article className="motion-card">
              <div className="motion-scene scene-orbit" aria-hidden="true">
                <span className="orbit-glow" />
                <span className="scene-orbit-ring ring-one" />
                <span className="scene-orbit-ring ring-two" />
                <span className="orbit-core">?</span>
                <span className="orbit-dot dot-one" />
                <span className="orbit-dot dot-two" />
                <span className="orbit-dot dot-three" />
                <span className="scene-caption">Stay curious</span>
              </div>
              <div className="motion-card-label"><span>02 / QUESTIONS</span><span>Look a little closer ↗</span></div>
            </article>
            <article className="motion-card">
              <div className="motion-scene scene-growth" aria-hidden="true">
                <img
                  className="scene-growth-photo"
                  src="/images/growing-seedlings.jpg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="scene-photo-credit">Photo: Markus Spiske / Unsplash</span>
                <span className="scene-caption">Room to grow</span>
              </div>
              <div className="motion-card-label"><span>03 / POSSIBILITY</span><span>Imagine what’s next ↗</span></div>
            </article>
          </div>
        </section>

        <section className="intro-strip" id="about">
          <div className="section-kicker">01 / THE PERSON</div>
          <div className="intro-content">
            <h2>Teaching is my profession.<br /><em>Writing is my way of thinking.</em></h2>
            <div className="intro-details">
              <p>
                I work in higher education as an Assistant Professor. Beyond the classroom,
                I use writing to examine social realities, question familiar assumptions and
                make space for meaningful conversations.
              </p>
              <p>
                This website is my personal corner of the internet — a home for articles,
                observations and ideas on issues that deserve a closer look.
              </p>
              <a className="underlined-link" href="mailto:Kaushikharne1@gmail.com">Write to me <span>↗</span></a>
            </div>
          </div>
        </section>

        <section className="writing-section" id="writing">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / FROM THE NOTEBOOK</div>
              <h2>Writing & <em>reflections.</em></h2>
            </div>
            <p>Thoughts on the world we live in —<br />and the world we can create.</p>
          </div>
          <div className="article-grid">
            {articles.map((article, index) => <ArticleCard key={article.id} article={article} index={index} />)}
          </div>
        </section>

        <MarathiArticles />

        <section className="themes-section" id="themes">
          <div className="section-kicker">03 / AREAS OF INTEREST</div>
          <div className="themes-layout">
            <h2>Subjects worth<br /><em>thinking about.</em></h2>
            <div className="theme-list">
              <div><span>01</span><h3>Social issues & public life</h3><p>Everyday realities, equality, culture and collective responsibility.</p></div>
              <div><span>02</span><h3>Education & young minds</h3><p>Learning, institutions, values and the purpose of higher education.</p></div>
              <div><span>03</span><h3>Technology & society</h3><p>Digital behaviour, media, emerging challenges and human choices.</p></div>
              <div><span>04</span><h3>Ideas, books & reflection</h3><p>Thoughts on language, human nature, literature and change.</p></div>
            </div>
          </div>
        </section>

        <section className="quote-section">
          <span className="quote-mark">“</span>
          <blockquote>When a student grows, society grows;<br />and when society grows, the nation grows.</blockquote>
          <span className="quote-credit">A THOUGHT THAT GUIDES MY WORK</span>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-kicker">04 / START A CONVERSATION</div>
          <div className="contact-layout">
            <div>
              <h2>Have a thought<br />to <em>share?</em></h2>
              <p>For conversations, collaborations, speaking opportunities or simply to discuss an article, feel free to reach out.</p>
            </div>
            <div className="contact-details">
              <span className="contact-label">EMAIL</span>
              <a href="mailto:Kaushikharne1@gmail.com">Kaushikharne1@gmail.com ↗</a>
              <span className="contact-label">PHONE</span>
              <a href="tel:+919673175197">+91 96731 75197</a>
              <span className="contact-label">PROFESSIONAL ROLE</span>
              <p>Assistant Professor</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="footer-brand" href="#home">KH.</a>
        <span>© {new Date().getFullYear()} Kaushik M. Harne. All rights reserved.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
