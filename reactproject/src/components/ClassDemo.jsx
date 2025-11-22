import { Component } from "react"

class ClassDemo extends Component{
 
    constructor(){
       super()
       this.state={
        counter:0
       }
    }
 
    inc =()=>{  this.setState({counter: this.state.counter+1})   }
 
    dec=()=>{  this.setState({counter: this.state.counter-1})   }
    render(){
        return(
            <>
              Current Counter : {this.state.counter}
              <button onClick={this.inc}>Increment</button>
              <button onClick={this.dec}>Decrement</button>
            </>
        )
    }
}

export default ClassDemo
//export  ClassDemo

class Myclass extends Component{
    constructor(){
        super()
        this.state={
            counter:0,
        }
    }
}