import Link from "next/link";


let doctors =[
    { link :"john",name:"Dr. John Smith",specialty:"Cardiologist",experience: "15 years"},
    { link : "Emily", name:"Dr. Emily Davis",specialty:"Dermatologist",experience: "10 years"},
    {name:"Dr. Michael Brown",specialty:"Neurologist",experience: "12 years"},
    {name:"Dr. Sarah Johnson",specialty:"Pediatrician",experience: "8 years"},
    {name:"Dr. David Wilson",specialty:"Orthopedic Surgeon",experience: "20 years"},  
    {name:"Dr. Linda Martinez",specialty:"Ophthalmologist",experience: "14 years"},
    { link :"Daniel",name:"Dr. Daniel Garcia",specialty:"Cardiologist",experience: "11 years"},
    { link :"Sophia",name:"Dr. Sophia Rodriguez",specialty:"Dermatologist",experience: "9 years"}
]
export default function DepartmentPage({params}){

    return(
        <div>
            <header style={{alignItems:"center", justifyContent:"center", display:"flex", flexDirection:"column", gap:"20px"}}>
           
<h1> {params.state.toUpperCase()}</h1>
  <p>Find top-rated doctors and medical  facilities in your area</p>
            </header>
            <section style={{margin:"20px", padding:"20px"}}>
                <h3> All Doctors </h3>
                {doctors.map(doc=>{
                    return(
                        <Link href={`/${params.state}/${params.city}/${params.departments}/${doc.link}`} key={doc.link} style={{textDecoration:"none", color:"blue"}}>
                        <div style={{border: "1px solid lightpink", borderRadius: "10px", padding:"10px", margin:"10px", display:"flex", flexDirection:"column", width:"400px"}}>
                            <h4>{doc.name}</h4>
                            <p> Exp-{doc.experience}</p>
                            
                        </div>
                </Link>)})}

                </section>
               
   </div>
    );

