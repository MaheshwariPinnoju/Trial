import {Component} from "react";
class HotelCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props.amenities
);
        return <div
            id="hotelCards">
            <h1>{this.props.title}</h1>
            <img 
            src={this.props.src} 
            alt={this.props.title}
            style={{width:"100px",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",

}}/>
            <p>{this.props.description}</p>
            <span>📍{this.props.location}</span>
            <strong>&#8377;{this.props.price}</strong>
            <p>
                Rating <span>{this.props.rating}</span>
            </p>
            {/* <p>amenities{this.props.ameneties.join(",")}</p> */}
            <strong>amenities</strong>
            <ol>
                {this.props.amenities.map(amenetie=>(
                <li>{amenetie}</li>
            )

            )}</ol>
        </div>
    }
}
export default HotelCards