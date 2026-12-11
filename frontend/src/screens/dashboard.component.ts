// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen w-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
 <div class="mx-auto w-full max-w-6xl px-4 pb-[79px]">

  <header class="pt-[79px] pb-4 flex flex-wrap items-end justify-between gap-4">
    <div class="max-w-xl">
      <h1 class="text-[49px] leading-[1.05] font-semibold tracking-tight" [style.font-family]="brand.fontHeading">My events</h1>
      <p class="mt-3 text-[17px] leading-[1.5]" [style.color]="brand.neutralColor">Everything you host, with live RSVP counts. Only you can see this list.</p>
    </div>
    @if (!signedOut()) {
      <div class="flex items-center gap-3">
        <ui-avatar name="Susan Raya" class="h-10 w-10"></ui-avatar>
        <p class="text-[14px] leading-[1.4]">
          <span class="block font-semibold">Susan Raya</span>
          <span class="block" [style.color]="brand.neutralColor">susan.raya&#64;quorq.ai</span>
        </p>
        <button uiButton variant="secondary" class="min-h-[44px] rounded-full border px-4 text-[14px] font-semibold bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.border-color]="brand.primaryColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="confirming.set(true)">Log out</button>
      </div>
    }
  </header>

  @if (confirming()) {
    <section role="alertdialog" aria-labelledby="logout-title" tabindex="-1" (keydown.escape)="confirming.set(false)"
      class="mb-4 rounded-[50px] border bg-white p-4 duration-[400ms] motion-reduce:transition-none" [style.border-color]="hair()">
      <h2 id="logout-title" class="text-[19px] font-semibold">End this session?</h2>
      <p class="mt-2 text-[15px] leading-[1.5]" [style.color]="brand.neutralColor">Your events and guest lists stay saved. You will need your email and password to get back in.</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <button uiButton class="min-h-[44px] rounded-full px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor" [style.outline-color]="brand.primaryColor" (click)="logOut()">Log out</button>
        <button uiButton variant="secondary" class="min-h-[44px] rounded-full border bg-transparent px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.border-color]="brand.primaryColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="confirming.set(false)">Stay signed in</button>
      </div>
    </section>
  }

  @if (signedOut()) {
    <section class="rounded-[50px] border bg-white p-4 sm:p-[16px]" [style.border-color]="hair()">
      <h2 class="text-[19px] font-semibold">You are signed out</h2>
      <p class="mt-2 max-w-xl text-[15px] leading-[1.5]" [style.color]="brand.neutralColor">This session ended at 14:05. Your dashboard, event editing and guest lists stay locked until you sign in again. Public RSVP links keep working for guests.</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <button uiButton class="min-h-[44px] rounded-full px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="navigate('log-in')">Sign in again</button>
        <button uiButton variant="secondary" class="min-h-[44px] rounded-full border bg-transparent px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.border-color]="brand.primaryColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="navigate('docs')">Read the organiser guide</button>
      </div>
    </section>
  } @else {

  <section aria-label="RSVP summary" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" style="font-variant-numeric: tabular-nums">
    <ui-stat label="Events you own" [value]="events().length" hint="Past events stay until you delete them"></ui-stat>
    <ui-stat label="Open for RSVPs" [value]="openCount()" hint="Taking guests right now"></ui-stat>
    <ui-stat label="Guests confirmed" [value]="confirmed()" hint="Across every live event"></ui-stat>
    <ui-stat label="Spaces left" [value]="spacesLeft()" hint="Before your events are full"></ui-stat>
  </section>

  <div class="mt-4 grid gap-4 lg:grid-cols-3 lg:items-start">

    <section uiCard class="lg:col-span-2 overflow-hidden rounded-[50px] border bg-white" [style.border-color]="hair()">
      <div uiCardHeader class="p-4">
        <h2 uiCardTitle class="text-[19px] font-semibold">Your events</h2>
        <p uiCardDescription class="mt-1 text-[14px]" [style.color]="brand.neutralColor">Open an event to see who is coming.</p>

        <div class="mt-4"><ui-tabs [tabs]="tabs" [(value)]="tab"></ui-tabs></div>

        <div class="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div class="min-w-[220px] flex-1">
            <label uiLabel for="event-search" class="block text-[14px] font-semibold">Find an event</label>
            <input uiInput id="event-search" type="search" [(ngModel)]="query" name="query"
              class="mt-2 h-[44px] w-full rounded-[50px] border bg-white px-4 text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              [style.border-color]="hair()" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" placeholder="Name or place" />
          </div>
          <button uiButton variant="secondary" class="min-h-[44px] rounded-full border bg-transparent px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            [style.border-color]="brand.primaryColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" [disabled]="loading()" (click)="refresh()">
            {{ loading() ? 'Checking counts' : 'Refresh counts' }}
          </button>
        </div>

        <p class="mt-3 flex items-center gap-2 text-[14px]" [style.color]="brand.neutralColor" aria-live="polite">
          <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
          <span>Counts synced {{ syncedAt() }}. Showing {{ filtered().length }} of {{ events().length }} events.</span>
        </p>
      </div>

      <div uiCardContent class="px-4 pb-4">
        @if (loading()) {
          <ul role="list" aria-label="Loading your events">
            @for (row of [1,2,3]; track row) {
              <li class="border-t py-4 first:border-t-0" [style.border-color]="hair()">
                <div class="animate-pulse motion-reduce:animate-none">
                  <div class="h-[14px] w-2/5 rounded-full" [style.background-color]="hair()"></div>
                  <div class="mt-3 h-[14px] w-3/5 rounded-full" [style.background-color]="hair()"></div>
                  <div class="mt-3 h-[6px] w-1/3 rounded-full" [style.background-color]="hair()"></div>
                </div>
              </li>
            }
          </ul>
        } @else if (filtered().length === 0 && events().length === 0) {
          <ui-empty title="Your first event starts here" description="Name it, set the date, place and how many guests fit. We create the public RSVP link for you to share.">
            <button uiButton variant="secondary" class="min-h-[44px] rounded-full border bg-transparent px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              [style.border-color]="brand.primaryColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="navigate('docs')">Read the quick start</button>
          </ui-empty>
        } @else if (filtered().length === 0) {
          <ui-empty title="No events match that" [description]="emptyNote()">
            <button uiButton variant="secondary" class="min-h-[44px] rounded-full border bg-transparent px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              [style.border-color]="brand.primaryColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="resetFilters()">Show all events</button>
          </ui-empty>
        } @else {
          <ul role="list">
            @for (ev of filtered(); track ev.id) {
              <li class="border-t transition-colors duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none first:border-t-0"
                [style.border-color]="hair()" [style.background-color]="ev.id === highlight() ? tint() : 'transparent'">
                <div class="flex flex-wrap items-center gap-3 px-2 py-4">
                  <div class="min-w-0 flex-1">
                    <button class="flex min-h-[44px] items-center gap-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.outline-color]="brand.primaryColor" [attr.aria-label]="'Open ' + ev.name + ', guest list and details'" (click)="navigate('event-detail')">
                      <span class="text-[17px] font-semibold underline-offset-4 hover:underline">{{ ev.name }}</span>
                      <ui-icon name="ChevronRight" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                    </button>
                    <p class="text-[14px] leading-[1.5]" [style.color]="brand.neutralColor">{{ fmtDate(ev.event_date) }}, {{ ev.place }}</p>
                  </div>

                  <div class="w-[150px]" style="font-variant-numeric: tabular-nums">
                    <p class="text-[14px] font-semibold">{{ ev.rsvp_count }} of {{ ev.max_guests }} guests</p>
                    <div class="mt-2 h-[6px] w-full overflow-hidden rounded-full" [style.background-color]="hair()" aria-hidden="true">
                      <div class="h-full rounded-full transition-[width] duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
                        [style.width.%]="pct(ev)" [style.background-color]="ev.is_cancelled ? brand.neutralColor : brand.accentColor"></div>
                    </div>
                  </div>

                  <span uiBadge class="inline-flex min-h-[28px] items-center gap-2 rounded-full px-3 text-[14px] font-semibold"
                    [style.background-color]="badgeBg(statusOf(ev))" [style.color]="badgeFg(statusOf(ev))">
                    <ui-icon [name]="statusIcon(statusOf(ev))" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ statusOf(ev) }}
                  </span>
                </div>
              </li>
            }
          </ul>
        }
      </div>
    </section>

    <section uiCard class="rounded-[50px] border p-4 lg:sticky lg:top-4" [style.background-color]="brand.primaryColor" [style.border-color]="brand.primaryColor" [style.color]="brand.backgroundColor">
      <div uiCardHeader class="p-0">
        <h2 uiCardTitle class="text-[19px] font-semibold" [style.color]="brand.backgroundColor">New event</h2>
        <p uiCardDescription class="mt-1 text-[14px] leading-[1.5]" [style.color]="brand.backgroundColor">We generate the public RSVP link as soon as you save.</p>
      </div>

      @if (created()) {
        <div role="status" class="mt-4 rounded-[50px] p-4 duration-[400ms]" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">
          <p class="flex items-center gap-2 text-[15px] font-semibold"><ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ created().name }} is live</p>
          <p class="mt-2 text-[14px] leading-[1.5]" style="font-variant-numeric: tabular-nums">Public link: /e/{{ created().public_token }}</p>
          <button uiButton class="mt-3 min-h-[44px] w-full rounded-full px-4 text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor" [style.outline-color]="brand.primaryColor" (click)="navigate('rsvp')">Open the public page</button>
        </div>
      }

      @if (serverError()) {
        <p role="alert" class="mt-4 flex items-start gap-2 rounded-[50px] border p-4 text-[14px] leading-[1.5]" [style.border-color]="brand.accentColor" [style.color]="brand.accentColor">
          <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
          <span>{{ serverError() }}</span>
        </p>
      }

      <div uiCardContent class="mt-4 space-y-4 p-0">
        <div>
          <label uiLabel for="ev-name" class="block text-[14px] font-semibold" [style.color]="brand.backgroundColor">Event name</label>
          <input uiInput id="ev-name" name="name" [(ngModel)]="fName" [attr.aria-invalid]="errors().name ? 'true' : null" [attr.aria-describedby]="errors().name ? 'err-name' : null"
            class="mt-2 h-[44px] w-full rounded-[50px] border bg-white px-4 text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            [style.border-color]="errors().name ? brand.accentColor : hair()" [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" />
          @if (errors().name) { <p id="err-name" class="mt-2 text-[14px]" [style.color]="brand.accentColor">{{ errors().name }}</p> }
        </div>

        <div>
          <label uiLabel for="ev-date" class="block text-[14px] font-semibold" [style.color]="brand.backgroundColor">Date</label>
          <input uiInput id="ev-date" type="date" name="event_date" [(ngModel)]="fDate" [attr.aria-invalid]="errors().date ? 'true' : null" [attr.aria-describedby]="errors().date ? 'err-date' : null"
            class="mt-2 h-[44px] w-full rounded-[50px] border bg-white px-4 text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            [style.border-color]="errors().date ? brand.accentColor : hair()" [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" />
          @if (errors().date) { <p id="err-date" class="mt-2 text-[14px]" [style.color]="brand.accentColor">{{ errors().date }}</p> }
        </div>

        <div>
          <label uiLabel for="ev-place" class="block text-[14px] font-semibold" [style.color]="brand.backgroundColor">Place</label>
          <input uiInput id="ev-place" name="place" [(ngModel)]="fPlace" [attr.aria-invalid]="errors().place ? 'true' : null" [attr.aria-describedby]="errors().place ? 'err-place' : null"
            class="mt-2 h-[44px] w-full rounded-[50px] border bg-white px-4 text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            [style.border-color]="errors().place ? brand.accentColor : hair()" [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" />
          @if (errors().place) { <p id="err-place" class="mt-2 text-[14px]" [style.color]="brand.accentColor">{{ errors().place }}</p> }
        </div>

        <div>
          <label uiLabel for="ev-max" class="block text-[14px] font-semibold" [style.color]="brand.backgroundColor">Max guests</label>
          <p id="hint-max" class="mt-1 text-[14px]" [style.color]="brand.backgroundColor">RSVPs stop once this many people are in.</p>
          <input uiInput id="ev-max" type="number" min="1" step="1" name="max_guests" [(ngModel)]="fMax" [attr.aria-invalid]="errors().max ? 'true' : null"
            [attr.aria-describedby]="errors().max ? 'hint-max err-max' : 'hint-max'"
            class="mt-2 h-[44px] w-full rounded-[50px] border bg-white px-4 text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style="font-variant-numeric: tabular-nums" [style.border-color]="errors().max ? brand.accentColor : hair()" [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor" />
          @if (errors().max) { <p id="err-max" class="mt-2 text-[14px]" [style.color]="brand.accentColor">{{ errors().max }}</p> }
        </div>
      </div>

      <div uiCardFooter class="mt-4 p-0">
        <button uiButton class="min-h-[44px] w-full rounded-full px-4 text-[17px] font-semibold transition-transform duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] hover:scale-[1.02] active:scale-100 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.backgroundColor" (click)="createEvent()">Create event</button>
      </div>
    </section>
  </div>
  }
 </div>
