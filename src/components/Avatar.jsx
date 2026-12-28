export default function Avatar({ url, name = '', size = 40 }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('') || '?'
  const style = { width: size, height: size, fontSize: size * 0.38 }
  return url
    ? <img src={url} alt="" style={style} className="shrink-0 rounded-full object-cover" />
    : <span style={style} className="inline-flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-primary" aria-hidden="true">{initials}</span>
}
