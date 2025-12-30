import {Component} from "react";
import Child from "./Child";
import Cards from "./Cards";
import DefaultProps from "./components/DefaultProps";
// import cardDetails from "./data";

class App extends Component{
    render(){
      console.log(this.props);
      return (
        <>
            {/* <Child 
             ename="Mahi" 
             age={21}
             married={true}
             otherdetails={null}
             skills={["java","python"]}
             address={{area:"kphb",street:"brandfactory"}} 
             empdata={function(){console.log("hello")}}
             /> */}


      {/* <Child ename="Geetha" age={20}/>
      <Child ename="Raali" age={23}/> */}
      {/* <Cards
        imgSrc="https://sp.yimg.com/ib/th?&id=ODL.c92d8eb0575f1d563f0a411e60fbb0d1&w=116&h=146&c=4&dpr=2&rs=1"
        imgAlt="card-1"
        title="Rose"
        description=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ad!"
      />
      <Cards
        imgSrc="https://sp.yimg.com/ib/th?&id=ODL.13d3e051ee8c0a15a50b71cbe9a99b42&w=116&h=146&c=4&dpr=2&rs=1"
        imgAlt="card-1"
        title="Sunflower"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ad!"
      />
      <Cards
        imgSrc="https://sp.yimg.com/ib/th?&id=ODL.41f8d96b5319af7390346fad263adbd7&w=116&h=146&c=4&dpr=2&rs=1"
        imgAlt="card-1"
        title="lilly"
        description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ad!"
      /> */}
     {/* {cardDetails.map(res=>(
     <Cards imgSrc={res.imgSrc} imgAlt={res.imgAlt} title={res.title} description={res.description}
     />
     ))} */}
     {/* <Cards/> */}
     <DefaultProps userName="mahi_pinnoju" mobileNo={7995270359}/>
     </>
    );
    }
}
export default App