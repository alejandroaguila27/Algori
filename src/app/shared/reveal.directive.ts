import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Aplica una animación de entrada cuando el elemento es visible en pantalla.
 * Uso: <div appReveal> o <div appReveal [revealDelay]="120">
 */
@Directive({
  selector: '[appReveal]'
})
export class RevealDirective implements OnInit, OnDestroy {
  /** Retraso de la transición en milisegundos, útil para escalonar tarjetas. */
  readonly revealDelay = input<number>(0);

  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    this.element.classList.add('reveal');

    const delay = this.revealDelay();
    if (delay > 0) {
      this.element.style.setProperty('--reveal-delay', `${delay}ms`);
    }

    if (!('IntersectionObserver' in globalThis)) {
      this.element.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
