import "../styles/cvPage.css"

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
    </section>)
}