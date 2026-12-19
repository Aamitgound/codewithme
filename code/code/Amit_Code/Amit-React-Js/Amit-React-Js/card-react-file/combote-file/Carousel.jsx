import'./Style.css'

const Carousel = () => {
    return(

         <div id="demo" className='carousel slide' data-bs-ride="carousel">
          <div className='carousel-indicators'> 
          <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className=" circle-button active spinner-grow"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="1" className='spinner-grow'></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="2" className='spinner-grow '></button>
          </div>

          <div className="carousel-inner"> 
            <div className="carousel-item active">
                <img src="public/img/view-3d-computer-device-with-peripheral-devices (1).jpg" alt="Los Angeles" className="d-block w-100" />
            </div>
            <div className="carousel-item active">
                <img src="public/img/view-3d-laptop-device-with-screen-keyboard (1).jpg" alt="Chicago" className="d-block w-100" />
            </div>
            <div className="carousel-item active">
                <img src="public/img/modern-monitor-elegant-table.jpg" alt="New York" className="d-block w-100" />
            </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                <span className="carousel-controle-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                <span className="carousel-controle-next-icon"></span>
            </button>
        </div>
    )
}

export default Carousel