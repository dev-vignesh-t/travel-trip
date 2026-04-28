import {useState} from 'react'
import './index.css'

const DateSelection = ({startDate, endDate, onUpdate, onNext, onPrev}) => {
  const [errors, setErrors] = useState({})

  const handleNext = () => {
    const e = {}
    if (!startDate) e.startDate = 'Select start date'
    if (!endDate) e.endDate = 'Select end date'
    if (startDate && endDate && endDate < startDate)
      e.endDate = 'The end date cannot be less than the start date'
    if (Object.keys(e).length > 0) {
      setErrors(e)
      return
    }
    setErrors({})
    onNext()
  }

  const handleChange = (field, value) => {
    onUpdate({[field]: value})
    setErrors(e => {
      const ne = {...e}
      delete ne[field]
      return ne
    })
  }

  return (
    <div className="form-card" data-testid="date-selection-form">
      <h1 className="form-heading">Date Selection</h1>
      <p className="form-subtext">Select your Start and End Date</p>
      <form>
        <div className="field-group">
          <label htmlFor="start-date-input" className="field-label">
            Start Date
          </label>
          <input
            id="start-date-input"
            data-testid="start-date-input"
            testid="start-date-input"
            type="date"
            className={`field-input ${
              errors.startDate ? 'field-input-error' : ''
            }`}
            value={startDate}
            onChange={e => handleChange('startDate', e.target.value)}
          />
          {errors.startDate && <p className="error-text">{errors.startDate}</p>}
        </div>

        <div className="field-group">
          <label htmlFor="end-date-input" className="field-label">
            End Date
          </label>
          <input
            id="end-date-input"
            data-testid="end-date-input"
            testid="end-date-input"
            type="date"
            className={`field-input ${
              errors.endDate ? 'field-input-error' : ''
            }`}
            value={endDate}
            onChange={e => handleChange('endDate', e.target.value)}
          />
          {errors.endDate && <p className="error-text">{errors.endDate}</p>}
        </div>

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
            onClick={handleNext}
          >
            Next
          </button>
        </div>
      </form>
    </div>
  )
}

export default DateSelection
