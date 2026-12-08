import { Component } from "react";
import "./App.css";

class Clock extends Component {
  constructor(props){
    super(props);
    this.control = props.control.setView(this);
  }
  componentDidMount() {
    this.applyTheme();
    this.control.startClock();
  }
  componentDidUpdate() {
    this.applyTheme();
  }
  componentWillUnmount() {
    this.control.stopClock();
  }
  applyTheme() {
    document.documentElement.dataset.theme = this.control.model.getState().theme;
  }
  render() {
    const { time, period } = this.control.getTimeParts();
    const { theme } = this.control.model.getState();
    return (
      <div id="center">
        <button className="theme-toggle" onClick={() => this.control.themeButtonHandler()}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
        <div className="time">{time}</div>
        <div className="period">{period}</div>
        <div className="countdown">{this.control.getCountdownString()}</div>
        <label className="time-input">
          Input Time Here:
          <input
            type="time"
            onChange={(event) => this.control.timeInputHandler(event.target.value)}
          />
        </label>
      </div>
    );
  }
}
export default Clock;
