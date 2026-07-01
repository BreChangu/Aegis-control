import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExpedienteTienda, ReportePlaga } from '../../models/pest-control.model'; // Ajusta la ruta si es necesario

@Component({
  selector: 'app-pest-control',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './pest-control.html',
  styleUrls: ['./pest-control.scss']
})
export class PestControl implements OnInit {
  // 1. Convertimos el estado a Signals
  tiendas = signal<ExpedienteTienda[]>([]);
  supervisorFiltro = signal<string>('');
  
  // 2. Computed value: se actualiza automáticamente cuando 'tiendas' o 'supervisorFiltro' cambian
  tiendasFiltradas = computed(() => {
    const supervisor = this.supervisorFiltro();
    if (!supervisor) return this.tiendas();
    return this.tiendas().filter(t => t.supervisor === supervisor);
  });
  
  supervisoresDisponibles = signal<string[]>(['EDGAR ARCINIEGA', 'SUSANA VAZQUEZ', 'JUAN PEREZ']);

  // Estado del Modal
  mostrarModal = signal<boolean>(false);
  tiendaEnEdicion = signal<ExpedienteTienda | null>(null);
  
  editForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.editForm = this.fb.group({
      nombreTienda: ['', Validators.required],
      supervisor: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarDatosFalsos(); 
  }

  ultimaAccion(tienda: ExpedienteTienda): ReportePlaga {
    return tienda.historialReportes[0]; 
  }

  getBadgeClass(nivel: string): string {
    switch (nivel.toUpperCase()) {
      case 'ALTO':
      case 'ALTA': return 'badge-critical';
      case 'MEDIO':
      case 'MEDIA': return 'badge-warning';
      case 'CONTROLADO':
      case 'BAJA': return 'badge-success';
      default: return 'badge-info';
    }
  }

  filtrarPorSupervisor(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.supervisorFiltro.set(select.value); // Actualiza el signal, disparando el computed
  }

  editarTienda(tienda: ExpedienteTienda): void {
    this.tiendaEnEdicion.set(tienda);
    this.editForm.patchValue({
      nombreTienda: tienda.nombreTienda,
      supervisor: tienda.supervisor
    });
    this.mostrarModal.set(true);
  }

  guardarEdicion(): void {
    if (this.editForm.valid && this.tiendaEnEdicion()) {
      const id = this.tiendaEnEdicion()!.idTienda;
      // Actualizamos inmutablemente el signal de tiendas
      this.tiendas.update(tiendasActuales => 
        tiendasActuales.map(t => 
          t.idTienda === id 
            ? { ...t, nombreTienda: this.editForm.value.nombreTienda, supervisor: this.editForm.value.supervisor } 
            : t
        )
      );
      this.cerrarModal();
    }
  }

  cerrarModal(): void {
    this.mostrarModal.set(false);
    this.tiendaEnEdicion.set(null);
    this.editForm.reset();
  }

  abrirExpediente(tienda: ExpedienteTienda): void {
    console.log(`Navegando al expediente de: ${tienda.nombreTienda}...`);
  }

  exportarDashboardPDF(): void {
    console.log('Generando PDF global del Dashboard...');
  }

  private cargarDatosFalsos() {
    this.tiendas.set([
      {
        idTienda: 'T001', nombreTienda: 'CHEDRAUI XOCHIMILCO', supervisor: 'EDGAR ARCINIEGA',
        historialReportes: [{
            idReporte: 'R001', fechaAtencion: new Date('2026-01-26'), tratamiento: 'DESRATIZACION',
            accionesRealizadas: 'SEGUIMIENTO DE ROEDOR', focoIncidencia: ['FRUTAS Y VERDURAS', 'BODEGA PANADERIA'],
            nivelInfesta: 'Medio', evidenciaUrl: 'link'
        }]
      },
      {
        idTienda: 'T002', nombreTienda: 'CHEDRAUI OCEANIA', supervisor: 'SUSANA VAZQUEZ',
        historialReportes: [{
            idReporte: 'R002', fechaAtencion: new Date('2026-01-31'), tratamiento: 'FUMIGACION',
            accionesRealizadas: 'SEGUIMIENTO CUCARACHA', focoIncidencia: ['COMEDOR', 'RECIBO'],
            nivelInfesta: 'Alto'
        }]
      }
    ]);
  }
}