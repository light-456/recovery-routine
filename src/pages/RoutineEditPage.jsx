import { useNavigate, useParams } from 'react-router-dom'
import AsyncView from '../components/AsyncView.jsx'
import RoutineForm from '../components/RoutineForm.jsx'
import RoutineMissing from '../components/RoutineMissing.jsx'
import { useToast } from '../context/toast.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { useRoutine } from '../hooks/useRoutines.js'
import { toForm } from '../lib/routine.js'
import { updateRoutine } from '../lib/routinesApi.js'

export default function RoutineEditPage() {
  usePageTitle('루틴 수정')
  const { id } = useParams()
  const { status, data, reload } = useRoutine(id)
  const navigate = useNavigate()
  const showToast = useToast()

  const save = async (routine) => {
    await updateRoutine(id, routine)
    showToast('수정한 내용을 저장했습니다.')
    navigate(`/routines/${id}`, { replace: true })
  }

  return (
    <div className="container page">
      <h1>루틴 수정</h1>
      <AsyncView status={status} data={data} reload={reload} empty={<RoutineMissing />}>
        {(routine) => (
          <RoutineForm key={id} initial={toForm(routine)} submitLabel="저장" cancelTo={`/routines/${id}`} onSave={save} />
        )}
      </AsyncView>
    </div>
  )
}
