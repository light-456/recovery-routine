import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AsyncView from '../components/AsyncView.jsx'
import Button from '../components/Button.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import RoutineMissing from '../components/RoutineMissing.jsx'
import { useAuth } from '../context/auth.js'
import { useToast } from '../context/toast.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { useRoutine } from '../hooks/useRoutines.js'
import { useSubmit } from '../hooks/useSubmit.js'
import { numberSteps } from '../lib/routine.js'
import { deleteRoutine } from '../lib/routinesApi.js'

export default function RoutineDetailPage() {
  const { id } = useParams()
  const { status, data, reload } = useRoutine(id)
  const [asking, setAsking] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()
  const showToast = useToast()
  usePageTitle(data?.title ?? '루틴')

  const remove = useSubmit(async () => {
    await deleteRoutine(id)
    showToast('루틴을 삭제했습니다.')
    navigate('/routines', { replace: true })
  })

  return (
    <div className="container page">
      <AsyncView status={status} data={data} reload={reload} empty={<RoutineMissing />}>
        {(routine) => (
          <article className="detail">
            <p className="detail__minutes"><strong>{routine.minutes}</strong>분</p>
            <div>
              <p className="card__category">{routine.category}</p>
              <h1>{routine.title}</h1>
              {routine.summary && <p className="detail__summary">{routine.summary}</p>}
              <ol className="steps">
                {numberSteps(routine.steps).map(({ number, text }, index) => (
                  <li key={index}><span className="steps__number">{number}</span><span>{text}</span></li>
                ))}
              </ol>
              <div className="actions">
                {user?.uid === routine.ownerId && (
                  <>
                    <Button to={`/routines/${id}/edit`}>수정</Button>
                    <Button variant="outline" onClick={() => setAsking(true)}>삭제</Button>
                  </>
                )}
                <Button variant="text" to="/routines">목록으로</Button>
              </div>
            </div>
            <ConfirmDialog
              open={asking}
              title="이 루틴을 삭제할까요?"
              message={`‘${routine.title}’은(는) 삭제하면 되돌릴 수 없습니다.`}
              confirmLabel="삭제"
              pending={remove.pending}
              error={remove.error && '삭제하지 못했습니다. 다시 시도해 주세요.'}
              onConfirm={remove.submit}
              onClose={() => setAsking(false)}
            />
          </article>
        )}
      </AsyncView>
    </div>
  )
}
