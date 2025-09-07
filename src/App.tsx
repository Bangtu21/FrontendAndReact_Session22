import React from 'react'
import Header from './components/header/Header'
import Main from './components/main/Main'
import 'bootstrap/dist/css/bootstrap.min.css'
import Exercise01 from './components/PTIT_CNTT3_IT104_Session22_Exercise01/Exercise01'
import Exercise02 from './components/PTIT_CNTT3_IT104_Session22_Exercise02/Exercise02'
import Exercise03 from './components/PTIT_CNTT3_IT104_Session22_Exercise03/Exercise03'
import Exercise04 from './components/PTIT_CNTT3_IT104_Session22_Exercise04/Exercise04'
import Exercise05 from './components/PTIT_CNTT3_IT104_Session22_Exercise05/Exercise05'
import Exercise06 from './components/PTIT_CNTT3_IT104_Session22_Exercise06/Exercise06'
import Exercise07 from './components/PTIT_CNTT3_IT104_Session22_Exercise07/Exercise07'
import Exercise08 from './components/PTIT_CNTT3_IT104_Session22_Exercise08/Exercise08'
import Exercise09 from './components/PTIT_CNTT3_IT104_Session22_Exercise09/Exercise09'

export default function App() {
  return (
    <div>
      {/* <div>
        <Header></Header>
        <Main></Main>
      </div> */}

      <h3>Bài 1</h3>
      <Exercise01></Exercise01>
      <hr />

      <h3>Bài 2</h3>
      <Exercise02></Exercise02>
      <hr />

      <h3>Bài 3</h3>
      <Exercise03></Exercise03>
      <hr />

      <h3>Bài 4</h3>
      <Exercise04></Exercise04>
      <hr />

      <h3>Bài 5</h3>
      <Exercise05></Exercise05>
      <hr />

      <h3>Bài 6</h3>
      <Exercise06></Exercise06>
      <hr />

      <h3>Bài 7</h3>
      <Exercise07></Exercise07>
      <hr />

      <h3>Bài 8</h3>
      <Exercise08></Exercise08>
      <hr />
      <h3>Bài 9</h3>
      <Exercise09></Exercise09>
    </div>
  )
}
