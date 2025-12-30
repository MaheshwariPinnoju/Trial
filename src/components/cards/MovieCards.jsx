import {Component} from "react";
class MovieCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props.movieCards
);
        return <div
            id="hotelCards">
            <h1>{this.props.title}</h1>
            <img 
            src={this.props.src} 
            alt={this.props.title}
            style={{width:"100px"}}/>
            <p>{this.props.description}</p>
            {/* <p>Genre :<span>{this.props.genre}</span></p> */}
             <p><strong>Genre :</strong>{this.props.genre.join(",")}</p>
            {/* <strong>Genre :</strong>
            <ol>
                {this.props.genre.map(genre=>(
                <li>{genre}</li>
            )

            )}</ol> */}
            <p>ReleaseYear :<strong>{this.props.releaseYear}</strong></p>
            <p>
                Rating :<span>{this.props.rating}</span>
            </p>
            {/* <p>amenities{this.props.ameneties.join(",")}</p> */}
           <p>
            Duration :<span>
             {this.props.duration}</span>
             </p>
        </div>
    }
}
export default MovieCards