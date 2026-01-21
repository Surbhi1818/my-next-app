
import Link from "next/link";


export default function DepartmentCard({ params, dept}) {
 return (
              <Link href={`/${params.state}/${params.city}/${dept.link}`} key={dept.link} style={{textDecoration:"none", color:"blue"}}>
               <div style={{border: "1px solid lightpink", borderRadius: "10px", padding:"10px", display:"flex", flexDirection:"column", alignItems:"center", width:"200px"}}>
                    <h3>{dept.display}</h3>
                    <p>{dept.description}</p>
               </div>
               </Link>
          )  } 
       