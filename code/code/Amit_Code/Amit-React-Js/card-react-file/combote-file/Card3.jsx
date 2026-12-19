
import Card2 from "./card2"

const Card3 = () =>{
    const  deta = [
        {
            id: 1,
            title: "Mobile",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6JbLEH29nipR55c0wktJ8-LN0FUVvx-eO9g&s",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        },
        {
            id: 2,
            title: "Mobile",
            img: "https://img.freepik.com/premium-vector/student-avatar-illustration-user-profile-icon-youth-avatar_118339-4395.jpg",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        },
        {
            id: 3,
            title: "Mobile",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6JbLEH29nipR55c0wktJ8-LN0FUVvx-eO9g&s",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        },
        {
            id: 4,
            title: "Mobile",
            img: "https://img.freepik.com/premium-vector/student-avatar-illustration-user-profile-icon-youth-avatar_118339-4395.jpg",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, libero?"
        }
    ]
    return(
        <div className="container">
            <div className="row">
                {deta.map((item) => (
                    <Card2 deta={item} key={item.id} />
                ))}
            </div>
        </div>
    )
}

export default Card3