  import { useState } from 'react'
import './App.css'

type Status = 'present' | 'absent' | 'excused'

type Student = {
  id: number
  name: string
  status: Status
}

// Press order: Present -> Absent -> Excused -> Present
const NEXT: Record<Status, Status> = {
  present: 'absent',
  absent: 'excused',
  excused: 'present',
}

const LABEL: Record<Status, string> = {
  present: 'Present',
  absent: 'Absent',
  excused: 'Excused',
}

const INITIAL: Student[] = [
  { id: 1, name: 'Vales, John Michael', status: 'present' },
  { id: 2, name: 'Libres, Lysia Mae', status: 'present' },
  { id: 3, name: 'Bangalao, Jhustin', status: 'present' },
]

function Icon({ status }: { status: Status | 'user' | 'calendar' | 'cap' }) {
  const p = {
    width: '1em',
    height: '1em',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  switch (status) {
    case 'present':
      return (
        <svg {...p}>
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      )
    case 'absent':
      return (
        <svg {...p}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      )
    case 'excused':
      return (
        <svg {...p}>
          <path d="M12 5v9M12 19v.01" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...p} strokeWidth={2}>
          <rect x="4" y="5" width="16" height="15" rx="3" />
          <path d="M4 10h16M9 3v4M15 3v4" />
        </svg>
      )
    case 'user':
      return (
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <circle cx="12" cy="8" r="4.2" />
          <path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
        </svg>
      )
    case 'cap':
      return (
        <svg width="1em" height="1em" viewBox="0 0 48 48" fill="currentColor" aria-hidden>
          <path d="M24 8 2 18l22 10 18-8.2V32h4V18z" />
          <path d="M12 26v8c0 3 5.4 6 12 6s12-3 12-6v-8l-12 5.5z" />
        </svg>
      )
  }
}

function App() {
  const [students, setStudents] = useState<Student[]>(INITIAL)

  const cycle = (id: number) =>
    setStudents((list) =>
      list.map((s) => (s.id === id ? { ...s, status: NEXT[s.status] } : s)),
    )

  const count = (status: Status) =>
    students.filter((s) => s.status === status).length

  const today = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const summary: Status[] = ['present', 'absent', 'excused']

  return (
    <main className="portal">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">
            <Icon status="cap" />
          </span>
          <span className="brand-name">Class Attendance Screen</span>
        </div>
        <div className="topbar-right">
          <span className="date-pill">
            <Icon status="calendar" />
            {today}
          </span>
          <span className="avatar avatar-lg">
            <Icon status="user" />
          </span>
        </div>
      </header>

      <section className="content">
        <h1>Class Attendance</h1>
        <p className="subtitle">Check the attendance status of your class.</p>

        <div className="summary">
          {summary.map((status) => (
            <div className="stat" key={status}>
              <span className={`badge badge-${status}`}>
                <Icon status={status} />
              </span>
              <div>
                <div className={`stat-label text-${status}`}>{LABEL[status]}</div>
                <div className="stat-row">
                  <span className="stat-count">{count(status)}</span>
                  <span className="stat-of">of {students.length} students</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="table">
          <div className="table-head">
            <span>Students</span>
            <span>Attendance</span>
          </div>
          <ul>
            {students.map((s) => (
              <li className="row" key={s.id}>
                <span className="avatar">
                  <Icon status="user" />
                </span>
                <span className="student-name">{s.name}</span>
                <button
                  type="button"
                  className={`status status-${s.status}`}
                  onClick={() => cycle(s.id)}
                  aria-label={`${s.name}: ${LABEL[s.status]}. Press to change.`}
                >
                  <span className={`badge badge-${s.status} badge-sm`}>
                    <Icon status={s.status} />
                  </span>
                  {LABEL[s.status]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default App
