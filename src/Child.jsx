import React,{Component} from 'react';
export default class Child extends Component{
     constructor(props){
        super(props)
     }

    render(){
        console.log(this.props);
        return (
            <div>
        <p>My name is {this.props.ename} and age is {this.props.age} and skills are {this.props.skills[1]} address is {this.props.address.street}</p>
         </div>
        )
    }
}