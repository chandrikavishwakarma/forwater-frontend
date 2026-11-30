import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Button({ to, href, children, variant = 'solid', onClick, type = 'button', disabled, icon = true }) {
  const cls = `btn btn--${variant}`
  const inner = (<><span>{children}</span>{icon && <ArrowRight size={16} aria-hidden="true" className="btn__arrow" />}</>)
  if (to) return <Link className={cls} to={to} onClick={onClick}>{inner}</Link>
  if (href) return <a className={cls} href={href} onClick={onClick}>{inner}</a>
  return <button className={cls} type={type} onClick={onClick} disabled={disabled}>{inner}</button>
}
