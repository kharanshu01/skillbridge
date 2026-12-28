import { Link } from 'react-router-dom'
export default function ComingSoon({ title, note }) {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">{note || 'This page is planned for a later phase and is not built yet.'}</p>
      <Link to="/challenges" className="btn-primary mt-6">Explore challenges</Link>
    </div>
  )
}
