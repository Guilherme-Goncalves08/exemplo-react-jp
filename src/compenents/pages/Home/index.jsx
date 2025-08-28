import './style.css'
import Header from '../../../compenents/Header'
import Footer from '../../../compenents/Footer'

function Home() {
    return (
        <>

            <Header />
            <Header titulo={"Pagina about"} />
            <main>
                <List />
                <Images />
                <Header titulo={"FLAMENGO"} />
                <Form />
            </main>

            <Footer />

        </>
    )
}