import Seo from '../components/common/Seo.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'

export default function NotFound() {
  return (
    <section className="notfound">
      <Seo title="Page not found" description="The page you were looking for could not be found." />
      <Contours />
      <video
        className="hero__video"
        src="/landing.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="wrap">
        <Reveal y={24}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>Error 404</p>
          <h1 className="h-xl">This page has run dry.</h1>
          <p className="lead" style={{ margin: '22px auto 0' }}>The page you're looking for doesn't exist or has moved.</p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Button to="/" variant="aqua">Back to home</Button>
            <Button to="/contact" variant="ghost">Contact us</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
