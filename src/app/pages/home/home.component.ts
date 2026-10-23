import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

type ClientLogo = {
  name: string;
  src: string;
};

@Component({
  selector: 'app-home',
  imports: [IconComponent, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private readonly i18n = inject(I18nService);

  protected readonly t = this.i18n.content;

  /** Cambia a true para volver a mostrar el carrusel de clientes. */
  protected readonly showClients = false;

  protected readonly clientLogos: ClientLogo[] = [
    { name: 'CICEPD · Congreso Internacional', src: '/clients/cicepd.png' },
    { name: 'CONISEN · Investigar para formar', src: '/clients/conisen.png' },
    { name: 'SEED · Secretaría de Educación del Estado de Durango', src: '/clients/seed.png' },
    { name: 'CONFIEN · La Paz, BCS', src: '/clients/confien.png' }
  ];

  /**
   * Lista repetida para lograr un carrusel infinito sin cortes: la animación
   * desplaza -50%, así que cada mitad debe ser más ancha que el viewport.
   */
  protected readonly marqueeLogos = Array(6).fill(this.clientLogos).flat() as ClientLogo[];

  protected readonly waSpecialistUrl = computed(
    () => `https://wa.me/5215617310144?text=${encodeURIComponent(this.t().wa.specialist)}`
  );

  protected readonly waGeneralUrl = computed(
    () => `https://wa.me/5215617310144?text=${encodeURIComponent(this.t().wa.general)}`
  );

  protected scrollTo(target: string): void {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  }
}
