import'./style.css'

const Nav = () => {
    return (
        <nav className="navbar bg-dark">
            <ul className='nav-head'>
            <label htmlFor="langauge" className='text-white'>Langauge</label>
            <select name="langauge" id="langauge" className='bg-dark text-white ps-1'>
                    <option value="Hindi">Hindi</option>
                    <option value="Tamil">Tamil</option>
                    <option value="Telgu">Telgu</option>
                    <option value="English">English</option>
                    <option value="Chines">Chines</option>
                    <option value="Japanes">Japanes</option>
            </select>
            <label htmlFor="none" className='ms-3 text-white'>Country</label>
            <select name="none" id="none" className='bg-dark text-white ps-1'>
                    <option value="india" className=''>india</option>
                    <option value="USA">USA</option>
                    <option value="UAE">UAE</option>
                    <option value="China">China</option>
                    <option value="Brazile">Brazile</option>
                    <option value="Japan">Japan</option>
            </select>
            </ul>
        </nav>

    )
}

export default Nav 