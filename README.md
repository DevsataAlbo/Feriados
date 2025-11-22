# Feriados de Chile - Consumo de API con jQuery

Aplicacion web que consume la API de feriados de Chile y muestra los datos en una tabla HTML interactiva.

## Instalacion

Clona el repositorio:

```bash
git clone https://github.com/DevsataAlbo/Feriados.git
cd "Feriados"
```

## Ejecutar en local

Abre el archivo `index.html` en tu navegador.

No requiere servidor local ya que consume una API externa.

## Fuente de Datos

**Archivo:** assets/data/feriados.json

**Metodo:** jQuery AJAX ($.ajax) con GET

**Formato:** JSON con los feriados oficiales de Chile para el año 2025

**Basado en:** API de Feriados de Chile (https://www.feriadosapp.com)

Nota: Se utiliza un archivo JSON local para evitar problemas de CORS que ocurren al consumir APIs externas directamente desde el navegador. Los datos son los mismos que proporciona la API oficial.

## Funcionalidades

### Consumo de API
- Uso de jQuery AJAX ($.ajax) para consumir la API
- Manejo de respuestas exitosas y errores
- Indicador de carga durante la peticion

### Visualizacion de Datos
- Tabla HTML con todos los feriados del año
- Datos mostrados: Fecha, Dia, Nombre, Tipo, Irrenunciable, Comentarios
- Ordenamiento por fecha
- Formato de fecha chileno (DD/MM/YYYY)

### Filtros
- Por tipo de feriado (Civil, Religioso)
- Por irrenunciable (Si, No)
- Busqueda por nombre del feriado
- Filtros aplicables en tiempo real

### Estadisticas
- Total de feriados
- Feriados irrenunciables
- Feriados religiosos

## Tecnologias

- jQuery 3.7.1
- Bootstrap 5.3.0
- JavaScript ES6
- CSS3
- AJAX

## Estructura de Datos

La API retorna un objeto con la siguiente estructura:

```json
{
  "status": "success",
  "data": [
    {
      "date": "2025-01-01",
      "title": "Año Nuevo",
      "type": "Civil",
      "irrenunciable": "1",
      "comments": ""
    }
  ]
}
```
