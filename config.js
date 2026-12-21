/* SICILIA COMPRAS · configuración de la app instalable
   1) appsScriptUrl: la URL de tu aplicación web de Apps Script (termina en /exec).
   2) firebase y vapidKey: se llenan cuando crees el proyecto de Firebase
      (si los dejas vacíos, la app igual se instala y funciona, solo que sin
      notificaciones con el celular bloqueado). */
self.SC_CONFIG = {
  appsScriptUrl: 'https://script.google.com/macros/s/AKfycb.../exec',
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },
  vapidKey: ''
};
