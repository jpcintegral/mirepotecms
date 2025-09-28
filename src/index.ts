import type { Core } from '@strapi/strapi';
import { errors  } from '@strapi/utils';


export default {
  
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }: { strapi: Core.Strapi } ) {

     const io = require("socket.io")(strapi.server.httpServer, {
      cors: {
        origin: "*", // en prod cambia a tu dominio de Angular
        methods: ["GET", "POST","PUT","DELETE"],
      },
    });

         (strapi as any).io = io;
     
         io.on('connection', (socket) => {
           console.log('Usuario conectado:', socket.id);
     
           socket.on('disconnect', () => {
             console.log('Usuario desconectado:', socket.id);
           });
     
           socket.on('nuevo-reporte', (data: any) => {
             console.log('Nuevo reporte recibido:', data);
             io.emit('nuevo-reporte', data);
           });
     
           socket.on('reporte-actualizado', (data: any) => {
             console.log('Reporte actualizado desde cliente:', data);
             io.emit('reporte-actualizado', data);
           });
     
           socket.on('eliminar-reporte', (data: any) => {
             console.log('Reporte eliminado desde cliente:', data);
             io.emit('eliminar-reporte', data);
           });
         });
     
         console.log('Socket.IO inicializado y listo');

  },

  
  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap({ strapi }) {
    strapi.db.lifecycles.subscribe({
      models: ['plugin::users-permissions.user'],

      async beforeCreate(event) {
        const { data } = event.params;
      
        console.log("Datos recibidos:", JSON.stringify(data, null, 2));
      
        if (!data.area || !data.CodigoEmpleado || !data.CodigoArea) {
          const err = new Error('Faltan campos requeridos: área, Código de Empleado o Código de Área.');
          (err as any).status = 400;
          throw err;
        }
      
        // Validar unicidad de CódigoEmpleado
        const usuarioExistente = await strapi.db.query('plugin::users-permissions.user').findOne({
          where: { CodigoEmpleado: data.CodigoEmpleado },
        });
      
        if (usuarioExistente) {
          const err = new Error(`Ya existe un usuario con el CódigoEmpleado "${data.CodigoEmpleado}".`);
          (err as any).status = 400;
          throw err;
        }
      
        // Validar el código del área
        const areaEncontrada = await strapi.entityService.findOne('api::area.area', data.area, {
          fields: ['name', 'AreaCode'],
        });
      
        if (!areaEncontrada) {
          const err = new Error(`No se encontró el área con ID ${data.area}.`);
          (err as any).status = 404;
          throw err;
        }
      
        const areaCodeBD = areaEncontrada.AreaCode?.toLowerCase();
        const codigoArea = data.CodigoArea?.toLowerCase();
      
        if (areaCodeBD !== codigoArea) {
          const err = new Error(`El código del área "${codigoArea}" no coincide con el área "${areaEncontrada.name}".`);
          (err as any).status = 400;
          throw err;
        }
      
        // Asignar rol por defecto
        const rolUsuarioArea = await strapi.db.query('plugin::users-permissions.role').findOne({
          where: { name: 'UsuarioArea' },
        });
      
        if (!rolUsuarioArea) {
          const err = new Error('El rol "UsuarioArea" no está configurado en el sistema.');
          (err as any).status = 500;
          throw err;
        }
      
        data.role = rolUsuarioArea.id;
      }
      
      
    });
  },
};
