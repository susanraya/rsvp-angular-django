// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="flex min-h-screen flex-col" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <style>
    .reveal{animation:rsvpRise 450ms cubic-bezier(0.65,0,0.35,1) both}
    @keyframes rsvpRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
    .rsvp-focus:focus-visible{outline:2px solid currentColor;outline-offset:3px}
    .rsvp-dot{animation:rsvpPulse 900ms cubic-bezier(0.65,0,0.35,1) infinite}
    @keyframes rsvpPulse{0%,100%{opacity:.3}50%{opacity:1}}
    button,input{transition:background-color 400ms cubic-bezier(0.65,0,0.35,1),border-color 400ms cubic-bezier(0.65,0,0.35,1),opacity 400ms cubic-bezier(0.65,0,0.35,1)}
    @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
  </style>

  <header class="border-b" [style.border-color]="line()">
    <div class="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-[16px] px-[16px] py-[12px]">
      <p class="text-[17px] font-semibold tracking-tight">rsvp angular django</p>
      <nav class="flex items-center gap-[8px]" aria-label="Before you sign in">
        <button type="button" uiButton variant="ghost" class="rsvp-focus h-[44px] rounded-full px-[16px] text-[14px]" (click)="navigate('docs')">Setup guide</button>
        <button type="button" uiButton variant="secondary" class="rsvp-focus h-[44px] rounded-full border bg-transparent px-[16px] text-[14px]" [style.border-color]="line()" (click)="navigate('log-in')">Log in</button>
      </nav>
    </div>
  </header>

  <main class="flex-1">
    <section class="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-start gap-[16px] px-[16px] py-[79px] lg:grid-cols-12">
      <div class="lg:col-span-5">
        <h1 class="text-[49px] font-semibold leading-[1.03] tracking-tight lg:text-[66px]">Your guest list starts with one account.</h1>
        <p class="mt-[16px] max-w-[46ch] text-[19px] leading-[1.5]" [style.color]="brand.neutralColor">Sign up as an organiser, add an event, then share a single public link. Guests reply with a name and an email, and the count closes itself the moment you are full.</p>

        <div class="mt-[32px] rounded-[50px] border p-[32px]" [style.border-color]="line()">
          <div class="flex items-start justify-between gap-[12px]">
            <h2 class="text-[17px] font-semibold">Hartmann und Vogel spring brunch</h2>
            <span uiBadge variant="secondary" class="shrink-0 rounded-full text-[14px]">Open for replies</span>
          </div>
          <p class="mt-[12px] flex items-center gap-[8px] text-[15px]" [style.color]="brand.neutralColor">
            <ui-icon name="Calendar" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
            Saturday 14 March 2026, 11:00
          </p>
          <p class="mt-[6px] flex items-center gap-[8px] text-[15px]" [style.color]="brand.neutralColor">
            <ui-icon name="Home" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
            Kulturhaus Prenzlauer Berg, Berlin
          </p>
          <p class="mt-[16px] text-[17px] font-semibold tabular-nums">38 of 60 replies</p>
          <div class="mt-[8px] h-[8px] w-full overflow-hidden rounded-full" [style.background-color]="line()" aria-hidden="true">
            <div class="h-full rounded-full" style="width:63%" [style.background-color]="brand.accentColor"></div>
          </div>
          <div class="mt-[16px] flex items-center gap-[8px]">
            @for (guest of recentGuests; track guest) {
              <ui-avatar [name]="guest" class="h-8 w-8"></ui-avatar>
            }
            <span class="text-[14px] tabular-nums" [style.color]="brand.neutralColor">and 35 others</span>
          </div>
        </div>
      </div>

      <div class="lg:col-span-6 lg:col-start-7">
        <div uiCard class="reveal rounded-[50px] border shadow-none" [style.border-color]="line()" [style.background-color]="surface()">
          <div uiCardContent class="p-[32px] lg:p-[48px]">

            @if (status() === 'success') {
              <div class="reveal">
                <span class="inline-flex items-center gap-[8px] rounded-full px-[16px] py-[6px] text-[14px] font-medium" [style.background-color]="accentSoft()">
                  <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  Account created
                </span>
                <h2 class="mt-[16px] text-[49px] font-semibold leading-[1.05] tracking-tight">You are signed in.</h2>
                <p class="mt-[16px] text-[17px] leading-[1.5]" [style.color]="brand.neutralColor">We made an organiser account for {{ createdEmail() }} on this device. Your password is kept as a hash, never as plain text.</p>
                <button type="button" uiButton class="rsvp-focus mt-[32px] h-[56px] w-full rounded-full text-[17px] font-semibold" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="navigate('dashboard')">Go to my events</button>
                <button type="button" uiButton variant="ghost" class="rsvp-focus mt-[8px] h-[44px] w-full rounded-full text-[15px]" (click)="navigate('docs')">Read the organiser guide</button>
              </div>
            } @else {
              <h2 class="text-[19px] font-semibold">Create your organiser account</h2>
              <p class="mt-[6px] text-[15px]" [style.color]="brand.neutralColor">Free to use. No card, no guest accounts, no ticketing.</p>

              @if (formError()) {
                <div role="alert" class="reveal mt-[16px] flex gap-[12px] rounded-[50px] border p-[16px]" [style.border-color]="brand.accentColor" [style.background-color]="accentSoft()">
                  <ui-icon name="AlertCircle" class="mt-[2px] h-5 w-5 shrink-0" aria-hidden="true"></ui-icon>
                  <div>
                    <p class="text-[15px] font-semibold">{{ formError().title }}</p>
                    <p class="mt-[6px] text-[14px] leading-[1.5]" [style.color]="brand.neutralColor">{{ formError().body }}</p>
                    <button type="button" uiButton variant="secondary" class="rsvp-focus mt-[12px] h-[44px] rounded-full border bg-transparent px-[16px] text-[14px]" [style.border-color]="brand.primaryColor" (click)="navigate('log-in')">Log in with this email</button>
                  </div>
                </div>
              }

              <form class="mt-[16px]" (ngSubmit)="submit()" novalidate>
                <div class="mt-[16px]">
                  <label uiLabel for="email" class="block text-[14px] font-semibold">Email address</label>
                  <p id="email-hint" class="mt-[6px] text-[14px] leading-[1.5]" [style.color]="brand.neutralColor">You will sign in with this. On this instance sofia.marchetti&#64;vinoeventi.it is already taken.</p>
                  <input uiInput id="email" name="email" type="email" autocomplete="email"
                    class="rsvp-focus mt-[8px] h-[52px] w-full rounded-[50px] border bg-transparent px-[16px] text-[17px]"
                    [style.border-color]="submitted() && emailError() ? brand.accentColor : line()"
                    [(ngModel)]="email" [disabled]="status() === 'loading'"
                    [attr.aria-invalid]="submitted() && emailError() ? 'true' : null"
                    [attr.aria-describedby]="submitted() && emailError() ? 'email-hint email-error' : 'email-hint'">
                  @if (submitted() && emailError()) {
                    <p id="email-error" class="reveal mt-[8px] flex items-start gap-[6px] text-[14px] font-medium">
                      <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                      {{ emailError() }}
                    </p>
                  }
                </div>

                <div class="mt-[16px]">
                  <label uiLabel for="password" class="block text-[14px] font-semibold">Password</label>
                  <p id="password-hint" class="mt-[6px] text-[14px] leading-[1.5]" [style.color]="brand.neutralColor">Pick something only you would choose. We store it hashed.</p>
                  <div class="mt-[8px] flex h-[52px] items-center rounded-[50px] border pr-[6px]" [style.border-color]="submitted() && passwordError() ? brand.accentColor : line()">
                    <input uiInput id="password" name="password" autocomplete="new-password"
                      [type]="showPassword() ? 'text' : 'password'"
                      class="rsvp-focus h-full flex-1 rounded-[50px] border-0 bg-transparent px-[16px] text-[17px] outline-none"
                      [(ngModel)]="password" [disabled]="status() === 'loading'"
                      [attr.aria-invalid]="submitted() && passwordError() ? 'true' : null"
                      [attr.aria-describedby]="submitted() && passwordError() ? 'password-hint password-rules password-error' : 'password-hint password-rules'">
                    <button type="button" uiButton variant="ghost" class="rsvp-focus h-[44px] shrink-0 rounded-full px-[14px] text-[14px] font-medium"
                      [attr.aria-pressed]="showPassword()" (click)="showPassword.set(!showPassword())">{{ showPassword() ? 'Hide' : 'Show' }}</button>
                  </div>
                  @if (submitted() && passwordError()) {
                    <p id="password-error" class="reveal mt-[8px] flex items-start gap-[6px] text-[14px] font-medium">
                      <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                      {{ passwordError() }}
                    </p>
                  }
                  <ul id="password-rules" class="mt-[12px] space-y-[6px]" aria-live="polite">
                    @for (rule of passwordRules(); track rule.label) {
                      <li class="flex items-center gap-[8px] text-[14px]">
                        <span class="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full border"
                          [style.border-color]="rule.ok ? brand.accentColor : line()"
                          [style.background-color]="rule.ok ? brand.accentColor : 'transparent'">
                          <ui-icon [name]="rule.ok ? 'Check' : 'X'" class="h-3 w-3" aria-hidden="true"></ui-icon>
                        </span>
                        <span>{{ rule.label }}</span>
                        <span class="sr-only">{{ rule.ok ? 'met' : 'not met yet' }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <button type="submit" uiButton
                  class="rsvp-focus mt-[32px] flex h-[56px] w-full items-center justify-center gap-[8px] rounded-full text-[17px] font-semibold disabled:opacity-60"
                  [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                  [disabled]="status() === 'loading'">
                  @if (status() === 'loading') {
                    <span class="rsvp-dot h-[8px] w-[8px] rounded-full" [style.background-color]="brand.primaryColor" aria-hidden="true"></span>
                    Creating your account
                  } @else {
                    Create account
                  }
                </button>

                <hr uiSeparator class="my-[16px] border-0 border-t" [style.border-color]="line()">
                <p class="text-center text-[15px]" [style.color]="brand.neutralColor">
                  Already organising with us?
                  <button type="button" uiButton variant="ghost" class="rsvp-focus h-[44px] rounded-full px-[14px] text-[15px] font-semibold" (click)="navigate('log-in')">Log in</button>
                </p>
              </form>
            }
          </div>
        </div>
      </div>
    </section>

    <section class="border-t" [style.border-color]="line()">
      <div class="mx-auto w-full max-w-[1180px] px-[16px] py-[79px]">
        <h2 class="max-w-[18ch] text-[49px] font-semibold leading-[1.05] tracking-tight">From sign-up to seated</h2>
        <ol class="mt-[32px] grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-4">
          @for (step of steps; track step.title) {
            <li class="rounded-[50px] border p-[32px]" [style.border-color]="line()">
              <span class="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[14px] font-semibold tabular-nums" [style.background-color]="accentSoft()">{{ step.n }}</span>
              <h3 class="mt-[16px] text-[17px] font-semibold">{{ step.title }}</h3>
              <p class="mt-[8px] text-[15px] leading-[1.5]" [style.color]="brand.neutralColor">{{ step.body }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  </main>

  <footer class="border-t" [style.border-color]="line()">
    <div class="mx-auto flex w-full max-w-[1180px] flex-col items-start justify-between gap-[8px] px-[16px] py-[16px] text-[14px] sm:flex-row sm:items-center" [style.color]="brand.neutralColor">
      <p>rsvp angular django. Guest data stays on your own server.</p>
      <button type="button" uiButton variant="ghost" class="rsvp-focus h-[44px] rounded-full px-[14px] text-[14px]" (click)="navigate('docs')">Configuring email delivery</button>
    </div>
  </footer>
</div>
`;

@Component({
  selector: "app-sign-up-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  email = signal('');
  password = signal('');
  showPassword = signal(false);
  submitted = signal(false);
  status = signal('idle');
  formError = signal(null);
  createdEmail = signal('');

  registered = signal([
    'sofia.marchetti@vinoeventi.it',
    'lena.hartmann@kulturhaus-pb.de',
    'tom.okafor@bridgefieldhall.co.uk'
  ]);

  recentGuests = ['Ines Delacroix', 'Mikkel Sorensen', 'Priya Raghavan'];

  steps = [
    { n: 1, title: 'Create your account', body: 'An email address and a password. That is the whole sign-up.' },
    { n: 2, title: 'Add your event', body: 'Name, date, place and the largest number of guests you can seat.' },
    { n: 3, title: 'Share one link', body: 'Guests open it and reply with a name and an email. No account for them.' },
    { n: 4, title: 'Watch the list fill', body: 'Live count, full guest list, and replies stop when you hit the cap.' }
  ];

  emailError = computed(() => {
    const value = this.email().trim();
    if (!value) return 'Enter the email address you will sign in with.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'That address is missing an @ or a domain, for example anna@kulturhaus-pb.de';
    return '';
  });

  passwordRules = computed(() => {
    const value = this.password();
    return [
      { label: 'At least 10 characters', ok: value.length >= 10 },
      { label: 'Contains a letter', ok: /[A-Za-z]/.test(value) },
      { label: 'Contains a number', ok: /[0-9]/.test(value) }
    ];
  });

  passwordError = computed(() => {
    if (!this.password()) return 'Choose a password before you create the account.';
    return this.passwordRules().some(r => !r.ok) ? 'This password misses one of the three rules below.' : '';
  });

  line() { return this.brand.neutralColor + '33'; }
  surface() { return 'color-mix(in srgb, ' + this.brand.backgroundColor + ' 45%, white)'; }
  accentSoft() { return 'color-mix(in srgb, ' + this.brand.accentColor + ' 28%, ' + this.brand.backgroundColor + ')'; }

  submit() {
    this.submitted.set(true);
    this.formError.set(null);
    if (this.emailError() || this.passwordError()) return;

    const entered = this.email().trim();
    this.status.set('loading');
    setTimeout(() => {
      if (this.registered().some(e => e.toLowerCase() === entered.toLowerCase())) {
        this.status.set('idle');
        this.formError.set({
          title: 'That email already has an account',
          body: entered + ' is registered here, so we did not create a second account. Log in with it, and your events are waiting.'
        });
        return;
      }
      this.registered.update(list => [...list, entered.toLowerCase()]);
      this.createdEmail.set(entered);
      this.password.set('');
      this.status.set('success');
    }, 700);
  }
}
