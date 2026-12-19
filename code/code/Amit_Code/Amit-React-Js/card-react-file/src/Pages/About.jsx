import { useState } from "react"
import Nav from "../../combote-file/nav"
import Navbar from "../../combote-file/Navbar"
import Tell from "../../combote-file/Tell"

function About() {
    const [x, setx] = useState(1);
    const [y, sety] = useState(1);
    function Add2 (){
        sety(y + 1)
    }
    return (
    <>
    <Nav />
    <Navbar/>
    <button className="btn btn-danger" onClick={() => setx(x + 1)}>Add1</button>
    <button className="btn btn-danger" onClick={() => setx(x - 1)}>substract1</button>
    {x}
    <button className="btn btn-danger" onClick={Add2}>Add2</button>
    {y}
     <div className="container About m-4">
        <div className="row">
            <div className="col ms-5">
                <div className="row border-start border-danger border-2">
                    <h3>Complete Your Goals With us</h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet illo nulla consequatur distinctio praesentium explicabo quos iure. Eum, aliquid cumque!
                    </p>
                </div>
                <div className="row border-start border-danger border-2 mt-4">
                    <h3> Build your Career</h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet illo nulla consequatur distinctio praesentium explicabo quos iure. Eum, aliquid cumque!
                    </p>
                </div>
                <div className="row border-start border-danger border-2 mt-4">
                    <h3>See your performances</h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet illo nulla consequatur distinctio praesentium explicabo quos iure. Eum, aliquid cumque!
                    </p>
                </div>
            </div>
            <div className="col">
                <div id="demo" className='carousel slide' data-bs-ride="carousel">
          <div className='carousel-indicators'> 
          <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active spinner-grow"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="1" className='spinner-grow'></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="2" className='spinner-grow '></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="3" className='spinner-grow '></button>
          </div>

          <div className="carousel-inner"> 
            <div className="carousel-item active">
                <img src="https://thumbs.dreamstime.com/b/female-college-student-happy-girl-european-university-scholarship-uni-91749887.jpg" alt="Los Angeles" className="d-block w-100" />
            </div>
            <div className="carousel-item ">
                <img src="https://plus.unsplash.com/premium_photo-1663054815371-9aaf7004d9b2?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dW5pdmVyc2l0eSUyMHN0dWRlbnR8ZW58MHx8MHx8fDA%3D" alt="Chicago" className="d-block w-100" />
            </div>
            <div className="carousel-item ">
                <img src="https://media.istockphoto.com/id/1447889800/photo/two-college-student-female-friends-smiling-ready-for-classes-at-the-university-campus.jpg?s=612x612&w=0&k=20&c=IIxWOgexUu8DHDq_jPNMgPeoqsy77w9da_-9dUZeQD4=" alt="New York" className="d-block w-100" />
            </div>
            <div className="carousel-item ">
                <img src="https://media.istockphoto.com/id/517360603/photo/students-in-library.jpg?s=612x612&w=0&k=20&c=-sOd_a_yL8f2OH3wg6afSFe1bMPvw2BJFJBqGWB8Idk=" alt="New York" className="d-block w-100" />
            </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                <span className="carousel-controle-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                <span className="carousel-controle-next-icon"></span>
            </button>
        </div>
            </div>
        </div>
     </div>

    <Tell/>
    </>
    )
}

export default About