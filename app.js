const API = 'https://jsonplaceholder.typicode.com'

async function obtenerusuarios(){
    try {
        const respuesta = await fetch(API+'/users')
        const usuarios = await respuesta.json();
        
        renderizarUsuarios(usuarios);
    }
    catch {

    }
}

function renderizarUsuarios(usuarios) {
    const div = document.getElementById("users");
    tabla = '';   // limpiar antes de pintar
    let id = 0;

    usuarios.forEach((user) => {
        tabla+= `
            <button class="btn-solid btn-styled theme-inverse mt-5" onclick="obtenerInfo(${id})">${user.name}</button><br>
        `;

        id++;
        
        div.innerHTML = tabla;
    });
}

obtenerusuarios();

async function obtenerInfo(id){
    const respuesta = await fetch(API+"/users");
    const usuarios = await respuesta.json();
    const info = usuarios[id];

    const did = document.getElementById("id");
    const dname = document.getElementById("name");
    const dusername = document.getElementById("username");
    const demail = document.getElementById("email");
    const dstreet = document.getElementById("street");
    const dsuite = document.getElementById("suite");
    const dcity = document.getElementById("city");
    const dzipcode = document.getElementById("zipcode");
    const dlat = document.getElementById("lat");
    const dlng = document.getElementById("lng");
    const dphone = document.getElementById("phone");
    const dwebsite = document.getElementById("website");
    const dnameC = document.getElementById("nameC");
    const dcatchphrase = document.getElementById("catchphrase");
    const dbs = document.getElementById("bs");
    const div = document.getElementById("mas");

    did.textContent = info.id;
    dname.textContent = info.name;
    dusername.textContent = info.username;
    demail.textContent = info.email;
    dstreet.textContent = info.address.street;
    dsuite.textContent = info.address.suite;
    dcity.textContent = info.address.city;
    dzipcode.textContent = info.address.zipcode;
    dlat.textContent = info.address.geo.lat;
    dlng.textContent = info.address.geo.lng;
    dphone.textContent = info.phone;
    dwebsite.textContent = info.website;
    dnameC.textContent = info.company.name;
    dcatchphrase.textContent = info.company.catchPhrase;
    dbs.textContent = info.company.bs;
    div.innerHTML = `<button class="btn-solid theme-inverse" type="button" data-bs-toggle="menu" aria-expanded="false">
    Mas...
    </button>
        <div class="menu">
            <a class="menu-item" onclick="renderizarpost(${id})" data-bs-toggle="dialog" data-bs-target="#obtenerPost">Post</a>
            <a class="menu-item" onclick="obtenerAlbums(${id})" data-bs-toggle="dialog" data-bs-target="#obtenerAlbums">Albums</a>
            <a class="menu-item" onclick="obtenerTodos(${id})" data-bs-toggle="dialog" data-bs-target="#obtenerTodos">Todos</a>
        </div>`;

}


async function renderizarpost(id){
    try {
        const respuesta = await fetch(API+'/posts?userId='+(id+1))
        const posts = await respuesta.json();
        const tbody = document.getElementById("obtenerposts");

        tabla = '';   // limpiar antes de pintar
        let pos = 0;

        posts.map((post) => {
            tabla+= `
                <tr class="text-center">
                    <td><b>${post.id}</b></td>
                    <td><b>${post.title}</b></td>
                    <td><b>${post.body}</b></td>
                    <td><button class="btn-solid btn-styled theme-inverse" onclick="obtenerComentarios(${post.id})" data-bs-toggle="dialog" data-bs-target="#obtenerComentarios">Comentarios</button><br></td>
                </tr>
            `;

            pos++;
            
            tbody.innerHTML = tabla;
        });
    }
    catch {

    }
}

async function obtenerComentarios(pos){
    try {
        const respuesta = await fetch(API+'/comments?postId='+(pos))
        const comment = await respuesta.json();
        const tbody = document.getElementById("obtenercomentarios");

        console.log(comment)

        tabla = '';   // limpiar antes de pintar
        let id = 0;

        comment.map((comments) => {
            tabla+= `
                <tr class="text-center">
                    <td><b>${comments.id}</b></td>
                    <td><b>${comments.name}</b></td>
                    <td><b>${comments.email}</b></td>
                    <td><b>${comments.body}</b></td>
                </tr>
            `;

            id++;
            
            tbody.innerHTML = tabla;
        });
    }
    catch {

    }
}

async function obtenerAlbums(id){
    try {
        const respuesta = await fetch(API+'/albums?userId='+(id+1))
        const album = await respuesta.json();
        const tbody = document.getElementById("obteneralbums");

        console.log(album)

        tabla = '';   // limpiar antes de pintar
        let pos = 0;

        album.map((albums) => {
            tabla+= `
                <tr class="text-center">
                    <td><b>${albums.id}</b></td>
                    <td><b>${albums.title}</b></td>
                    <td><button class="btn-solid btn-styled theme-inverse" onclick="obtenerFotos(${albums.id})" data-bs-toggle="dialog" data-bs-target="#obtenerFotos">Fotos</button><br></td>
                </tr>
            `;

            pos++;
            
            tbody.innerHTML = tabla;
        });
    }
    catch {

    }
}

async function obtenerFotos(pos){
    try {
        const respuesta = await fetch(API+'/photos?albumId='+(pos))
        const photo = await respuesta.json();
        const tbody = document.getElementById("obtenerphotos");

        console.log(photo)

        tabla = '';
        let id = 0;

        photo.map((photos) => {
            tabla+= `
                <tr class="text-center">
                    <td><b>${photos.id}</b></td>
                    <td><b>${photos.title}</b></td>
                    <td><b>${photos.url}</b></td>
                    <td><b>${photos.thumbnailUrl}</b></td>
                </tr>
            `;

            id++;
            
            tbody.innerHTML = tabla;
        });
    }
    catch {

    }
}

async function obtenerTodos(id){
    try {
        const respuesta = await fetch(API+'/todos?userId='+(id+1))
        const todo = await respuesta.json();
        const tbody = document.getElementById("obtenertodos");

        console.log(todo)

        tabla = '';   // limpiar antes de pintar
        let pos = 0;

        todo.map((todos) => {
            tabla+= `
                <tr class="text-center">
                    <td><b>${todos.id}</b></td>
                    <td><b>${todos.title}</b></td>
                    <td><b>${todos.completed}</b></td>
                </tr>
            `;

            pos++;
            
            tbody.innerHTML = tabla;
        });
    }
    catch {

    }
}
