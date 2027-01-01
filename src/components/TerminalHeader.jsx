import { Activity, ArrowUpRight, Database, Search, X } from 'lucide-react'
import TerminalMark from './TerminalMark'

export default function TerminalHeader({ search, onSearch, updatedAt, error }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#overview" aria-label="Xenokarma overview">
          <TerminalMark />
          <span><strong>XENOKARMA</strong><small>CRYPTO TERMINAL</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#overview"><Activity size={16} /> Overview</a>
          <a href="#markets"><Database size={16} /> Markets <ArrowUpRight className="nav-arrow" size={12} /></a>
        </nav>
        <div className="header-tools">
          <label className="search-box">
            <Search size={17} aria-hidden="true" />
            <input value={search} onChange={event => onSearch(event.target.value)} placeholder="Search assets..." aria-label="Search assets" />
            {search && <button type="button" onClick={() => onSearch('')} aria-label="Clear search"><X size={15} /></button>}
          </label>
          <div className={'connection ' + (error ? 'connection-error' : '')}>
            <span className="status-dot" />
            <span>{error ? 'API OFFLINE' : updatedAt ? 'API CONNECTED' : 'CONNECTING'}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
