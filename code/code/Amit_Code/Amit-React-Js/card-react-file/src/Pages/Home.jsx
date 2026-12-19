import Nav from "../../combote-file/nav"
import Navbar from "../../combote-file/Navbar"
import Carousel from "../../combote-file/Carousel"
import Card1 from "../../combote-file/Card1"
import Card3 from "../../combote-file/Card3"
import Heading from "../../combote-file/Heading"
import Line from "../../combote-file/paragraph"
import Add from "../../combote-file/Add"
import Tell from "../../combote-file/Tell"



function Home () {
    return(
        <>
       <Nav/>
       <Navbar />
       <div className="bg-info bg-opacity-25">
       <Carousel/>
       <Line/>
       <Card1 />
       <Card3 />
       <Heading/>
       <Add />
       <Tell/>
       </div>

        </>

    )
}

export default Home