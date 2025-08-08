function login(){
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    auth.signInWithEmailAndPassword(email, password)
    .then(() => {
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('app').style.display = 'block';
        verificarPermissoes(email);
        carregarRelatorios(email);
    })
    .catch(err => alert(err.message));
}

<div class="card signup-card">
  <h2>Criar nova conta</h2>
  <input type="email" id="signup-email" placeholder="Email" />
  <input type="password" id="signup-password" placeholder="Senha" />
  <button onclick="signup()">Cadastrar</button>
</div>

<script>
function signup() {
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => alert('Conta criada com sucesso! Você já pode entrar.'))
    .catch(err => alert('Erro ao cadastrar: ' + err.message));
}
</script>

function logout(){
    auth.signOut().then(() => location.reload());
}

let isAdmin = false;

function verificarPermissoes(email){
    if(ADMIN_EMAILS.includes(email)){
        isAdmin = true;
        document.getElementById('form-container').style.display = 'block';
    }
}

function salvarRelatorio(){
    const targetEmail = document.getElementById('target-email').value;
    const data = document.getElementById('data').value;
    const valor = parseFloat(document.getElementById('valor-deixado').value);
    const sobra = parseFloat(document.getElementById('sobra-falta').value);
    const obs = document.getElementById('observacoes').value;
    db.collection('relatorios').add({
        userEmail: targetEmail,
        date: data,
        valorDeixado: valor,
        sobraFalta: sobra,
        observacoes: obs,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        alert('Relatório salvo');
        carregarRelatorios(auth.currentUser.email);
    });
}

function carregarRelatorios(email){
    let query = db.collection('relatorios');
    if(!isAdmin){
        query = query.where('userEmail', '==', email);
    }
    query.orderBy('date', 'desc').onSnapshot(snapshot => {
        const container = document.getElementById('lista-relatorios');
        container.innerHTML = '';
        snapshot.forEach(doc => {
            const data = doc.data();
            container.innerHTML += `
                <div class="card">
                    <strong>Data:</strong> ${data.date}<br>
                    <strong>Valor deixado:</strong> R$ ${data.valorDeixado}<br>
                    <strong>Sobra/Falta:</strong> R$ ${data.sobraFalta}<br>
                    <strong>Observações:</strong> ${data.observacoes || ''}
                </div>
            `;
        });
    });
}