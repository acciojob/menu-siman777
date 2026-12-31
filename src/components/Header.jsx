import React from 'react'

const Header = (props) => {
    function handleClick(e){
        props.Setcategory(e.target.name);
        console.log(e.target.name)
    }

    return (
        <div className="categories">
            <button onClick={(e)=>props.Setcategory("")}>All</button>
            <button id="filter-btn-1" name="breakfast" onClick={handleClick}>Breakfast</button>
            <button id="filter-btn-2" name="lunch" onClick={handleClick}>Lunch</button>
            <button id="filter-btn-3" name="shakes" onClick={handleClick}>Shakes</button>
        </div>
    )
}

export default Header
