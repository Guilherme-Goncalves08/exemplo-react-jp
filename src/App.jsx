import './App.css'
import Footer from './compenents/Footer/footer'
import Header from './compenents/Header'
import List from './compenents/List'
// import Form from './compenents/Form'
// import Images from './compenents/Images'
function App() {
  return (
    <>

      <Header />
      <main>
        <List />
        <Images />
        <Form />
      </main>

      <Footer />


    </>
  )
}

export default App
