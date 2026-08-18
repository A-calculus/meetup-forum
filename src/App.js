import { useEffect, useMemo, useState } from 'react';
import './App.css';

function MemberCard({ member }) {
  return <article className="member-card"><div className="member-card__topline"><div className="avatar" aria-hidden="true">{member.initials}</div><p className="location">{member.location}</p></div><div><h3>{member.name}</h3><p className="occupation">{member.occupation}</p></div><div className="tags" aria-label={`${member.name}'s interests`}>{member.interests.map((interest) => <span key={interest}>{interest}</span>)}</div></article>;
}

function LoadingCards() { return <div className="member-grid" aria-label="Loading members">{[1, 2, 3, 4, 5, 6].map((item) => <div className="member-card skeleton" key={item} />)}</div>; }

function App() {
  const [members, setMembers] = useState([]); const [query, setQuery] = useState(''); const [status, setStatus] = useState('loading');
  const loadMembers = async () => { setStatus('loading'); try { const response = await fetch('/api/members'); if (!response.ok) throw new Error('Request failed'); setMembers(await response.json()); setStatus('success'); } catch { setStatus('error'); } };
  useEffect(() => { loadMembers(); }, []);
  const visibleMembers = useMemo(() => { const normalizedQuery = query.trim().toLowerCase(); if (!normalizedQuery) return members; return members.filter((member) => [member.name, member.occupation, member.location, ...member.interests].some((value) => value.toLowerCase().includes(normalizedQuery))); }, [members, query]);
  return <main><section className="hero" aria-labelledby="page-title"><div className="hero__inner"><p className="eyebrow">Meetup Forum</p><h1 id="page-title">Find your people.</h1><p className="intro">A simple directory for people who want to make the next meetup feel familiar.</p><label className="search-label" htmlFor="member-search">Search members</label><input id="member-search" className="search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, interest, role, or city" autoComplete="off" /></div></section><section className="directory" aria-labelledby="directory-title"><div className="directory__header"><div><p className="eyebrow">Member directory</p><h2 id="directory-title">Say hello at the next meetup.</h2></div>{status === 'success' && <p className="count" aria-live="polite">{visibleMembers.length} {visibleMembers.length === 1 ? 'member' : 'members'}</p>}</div>{status === 'loading' && <LoadingCards />}{status === 'error' && <div className="message message--error" role="alert"><h3>We couldn’t load the directory.</h3><p>Check that the local API is running, then try again.</p><button type="button" onClick={loadMembers}>Try again</button></div>}{status === 'success' && visibleMembers.length === 0 && <div className="message"><h3>No members match that search.</h3><p>Try a name, city, role, or interest from the directory.</p><button type="button" onClick={() => setQuery('')}>Clear search</button></div>}{status === 'success' && visibleMembers.length > 0 && <div className="member-grid">{visibleMembers.map((member) => <MemberCard key={member.id} member={member} />)}</div>}</section></main>;
}
export default App;
