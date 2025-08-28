function Header({ titulo = 'bem vindo' }) {
    return (
        <>
            <header id="header">
                <h1>{titulo}</h1>
                <a href="./page.html">navegar para page</a>
            </header>
        </>
    )
}
export default Header