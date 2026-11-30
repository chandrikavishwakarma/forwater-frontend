import Seo from '../components/common/Seo.jsx'
import PageHero from '../components/common/PageHero.jsx'
import RippleButton from '../components/common/RippleButton.jsx'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you were looking for could not be found."
        noindex
      />

      <PageHero
        eyebrow="Error 404"
        title={'This page has\nrun dry.'}
        italicWord="dry"
        intro="The page you're looking for doesn't exist or has moved."
        breadcrumb={[{ label: '404' }]}
        waveFill="#A8C4D8"
      >
        <div className="flex flex-wrap gap-3.5">
          <RippleButton to="/" variant="aqua">
            Back to home
          </RippleButton>
          <RippleButton to="/contact" variant="ghost">
            Contact us
          </RippleButton>
        </div>
      </PageHero>
    </>
  )
}
