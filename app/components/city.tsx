
import Link from "next/link";
import Image from "next/image";

export default function CityCard({ params, city, direction, imageHeight, imageWidth}) {
     return (
    <Link href={`/${params.state}/${city.city}`} key={city.city} style={{textDecoration:"none", color:"black"}}>
   <div style={{border: "1px solid lightpink", borderRadius: "10px", padding:"10px", margin:"10px", display:"flex", flexDirection:"cdirection"}}>
    <Image src={`/${city.city}.png`} width={imageWidth} height={imageHeight}  />
    <h4>{city.display}</h4>
    <p>{city.description}</p>
   </div>
   </Link>
  )
}