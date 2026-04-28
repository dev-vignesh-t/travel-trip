import {useState} from 'react'
import './index.css'

const YourDetails = ({name, startLocation, endLocation, onUpdate, onNext}) => {
  const [errors, setErrors] = useState({})

  const handleNext = () => {
    const e = {}
    if (!name.trim()) e.name = 'Enter your name'
    if (!startLocation.trim()) e.startLocation = 'Enter your start location'
    if (!endLocation.trim()) e.endLocation = 'Enter your end location'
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
    <div className="form-card" data-testid="your-details-form">
      <h1 className="form-heading">Your Details</h1>
      <p className="form-subtext">Enter your name and location details</p>
      <form>
        <div className="field-group">
          <label htmlFor="name-input" className="field-label">
            Name
          </label>
          <input
            id="name-input"
            data-testid="name-input"
            testid="name-input"
            type="text"
            className={`field-input ${errors.name ? 'field-input-error' : ''}`}
            placeholder="Enter your name"
            value={name}
            onChange={e => handleChange('name', e.target.value)}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="field-group">
          <label htmlFor="start-location-input" className="field-label">
            Start Location
          </label>
          <input
            id="start-location-input"
            data-testid="start-location-input"
            testid="start-location-input"
            type="text"
            className={`field-input ${
              errors.startLocation ? 'field-input-error' : ''
            }`}
            placeholder="Enter start location"
            value={startLocation}
            onChange={e => handleChange('startLocation', e.target.value)}
          />
          {errors.startLocation && (
            <p className="error-text">{errors.startLocation}</p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="end-location-input" className="field-label">
            End Location
          </label>
          <input
            id="end-location-input"
            data-testid="end-location-input"
            testid="end-location-input"
            type="text"
            className={`field-input ${
              errors.endLocation ? 'field-input-error' : ''
            }`}
            placeholder="Enter end location"
            value={endLocation}
            onChange={e => handleChange('endLocation', e.target.value)}
          />
          {errors.endLocation && (
            <p className="error-text">{errors.endLocation}</p>
          )}
        </div>

        <div className="btn-row">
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

export default YourDetails
