import "./style.css"


function Card ({data}){
    return(
        <div className="col-md-3">
            <div className="card">
                <div className="card-img-top m-2">
                    <img src={data.img} alt="" />
                </div>
                <div className="card-body">
                    <h3 className="text-center">{data.title}</h3>
                    <p className="text-center">
                        {data.text}
                    </p>
                    <a href="#" className="btn btn-primary ">{data.btn}</a>
                </div>
            </div>
        </div>
    )
}

export default Card 