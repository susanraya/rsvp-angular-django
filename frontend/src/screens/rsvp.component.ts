// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
@keyframes rsvpRise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
.rsvp-rise { animation: rsvpRise 450ms cubic-bezier(0.65, 0, 0.35, 1) both; }
.rsvp-seat { transition: background-color 400ms cubic-bezier(0.65, 0, 0.35, 1), opacity 400ms cubic-bezier(0.65, 0, 0.35, 1); }
.rsvp-focus:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--rsvp-ring-offset), 0 0 0 4px var(--rsvp-ring); }
@media (prefers-reduced-motion: reduce) { .rsvp-rise { animation: none; } .rsvp-seat { transition: none; } }
</style>

<div class="min-h-screen" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody" [style.--rsvp-ring]="brand.accentColor" [style.--rsvp-ring-offset]="brand.backgroundColor">

  <header class="flex items-center justify-between gap-3 border-b px-4 py-3" [style.border-color]="hair">
    <p class="text-[14px] font-semibold">rsvp angular django</p>
    <button uiButton variant="ghost" class="rsvp-focus h-11 rounded-full px-4 text-[14px]" [style.color]="brand.neutralColor" (click)="navigate('log-in')">Organiser sign in</button>
  </header>

  <main class="mx-auto w-full max-w-5xl px-4 pb-[79px]">

    <section class="pt-4 md:pt-[79px]">
      <p class="inline-flex items-center rounded-full px-4 py-2 text-[14px]" [style.background-color]="softAccent">Invitation link from {{ event.host }}</p>
      <h1 class="mt-3 max-w-[20ch] text-[19px] font-semibold leading-tight md:text-[49px]">{{ event.name }}</h1>
      <p class="mt-3 max-w-[58ch] text-[17px] leading-relaxed" [style.color]="brand.neutralColor">
        {{ event.dateLabel }} at {{ event.place }}. RSVP for yourself below. You do not need an account, and {{ event.host }} will see your name and email on the guest list.
      </p>
    </section>

    <section class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-[79px] md:grid-cols-4">
      <h2 class="sr-only">Event details</h2>
      @for (card of detailCards; track card.label) {
        <div uiCard class="flex min-h-[148px] flex-col items-center justify-center gap-2 rounded-[50px] border p-4 text-center" [style.border-color]="hair" [style.background-color]="surface">
          <p class="text-[14px]" [style.color]="brand.neutralColor">{{ card.label }}</p>
          <p class="text-[17px] font-semibold leading-snug">{{ card.value }}</p>
          @if (card.note) { <p class="text-[14px] leading-snug" [style.color]="brand.neutralColor">{{ card.note }}</p> }
        </div>
      }
    </section>

    <section class="mt-4 md:mt-[79px]">
      <div uiCard class="rounded-[50px] border p-4 md:p-[79px]" [style.border-color]="hair" [style.background-color]="surface">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-[79px]">

          <div>
            <h2 class="text-[19px] font-semibold">Seats on the night</h2>
            <p class="mt-2 text-[17px] tabular-nums" [style.color]="brand.neutralColor">
              {{ rsvpCount() }} of {{ event.maxGuests }} taken, {{ seatsLeft() }} free
            </p>

            <div class="mt-3 flex flex-wrap gap-[6px]" role="img" [attr.aria-label]="rsvpCount() + ' of ' + event.maxGuests + ' seats taken, ' + seatsLeft() + ' free'">
              @for (taken of seats(); track $index) {
                <span class="rsvp-seat h-6 w-[6px] rounded-full" [class.opacity-40]="checking()" [style.background-color]="taken ? seatTaken : brand.accentColor"></span>
              }
            </div>

            <ul class="mt-3 flex flex-wrap gap-4 text-[14px]" [style.color]="brand.neutralColor">
              <li class="flex items-center gap-2"><span class="h-3 w-[6px] rounded-full" [style.background-color]="seatTaken"></span>Taken</li>
              <li class="flex items-center gap-2"><span class="h-3 w-[6px] rounded-full" [style.background-color]="brand.accentColor"></span>Free</li>
            </ul>

            @if (panel() !== 'success' && panel() !== 'closed') {
              <div class="mt-4 flex flex-wrap items-center gap-3">
                <p class="text-[14px]" [style.color]="brand.neutralColor" aria-live="polite">
                  @if (checking()) { Checking the latest count } @else { Seat count checked {{ checkedLabel() }} }
                </p>
                <button uiButton variant="ghost" class="rsvp-focus h-11 rounded-full border px-4 text-[14px]" [style.border-color]="hair" [style.color]="brand.primaryColor" [disabled]="checking()" [attr.aria-busy]="checking()" (click)="checkSeats()">
                  {{ checking() ? 'Checking' : 'Check again' }}
                </button>
              </div>
            }

            @if (checkError()) {
              <div class="rsvp-rise mt-3 flex items-start gap-2 rounded-[50px] border px-4 py-3" role="alert" [style.border-color]="hair" [style.background-color]="softAccent">
                <ui-icon name="AlertCircle" class="mt-1 h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                <p class="text-[14px] leading-snug">{{ checkError() }}</p>
              </div>
            }
          </div>

          <div aria-live="polite">

            @if (panel() === 'form') {
              <div class="rsvp-rise">
                <h2 class="text-[19px] font-semibold">RSVP for yourself</h2>
                <p class="mt-2 text-[15px] leading-relaxed" [style.color]="brand.neutralColor">One seat per email address. There are no plus-ones on this invitation.</p>

                <form class="mt-4" (ngSubmit)="submit()" novalidate>
                  <div>
                    <label uiLabel for="guest-name" class="text-[14px] font-semibold">Your name</label>
                    <p id="name-help" class="mt-1 text-[14px]" [style.color]="brand.neutralColor">As you would like it to read on the guest list.</p>
                    <input uiInput id="guest-name" name="guestName" type="text" autocomplete="name" class="rsvp-focus mt-2 h-14 w-full rounded-[50px] border px-4 text-[17px]"
                      [style.border-color]="nameError() ? brand.accentColor : hair" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor"
                      [attr.aria-invalid]="nameError() ? 'true' : null" [attr.aria-describedby]="nameError() ? 'name-help name-error' : 'name-help'"
                      [(ngModel)]="guestName" />
                    @if (nameError()) {
                      <p id="name-error" class="rsvp-rise mt-2 flex items-start gap-2 px-4 text-[14px]" role="alert">
                        <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ nameError() }}
                      </p>
                    }
                  </div>

                  <div class="mt-4">
                    <label uiLabel for="guest-email" class="text-[14px] font-semibold">Your email</label>
                    <p id="email-help" class="mt-1 text-[14px]" [style.color]="brand.neutralColor">Your confirmation goes here. We send it once, with no reminders after it.</p>
                    <input uiInput id="guest-email" name="guestEmail" type="email" autocomplete="email" class="rsvp-focus mt-2 h-14 w-full rounded-[50px] border px-4 text-[17px]"
                      [style.border-color]="emailError() ? brand.accentColor : hair" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor"
                      [attr.aria-invalid]="emailError() ? 'true' : null" [attr.aria-describedby]="emailError() ? 'email-help email-error' : 'email-help'"
                      [(ngModel)]="guestEmail" />
                    @if (emailError()) {
                      <p id="email-error" class="rsvp-rise mt-2 flex items-start gap-2 px-4 text-[14px]" role="alert">
                        <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ emailError() }}
                      </p>
                    }
                  </div>

                  <button uiButton type="submit" class="rsvp-focus mt-4 h-14 w-full rounded-full px-4 text-[17px] font-semibold"
                    [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                    [disabled]="submitting()" [class.opacity-70]="submitting()" [attr.aria-busy]="submitting()">
                    {{ submitting() ? 'Saving your seat' : 'Send my RSVP' }}
                  </button>
                </form>
              </div>
            }

            @if (panel() === 'success') {
              <div class="rsvp-rise">
                <span class="flex h-12 w-12 items-center justify-center rounded-full" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">
                  <ui-icon name="CheckCircle" class="h-6 w-6" aria-hidden="true"></ui-icon>
                </span>
                <h2 class="mt-3 text-[19px] font-semibold">You are on the guest list, {{ result().firstName }}</h2>
                @if (result().confirmationSent) {
                  <p class="mt-2 text-[17px] leading-relaxed" [style.color]="brand.neutralColor">Your confirmation is on its way to {{ result().email }}. That is the only email this invitation sends.</p>
                } @else {
                  <p class="mt-2 text-[17px] leading-relaxed" [style.color]="brand.neutralColor">Your seat is saved. The confirmation email to {{ result().email }} is held up at our mail provider, so it may land later. Nothing for you to redo.</p>
                }
                <dl class="mt-4 border-t pt-3 text-[15px]" [style.border-color]="hair">
                  <div class="flex justify-between gap-4 py-2"><dt [style.color]="brand.neutralColor">Event</dt><dd class="text-right font-semibold">{{ event.name }}</dd></div>
                  <div class="flex justify-between gap-4 border-t py-2" [style.border-color]="hair"><dt [style.color]="brand.neutralColor">When</dt><dd class="text-right font-semibold tabular-nums">{{ event.dateLabel }}</dd></div>
                  <div class="flex justify-between gap-4 border-t py-2" [style.border-color]="hair"><dt [style.color]="brand.neutralColor">Where</dt><dd class="text-right font-semibold">{{ event.place }}</dd></div>
                </dl>
                <button uiButton variant="ghost" class="rsvp-focus mt-4 h-11 rounded-full border px-4 text-[14px]" [style.border-color]="hair" [style.color]="brand.primaryColor" (click)="startAnother()">
                  Someone else on this device can RSVP
                </button>
              </div>
            }

            @if (panel() === 'full') {
              <div class="rsvp-rise">
                <h2 class="text-[19px] font-semibold">All {{ event.maxGuests }} seats are taken</h2>
                <p class="mt-2 text-[17px] leading-relaxed" [style.color]="brand.neutralColor">
                  The last seat went while this page was open, so this link has stopped taking RSVPs. There is no waiting list. If a seat frees up, {{ event.host }} will send the link round again.
                </p>
                <p class="mt-3 text-[15px]" [style.color]="brand.neutralColor">Travelling a long way? Write to {{ event.hostEmail }}.</p>
                <button uiButton variant="ghost" class="rsvp-focus mt-4 h-11 rounded-full border px-4 text-[14px]" [style.border-color]="hair" [style.color]="brand.primaryColor" [disabled]="checking()" (click)="checkSeats()">
                  {{ checking() ? 'Checking' : 'Check for a free seat' }}
                </button>
              </div>
            }

            @if (panel() === 'closed') {
              <div class="rsvp-rise">
                <ui-icon name="AlertCircle" class="h-6 w-6" aria-hidden="true"></ui-icon>
                <h2 class="mt-3 text-[19px] font-semibold">This link is no longer taking RSVPs</h2>
                <p class="mt-2 text-[17px] leading-relaxed" [style.color]="brand.neutralColor">
                  {{ event.host }} closed {{ event.name }} on 11 December 2026. Anything typed here was not saved, and the guest list for this event has been removed.
                </p>
                <p class="mt-3 text-[15px]" [style.color]="brand.neutralColor">If you think the link was closed by mistake, write to {{ event.hostEmail }}.</p>
              </div>
            }

          </div>
        </div>
      </div>
    </section>

    <section class="mt-4 md:mt-[79px]">
      <h2 class="sr-only">About this link</h2>
      <p class="max-w-[62ch] text-[14px] leading-relaxed" [style.color]="brand.neutralColor">
        Your name and email are kept for this event's guest list and the one confirmation email. The list is removed when the host deletes the event.
      </p>
      <button uiButton variant="ghost" class="rsvp-focus mt-2 h-11 rounded-full px-4 text-[14px] underline" [style.color]="brand.primaryColor" (click)="navigate('docs')">
        How rsvp angular django handles RSVPs
      </button>
    </section>

  </main>
