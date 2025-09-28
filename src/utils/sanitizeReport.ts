// src/utils/sanitizeReport.js

 module.exports = function sanitizeReport(fullData) {
  return {
    id: fullData.id,
    description: fullData.description,
    record_date: fullData.record_date,
    update_record_date: fullData.update_record_date,
    latitude: fullData.latitude,
    longitude: fullData.longitude,
    status_reporte: fullData.status_reporte
      ? {
          id: fullData.status_reporte.id,
          nameStatus: fullData.status_reporte.nameStatus,
        }
      : null,
    area: fullData.area
      ? {
          id: fullData.area.id,
          name: fullData.area.name,
          AreaCode: fullData.area.AreaCode,
        }
      : null,
    photo_evidence: fullData.photo_evidence?.map((f) => ({
      id: f.id,
      url: f.url,
    })),
    evidence: fullData.evidence?.map((f) => ({
      id: f.id,
      url: f.url,
    })),
    userUpdate: fullData.userUpdate
      ? {
          id: fullData.userUpdate.id,
          username: fullData.userUpdate.username,
          email: fullData.userUpdate.email,
        }
      : null,
  };
}


