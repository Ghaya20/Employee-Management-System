
const AuthLayout =({leftTitle, leftDescription, children})=>{
    return(
        <div className="2xl:container mx-auto min-h-screen md:grid md:grid-cols-[48%_52%] ">
            {/* LeftPanel */}
            <section className="relative bg-[#16423C] min-h-72 flex flex-col justify-between px-9 py-5">
                <div className="text-xl text-white">
                    Empman
                </div>

                <div className="text-white flex flex-col items-center">
                    <p className="text-3xl font-bold ">{leftTitle}</p>
                    <p className="mt-3 max-w-xs text-sm ">{leftDescription}</p>
                </div>
                
                <div className="text-xs font-bold pb-7">
                    <p>@{new Date().getFullYear()} Empman </p>
                </div>
            </section>

            {/* Right Panel */}
            <section className="flex flex-col justify-center items-center min-h-140  ">
                {children}
            </section>
        </div>
    )

}
export default AuthLayout;