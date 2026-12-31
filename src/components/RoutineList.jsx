import RoutineCard from './RoutineCard.jsx'

export default function RoutineList({ routines }) {
  return (
    <ul className="card-list">
      {routines.map((routine) => (
        <li key={routine.id}><RoutineCard routine={routine} to={`/routines/${routine.id}`} /></li>
      ))}
    </ul>
  )
}
