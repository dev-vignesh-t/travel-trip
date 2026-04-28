import './index.css'

const SUCCESS_IMG =
  'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

const Confirmed = ({onBookNewTrip}) => (
  <div className="confirmed-container" data-testid="confirmed-message">
    <img
      src={SUCCESS_IMG}
      alt="Success"
      className="success-img"
    />
    <h1 className="confirmed-heading">Awesome</h1>
    <p className="confirmed-text">Your booking has been confirmed</p>
    <button
      data-testid="book-new-trip-btn"
      testid="book-new-trip-btn"
      type="button"
      className="btn btn-primary"
      onClick={onBookNewTrip}
    >
      Book New Trip
    </button>
  </div>
)

export default Confirmed