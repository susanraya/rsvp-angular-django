// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
@keyframes rsvpEnter { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.rsvp-enter { animation: rsvpEnter 450ms cubic-bezier(0.65, 0, 0.35, 1) both; }
@media (prefers-reduced-motion: reduce) { .rsvp-enter { animation: none; } }
</style>

<div class="min-h-screen" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">

  <header class="border-b" [style.border-color]="hairline">
    <div class="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-[12px] px-[16px] py-[12px]">
      <p class="text-[17px] font-semibold tracking-tight">rsvp angular django</p>
      <nav class="flex items-center gap-[8px]" aria-label="Before sign in">
        <button uiButton variant="ghost" size="sm" class="min-h-[44px] rounded-full px-[16px] text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.outline-color]="brand.primaryColor" (click)="navigate('docs')">Documentation</button>
        <button uiButton variant="secondary" size="sm" class="min-h-[44px] rounded-full px-[16px] text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.outline-color]="brand.primaryColor" (click)="navigate('sign-up')">Create an account</button>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-[1180px] px-[16px] pb-[79px]">

    <section class="grid items-center gap-[16px] py-[16px] lg:grid-cols-12 lg:gap-[79px] lg:py-[79px]">

      <div class="space-y-[16px] lg:col-span-5">
        <h1 class="text-[49px] font-semibold leading-[1.05] tracking-tight lg:text-[66px]">Welcome back to the guest list.</h1>
        <p class="max-w-[46ch] text-[19px] leading-[1.5]" [style.color]="muted">
          Sign in to open your events, copy their public RSVP links and read who has replied. Your guests still RSVP without an account.
        </p>

        @if (notice()) {
          <div class="rsvp-enter flex items-start gap-[12px] rounded-[50px] border px-[16px] py-[14px]"
            [style.border-color]="accentLine" [style.background-color]="accentWash">
            <ui-icon name="Clock" class="mt-[6px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
            <div class="min-w-0 flex-1">
              <p class="text-[15px] font-semibold">Session expired</p>
              <p class="text-[14px] leading-[1.5]" [style.color]="muted">
                You were idle for 30 minutes, so we ended the session. Sign in again and we will take you straight to My events.
              </p>
            </div>
            <button type="button" aria-label="Dismiss the session notice"
              class="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border transition-opacity duration-[400ms] hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              [style.border-color]="hairline" [style.outline-color]="brand.primaryColor" [style.transition-timing-function]="easing" (click)="dismissNotice()">
              <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
            </button>
          </div>
        }
      </div>

      <div class="lg:col-span-7">
        <div uiCard class="mx-auto w-full max-w-[520px] rounded-[50px] border lg:ml-auto lg:mr-0"
          [style.border-color]="hairline" [style.background-color]="surface">

          @if (status() === 'signedIn') {
            <div uiCardContent class="rsvp-enter space-y-[16px] py-[16px] text-center">
              <span class="mx-auto flex h-[48px] w-[48px] items-center justify-center rounded-full border" [style.border-color]="accentLine" [style.background-color]="accentWash">
                <ui-icon name="CheckCircle" class="h-5 w-5" aria-hidden="true"></ui-icon>
              </span>
              <h2 class="text-[19px] font-semibold">You are signed in</h2>
              <p class="text-[15px] leading-[1.5]" [style.color]="muted">
                Signed in as {{ signedInEmail() }}. We kept the page you asked for, so My events is one step away.
              </p>
              <button uiButton class="min-h-[44px] w-full rounded-full px-[16px] text-[15px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor"
                (click)="navigate('dashboard')">Go to my events</button>
              <button uiButton variant="ghost" class="min-h-[44px] w-full rounded-full text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                [style.outline-color]="brand.primaryColor" (click)="signOut()">Not you? Sign out</button>
            </div>
          } @else {
            <div uiCardHeader class="space-y-[6px]">
              <h2 uiCardTitle class="text-[19px] font-semibold">Organiser sign in</h2>
              <p uiCardDescription class="text-[14px] leading-[1.5]" [style.color]="muted">
                Use the email and password you signed up with. Organiser pages stay closed until you do.
              </p>
            </div>

            <form novalidate (ngSubmit)="submit()">
              <div uiCardContent class="space-y-[16px]">

                <div class="space-y-[6px]">
                  <label uiLabel for="email" class="text-[14px] font-semibold">Email address</label>
                  <input uiInput id="email" name="email" type="email" autocomplete="email" [(ngModel)]="email"
                    class="min-h-[44px] w-full rounded-[50px] border px-[16px] py-[12px] text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.border-color]="errors().email ? brand.accentColor : hairline"
                    [style.background-color]="brand.backgroundColor"
                    [style.outline-color]="brand.primaryColor"
                    [attr.aria-invalid]="errors().email ? 'true' : null"
                    [attr.aria-describedby]="errors().email ? 'email-error' : null" />
                  @if (errors().email) {
                    <p id="email-error" role="alert" class="rsvp-enter px-[16px] text-[14px] leading-[1.5]" [style.color]="brand.primaryColor">{{ errors().email }}</p>
                  }
                </div>

                <div class="space-y-[6px]">
                  <label uiLabel for="password" class="text-[14px] font-semibold">Password</label>
                  <input uiInput id="password" name="password" type="password" autocomplete="current-password" [(ngModel)]="password"
                    class="min-h-[44px] w-full rounded-[50px] border px-[16px] py-[12px] text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.border-color]="errors().password ? brand.accentColor : hairline"
                    [style.background-color]="brand.backgroundColor"
                    [style.outline-color]="brand.primaryColor"
                    [attr.aria-invalid]="errors().password ? 'true' : null"
                    [attr.aria-describedby]="errors().password ? 'password-error' : null" />
                  @if (errors().password) {
                    <p id="password-error" role="alert" class="rsvp-enter px-[16px] text-[14px] leading-[1.5]" [style.color]="brand.primaryColor">{{ errors().password }}</p>
                  }
                </div>

                @if (formError()) {
                  <div role="alert" class="rsvp-enter flex items-start gap-[8px] rounded-[50px] border px-[16px] py-[12px]"
                    [style.border-color]="accentLine" [style.background-color]="accentWash">
                    <ui-icon name="AlertCircle" class="mt-[6px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                    <div>
                      <p class="text-[14px] font-semibold leading-[1.5]">{{ formError() }}</p>
                      @if (attempts() >= 3) {
                        <p class="text-[14px] leading-[1.5]" [style.color]="muted">
                          Three tries so far. Passwords are case sensitive, and this form is for organisers, not for guests replying to an invitation.
                        </p>
                      }
                    </div>
                  </div>
                }

                <button uiButton type="submit" [disabled]="status() === 'loading'" [attr.aria-busy]="status() === 'loading' ? 'true' : null"
                  class="min-h-[44px] w-full rounded-full px-[16px] text-[15px] font-semibold transition-opacity duration-[400ms] hover:opacity-90 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                  [style.outline-color]="brand.primaryColor" [style.transition-timing-function]="easing">
                  {{ status() === 'loading' ? 'Signing you in' : 'Sign in' }}
                </button>

                <p class="px-[16px] text-[14px] leading-[1.5]" [style.color]="muted">
                  We never say which of the two was wrong. That keeps a stranger from guessing which emails have accounts.
                </p>
              </div>

              <div uiCardFooter class="flex flex-wrap items-center justify-between gap-[8px]">
                <p class="text-[14px]" [style.color]="muted">No account yet?</p>
                <button uiButton variant="secondary" type="button"
                  class="min-h-[44px] rounded-full px-[16px] text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.outline-color]="brand.primaryColor" (click)="navigate('sign-up')">Create an organiser account</button>
              </div>
            </form>
          }
        </div>
      </div>
    </section>

    <hr uiSeparator class="my-[16px]" [style.border-color]="hairline" />

    <section aria-labelledby="behind-heading" class="space-y-[16px] py-[16px]">
      <h2 id="behind-heading" class="text-[17px] font-semibold">What sits behind the password</h2>
      <ul class="grid gap-[8px] sm:grid-cols-2 lg:grid-cols-4">
        @for (item of assurances; track item.title) {
          <li class="rounded-[50px] border px-[16px] py-[14px]" [style.border-color]="hairline" [style.background-color]="surface">
            <span class="flex items-center gap-[8px] text-[15px] font-semibold">
              <ui-icon [name]="item.icon" class="h-4 w-4" aria-hidden="true"></ui-icon>
              {{ item.title }}
            </span>
            <p class="pt-[6px] text-[14px] leading-[1.5]" [style.color]="muted">{{ item.text }}</p>
          </li>
        }
      </ul>
    </section>
  </main>

  <footer class="border-t" [style.border-color]="hairline">
    <div class="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-[8px] px-[16px] py-[16px]">
      <p class="text-[14px]" [style.color]="muted">rsvp angular django. Organiser accounts only. Guests reply from the event link you share.</p>
      <button uiButton variant="ghost" size="sm"
        class="min-h-[44px] rounded-full px-[16px] text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        [style.outline-color]="brand.primaryColor" (click)="navigate('docs')">Read the setup guide</button>
    </div>
  </footer>
</div>
`;

@Component({
  selector: "app-log-in-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  email = signal('');
  password = signal('');
  status = signal('idle');
  errors = signal({});
  formError = signal('');
  attempts = signal(0);
  notice = signal('session-expired');
  signedInEmail = signal('');
  easing = 'cubic-bezier(0.65, 0, 0.35, 1)';

  assurances = [
    { icon: 'Calendar', title: 'Only your events', text: 'The dashboard lists the events created on this account and nothing from other organisers.' },
    { icon: 'Users', title: 'Live guest list', text: 'Names, emails and a count that moves as replies come in through the public link.' },
    { icon: 'Check', title: 'One reply per email', text: 'A second RSVP from the same address for the same event is turned away by the server.' },
    { icon: 'Clock', title: 'Sessions time out', text: 'Thirty idle minutes and we ask for the password again, so a shared laptop stays safe.' }
  ];

  get muted() { return this.brand.neutralColor; }
  get hairline() { return 'color-mix(in srgb, ' + this.brand.neutralColor + ' 28%, transparent)'; }
  get surface() { return 'color-mix(in srgb, ' + this.brand.backgroundColor + ' 40%, white)'; }
  get accentWash() { return 'color-mix(in srgb, ' + this.brand.accentColor + ' 18%, ' + this.brand.backgroundColor + ')'; }
  get accentLine() { return 'color-mix(in srgb, ' + this.brand.accentColor + ' 70%, transparent)'; }

  dismissNotice() {
    this.notice.set(null);
  }

  submit() {
    if (this.status() === 'loading') return;
    const email = this.email().trim();
    const password = this.password();
    const errs = {};
    if (!email) {
      errs.email = 'Enter the email you signed up with.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'That address is missing an @ or a domain, for example ruth@quorq.ai';
    }
    if (!password) {
      errs.password = 'Enter your password.';
    }
    this.errors.set(errs);
    this.formError.set('');
    if (Object.keys(errs).length > 0) return;

    this.status.set('loading');
    setTimeout(() => {
      if (password.length >= 8) {
        this.signedInEmail.set(email);
        this.password.set('');
        this.notice.set(null);
        this.attempts.set(0);
        this.status.set('signedIn');
      } else {
        this.attempts.update((n) => n + 1);
        this.status.set('idle');
        this.formError.set('We could not sign you in. Check the email and password, then try again.');
      }
    }, 800);
  }

  signOut() {
    this.status.set('idle');
    this.password.set('');
    this.formError.set('');
    this.errors.set({});
    this.signedInEmail.set('');
  }
}
