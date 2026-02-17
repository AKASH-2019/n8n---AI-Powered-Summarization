import './Popup.css'

function Popup({ popup, onClose }) {
  return (
    <>
      <div className="popup-overlay" onClick={onClose}></div>
      <div className={`popup ${popup.type}`}>
        <h2>{popup.title}</h2>
        <p>{popup.message}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </>
  )
}

export default Popup
