module.exports = {
    async beforeCreate(event) {
      const { data } = event.params;
       console.log("entro");
  
      const nombreArea = data.areaNombre?.toLowerCase();
      const codigoArea = data.codigoArea?.toLowerCase();
  
      if (!nombreArea || !codigoArea) {
        throw new Error('Falta el nombre del área o el código del área.');
      }
  
      // Buscar el área en la tabla
      const areaEncontrada = await strapi.db.query('api::area.area').findOne({
        where: { name: nombreArea }
      });
  
      if (!areaEncontrada) {
        throw new Error(`El área "${nombreArea}" no existe.`);
      }
  
      const areaCodeBD = areaEncontrada.AreaCode?.toLowerCase();
  
      if (areaCodeBD !== codigoArea) {
        throw new Error(`El código del área no coincide con el área seleccionada.`);
      }
  
      // Asignar la relación con el área
      data.area = areaEncontrada.id;
  
      // Asignar el rol UsuarioArea por defecto
      const rolUsuarioArea = await strapi.db.query('plugin::users-permissions.role').findOne({
        where: { name: 'UsuarioArea' }
      });
  
      if (!rolUsuarioArea) {
        throw new Error('El rol UsuarioArea no está configurado.');
      }
  
      data.role = rolUsuarioArea.id;
    }
  };
  