</div>
`;

@Component({
  selector: "app-rsvp-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  event = {
    name: "Aoife and Daniel's wedding reception",
    dateLabel: "Saturday 16 May 2027",
    place: "Hazelbrook Barn, Ballymore",
    hostEmail: "aoife.brennan@hazelbrooklane.ie",
    host: "Aoife Brennan",
    maxGuests: 60
  };

  detailCards = [
    { label: "When", value: "Saturday 16 May 2027", note: "Sit-down meal from 4pm" },
    { label: "Where", value: "Hazelbrook Barn", note: "Ballymore, Co. Westmeath" },
    { label: "Hosted by", value: "Aoife Brennan", note: "aoife.brennan@hazelbrooklane.ie" },
    { label: "What we ask for", value: "Name and email", note: "No account, no plus-ones" }
  ];

  rsvpCount = signal(58);
  takenEmails = signal([
    "nuala.fitzgerald@gmail.com",
    "p.mcgrath@westmeathco.ie",
    "sorcha.whelan@outlook.com",
    "dermot.oshea@gmail.com",
    "katie.lenihan@hazelbrooklane.ie"
  ]);

  guestName = signal("");
  guestEmail = signal("");
  nameError = signal("");
  emailError = signal("");
  submitting = signal(false);
  status = signal("form");
  result = signal(null);

  checking = signal(false);
  checkStep = signal(0);
  checkError = signal("");
  checkedLabel = signal("at 10:42 this morning");
  degraded = signal(false);

  seatsLeft = computed(() => Math.max(0, this.event.maxGuests - this.rsvpCount()));
  seats = computed(() => {
    const taken = this.rsvpCount();
    const out = [];
    for (let i = 0; i < this.event.maxGuests; i++) out.push(i < taken);
    return out;
  });
  panel = computed(() => {
    if (this.status() === "closed") return "closed";
    if (this.status() === "success") return "success";
    if (this.seatsLeft() <= 0) return "full";
    return "form";
  });

  get hair() { return this.rgba(this.brand.primaryColor, 0.14); }
  get seatTaken() { return this.rgba(this.brand.primaryColor, 0.3); }
  get softAccent() { return this.rgba(this.brand.accentColor, 0.22); }
  get surface() { return this.lighten(this.brand.backgroundColor, 0.55); }

  rgba(hex, alpha) {
    const p = this.parse(hex);
    return "rgba(" + p[0] + "," + p[1] + "," + p[2] + "," + alpha + ")";
  }
  lighten(hex, amount) {
    const p = this.parse(hex).map((c) => Math.round(c + (255 - c) * amount));
    return "rgb(" + p[0] + "," + p[1] + "," + p[2] + ")";
  }
  parse(hex) {
    let h = String(hex || "").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  submit() {
    if (this.submitting()) return;
    const name = (this.guestName() || "").trim();
    const email = (this.guestEmail() || "").trim().toLowerCase();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    this.nameError.set(name ? "" : "Tell us the name to put on the guest list.");
    this.emailError.set(validEmail ? "" : "Use a full email address, such as niamh.cullen@example.ie.");
    if (!name || !validEmail) return;

    if (this.seatsLeft() <= 0) { this.status.set("form"); return; }

    if (this.takenEmails().includes(email)) {
      this.emailError.set("That email has already RSVP'd to this event. Each email counts once, so there is nothing more to do.");
      return;
    }

    this.submitting.set(true);
    setTimeout(() => {
      this.takenEmails.update((list) => list.concat([email]));
      this.rsvpCount.update((c) => c + 1);
      this.result.set({ firstName: name.split(" ")[0], email: email, confirmationSent: !this.degraded() });
      this.submitting.set(false);
      this.status.set("success");
      this.checkedLabel.set("just now");
    }, 700);
  }

  startAnother() {
    this.guestName.set("");
    this.guestEmail.set("");
    this.nameError.set("");
    this.emailError.set("");
    this.result.set(null);
    this.status.set("form");
  }

  checkSeats() {
    if (this.checking()) return;
    this.checkError.set("");
    const step = this.checkStep();
    this.checking.set(true);
    setTimeout(() => {
      this.checking.set(false);
      this.checkStep.set(step + 1);
      if (step === 0) {
        this.degraded.set(true);
        this.checkError.set("We could not reach the server for a fresh seat count. What you have typed is still here, so try again in a moment.");
        return;
      }
      this.checkedLabel.set("just now");
      if (step === 1) { this.rsvpCount.set(this.event.maxGuests); return; }
      this.status.set("closed");
    }, 600);
  }
}
