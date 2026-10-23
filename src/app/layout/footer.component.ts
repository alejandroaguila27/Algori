import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);

  protected readonly t = this.i18n.content;
  protected readonly currentYear = new Date().getFullYear();

  protected readonly whatsappUrl = computed(
    () => `https://wa.me/5215617310144?text=${encodeURIComponent(this.t().wa.general)}`
  );

  protected goTo(target: string): void {
    if (this.router.url.split('#')[0].split('?')[0] === '/') {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigate(['/'], { fragment: target });
    }
  }
}
