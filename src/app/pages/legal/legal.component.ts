import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';
import { LegalDoc } from '../../core/translations';
import { IconComponent } from '../../shared/icon.component';

type LegalPage = 'privacy' | 'terms';

/**
 * Página legal genérica: renderiza privacidad o términos según
 * el `data.page` definido en la ruta.
 */
@Component({
  selector: 'app-legal',
  imports: [RouterLink, IconComponent],
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LegalComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly i18n = inject(I18nService);

  protected readonly t = this.i18n.content;

  private readonly page: LegalPage = this.route.snapshot.data['page'] ?? 'privacy';

  protected readonly doc = computed<LegalDoc>(() => this.t()[this.page]);
}
