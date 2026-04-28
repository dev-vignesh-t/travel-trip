import './index.css'

const guestTypes = [
  {
    id: 'adultsCount',
    label: 'Adults',
    desc: 'Age 13 or above',
    min: 1,
    testPrefix: 'adults',
  },
  {
    id: 'childrenCount',
    label: 'Children',
    desc: 'Age 2-12',
    min: 0,
    testPrefix: 'children',
  },
  {
    id: 'infantsCount',
    label: 'Infants',
    desc: 'under 2',
    min: 0,
    testPrefix: 'infants',
  },
]

const Guests = ({
  adultsCount,
  childrenCount,
  infantsCount,
  onUpdate,
  onNext,
  onPrev,
}) => {
  const counts = {adultsCount, childrenCount, infantsCount}

  const handleIncrement = field => {
    onUpdate({[field]: counts[field] + 1})
  }

  const handleDecrement = (field, min) => {
    if (counts[field] > min) {
      onUpdate({[field]: counts[field] - 1})
    }
  }

  return (
    <div className="form-card" data-testid="guests-section">
      <h1 className="form-heading">Guests</h1>
      <p className="form-subtext">Select your guests</p>

      {guestTypes.map(guest => (
        <div key={guest.id} className="guest-row">
          <div className="guest-info">
            <p className="guest-label">{guest.label}</p>
            <p className="guest-desc">{guest.desc}</p>
          </div>
          <div className="guest-ctrl">
            <button
              data-testid={`${guest.testPrefix}-decrement-btn`}
              testid={`${guest.testPrefix}-decrement-btn`}
              type="button"
              className="counter-btn"
              disabled={counts[guest.id] <= guest.min}
              onClick={() => handleDecrement(guest.id, guest.min)}
            >
              -
            </button>
            <p
              data-testid={`${guest.testPrefix}-count`}
              testid={`${guest.testPrefix}-count`}
              className="guest-count"
            >
              {counts[guest.id]}
            </p>
            <button
              data-testid={`${guest.testPrefix}-increment-btn`}
              testid={`${guest.testPrefix}-increment-btn`}
              type="button"
              className="counter-btn"
              onClick={() => handleIncrement(guest.id)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <div className="btn-row">
        <button
          data-testid="prev-btn"
          testid="prev-btn"
          type="button"
          className="btn"
          onClick={onPrev}
        >
          Previous
        </button>
        <button
          data-testid="next-btn"
          testid="next-btn"
          type="button"
          className="btn btn-primary"
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Guests
