const form = document.getElementById('formularioID');

if(form) {
    form.addEventListener('submit', function(event){
        event.preventDefault();

        const userNombre = document.getElementById('userNombre').value.trim();
        const userNumCuenta = document.getElementById('userNumCuenta').value.trim();
        const userCharla = document.getElementById('userCharla').value.trim();
        const userCupoMax = document.getElementById('userCupoMax').value.trim();

        if(!userNombre || !userNumCuenta || !userCharla){
            alert('Todos los campos son obligatorios');
            return;
        }

        const alumno = {
            userNombre: userNombre,
            userNumCuenta: userNumCuenta,
            userCharla: userCharla,
            userCupoMax: userCupoMax
        };

        if(localStorage.getItem('panelistas') === null) {
            let panelistas = [];
            panelistas.push(alumno);
            localStorage.setItem('panelistas', JSON.stringify(panelistas));
        } else {
            let panelistas = JSON.parse(localStorage.getItem('panelistas'));
            panelistas.push(alumno);
            localStorage.setItem('panelistas', JSON.stringify(panelistas));
        }

        alert('Registro realizado con éxito');

        document.getElementById('formularioID').reset();

        console.log('Alumno registrado: ', alumno);    
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const contenedor = document.getElementById('secListado');

    if (!contenedor) return;

    const panelistas = JSON.parse(localStorage.getItem('panelistas')) || [];

    if(panelistas.length === 0) {
        contenedor.innerHTML += `<p>No hay alumnos registrados</p>`;
        return;
    }

    const tabla = document.createElement('table');
    tabla.className = 'tablaDatos';

    tabla.innerHTML = `
        <thead>
            <tr>
                <th>Nombre</th>
                <th>Número de Cuenta</th>
                <th>Charla</th>
            </tr>
        </thead>
        <tbody id="cuerpoTabla"></tbody>`;

    contenedor.appendChild(tabla);
    const cuerpoTabla = document.getElementById('cuerpoTabla');
    panelistas.forEach(alumno => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${alumno.userNombre}</td>
            <td>${alumno.userNumCuenta}</td>
            <td>${alumno.userCharla}</td>`;
            cuerpoTabla.appendChild(fila);
    });
});