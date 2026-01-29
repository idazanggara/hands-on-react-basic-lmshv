import React, { Component } from 'react'

class For2UncontrolledInput extends Component {
  constructor(props) {
    super(props)
    this.inputRef = React.createRef()
    this.ouputRef = React.createRef()

  }

  handleSubmit = () => {
    console.log(this.inputRef.current.value, "ini dari uncontrolled")
    alert(`Input value: ${this.inputRef.current.value}`)

    const value = this.inputRef.current.value
    this.ouputRef.current.textContent = `Value Nya:${value}`

  };

  render() {
    return (
      <div>
        <input type="text" ref={this.inputRef} />
        <button onClick={this.handleSubmit}>Submit</button>
        <p ref={this.ouputRef}>Value:</p>
      </div>
    )
  }
}


export default For2UncontrolledInput


