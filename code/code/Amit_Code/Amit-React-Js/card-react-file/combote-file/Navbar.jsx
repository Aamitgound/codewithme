import { Link } from 'react-router-dom'
import './Style.css'


const Navbar = () => {
    return (
         <nav className="navbar navbar-expand-sm ">
        <div className="container-fluid">
          <a className="navbar-brand ps-5 text-dark" href="#">
            <img src="https://st2.depositphotos.com/1005920/6400/i/450/depositphotos_64003153-stock-photo-apps-flat-icon.jpg" alt="avtar-logo" style={{width: "40px"}} className="rounded-pill" />
            worldwideweb
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
           <span className="navbar-toggle-icon"></span>
          </button>
          <div className="collapse navbar-collapse pe-5" id="#mynavbar">
            <ul className="navbar-nav ms-auto ">
               <li className="nav-item">
                <Link className="nav-link text-dark " to="/">Home</Link>
               </li>       
               <li className="nav-item">
                <Link className="nav-link text-dark" to="/Services">Services</Link>
               </li>
               <li className="nav-item">
                <Link className="nav-link text-dark" to="/Blog">Blog</Link>
               </li>
               <li className="nav-item">
                <a className="nav-link text-dark " href="#">Contact Us</a>
               </li>
               <li className="nav-item">
                <Link className="nav-link text-dark" to="/about">About us</Link>
               </li>
            </ul>
            </div>
          </div>
        </nav>
       
    )
}
export default Navbar