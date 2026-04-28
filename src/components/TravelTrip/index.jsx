import {useState} from 'react'
import './index.css'
import YourDetails from '../YourDetails'
import DateSelection from '../DateSelection'
import Guests from '../Guests'
import TravelAssistance from '../TravelAssistance'
import Confirmation from '../Confirmation'
import Confirmed from '../Confirmed'

const stepsList = [
  {stepId: 1, displayText: 'Your Details'},
  {stepId: 2, displayText: 'Date Selection'},
  {stepId: 3, displayText: 'Guests'},
  {stepId: 4, displayText: 'Travel Assistance'},
  {stepId: 5, displayText: 'Confirmation'},
]

const travelAssistanceOptionsList = [
  {optionId: 'CAR', displayText: 'Car'},
  {optionId: 'BUS', displayText: 'Bus'},
  {optionId: 'TRAIN', displayText: 'Train'},
  {optionId: 'FLIGHT', displayText: 'Flight'},
  {optionId: 'SHIP', displayText: 'Ship'},
]

const COMPLETION_IMG =
  'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

const initForm = () => ({
  name: '',
  startLocation: '',
  endLocation: '',
  startDate: '',
  endDate: '',
  adultsCount: 1,
  childrenCount: 0,
  infantsCount: 0,
  assistanceNeeded: false,
  assistanceType: travelAssistanceOptionsList[0].optionId,
})

const TravelTrip = () => {
  const [activeStepId, setActiveStepId] = useState(1)
  const [confirmed, setConfirmed] = useState(false)
  const [form, setForm] = useState(initForm())

  const updateForm = updates => setForm(f => ({...f, ...updates}))

  const goNext = () => setActiveStepId(id => id + 1)
  const goPrev = () => setActiveStepId(id => id - 1)

  const onConfirm = () => setConfirmed(true)

  const onCancel = () => {
    setForm(initForm())
    setActiveStepId(1)
    setConfirmed(false)
  }

  const onBookNewTrip = () => {
    setForm(initForm())
    setActiveStepId(1)
    setConfirmed(false)
  }

  const renderStep = () => {
    if (confirmed) {
      return <Confirmed onBookNewTrip={onBookNewTrip} />
    }
    switch (activeStepId) {
      case 1:
        return (
          <YourDetails
            name={form.name}
            startLocation={form.startLocation}
            endLocation={form.endLocation}
            onUpdate={updateForm}
            onNext={goNext}
          />
        )
      case 2:
        return (
          <DateSelection
            startDate={form.startDate}
            endDate={form.endDate}
            onUpdate={updateForm}
            onNext={goNext}
            onPrev={goPrev}
          />
        )
      case 3:
        return (
          <Guests
            adultsCount={form.adultsCount}
            childrenCount={form.childrenCount}
            infantsCount={form.infantsCount}
            onUpdate={updateForm}
            onNext={goNext}
            onPrev={goPrev}
          />
        )
      case 4:
        return (
          <TravelAssistance
            assistanceNeeded={form.assistanceNeeded}
            assistanceType={form.assistanceType}
            travelAssistanceOptionsList={travelAssistanceOptionsList}
            onUpdate={updateForm}
            onNext={goNext}
            onPrev={goPrev}
          />
        )
      case 5:
        return (
          <Confirmation
            form={form}
            travelAssistanceOptionsList={travelAssistanceOptionsList}
            onConfirm={onConfirm}
            onCancel={onCancel}
          />
        )
      default:
        return null
    }
  }

  return (
    <div data-testid="travel-trip-app" className="travel-trip-container">
      <h1 className="main-heading">Travel Trip</h1>
      <ul className="stepper-list">
        {stepsList.map(step => {
          const isActive = step.stepId === activeStepId && !confirmed
          const isCompleted = step.stepId < activeStepId || confirmed
          return (
            <li key={step.stepId} className="stepper-item">
              {isCompleted ? (
                <img
                  src={COMPLETION_IMG}
                  alt={step.displayText}
                  className="step-complete-img"
                />
              ) : (
                <div
                  data-testid={`step-${step.stepId - 1}`}
                  testid={`step-${step.stepId - 1}`}
                  className={`step-circle${isActive ? ' step-active' : ''}`}
                >
                  <p className="step-number">{step.stepId}</p>
                </div>
              )}
              <p
                className={`step-text${isActive ? ' step-text-active' : ''}${
                  isCompleted ? ' step-text-done' : ''
                }`}
              >
                {step.displayText}
              </p>
              {step.stepId < stepsList.length && (
                <div
                  className={`step-connector${
                    isCompleted ? ' connector-done' : ''
                  }`}
                />
              )}
            </li>
          )
        })}
      </ul>
      {renderStep()}
    </div>
  )
}

export default TravelTrip
