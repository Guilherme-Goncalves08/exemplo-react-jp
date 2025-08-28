// import './style.css'

function Form(){
    return(
         <section class="last taste">
          <h2>formulario simples</h2>
          <form>
            <div>
              <label for="nome">Nome:</label>
              <input type="text" nome="nome" id="nome" require/>
            </div>

            <div>
              <label for="email">Email</label>
              <input type="email" name="email" id="email"/>
            </div>

            <div>
              <label for="mensagem">Mensagem</label>
              <textarea name="mensagem" id="mensagem"></textarea>
            </div>
            <div>
              <label for="idade">idade</label>
              <input type="number" id="idade" min="18" max="30"/>
            </div>
            <div>
              <label for="cor">cor</label>
              <input type="color" name="cor" id="cor"/>
            </div>
            <div>
              <label for="anexo">anexo</label>
              <input type="file" name="arquivo" id="arquivo"/>
            </div>
            <button type="submit">Enviar</button>
            <button id='buttonExemplojs' type="buttonExemplojs">Exemplo Js</button>
          </form>
        </section>
    )
}
export default Form