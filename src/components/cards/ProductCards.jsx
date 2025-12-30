import {Component} from "react";
class ProductCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props.ProductCards
);
        return  <div
            id="productCards">
            <h1>{this.props.title}</h1>
            <img 
            src={this.props.src} 
            alt={this.props.title}
            style={{width:"100px"}}/>
            <p>{this.props.description}</p>
            <p>Brand :<span>{this.props.brand}</span></p>
            <p>Price :<strong>&#8377;{this.props.price}</strong></p>
            <p>
                Rating <span>{this.props.rating}</span>
            </p>
            {/* <p>amenities{this.props.ameneties.join(",")}</p> */}
            <strong>inStock : <span>{this.props.inStock ? "true" : "false"}</span>
</strong>

          
            </div>
    }
}
export default ProductCards