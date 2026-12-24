// 1. Seleccionamos los elementos del HTML con los que vamos a trabajar
const inputTarea = document.getElementById('input-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const listaTareas = document.getElementById('lista-tareas');

// 2. Creamos la función que agrega una nueva tarea a la lista
function agregarTarea() {
    const texto = inputTarea.value.trim(); // quitamos espacios vacíos al inicio y final

    // Si el usuario no escribió nada, no hacemos nada
    if (texto === '') {
        return;
    }

    // Creamos un elemento <li> nuevo en memoria
    const li = document.createElement('li');

    // Creamos el texto de la tarea (al hacer clic se tacha como completada)
    const span = document.createElement('span');
    span.textContent = texto;
    span.addEventListener('click', function () {
        li.classList.toggle('completada');
    });

    // Creamos el botón de eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Borrar';
    btnEliminar.className = 'btn-eliminar';
    btnEliminar.addEventListener('click', function () {
        li.remove();
    });

    // Metemos el texto y el botón dentro del <li>, y el <li> dentro de la lista <ul>
    li.appendChild(span);
    li.appendChild(btnEliminar);
    listaTareas.appendChild(li);

    // Limpiamos el cuadro de texto y devolvemos el cursor ahí
    inputTarea.value = '';
    inputTarea.focus();
}

// 3. Escuchamos el clic en el botón "Agregar"
btnAgregar.addEventListener('click', agregarTarea);

// 4. También permitimos agregar la tarea presionando la tecla "Enter"
inputTarea.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});