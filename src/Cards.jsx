import {Component} from "react"
import HotelCards from "./components/cards/HotelCards";
import MovieCards from "./components/cards/MovieCards";
import FoodCards from "./components/cards/FoodCards";
import ProductCards from "./components/cards/ProductCards";
import { foodCards, hotelCards,movieCards,productCards } from "./data";
export default class Cards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(foodCards);
        console.log(productCards);
        return(
        //     <div>
        //     <img src={this.props.imgSrc} alt={this.props.imgAlt} style={{width:"100px"}} />
        //     <h1>{this.props.title}</h1>
        //     <p>{this.props.description}</p>
        //     </div>
 
        <>
        {/* <HotelCards/> */}
        <div style={{border:"solid blue 3px",display:"flex",flexWrap:"wrap",gap:"20px", padding:"10px", borderRadius:"20px", marginBottom:"10px" ,backgroundColor: "#f8fafc",           // light background
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    justifyContent: "space-evenly",backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",  }}>
        {hotelCards.map(hotelCard=>{
            return <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} description={hotelCard.description} price= {hotelCard.pricePerNight}rating= {hotelCard.rating}location={hotelCard.location} amenities={hotelCard.amenities}/>
        })}
        </div>
         <div style={{border:"solid red 3px",display:"flex",flexWrap:"wrap",gap:"20px", borderRadius:"20px", marginBottom:"10px",backgroundColor: "#f8fafc",           // light background
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    justifyContent: "space-evenly", }}>
        {foodCards.map(foodCard=>{
            return <FoodCards title={foodCard.title} src={foodCard.imgSrc} description={foodCard.description} category={foodCard.category} price= {foodCard.price} rating= {foodCard.rating} isVeg={foodCard.isVeg}/>
        })}
</div>
        <div style={{border:"solid violet 3px",display:"flex",flexWrap:"wrap",gap:"20px", borderRadius:"20px", marginBottom:"10px",backgroundColor: "#f8fafc",           // light background
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    justifyContent:"space-evenly" }}>
        {movieCards.map(movieCard=>{
            return <MovieCards title={movieCard.title} src={movieCard.imgSrc} description={movieCard.description} genre={movieCard.genre} releaseYear={movieCard.releaseYear} rating= {movieCard.rating} duration={movieCard.duration}/>
        })}
        </div>
     
         <div style={{border:"solid green 3px",display:"flex",flexWrap:"wrap",gap:"20px", borderRadius:"20px" ,backgroundColor: "#f8fafc",           // light background
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    justifyContent:"space-evenly"}}>
        {productCards.map(productCard=>{
            return <ProductCards title={productCard.title} src={productCard.imgSrc} description={productCard.description} brand={productCard.brand} price={productCard.price} rating= {productCard.rating} inStock={productCard.inStock}/>
        })}
        </div>
        </>
        );
    }
}