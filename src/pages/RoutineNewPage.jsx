import { useNavigate } from 'react-router-dom'
import RoutineForm from '../components/RoutineForm.jsx'
import { useAuth } from '../context/auth.js'
import { useToast } from '../context/toast.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { createRoutine } from '../lib/routinesApi.js'

export default function RoutineNewPage() {
  usePageTitle('루틴 등록')
  const { user } = useAuth()
  const navigate = useNavigate()
  const showToast = useToast()

  const save = async (routine) => {
    const id = await createRoutine(routine, user.uid)
    showToast('루틴을 등록했습니다.')
    navigate(`/routines/${id}`, { replace: true })
  }

  return (
    <div className="container page">
      <h1>루틴 등록</h1>
      <RoutineForm submitLabel="등록" cancelTo="/routines" onSave={save} />
    </div>
  )
}
