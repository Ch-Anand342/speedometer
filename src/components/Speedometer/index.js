// Write your code here
import {Component} from 'react'
import './index.css'

class Speedometer extends Component {
  state = {speed: 0}

  accelerate = () => {
    this.setState(prevState => {
      if (prevState.speed < 200) {
        return {speed: prevState.speed + 10}
      }
      return {speed: 200}
    })
  }

  breaking = () => {
    this.setState(prevState => {
      if (prevState.speed > 0) {
        return {speed: prevState.speed - 10}
      }
      return {speed: 0}
    })
  }

  render() {
    const {speed} = this.state

    return (
      <div className="container">
        <h1>SPEEDOMETER</h1>

        <img
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          alt="speedometer"
        />

        <h2>Speed is {speed}mph</h2>

        <p>Min Limit is 0mph, Max Limit is 200mph</p>

        <div className="btn-container">
          <button
            type="button"
            className="btn-accelerate"
            onClick={this.accelerate}
          >
            Accelerate
          </button>

          <button type="button" className="btn-break" onClick={this.breaking}>
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}

export default Speedometer
