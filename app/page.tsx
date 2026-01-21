import Image from "next/image";
import Link from "next/link";

let states=[{ 
  link:"california",
  display:"California",
  description: "Californiais a State in the US."
},{
   link:"new-york",
  display:"New York",
  description: "New York is a State in the US."
},{
   link:"texas",
  display:"Texas",
  description: "Texas is a State in the US."
},{ 
   link:"florida",
  display:"Florida",
  description: "Florida is a State in the US."
},{
   link:"Ohio",
  display:"Ohio",
  description: "Ohiois a State in the US."
  },{
   link:"Adams",
  display:"Adams",
  description: "Adams a State in the US."
}]
export default function Home() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
  <p style={{   alignItems: "center" }} >Find top-rated doctors and medical  facilities in your area</p>

      <h2 style={{ marginBottom: "15px" }}>US States</h2>

      {states.map((state) => (
        <div
          key={state.link}
          style={{
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: "10px",
            marginBottom: "10px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <Image
            src={`/${state.link}.png`}
            alt={state.display}
            width={60}
            height={60}
          />

          <div>
            <Link
              href={`/${state.link}`}
              style={{ fontWeight: "bold", color: "blue", textDecoration: "none" }}
            >
              {state.display}
            </Link>
            <p style={{ fontSize: "13px", margin: "4px 0" }}>
              {state.description}
            </p>
          </div>
        </div>
      ))}

    </div>
  );
}

   