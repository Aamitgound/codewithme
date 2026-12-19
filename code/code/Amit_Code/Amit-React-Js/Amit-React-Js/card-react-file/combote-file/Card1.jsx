
import Card from "./Card"

const Card1 = () =>{
    const  data = [
        {
            id: 1,
            title: "Mobile",
            img: "public/img/download (1).jpeg",
            btn: "Read More",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        },
        {
            id: 2,
            title: "Mobile",
            img: "public/img/download (2).jpeg",
            btn: "Read More",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        },
        {
            id: 3,
            title: "Mobile",
            img: "public/img/download (3).jpeg",
            btn: "Read More",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        },
        {
            id: 4,
            title: "Mobile",
            img: "public/img/download (4).jpeg",
            btn: "Read More",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        }
    ]
    return(
        <div className="container">
            <div className="row">
                {data.map((item) => (
                    <Card data={item} key={item.id} />
                ))}
            </div>
        </div>
    )
}

export default Card1