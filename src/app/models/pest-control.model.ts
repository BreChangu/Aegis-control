export interface ReportePlaga {
  idReporte: string;
  fechaAtencion: Date;
  tratamiento: string;
  accionesRealizadas: string; 
  focoIncidencia: string[]; 
  nivelInfesta: 'Alto' | 'Medio' | 'Controlado'; 
  evidenciaUrl?: string; 
}

export interface ExpedienteTienda {
  idTienda: string;
  nombreTienda: string; 
  supervisor: string; 
  historialReportes: ReportePlaga[]; 
}