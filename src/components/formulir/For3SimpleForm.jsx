import React, { Component } from 'react'

class For3SimpleForm extends Component {
  constructor(props) {
    super(props)
    this.state = { name: '', error: '', email: '' }
  }

  handleChange = (e) => {
    this.setState({ name: e.target.value })
  }

  handleSubmit = (e) => {
    e.preventDefault() // prevent default form submission behavior
    if (this.state.name === '' && this.state.email === '') {
      this.setState({ error: 'Name and Email are required' })
    } else {
      this.setState({ error: '' })
      this.setState({ email: e.target.emailSatu.value })
      alert('Form submitted')
    }


  }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        {/* const input = {
          type: "text",
          value: this.state.name,
          onChange: this.handleChange
        } */}
        <br />
        <input
          type="text"
          value={this.state.name}
          onChange={this.handleChange}
        />
        <br />
        <input
          type="email"
          name="emailSatu"
        />
        <br />
        <button type="submit">Submit</button>
        {this.state.error && <p>{this.state.error}</p>}
        {this.state.name && <p>Your name is: {this.state.name}</p>}
        {this.state.email && <p>Your email is: {this.state.email}</p>}
      </form>
    )
  }
}

export default For3SimpleForm