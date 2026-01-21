import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import CityCard  from "@/app/components/city";

let cities =[{
  state: "california",
  cities: [{
    featured: true,
    city: "loss-angeles",
    display: "Loss Angeles",
    description: "Loss Angeles is a city in the US."
}, {
  featured: true,
   city: "san-francisco",
    display: "San Francisco",
    description: "San Francisco is a city in the US."
},{
 featured: true,
  city: "san-diego",
    display: "San Diego",
    description: "San Diego is a city in the US."
},{
  featured: true,
  city: "oakland",
    display: "Oakland",
    description: "Oakland is a city in the US."
},{
  featured: true,
city: "san-jose",
    display: "San Jose",
    description: "San Jose is a city in the US."
},{
 featured: true,
  city: "san-antonio",
    display: "San Antonio",
    description: " San Antonio is a city in the US."

}]
},
  { state: "new york",
  cities: [{
    featured: true,
    city: "Dutch",
    display: "Dutch",
    description: "Dutch is a city in the New york."
  }]
  },
  { state: "Texas",
  cities: [{
    featured: true,
    city: "Houston",
    display: "Houston",
    description: "Houston is a city in the Texas."
  }]
},{}]

export default function StatePage({ params }) {
  let citiesForState = cities.find(city=> city.state === params.state)?.cities
  return (
   <div  style={{ padding: "20px", fontFamily: "Arial" }}>
          <section style={{marginBottom:"40px"}}>
            <h3 style={{ marginBottom: "15px" }}>
  Featured Healthcare Destinations</h3>         
  <div style={{ display:"flex", flexDirection:"row",gap:"20px" }}>
  {citiesForState?.filter(city=> city.featured).map(city=> {
    return( 
      <Link href={`/${params.state}/${city.city}`} key={city.city} style={{textDecoration:"none", color:"black"}}>
  <div style={{border :"1px solid lightpink", borderRadius:"10px",  padding:"10px", width:"210px",display:"flex", flexDirection:"column", alignItems:"center"}}>
    <div style={{width:"150px", height:"150px", overflow:"hidden", borderRadius:"6px"}} >
    <img src={`/${city.city}.png`} width={300} height={200} 
    style={{ objectFit:"cover",borderRadius:"6px"}} />
    <h4 style ={{margin: "10px 0 5px"}}>{city.display}</h4>
    <p  style={{ fontSize: "13px", color: "#555" }}>{city.description}</p>
  </div>
  </div>
  </Link>
    )})}
    </div>
    </section>
 <section style={{margin:"20px", padding:"20px", height:"100%"}}>
    <h3 style={{ marginBottom: "15px" }}> All Location</h3>
    {citiesForState?.map(city=> {
      return(
        <Link href={`/${params.state}/${city.city}`} key={city.city} style={{textDecoration:"none", color:"black"}}>
        
            <div style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "10px",
                marginBottom: "10px",
                display: "flex",
                alignItems: "center",
                gap: "15px"
              }}
            >
            <img src={`/${city.city}.png`} width={60} height={40}
            style={{ borderRadius: "4px" }} />
         <div>
                <h4 style={{ margin: "0 0 4px" }}>
                  {city.display}
                </h4>
                <p style={{ fontSize: "13px", color: "#555" }}>
                  {city.description}
                </p>
              </div>
            </div>
          </Link>
        );}
    
      )}
      </section> </div> ); }