// Variables globales
let feriadosOriginales = [];
let feriadosFiltrados = [];

// URL de la API - Usando archivo local para evitar problemas de CORS
const API_URL = 'assets/data/feriados.json';

// Inicializacion cuando el DOM esta listo
$(document).ready(function() {
    console.log('jQuery cargado correctamente');

    // Mostrar año actual
    $('#anio-actual').text('Año ' + new Date().getFullYear());

    // Cargar feriados al iniciar
    cargarFeriados();

    // Configurar eventos
    $('#btn-aplicar-filtros').on('click', aplicarFiltros);
    $('#btn-limpiar-filtros').on('click', limpiarFiltros);
    $('#btn-recargar').on('click', cargarFeriados);

    // Filtro en tiempo real para busqueda
    $('#filtro-buscar').on('input', function() {
        if ($(this).val().length >= 3 || $(this).val().length === 0) {
            aplicarFiltros();
        }
    });
});

/**
 * Funcion para consumir la API de feriados usando jQuery AJAX
 */
function cargarFeriados() {
    console.log('Iniciando carga de feriados desde la API...');

    // Mostrar loading
    mostrarLoading(true);
    ocultarError();

    // Consumir API con jQuery AJAX
    $.ajax({
        url: API_URL,
        method: 'GET',
        dataType: 'json',
        success: function(response) {
            console.log('Datos recibidos de la API:', response);

            // Guardar datos originales
            feriadosOriginales = response.data || [];
            feriadosFiltrados = [...feriadosOriginales];

            // Mostrar en tabla
            renderizarTabla(feriadosFiltrados);

            // Actualizar estadisticas
            actualizarEstadisticas(feriadosOriginales);

            // Ocultar loading
            mostrarLoading(false);

            console.log(`${feriadosOriginales.length} feriados cargados exitosamente`);
        },
        error: function(xhr, status, error) {
            console.error('Error al cargar feriados:', error);
            console.error('Status:', status);
            console.error('XHR:', xhr);

            mostrarLoading(false);
            mostrarError('No se pudieron cargar los feriados. Por favor, verifica tu conexion a internet e intenta nuevamente.');

            // Tabla vacia en caso de error
            $('#tbody-feriados').html('<tr><td colspan="6" class="text-center text-muted">No se pudieron cargar los feriados</td></tr>');
        }
    });
}

/**
 * Renderizar los feriados en la tabla HTML
 */
function renderizarTabla(feriados) {
    const tbody = $('#tbody-feriados');
    tbody.empty();

    if (feriados.length === 0) {
        tbody.html('<tr><td colspan="6" class="text-center text-muted">No se encontraron feriados con los filtros aplicados</td></tr>');
        return;
    }

    // Ordenar por fecha
    feriados.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Agregar cada feriado a la tabla
    feriados.forEach(function(feriado) {
        const fecha = new Date(feriado.date + 'T00:00:00');
        const fechaFormateada = formatearFecha(fecha);
        const diaSemana = obtenerDiaSemana(fecha);

        const irrenunciable = feriado.irrenunciable === '1';
        const badgeIrrenunciable = irrenunciable
            ? '<span class="badge bg-success">Si</span>'
            : '<span class="badge bg-secondary">No</span>';

        const badgeTipo = feriado.type === 'Religioso'
            ? '<span class="badge bg-info">Religioso</span>'
            : '<span class="badge bg-primary">Civil</span>';

        const comentarios = feriado.comments || '-';

        const fila = `
            <tr>
                <td><strong>${fechaFormateada}</strong></td>
                <td>${diaSemana}</td>
                <td>${feriado.title}</td>
                <td>${badgeTipo}</td>
                <td>${badgeIrrenunciable}</td>
                <td><small class="text-muted">${comentarios}</small></td>
            </tr>
        `;

        tbody.append(fila);
    });
}

/**
 * Actualizar estadisticas de feriados
 */
function actualizarEstadisticas(feriados) {
    const total = feriados.length;
    const irrenunciables = feriados.filter(f => f.irrenunciable === '1').length;
    const religiosos = feriados.filter(f => f.type === 'Religioso').length;

    $('#total-feriados').text(total);
    $('#feriados-irrenunciables').text(irrenunciables);
    $('#feriados-religiosos').text(religiosos);
}

/**
 * Aplicar filtros a los feriados
 */
function aplicarFiltros() {
    const filtroTipo = $('#filtro-tipo').val();
    const filtroIrrenunciable = $('#filtro-irrenunciable').val();
    const filtroBuscar = $('#filtro-buscar').val().toLowerCase();

    feriadosFiltrados = feriadosOriginales.filter(function(feriado) {
        // Filtro por tipo
        if (filtroTipo !== 'todos' && feriado.type !== filtroTipo) {
            return false;
        }

        // Filtro por irrenunciable
        if (filtroIrrenunciable === 'si' && feriado.irrenunciable !== '1') {
            return false;
        }
        if (filtroIrrenunciable === 'no' && feriado.irrenunciable === '1') {
            return false;
        }

        // Filtro por busqueda
        if (filtroBuscar && !feriado.title.toLowerCase().includes(filtroBuscar)) {
            return false;
        }

        return true;
    });

    renderizarTabla(feriadosFiltrados);
}

/**
 * Limpiar filtros
 */
function limpiarFiltros() {
    $('#filtro-tipo').val('todos');
    $('#filtro-irrenunciable').val('todos');
    $('#filtro-buscar').val('');

    feriadosFiltrados = [...feriadosOriginales];
    renderizarTabla(feriadosFiltrados);
}

/**
 * Formatear fecha a formato chileno (DD/MM/YYYY)
 */
function formatearFecha(fecha) {
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}/${mes}/${anio}`;
}

/**
 * Obtener nombre del dia de la semana
 */
function obtenerDiaSemana(fecha) {
    const dias = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
    return dias[fecha.getDay()];
}

/**
 * Mostrar/ocultar loading overlay
 */
function mostrarLoading(mostrar) {
    if (mostrar) {
        $('#loading-overlay').fadeIn();
    } else {
        $('#loading-overlay').fadeOut();
    }
}

/**
 * Mostrar mensaje de error
 */
function mostrarError(mensaje) {
    $('#texto-error').text(mensaje);
    $('#mensaje-error').removeClass('d-none').hide().fadeIn();
}

/**
 * Ocultar mensaje de error
 */
function ocultarError() {
    $('#mensaje-error').addClass('d-none');
}
