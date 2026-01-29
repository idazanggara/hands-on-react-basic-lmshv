import React, { Component } from 'react'

class For1ControlledInput extends Component {
  constructor(props) {
    super(props)
    this.state = { value: '' }
  }

  handleChange = (e) => {
    // console.log(e, "ini event")

    this.setState({ value: e.target.value })
    console.log(this.state.value, "ini di handle change")

  };

  render() {
    return (
      <div>
        <input
          type="text"
          value={this.state.value}
          onChange={this.handleChange}
        />
        <p>Value: {this.state.value}</p>
      </div>
    )
  }
}
export default For1ControlledInput