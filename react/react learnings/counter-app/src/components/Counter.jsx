import React from 'react'
// import { useState } from 'react'
import {IncAction,DecAction} from '../action'
import { connect } from 'react-redux'

const counter = ({value,IncAction,DecAction}) => {
    // const [count, setCount] = useState(0)

    return (
        <>
            <h3>Counter: {value}</h3>
            <button onClick={IncAction}> Increment </button><br /><br />
            <button onClick = {DecAction}> decrement </button>
                {/* <div>counter</div> */}
    </>
)
}

// mapping func for actions

const mapStateToProps=(state)=>({value:state})

// mapping func for actions

const mapDispatchToProps={
    IncAction,
    DecAction
}

export default connect(mapStateToProps,mapDispatchToProps) (counter)