</div>
`;

@Component({
  selector: "app-dashboard-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  today = '2026-12-11';
  tabs = [
    { value: 'all', label: 'All' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'past', label: 'Past' },
    { value: 'cancelled', label: 'Cancelled' }
  ];
  tab = signal('all');
  query = signal('');
  loading = signal(false);
  stale = signal(true);
  syncedAt = signal('at 09:42 today');
  confirming = signal(false);
  signedOut = signal(false);
  highlight = signal(0);
  created = signal(null);
  serverError = signal('');
  errors = signal({});
  fName = signal('');
  fDate = signal('');
  fPlace = signal('');
  fMax = signal('');

  events = signal([
    { id: 1, name: 'Harbour Lights Supper Club', event_date: '2026-12-18', place: 'The Old Granary, Leith', max_guests: 60, rsvp_count: 47, is_cancelled: false, public_token: 'ev-h4m2qr' },
    { id: 2, name: 'Noor and Tomas Wedding Brunch', event_date: '2027-01-10', place: 'Kelvin Hall Pavilion, Glasgow', max_guests: 90, rsvp_count: 90, is_cancelled: false, public_token: 'ev-k9pt3a' },
    { id: 3, name: 'Winter Choir Social', event_date: '2026-12-14', place: "St Brigid's Hall, Dundee", max_guests: 35, rsvp_count: 12, is_cancelled: false, public_token: 'ev-c2wr8n' },
    { id: 4, name: 'Pottery Studio Open Evening', event_date: '2026-12-22', place: 'Clayworks, Stockbridge', max_guests: 24, rsvp_count: 19, is_cancelled: false, public_token: 'ev-p6ldx4' },
    { id: 5, name: 'Spring Supper Tasting', event_date: '2027-02-21', place: 'The Pantry, Morningside', max_guests: 28, rsvp_count: 0, is_cancelled: false, public_token: 'ev-s3vnq7' },
    { id: 6, name: 'Rooftop Film Night', event_date: '2026-12-20', place: 'Bellfield Rooftop, Leith', max_guests: 50, rsvp_count: 0, is_cancelled: true, public_token: 'ev-r8zmk2' },
    { id: 7, name: 'Allotment Seed Swap', event_date: '2026-11-29', place: 'Bruntsfield Links Hut', max_guests: 40, rsvp_count: 38, is_cancelled: false, public_token: 'ev-a5tqw9' },
    { id: 8, name: "Roisin's 40th Ceilidh", event_date: '2026-11-08', place: 'Summerhall, Edinburgh', max_guests: 120, rsvp_count: 103, is_cancelled: false, public_token: 'ev-b7jx1c' }
  ]);

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const t = this.tab();
    return this.events().filter((e) => {
      const s = this.statusOf(e);
      const tabOk = t === 'all' || (t === 'cancelled' && s === 'Cancelled') || (t === 'past' && s === 'Past') || (t === 'upcoming' && (s === 'Open' || s === 'Full'));
      const qOk = !q || e.name.toLowerCase().includes(q) || e.place.toLowerCase().includes(q);
      return tabOk && qOk;
    });
  });

  openCount = computed(() => this.events().filter((e) => this.statusOf(e) === 'Open').length);
  confirmed = computed(() => this.events().filter((e) => !e.is_cancelled).reduce((n, e) => n + e.rsvp_count, 0));
  spacesLeft = computed(() => this.events().filter((e) => this.statusOf(e) === 'Open').reduce((n, e) => n + (e.max_guests - e.rsvp_count), 0));
  emptyNote = computed(() => {
    const q = this.query().trim();
    return q ? 'Nothing in your events is called "' + q + '". Try part of the venue name instead.' : 'This filter has no events yet. Switch filters to see the rest of your list.';
  });

  hair() { return this.brand.primaryColor + '1f'; }
  tint() { return this.brand.accentColor + '33'; }
  pct(ev) { return Math.min(100, Math.round((ev.rsvp_count / ev.max_guests) * 100)); }

  statusOf(ev) {
    if (ev.is_cancelled) return 'Cancelled';
    if (ev.event_date < this.today) return 'Past';
    if (ev.rsvp_count >= ev.max_guests) return 'Full';
    return 'Open';
  }
  statusIcon(s) { return s === 'Open' ? 'Check' : s === 'Full' ? 'Users' : s === 'Past' ? 'Clock' : 'X'; }
  badgeBg(s) { return s === 'Full' ? this.brand.primaryColor : s === 'Open' ? this.brand.accentColor + '33' : this.brand.primaryColor + '14'; }
  badgeFg(s) { return s === 'Full' ? this.brand.backgroundColor : this.brand.primaryColor; }

  fmtDate(iso) {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  resetFilters() { this.query.set(''); this.tab.set('all'); }

  refresh() {
    if (this.loading()) return;
    this.loading.set(true);
    setTimeout(() => {
      this.events.update((list) => list.map((e) => (e.id === 1 ? { ...e, rsvp_count: 49 } : e.id === 3 ? { ...e, rsvp_count: 14 } : e)));
      this.syncedAt.set('just now');
      this.stale.set(false);
      this.loading.set(false);
    }, 900);
  }

  logOut() {
    this.confirming.set(false);
    this.signedOut.set(true);
  }

  createEvent() {
    const errs = {};
    const name = this.fName().trim();
    const place = this.fPlace().trim();
    const date = this.fDate();
    const raw = String(this.fMax()).trim();
    const max = Number(raw);
    if (!name) errs.name = 'Give the event a name your guests will recognise.';
    if (!date) errs.date = 'Pick the date the event happens.';
    if (!place) errs.place = 'Add the place so guests know where to go.';
    if (!raw || !Number.isInteger(max) || max < 1) errs.max = 'Max guests must be a whole number, 1 or more.';
    this.errors.set(errs);
    if (Object.keys(errs).length) { this.serverError.set(''); this.created.set(null); return; }
    if (max > 500) {
      this.serverError.set('The server refused this one: max guests is capped at 500. Lower the number and save again. Your details are still here.');
      return;
    }
    const id = Date.now();
    const token = 'ev-' + Math.random().toString(36).slice(2, 8);
    const row = { id: id, name: name, event_date: date, place: place, max_guests: max, rsvp_count: 0, is_cancelled: false, public_token: token };
    this.events.update((list) => [row, ...list]);
    this.created.set(row);
    this.serverError.set('');
    this.highlight.set(id);
    this.tab.set('all');
    this.query.set('');
    this.fName.set(''); this.fDate.set(''); this.fPlace.set(''); this.fMax.set('');
    setTimeout(() => this.highlight.set(0), 1200);
  }
}
