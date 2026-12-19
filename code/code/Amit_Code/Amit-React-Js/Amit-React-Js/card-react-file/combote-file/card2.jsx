import "./style.css"

function Card2 ({deta}){
    return(
        <div className="col-md-3 mt-2">
            <div className="card">
                <div className="card-img-top m-2">
                    <img src={deta.img} alt="" className="rounded-circle p-4" />
                </div>
                <div className="card-body">
                    <h3 className="text-center">{deta.title}</h3>
                    <p className="text-center">
                        {deta.text}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Card2 