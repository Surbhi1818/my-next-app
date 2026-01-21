

export default function RootLayout({
  children, params
}: Readonly<{
    children: React.ReactNode;
    params: string
}>) {
  return (
    <div>
      <header style={{alignItems:"center", justifyContent:"center", display:"flex", flexDirection:"column", gap:"20px" ,marginTop:"20px"}}>

  </header>
  {children}
    </div>
  );
}