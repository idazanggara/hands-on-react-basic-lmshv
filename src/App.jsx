import React from 'react'
import './App.css'
import Button from './components/Button'
import For1ControlledInput from './components/formulir/For1ControlledInput'
import For2UncontrolledInput from './components/formulir/For2UncontrolledInput'
import For3SimpleForm from './components/formulir/For3SimpleForm'
import For4SimpleFormMore from './components/formulir/For4SimpleFormMore'

class App extends React.Component {
  // kita taroh logic disini
  constructor() {
    super()
    this.state = {
      judul: 'Belajar React JS',
      count: 0,
      isLogin: true,
      isActive: false,
      hobbies: ['coding', 'reading', 'gaming']
    }
  }

  handleClick = () => {
    // console.log("jalan")
    this.setState((prevState) => {
      return {
        // count: this.state.count + 1
        count: prevState.count + 1
      }
    })

  }

  // untuk merender tampilan
  render() {
    return (
      <>
        {/* <h1>{this.state.judul}</h1>
        <h2>Count: {this.state.count}</h2>
        <button onClick={this.handleClick}> Tambah</button>
        <Button title="Download" isi="ini isi" />
        <Button title="Upload" isi="ini isi" />
        <Button title="Delete" isi="ini isi" />

        {
          this.state.isLogin ? <h1>Welcome back</h1> : <h1>Please login</h1>
        }

        {this.state.isLogin ? this.state.isActive ? <h1>Welcome back</h1> : <h1>Please Turn On</h1> : <h1>Please login</h1>} */}

        {/* <ul>
          // <li>{this.state.hobbies[1]}</li>
          {this.state.hobbies.map((hobby, index) => {
            return <li key={index}>{hobby}</li>
          })}
        </ul> */}
        <For1ControlledInput />
        <hr />
        <For2UncontrolledInput />
        <hr />
        <For3SimpleForm />
        <hr />
        <For4SimpleFormMore />

      </>
    )
  }
}

export default App


