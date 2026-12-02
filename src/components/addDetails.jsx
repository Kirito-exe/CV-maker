import GenInfo from "./genInfo.jsx"
import "../styles/addDetails.css"

export default function AddDetails({details, setDetails}){
    return(
        <section className="sidebar">
            <GenInfo details={details} setDetails={(value)=>{setDetails(value)}} />
        </section>
    )
}