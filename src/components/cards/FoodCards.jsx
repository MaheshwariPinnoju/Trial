import {Component} from "react";
class FoodCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props.FoodCards
);
        return  <div
            id="foodCards">
            <h1>{this.props.title}</h1>
            <img 
            src={this.props.src} 
            alt={this.props.title}
            style={{width:"100px", borderRadius:"50px"}}/>
            <p>{this.props.description}</p>
            <p>Category :<span>{this.props.category}</span></p>
            <p>Price :<strong>&#8377;{this.props.price}</strong></p>
            <p>
                Rating <span>{this.props.rating}</span>
            </p>
            {/* <p>amenities{this.props.ameneties.join(",")}</p> */}
            <strong>isVeg : <span>{this.props.isVeg ? "true" : "false"}</span>
</strong>

          
            </div>
    }
}
export default FoodCards