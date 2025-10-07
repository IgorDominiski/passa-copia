import React, { useEffect, useMemo, useState } from 'https://esm.sh/react@18.3.1';

const API_URL = '../../assets/api/matches.json';

function useMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(API_URL + `?t=${Date.now()}`);
      if (!res.ok) throw new Error('Falha ao carregar jogos');
      const data = await res.json();
      setMatches(Array.isArray(data.matches) ? data.matches : []);
    } catch (e) {
      setError(e.message || 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return { matches, loading, error, reload: load };
}

export default function App() {
  const { matches, loading, error, reload } = useMatches();
  const [status, setStatus] = useState('all');
  const [league, setLeague] = useState('all');
  const [query, setQuery] = useState('');

  const leagues = useMemo(() => Array.from(new Set(matches.map(m => m.league))), [matches]);

  const filtered = useMemo(() => {
    return matches.filter(m =>
      (status === 'all' || m.status === status) &&
      (league === 'all' || m.league === league) &&
      (!query ||
        m.homeTeam.name.toLowerCase().includes(query) ||
        m.awayTeam.name.toLowerCase().includes(query) ||
        m.league.toLowerCase().includes(query) ||
        m.venue.toLowerCase().includes(query))
    );
  }, [matches, status, league, query]);

  return (
    React.createElement('div', { className: 'react-app' },
      React.createElement('header', { className: 'react-header' },
        React.createElement('h1', null, 'React • Jogos')
      ),
      React.createElement('section', { className: 'controls' },
        React.createElement('input', {
          placeholder: 'Buscar...'
          , value: query
          , onChange: e => setQuery(e.target.value.toLowerCase())
        }),
        React.createElement('select', { value: status, onChange: e => setStatus(e.target.value) },
          React.createElement('option', { value: 'all' }, 'Todos'),
          React.createElement('option', { value: 'live' }, 'Ao vivo'),
          React.createElement('option', { value: 'scheduled' }, 'Agendados'),
          React.createElement('option', { value: 'finished' }, 'Finalizados')
        ),
        React.createElement('select', { value: league, onChange: e => setLeague(e.target.value) },
          React.createElement('option', { value: 'all' }, 'Todas as ligas'),
          leagues.map(l => React.createElement('option', { key: l, value: l }, l))
        ),
        React.createElement('button', { onClick: reload }, 'Atualizar')
      ),
      loading ? React.createElement('div', { className: 'loading' }, 'Carregando...') : null,
      error ? React.createElement('div', { className: 'error' }, error) : null,
      React.createElement('ul', { className: 'matches' },
        filtered.map(m => React.createElement('li', { key: m.id, className: 'match' },
          React.createElement('a', { href: `../html/jogo.html?id=${encodeURIComponent(m.id)}`, target: '_self' },
            React.createElement('span', { className: 'team' }, m.homeTeam.name),
            React.createElement('span', { className: 'score' }, `${m.score.home} - ${m.score.away}`),
            React.createElement('span', { className: 'team' }, m.awayTeam.name),
            React.createElement('span', { className: `status ${m.status}` }, labelStatus(m.status))
          )
        ))
      )
    )
  );
}

function labelStatus(s) {
  if (s === 'live') return 'Ao vivo';
  if (s === 'scheduled') return 'Agendado';
  if (s === 'finished') return 'Finalizado';
  return s;
}


