const sendPushNotification = require("../../../../utils/sendPushNotification");
const sanitizeReport = require("../../../../utils/sanitizeReport");
module.exports = {
  // 🔹 After crear un reporte
  async afterCreate(event) {
    try {
      const { result } = event;

      // Traer reporte completo con relaciones
       const fullData = await strapi.db.query("api::report.report").findOne({
        where: { id: result.id },
        populate: ["status_reporte", "photo_evidence","evidence", "area", "userUpdate" ],
      });

      const reporteEmitido = sanitizeReport(fullData);

      // Emitir evento para todos los clientes
      if ((strapi as any).io) {
        (strapi as any).io.emit('nuevo-reporte', reporteEmitido);
        console.log('Evento "nuevo-reporte" enviado:', reporteEmitido);
      }

      // Notificación push si aplica
      const status = fullData.status_reporte;
      console.log("status",status);
      if (status && status.id && fullData.expoPushToken) {
        if (status.id === 3) {
          await sendPushNotification(fullData.expoPushToken, {
            title: process.env.PUSH_TITLE,
            body: process.env.PUSH_BODY,
          });
        }
      }
    } catch (error) {
      console.log("Error en afterCreate:", error);
    }
  },

 
  async afterUpdate(event) {
    try {
      const { result } = event;

      const fullData = await strapi.db.query("api::report.report").findOne({
        where: { id: result.id },
        populate: ["status_reporte", "photo_evidence","evidence", "area", "userUpdate" ],
      });


      const reporteEmitido = sanitizeReport(fullData);

      if ((strapi as any).io) {
        (strapi as any).io.emit('reporte-actualizado', reporteEmitido);
        console.log('Evento "actualizar-reporte" enviado:', reporteEmitido);
      }

      const status = fullData.status_reporte;
      if (status && status.id && fullData.expoPushToken) {
        if (status.id === 3) {
          await sendPushNotification(fullData.expoPushToken, {
            title: process.env.PUSH_TITLE,
            body: process.env.PUSH_BODY,
          });
        }
      }
    } catch (error) {
      console.log("Error en afterUpdate:", error);
    }
  },


  async afterDelete(event) {
    try {
      const { result } = event;

      if ((strapi as any).io) {
        (strapi as any).io.emit('eliminar-reporte', { id: result.id });
        console.log('Evento "reporte-eliminado" enviado:', { id: result.id });
      }

    } catch (error) {
      console.log("Error en afterDelete:", error);
    }
  },
};
