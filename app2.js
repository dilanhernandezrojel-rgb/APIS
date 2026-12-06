const API_KEY = '982d1ac94a6d1e30f505e46b08d9cdff'; 
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

let ciudadActual = null;

const $ = (id) => document.getElementById(id);

// Asigna valor a un input por su id
const setValor = (id, valor) => {
    $(id).value = valor ?? '';
};

const formatearHora = (timestamp, offsetSegundos) =>
    new Date((timestamp + offsetSegundos) * 1000).toISOString().slice(11, 16);

async function obtenerClima(ciudad) {
    const url = `${API_URL}?q=${encodeURIComponent(ciudad)}&appid=${API_KEY}&units=metric&lang=es`;
    const response = await fetch(url);
    if (!response.ok) {
        if (response.status === 401) throw new Error('API key inválida o aún no activada (puede tardar hasta 2 horas).');
        if (response.status === 404) throw new Error('Ciudad no encontrada.');
        throw new Error(`Error HTTP ${response.status}`);
    }
    return response.json();
}

function mostrarClimaEnModal(clima) {
    $('modalClimaLabel').textContent = `Clima en ${clima.name}`;

    const icono = $('icono');
    icono.src = `https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png`;
    icono.alt = clima.weather[0].description;
    icono.classList.remove('d-none');
    $('tempGrande').textContent = `${Math.round(clima.main.temp)}°C`;
    $('descripcionGrande').textContent = clima.weather[0].description;

    setValor('ciudad', clima.name);
    setValor('pais', clima.sys.country);
    setValor('lat', clima.coord.lat);
    setValor('lng', clima.coord.lon);

    setValor('temp', clima.main.temp);
    setValor('sensacion', clima.main.feels_like);
    setValor('tempMin', clima.main.temp_min);
    setValor('tempMax', clima.main.temp_max);

    setValor('humedad', clima.main.humidity);
    setValor('presion', clima.main.pressure);
    setValor('viento', clima.wind.speed);
    setValor('nubes', clima.clouds.all);
    setValor('visibilidad', (clima.visibility / 1000).toFixed(1));

    setValor('amanecer', formatearHora(clima.sys.sunrise, clima.timezone));
    setValor('atardecer', formatearHora(clima.sys.sunset, clima.timezone));
}

async function cargarCiudad(ciudad) {
    ciudadActual = ciudad;
    $('cargando').classList.remove('d-none');
    $('contenido').classList.add('d-none');
    $('error').classList.add('d-none');

    try {
        const clima = await obtenerClima(ciudad);
        mostrarClimaEnModal(clima);
        $('contenido').classList.remove('d-none');
    } catch (error) {
        console.error('Error al obtener clima:', error);
        $('error').textContent = error.message;
        $('error').classList.remove('d-none');
    } finally {
        $('cargando').classList.add('d-none');
    }
}

$('botones-ciudades').addEventListener('click', (e) => {
    const boton = e.target.closest('button[data-ciudad]');
    if (boton) {
        cargarCiudad(boton.dataset.ciudad);
    }
});

$('btnActualizar').addEventListener('click', () => {
    if (ciudadActual) cargarCiudad(ciudadActual);
});