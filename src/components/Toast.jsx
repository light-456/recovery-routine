export default function Toast({ message }) {
  return (
    <div className="toast-area" role="status">
      {message && <p className="toast">{message}</p>}
    </div>
  )
}
