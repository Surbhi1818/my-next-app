import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import DepartmentCard  from "@/app/components/department";


let departments =[ 
     {link:"cardiology",
           display:"Cardiology",
           description: "Cardiology Department specializes is heart related issues.",
           featured:true,
     },
     {link:"dermatology",
           display:"Dermatology",
           description: "Dermatology Department specializes is skin related issues.",
               featured:true
     },
     {link:"neurology",
           display:"Neurology",
           description: "Neurology Department specializes is brain related issues.",
            featured:false
     },
     {link:"pediatrics",
           display:"Pediatrics",
           description: "Pediatrics Department specializes is child related issues.",
            featured:false
     },
     {link:"orthopedics",
           display:"Orthopedics",
           description: "Orthopedics Department specializes is bone related issues.",
            featured:false
     },
     {link:"ophthalmology",
               display:"Ophthalmology",
               description: "Ophthalmology Department specializes is eye related issues.",
                featured:true
     }
     
];



function DepartmentCardLocal({ params, dept }) {
  return (
    <Link
      href={`/${params.state}/${params.city}/${dept.link}`}
      style={{ textDecoration: "none", color: "Blue" }}
    >
      <div
        style={{
          border: "1px solid lightpink",
          borderRadius: "10px",
          padding: "12px",
          width: "220px",
          background: "#fff",
          transition: "all 0.2s",
          cursor: "pointer"
        }}
      >
        <h4 style={{ marginBottom: "6px" }}>{dept.display}</h4>
        <p style={{ fontSize: "13px", color: "#555555" }}>
          {dept.description}
        </p>
      </div>
    </Link>
  );
}

export default function StatePage({ params }) {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <header style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1>{params.city.toUpperCase()}</h1>
        <p style={{ color: "black" }}>

        </p>
      </header>

      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ marginBottom: "15px" }}>
          Featured Departments
        </h3>

        <div style={{ display: "flex", gap: "20px"}}>
          {departments
            .filter(dept => dept.featured)
            .map(dept => (
              <DepartmentCardLocal
                key={dept.link}
                params={params}
                dept={dept}
              />
            ))}
        </div>
      </section>

      <section>
        <h3 style={{ marginBottom: "15px" }}>
          All Departments
        </h3>

        <div style={{ display: "flex", gap: "20px",  flexDirection:"column" }}>
          {departments.map(dept => (
            <DepartmentCardLocal
              key={dept.link}
              params={params}
              dept={dept}
            />
          ))}
        </div>
      </section>

    </div>
  );
}
