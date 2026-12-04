import "../styles/cvPage.css"
import { format } from "date-fns"

export default function CvPage({details}){
    return(<section className="page">
        <header>
            <h2>{details.name}</h2>
            <div>
                <h4>{details.phnNo}</h4>
                <h4>{details.email}</h4>
            </div>
        </header>
        <section className="about-me">
            <h3>About me</h3>
            <hr/>
            <p>
                {details.about}
            </p>
        </section>
        <section className="schl-info">
            <h3>Education</h3>
            <hr/>
            {details.eduExp.map(item=>{
                return(
                    <div key={item.eduId} className="schl-item">
                        <h4><span>{item.studyTitle}</span><span>{item.dateOfStudy === format(new Date(),"yyyy-MM-dd") ? "Current" : item.dateOfStudy}</span></h4>
                        <div>{item.schlName}</div>
                    </div>
                )
            })}
        </section>
        <section className="prof-info">
            <h3>Professional Experience</h3>
            <hr/>
            {details.profExp.map(item=>{
                return(
                    <div key={item.profId} className="prof-item">
                        <h4><span>{item.posTitle}</span><span>{item.startDate} - {item.endDate === format(new Date(),"yyyy-MM-dd") ? "Current" : item.endDate}</span></h4>
                        <h5>{item.compName}</h5>
                        <p>{item.resp}</p>
                    </div>
                )
            })}
        </section>
    </section>)
}