import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, SearchX, Rocket } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import ChallengeCard from '../components/ChallengeCard.jsx'
import { DIFFICULTIES } from '../data/challenges.js'
import { useChallenges } from '../lib/useChallenges.js'
import { useCategories } from '../lib/useCategories.js'

export default function Explore() {
  const { items: challenges, loading, error } = useChallenges()
  const categories = useCategories()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return challenges.filter((c) =>
      (category === 'All' || c.category === category) &&
      (difficulty === 'All' || c.difficulty === difficulty) &&
      (!q || [c.title, c.summary, c.organization, ...c.skills].join(' ').toLowerCase().includes(q)))
  }, [challenges, query, category, difficulty])

  const reset = () => { setQuery(''); setCategory('All'); setDifficulty('All') }
  const chip = (a) => `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${a ? 'border-primary bg-primary text-white' : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400'}`

  return (
    <>
      <Seo title="Explore Challenges | SkillBridge" description="Browse practical challenges from verified organizations across technology, business, research, social impact, design and environment." />
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page py-10">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Explore challenges</h1>
          <p className="mt-2 max-w-2xl text-muted">Pick a practical problem, do the work, and build evidence you can show.</p>
        </div>
      </div>
      <div className="container-page py-8">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <label className="relative block"><span className="sr-only">Search challenges</span>
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search by title, skill or organization" className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </label>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {['All', ...categories].map((c) => <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={chip(category === c)}>{c}</button>)}
          </div>
          <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
            {['All', ...DIFFICULTIES].map((d) => <button key={d} onClick={() => setDifficulty(d)} aria-pressed={difficulty === d} className={chip(difficulty === d)}>{d === 'All' ? 'Any difficulty' : d}</button>)}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted" aria-live="polite">{loading ? 'Loading challenges…' : `${results.length} ${results.length === 1 ? 'challenge' : 'challenges'} found`}</p>
        {error && <p role="alert" className="mt-2 text-sm text-rose-700">{error}</p>}

        {loading ? null : results.length ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{results.map((c) => <ChallengeCard key={c.id} c={c} />)}</div>
        ) : challenges.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Rocket className="mx-auto text-primary" size={32} />
            <h2 className="mt-3 text-lg font-bold">No challenges are live yet</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">Verified organizations are preparing their first challenges. Create your account to be ready, or register your organization to publish one.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3"><Link to="/register" className="btn-primary">Create an account</Link><Link to="/organizations" className="btn-outline">For organizations</Link></div>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <SearchX className="mx-auto text-muted" size={32} />
            <h2 className="mt-3 text-lg font-bold">No challenges match your filters</h2>
            <p className="mt-1 text-sm text-muted">Try a different keyword or clear the filters.</p>
            <button onClick={reset} className="btn-primary mt-5">Clear filters</button>
          </div>
        )}
      </div>
    </>
  )
}
