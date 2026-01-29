import React, { Component } from 'react'

class For4SimpleFormMore extends Component {
  constructor(props) {
    super(props)
    this.state = {
      namasatu: '',
      email: '',
      error: ''
    }
  }

  handleChange = ({ target: { name, value } }) => {
    this.setState(
      {
        // [e.target.name]: e.target.value
        [name]: value
      }
    )
  }


  handlenameChange = (e) => {
    this.setState({ namasatu: e.target.value })
  }

  handleemailChange = (e) => {
    this.setState({ email: e.target.value })
  }

  handleSubmit = (e) => {
    e.preventDefault()
    const { namasatu, email } = this.state
    if (namasatu === '' || email === '') {
      this.setState({ error: 'All fields are required' })
    } else {
      this.setState({ error: '' })
      alert('Form submitted')
    }
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          name="namasatu"
          placeholder="Name"
          value={this.state.namasatu}
          onChange={this.handleChange}
        // onChange={this.handlenameChange}
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={this.state.email}
          onChange={this.handleChange}
        // onChange={this.handleemailChange}
        />
        <br />
        <button
          type="submit"
        >
          Submit
        </button>
        {this.state.error && <p>{this.state.error}</p>}
        {this.state.namasatu && <p>Your name is: {this.state.namasatu}</p>}
        {this.state.email && <p>Your email is: {this.state.email}</p>}
      </form>
    )
  }
}

export default For4SimpleFormMore