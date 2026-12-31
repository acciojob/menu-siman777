import React, { useState } from 'react'
import Header from './Header'
import data from "../menuData"
import Card from './Card'

const App = () => {
    const [category, Setcategory] = useState("")
        return (
            <div>
                <Header Setcategory={Setcategory} />
                {
                    data.
                        filter(ele=>ele.category===category).
                        map((ele)=>{
                            <Card key={ele.id} info={ele}/>
                        })
                }
            </div>
        )
}

export default App;