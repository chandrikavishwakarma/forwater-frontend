import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className={`logo ${light ? 'logo--light' : ''}`}
      aria-label="ForWater, Contoocook Artesian Well Company, home"
    >
      <img
        src="/images/logos/logo-primary-4477a2_1df4c20e8a1b449389f8903f59ca2869.png"
        alt="ForWater, Contoocook Artesian Well Company"
        width={160}
        height={48}
        decoding="async"
        className="logo__img"
        style={{
          height: '48px',
          width: 'auto',
          maxHeight: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </Link>
  )
}
