const initialEvents = [
  {
    "federation": "WWE",
    "title": "Australia Live Tour",
    "starts_at": "2026-12-09T19:30:00+11:00",
    "local_tz": "Australia/Melbourne",
    "city": "Melbourne",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "SmackDown",
    "starts_at": "2026-12-11T18:30:00+08:00",
    "local_tz": "Australia/Perth",
    "city": "Perth",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "Wrestlepalooza: Perth",
    "starts_at": "2026-12-12T19:30:00+08:00",
    "local_tz": "Australia/Perth",
    "city": "Perth",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "Raw – Rey Mysterio’s Last Time in Perth",
    "starts_at": "2026-12-14T18:30:00+08:00",
    "local_tz": "Australia/Perth",
    "city": "Perth",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "Australia Live Tour",
    "starts_at": "2026-12-15T19:30:00+10:00",
    "local_tz": "Australia/Brisbane",
    "city": "Brisbane",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "New Zealand Live Tour",
    "starts_at": "2026-12-17T19:30:00+13:00",
    "local_tz": "Pacific/Auckland",
    "city": "Auckland",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "Holiday Live Tour",
    "starts_at": "2026-12-17T19:30:00-05:00",
    "local_tz": "America/New_York",
    "city": "Trenton",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "SmackDown",
    "starts_at": "2026-12-18T19:30:00-05:00",
    "local_tz": "America/New_York",
    "city": "Hartford",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "WWE",
    "title": "RAW & SmackDown",
    "starts_at": "2026-12-21T18:30:00-05:00",
    "local_tz": "America/New_York",
    "city": "Washington",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "AAA",
    "title": "AAA Live Tour",
    "starts_at": "2026-12-26T19:30:00-08:00",
    "local_tz": "America/Los_Angeles",
    "city": "Sacramento",
    "source_url": "https://www.wwe.com/events/results/all-events/all-dates/0/0/Enter%20Location/0",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "AEW",
    "title": "Dynamite / Collision: Winter Is Coming",
    "starts_at": "2026-12-09T18:30:00-06:00",
    "local_tz": "America/Monterrey",
    "city": "Monterrey",
    "source_url": "https://www.allelitewrestling.com/events",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "AEW",
    "title": "Dynamite / Collision",
    "starts_at": "2026-12-16T18:30:00-06:00",
    "local_tz": "America/Chicago",
    "city": "Oklahoma City",
    "source_url": "https://www.allelitewrestling.com/events",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "AEW",
    "title": "Worlds End",
    "starts_at": "2026-12-19T18:00:00-06:00",
    "local_tz": "America/Chicago",
    "city": "Minneapolis",
    "source_url": "https://www.allelitewrestling.com/events",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "AEW",
    "title": "Dynamite / Collision: Holiday Bash",
    "starts_at": "2026-12-23T19:30:00-06:00",
    "local_tz": "America/Chicago",
    "city": "Chicago",
    "source_url": "https://www.allelitewrestling.com/events",
    "time_kind": "Orario evento indicato dalla biglietteria"
  },
  {
    "federation": "NJPW",
    "title": "World Tag League 2026",
    "starts_at": "2026-12-09T18:30:00+09:00",
    "local_tz": "Asia/Tokyo",
    "city": "Fukuoka",
    "source_url": "https://www.njpw1972.com/schedule/",
    "time_kind": "Inizio evento"
  },
  {
    "federation": "NJPW",
    "title": "World Tag League 2026",
    "starts_at": "2026-12-10T19:00:00+09:00",
    "local_tz": "Asia/Tokyo",
    "city": "Miyazaki",
    "source_url": "https://www.njpw1972.com/schedule/",
    "time_kind": "Inizio evento"
  },
  {
    "federation": "NJPW",
    "title": "World Tag League 2026",
    "starts_at": "2026-12-11T18:30:00+09:00",
    "local_tz": "Asia/Tokyo",
    "city": "Kagoshima",
    "source_url": "https://www.njpw1972.com/schedule/",
    "time_kind": "Inizio evento"
  },
  {
    "federation": "NJPW",
    "title": "World Tag League 2026",
    "starts_at": "2026-12-13T15:00:00+09:00",
    "local_tz": "Asia/Tokyo",
    "city": "Kumamoto",
    "source_url": "https://www.njpw1972.com/schedule/",
    "time_kind": "Inizio evento"
  }
];
const initialResults = [
  {
    "federation": "WWE",
    "title": "NXT",
    "event_date": "2026-12-08",
    "source_url": "https://www.wwe.com/shows/wwenxt/2026-12-08",
    "matches": [
      {
        "match": "Zilla Fatu & Shiloh Hill vs Noam Dar & Romeo Moreno",
        "winner": "Zilla Fatu & Shiloh Hill",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Tony D’Angelo vs Myles Borne",
        "winner": "Tony D’Angelo",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "DarkState vs BirthRight",
        "winner": "DarkState",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Kendal Grey & Wren Sinclair vs Kelani Jordan & Izzi Dame",
        "winner": "Kendal Grey & Wren Sinclair",
        "title_change": "Nessun cambio di titolo"
      }
    ]
  },
  {
    "federation": "AEW",
    "title": "Collision",
    "event_date": "2026-12-05",
    "source_url": "https://www.allelitewrestling.com/news/aew-collision-results-december-5-2026",
    "matches": [
      {
        "match": "Jon Moxley vs Mike Bailey",
        "winner": "Jon Moxley",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Ricochet vs Bandido",
        "winner": "Ricochet",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Mercedes Moné vs AZM",
        "winner": "Mercedes Moné",
        "title_change": "Titolo mondiale femminile mantenuto"
      },
      {
        "match": "Athena & Billie Starkz vs Charity King & Danni Bee",
        "winner": "Athena & Billie Starkz",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Persephone vs Maya World",
        "winner": "Persephone",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Nick Wayne vs Kevin Knight",
        "winner": "Nick Wayne",
        "title_change": "Nessun cambio di titolo"
      }
    ]
  },
  {
    "federation": "WWE",
    "title": "RAW",
    "event_date": "2026-12-07",
    "source_url": "https://www.wwe.com/shows/raw/2026-12-07/results",
    "matches": [
      {
        "match": "Stephanie Vaquer & Bayley vs Raquel Rodriguez & Roxanne Perez",
        "winner": "Stephanie Vaquer & Bayley",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Lyra Valkyria vs Sol Ruca",
        "winner": "Lyra Valkyria",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "Dominik Mysterio vs LA Knight",
        "winner": "Dominik Mysterio",
        "title_change": "Nessun cambio di titolo"
      },
      {
        "match": "The 946 vs Team Mexico & Je’Von Evans",
        "winner": "The 946",
        "title_change": "Nessun cambio di titolo"
      }
    ]
  }
];
