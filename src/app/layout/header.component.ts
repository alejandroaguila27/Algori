import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { ThemeService } from '../core/theme.service';
import { Lang } from '../core/translations';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-header',
  imports: [IconComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);
  private readonly themeService = inject(ThemeService);

  protected readonly t = this.i18n.content;
  protected readonly lang = this.i18n.lang;
  protected readonly theme = this.themeService.theme;

  protected readonly isScrolled = signal(false);
  protected readonly isMenuOpen = signal(false);

  protected readonly whatsappUrl = computed(
    () => `https://wa.me/5215530231562?text=${encodeURIComponent(this.t().wa.general)}`
  );

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 8);
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  protected setLang(lang: Lang): void {
    this.i18n.setLang(lang);
  }

  protected toggleTheme(): void {
    this.themeService.toggle();
  }

  protected goHome(): void {
    this.isMenuOpen.set(false);

    if (this.isOnHome()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      this.router.navigateByUrl('/');
    }
  }

  protected goTo(target: string): void {
    this.isMenuOpen.set(false);

    if (this.isOnHome()) {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigate(['/'], { fragment: target });
    }
  }

  private isOnHome(): boolean {
    return this.router.url.split('#')[0].split('?')[0] === '/';
  }
}
