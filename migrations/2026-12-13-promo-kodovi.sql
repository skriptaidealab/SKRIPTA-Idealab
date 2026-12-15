-- Promo kodovi: upravlja se sa nadzorne ploče popunjenosti (raspored.html). Pokrenuti jednom u D1 konzoli baze `skripta`. Sigurno za ponovno pokretanje.
-- Kodovi iz ove tabele dopunjuju kodove iz PROMOS u functions/_lib/rules.js. Isti naziv u tabeli ima prednost.
CREATE TABLE IF NOT EXISTS promo_codes (
  code TEXT PRIMARY KEY,          -- VELIKA SLOVA, bez razmaka
  pct INTEGER NOT NULL CHECK (pct BETWEEN 1 AND 100),
  date_from TEXT,                 -- prvi datum termina na koji važi (YYYY-MM-DD), prazno = bez ograničenja
  date_until TEXT,                -- zadnji datum termina
  max_dur INTEGER,                -- najduža rezervacija u satima
  zones TEXT,                     -- 'ind', 'lounge' ili prazno (obje)
  max_uses INTEGER,               -- ukupan broj rezervacija
  per_guest INTEGER,              -- broj rezervacija po gostu
  note TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);
