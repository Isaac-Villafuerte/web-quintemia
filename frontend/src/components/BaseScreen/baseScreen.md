# BaseScreen.js

> Pensado para normalizar estilos básicos para la aplicación web

## Sus funciones principales son:
- Con CSS (usando SCSS) crear una normalización personalizada para toda la app web
- Configurar una pantalla de base para la aplicación la cual establece el ancho de la pantalla considerando el espacio de la barra de scroll para evitar un scroll horizontal
- Inyectar código JS mediante un componente react para realizar los cáluclos del ancho de la pantalla

## Modo de Uso
- Editar en **_`_baseScreen.scss`_** los estilos normalizado personalizados para toda la app web
- Editar en **_`BaseScreen.jsx`_** el JS que configure aspectos y funciones base para la app web
- Agregar el componente **_`<BaseScreen/>`_** en el componente principal **_`main.jsx`_**
  ```jsx
  //main.jsx
  <>
    <BaseScreen/>
    <App />    
  </>
  ```