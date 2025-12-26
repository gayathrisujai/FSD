import React from 'react'
import { IncAction,DecAction } from '../action'
import { connect } from 'react-redux'


const Counter2 = ({value,IncAction,DecAction}) => {

  return (
    <>
            <h3>Counter 2: {value}</h3>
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

export default connect(mapStateToProps,mapDispatchToProps) (Counter2)