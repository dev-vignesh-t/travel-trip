import './index.css'

const TravelAssistance = ({
  assistanceNeeded,
  assistanceType,
  travelAssistanceOptionsList,
  onUpdate,
  onNext,
  onPrev,
}) => {
  const handleCheckbox = e => {
    onUpdate({
      assistanceNeeded: e.target.checked,
      assistanceType: travelAssistanceOptionsList[0].optionId,
    })
  }

  const handleSelect = e => {
    onUpdate({assistanceType: e.target.value})
  }

  return (
    <div className="form-card" data-testid="travel-assistance-form">
      <h1 className="form-heading">Travel Assistance</h1>
      <p className="form-subtext">Select your travel assistance</p>

      <div className="checkbox-row">
        <input
          id="assistance-checkbox"
          data-testid="assistance-checkbox"
          testid="assistance-checkbox"
          type="checkbox"
          checked={assistanceNeeded}
          onChange={handleCheckbox}
        />
        <label htmlFor="assistance-checkbox" className="checkbox-label">
          Travel Assistance Needed
        </label>
      </div>

      {assistanceNeeded && (
        <div className="field-group" style={{marginTop: '16px'}}>
          <label htmlFor="assistance-select" className="field-label">
            Travel Assistance
          </label>
          <select
            id="assistance-select"
            data-testid="assistance-type-select"
            testid="assistance-type-select"
            className="field-input"
            value={assistanceType}
            onChange={handleSelect}
          >
            {travelAssistanceOptionsList.map(option => (
              <option key={option.optionId} value={option.optionId}>
                {option.displayText}
              </option>
            ))}
          </select>
        </div>
      )}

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

export default TravelAssistance
