import { Outlet } from "react-router-dom"
import Footer from "./compnents/Footer"
import Header from "./compnents/Header"


function AppLayout() {
  return(
    <div>
      <div className="2xl:container mx-auto bg-[#E9EFEC] bg-cover min-h-screen">
        <Header/>
        <Outlet/>
        <Footer/>
      </div>
    </div>
  )
}

export default AppLayout
