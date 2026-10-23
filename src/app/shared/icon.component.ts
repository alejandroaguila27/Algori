import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../core/translations';

/**
 * Set de iconos de línea (24x24, trazo 1.7) alineado a la identidad de Algori.
 * Uso: <app-icon name="ai" />
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: inline-flex;
      width: 24px;
      height: 24px;
    }

    svg {
      width: 100%;
      height: 100%;
    }
  `,
  template: `
    @switch (name()) {
      @case ('ai') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 4.5l1.55 4.1 4.1 1.55-4.1 1.55L11 15.8l-1.55-4.1-4.1-1.55 4.1-1.55L11 4.5Z"/>
          <path d="M18.3 14.6l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1Z"/>
        </svg>
      }
      @case ('code') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8 8l-4 4 4 4"/>
          <path d="M16 8l4 4-4 4"/>
          <path d="M13.5 5.5l-3 13"/>
        </svg>
      }
      @case ('device') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="12.5" height="9.5" rx="1.6"/>
          <path d="M7 18.5h5.5"/>
          <path d="M9.25 14.5v4"/>
          <rect x="16.5" y="8" width="4.5" height="10.5" rx="1.4"/>
        </svg>
      }
      @case ('chart') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 4v15a1 1 0 0 0 1 1h15"/>
          <path d="M8.5 16v-4.5"/>
          <path d="M12.5 16V8"/>
          <path d="M16.5 16v-6"/>
          <path d="M20.5 16V5.5"/>
        </svg>
      }
      @case ('plug') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 7.5V4"/>
          <path d="M15 7.5V4"/>
          <path d="M7 7.5h10V11a5 5 0 0 1-10 0V7.5Z"/>
          <path d="M12 16v4"/>
        </svg>
      }
      @case ('shield') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3l7 2.7v5.5c0 4.3-2.8 8-7 9.8-4.2-1.8-7-5.5-7-9.8V5.7L12 3Z"/>
          <path d="M9.2 11.8l2 2 3.6-3.9"/>
        </svg>
      }
      @case ('gov') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 9.5h16L12 3.5 4 9.5Z"/>
          <path d="M5.5 9.5V17M10 9.5V17M14 9.5V17M18.5 9.5V17"/>
          <path d="M3.5 20h17"/>
        </svg>
      }
      @case ('edu') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 4L2.5 9 12 14l9.5-5L12 4Z"/>
          <path d="M6.5 11.5V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.5"/>
          <path d="M21.5 9.5V14"/>
        </svg>
      }
      @case ('event') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="15" rx="2"/>
          <path d="M3.5 10h17"/>
          <path d="M8 3.5v4M16 3.5v4"/>
          <path d="M9.2 15l2 2 3.6-3.8"/>
        </svg>
      }
      @case ('energy') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M13 3L5.5 13.5h5L11 21l7.5-10.5h-5L13 3Z"/>
        </svg>
      }
      @case ('building') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4.5" y="4" width="10" height="16" rx="1.2"/>
          <path d="M14.5 9.5H18a1.5 1.5 0 0 1 1.5 1.5v9"/>
          <path d="M3.5 20h17"/>
          <path d="M8 8h3M8 11.5h3M8 15h3"/>
        </svg>
      }
      @case ('infinity') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8.4 15.5C6.4 15.5 5 13.9 5 12s1.4-3.5 3.4-3.5c3.4 0 3.8 7 7.2 7 2 0 3.4-1.6 3.4-3.5s-1.4-3.5-3.4-3.5c-3.4 0-3.8 7-7.2 7Z"/>
        </svg>
      }
      @case ('flow') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 9c3-4.5 6-4.5 9 0s6 4.5 9 0"/>
          <path d="M3 15.5c3-4.5 6-4.5 9 0s6 4.5 9 0"/>
        </svg>
      }
      @case ('growth') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 17l5.5-5.5 3.5 3.5L20 8"/>
          <path d="M15.5 8H20v4.5"/>
        </svg>
      }
      @case ('mail') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2"/>
          <path d="M4.5 7.5l7.5 5.5 7.5-5.5"/>
        </svg>
      }
      @case ('phone') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6.8 3.8h2.8l1.5 3.9-1.9 1.5a12.5 12.5 0 0 0 5.6 5.6l1.5-1.9 3.9 1.5v2.8a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.8 6a2 2 0 0 1 2-2.2Z"/>
        </svg>
      }
      @case ('pin') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 21s-6.5-5.2-6.5-10.2A6.4 6.4 0 0 1 12 4.5a6.4 6.4 0 0 1 6.5 6.3C18.5 15.8 12 21 12 21Z"/>
          <circle cx="12" cy="10.8" r="2.3"/>
        </svg>
      }
      @case ('whatsapp') {
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.1-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.5 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5a.6.6 0 0 0 0-.5c-.1-.2-.6-1.5-.9-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.6 1.1 2.8c.2.2 2 3.1 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/>
        </svg>
      }
      @case ('arrow') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 12h13"/>
          <path d="M13 6l6 6-6 6"/>
        </svg>
      }
      @case ('sun') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19"/>
        </svg>
      }
      @case ('moon') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 13.5A8 8 0 0 1 10.5 4 7.3 7.3 0 1 0 20 13.5Z"/>
        </svg>
      }
      @case ('menu') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
          <path d="M4 8.5h16M4 15.5h16"/>
        </svg>
      }
      @case ('close') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18"/>
        </svg>
      }
      @case ('check') {
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5"/>
        </svg>
      }
    }
  `
})
export class IconComponent {
  readonly name = input.required<IconName>();
}
