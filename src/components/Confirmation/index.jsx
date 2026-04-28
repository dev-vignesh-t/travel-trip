import './index.css'

const Confirmation = ({
  form,
  travelAssistanceOptionsList,
  onConfirm,
  onCancel,
}) => {
  const {
    name,
    startLocation,
    endLocation,
    startDate,
    endDate,
    adultsCount,
    childrenCount,
    infantsCount,
    assistanceNeeded,
    assistanceType,
  } = form

  const totalGuests = adultsCount + childrenCount + infantsCount

  const assistanceOption = travelAssistanceOptionsList.find(
    o => o.optionId === assistanceType,
  )
  const assistanceText = assistanceNeeded
    ? assistanceOption
      ? assistanceOption.displayText
      : assistanceType
    : 'Not Required'

  return (
    <div className="form-card" data-testid="confirmation-form">
      <h1 className="form-heading">Confirmation</h1>
      <p className="form-subtext">Confirm your details</p>

      <div className="confirm-row">
        <p className="confirm-label">Name:</p>
        <p className="confirm-value" data-testid="confirm-name">
          {name}
        </p>
      </div>

      <div className="confirm-row">
        <p className="confirm-label">Start Location:</p>
        <p className="confirm-value" data-testid="confirm-start-location">
          {startLocation}
        </p>
      </div>

      <div className="confirm-row">
        <p className="confirm-label">End Location:</p>
        <p className="confirm-value" data-testid="confirm-end-location">
          {endLocation}
        </p>
      </div>

      <div className="confirm-row">
        <p className="confirm-label">Start Date:</p>
        <p className="confirm-value" data-testid="confirm-start-date">
          {startDate}
        </p>
      </div>

      <div className="confirm-row">
        <p className="confirm-label">End Date:</p>
        <p className="confirm-value" data-testid="confirm-end-date">
          {endDate}
        </p>
      </div>

      <div className="confirm-row">
        <p className="confirm-label">Guests:</p>
        <p className="confirm-value" data-testid="confirm-guests">
          {totalGuests}
        </p>
      </div>

      <div className="confirm-row">
        <p className="confirm-label">Travel Assistance:</p>
        <p className="confirm-value" data-testid="confirm-travel-assistance">
          {assistanceText}
        </p>
      </div>

      <div className="btn-row">
        <button
          data-testid="cancel-btn"
          testid="cancel-btn"
          type="button"
          className="btn btn-danger"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          data-testid="confirm-btn"
          testid="confirm-btn"
          type="button"
          className="btn btn-primary"
          onClick={onConfirm}
        >
          Confirm
        </button>
      </div>
    </div>
  )
}

export default Confirmation
