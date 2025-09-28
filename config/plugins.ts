import { config } from "process";

module.exports = {
    settings: {
      cors: {
        enabled: true,
        rigin: ['http://localhost:3000', 'http://localhost:1337'], // Permitir todas las conexiones (solo para pruebas)
      },
    },    
  level: 'info', // El nivel de los logs, puedes configurarlo a 'debug', 'error', etc.
  transports: [
    new (require('winston')).transports.Console(),
    new (require('winston')).transports.File({ filename: 'logs/strapi.log' }) // Aquí defines el archivo donde se guardarán los logs
  ],
  "users-permissions":{
    enabled: true,
    config:{
      register:{
        allowedFields:[
          "nombre",
          "CodigoEmpleado",
          "area",
          "CodigoArea",
        ]
      }
    }
  }
  };