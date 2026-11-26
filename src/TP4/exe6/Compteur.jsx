import React, { Component } from 'react'

export default class Compteur extends Component {
    constructor(){
        super(props)
        this.state = {count:10,pas:2}
        this.incrementer = this.incrementer.bind(this)
        this.decrementer = thi.decrementer.bind(this)
    }
    incrementer(){
        this.setState({count:this.state.count+1})
    }
    decrementer(){
        this.setState({count:this.state.count-1})
    }
    reset(){
        this.setState({count:0})
    }
    
  render() {
    return (
      <div>
            count : {this.state.count} <br />
            pas : {this.state.pas} <br />
            <button onClick={this.incrementer}>incrementer</button>
            <button onClick={this.decrementer}>decrementer</button>
            <button onClick={()=>this.reset()}>reset</button>
      </div>
    )
  }
}
