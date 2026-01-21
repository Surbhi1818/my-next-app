

let doctorProfile ={
    name: "Dr. John Smith",
    specialty: "Cardiologist",
    experience: "15 years",
    featured:true,

}

export default function DoctorProfilePage({params}) {

    return (
        <div>
            <header style={{ alignItems: "center", justifyContent: "center", display: "flex", flexDirection: "column", gap: "10px" }}>
                <h1>{doctorProfile.name}</h1>
                
                </header>
                
                <section style={{margin:"10px", padding:"10px" }}>
                    <h2> Basic info</h2>
                    <p>{doctorProfile.name}</p>


                </section>
                <section  style={{margin:"10px", padding:"10px" }}>
                    <h2> About</h2>
                    <p>{doctorProfile.specialty}</p>
                    <p>Experience: {doctorProfile.experience}</p>


                </section>
<section style={{margin:"10px", padding:"10px"}}>
    <h2> Contact Details</h2>
    <p>Email:dr.john@12345</p>
    <p>Phone: +1-234-567-8901</p>
    <p>United State</p>

</section>
<section style={{margin:"10px", padding:"10px"}}>
    <h2>FAQs</h2>
    <p>Q: What are your consultation hours?</p>
    <p>A: Monday to Friday, 9 AM to 5 PM</p>
    <p>Q: Do you accept insurance?</p>
    <p>A: Yes, we accept most major insurance providers.</p>
    <p>Q: Booking time</p>
    <p>A: Appointments can be booked online or by calling our office.</p>
    <p>Q: Appointments Fee</p>
    <p>A: The standard consultation fee is $150.</p>
    <p>Q: How can I schedule an appointment?</p>
    <p>A: You can book an appointment online or by calling our office.</p>

</section>
               
        </div>
    )
}
