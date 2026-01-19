export default function Home() {
    return(
        <div style={{textAlign: 'center', marginTop:'50px'}}>
            <h1>Bienvenido al juego del Robot</h1>
            <p>Este juego permite colocar un robot en un tablero y moverlo, girarlo y colocar paredes</p>
            <Link to='/game'>
            <button style={{padding:'10px 20px', marginTop: '20px'}}>Jugar</button></Link>
        </div>
    )
}