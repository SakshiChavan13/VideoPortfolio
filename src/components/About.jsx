import useScrollReveal from "../hooks/useScrollReveal";

function About() {
  const labelRef = useScrollReveal();
  const headingRef = useScrollReveal();
  const textRef = useScrollReveal();

  return (
    <section id="about" className="about">

      <div ref={labelRef} className="section-label reveal">
        ABOUT ME
      </div>

      <div className="about-content">
        <h2 ref={headingRef} className="reveal">
          I create videos that
          <span> tell a story.</span>
        </h2>

        <div ref={textRef} className="stagger">
          <p>
            I'm a video editor and content creator focused on
            creating engaging, visually appealing content for
            brands, creators and social media.
          </p>
          <p>
            From short-form reels to cinematic edits, I enjoy
            combining storytelling, music, motion and visual
            effects to create content that connects with people.
          </p>
        </div>
      </div>

    </section>
  );
}

export default About;
