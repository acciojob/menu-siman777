import React, { useState } from 'react'
import Header from './Header'
import data from "../menuData"
import Card from './Card'

const App = () => {
    const [category, Setcategory] = useState("")
        return (
            <div id="main">
                <Header Setcategory={Setcategory} />
                {
                    data.
                        filter(ele=>category==="" || ele.category===category).
                        map((ele)=>(
                            <Card key={ele.id} info={ele}/>
                        ))
                }
            </div>
        )
}

export default App;