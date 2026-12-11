// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <div class="mx-auto w-full max-w-[1180px] px-[16px] py-[16px]">

    <nav aria-label="Breadcrumb" class="mb-[12px]">
      <ol class="flex flex-wrap items-center gap-[6px] text-[14px]" [style.color]="brand.neutralColor">
        <li>
          <button type="button" class="min-h-[44px] rounded-full px-[6px] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" [style.outline-color]="brand.accentColor" (click)="navigate('dashboard')">My events</button>
        </li>
        <li class="flex items-center"><ui-icon name="ChevronRight" class="h-4 w-4" aria-hidden="true"></ui-icon></li>
        <li aria-current="page" [style.color]="brand.primaryColor">{{ ev().name }}</li>
      </ol>
    </nav>

    <header class="mb-[16px] flex flex-wrap items-end justify-between gap-[12px]">
      <div>
        <h1 class="text-[19px] font-semibold leading-tight sm:text-[49px]" [style.font-family]="brand.fontHeading">{{ ev().name }}</h1>
        <p class="mt-[6px] text-[15px]" [style.color]="brand.neutralColor">{{ longDate() }}, {{ ev().place }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-[8px]">
        <span uiBadge [variant]="statusVariant()">{{ statusLabel() }}</span>
        <button uiButton variant="secondary" size="sm" (click)="navigate('rsvp')">
          <ui-icon name="ArrowRight" class="h-4 w-4" aria-hidden="true"></ui-icon>
          View public page
        </button>
      </div>
    </header>

    @if (banner(); as b) {
      <div class="mb-[16px] flex flex-wrap items-center justify-between gap-[12px] rounded-[50px] px-[16px] py-[14px] text-[15px] transition-opacity duration-[400ms] motion-reduce:transition-none"
           [style.border]="'1px solid ' + hair" [style.background-color]="b.kind === 'error' ? 'transparent' : accentWash"
           [attr.role]="b.kind === 'error' ? 'alert' : 'status'">
        <span class="flex items-center gap-[8px]">
          <ui-icon [name]="b.kind === 'error' ? 'AlertCircle' : 'CheckCircle'" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
          <span>{{ b.text }}</span>
        </span>
        <button uiButton variant="ghost" size="sm" (click)="banner.set(null)" aria-label="Dismiss this message">
          <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
        </button>
      </div>
    }

    <section aria-labelledby="live-count" class="mb-[16px] grid gap-[16px] rounded-[50px] p-[16px] md:grid-cols-3 sm:p-[79px]"
             [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor">
      <div>
        <h2 id="live-count" class="text-[14px]">Live RSVP count</h2>
        <p class="mt-[6px] text-[66px] font-semibold leading-none" style="font-variant-numeric: tabular-nums" [style.color]="brand.accentColor">{{ count() }}</p>
        <p class="mt-[6px] text-[17px]" style="font-variant-numeric: tabular-nums">of {{ ev().max_guests }} spaces taken</p>
        <p class="text-[15px]" style="font-variant-numeric: tabular-nums">{{ spacesLine() }}</p>
        <p class="mt-[12px] flex items-center gap-[6px] text-[14px]">
          <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ sync() }}
        </p>
        <button uiButton size="sm" class="mt-[8px]" (click)="refresh()" [disabled]="loading() || cancelled()"
                [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor">
          {{ loading() ? 'Checking for RSVPs' : 'Refresh count' }}
        </button>
      </div>

      <div class="md:col-span-2 rounded-[50px] p-[16px]" [style.border]="'1px solid ' + hairDark">
        <h2 class="text-[17px] font-semibold" [style.font-family]="brand.fontHeading">Public RSVP link</h2>
        <p class="mt-[6px] text-[14px]">Guests open this link and RSVP with a name and email. No account needed.</p>
        <p class="mt-[12px] break-all text-[15px]" [style.color]="cancelled() ? hairDark : brand.accentColor">{{ linkUrl() }}</p>
        <div class="mt-[12px] flex flex-wrap gap-[8px]">
          <button uiButton (click)="copyLink()" [disabled]="cancelled()"
                  [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">
            <ui-icon [name]="copied() ? 'Check' : 'FileText'" class="h-4 w-4" aria-hidden="true"></ui-icon>
            {{ copied() ? 'Link copied' : 'Copy RSVP link' }}
          </button>
          <button uiButton variant="ghost" (click)="navigate('docs')" [style.color]="brand.backgroundColor">How sharing works</button>
        </div>
        @if (cancelled()) {
          <p class="mt-[12px] text-[14px]">This link is switched off. Anyone who opens it is told the event is no longer accepting RSVPs.</p>
        } @else if (full()) {
          <p class="mt-[12px] text-[14px]">The event is full. The link still opens, but new RSVPs are refused until a space opens.</p>
        }
      </div>
    </section>

    <ui-tabs [tabs]="tabs()" [(value)]="tab"></ui-tabs>

    @if (tab() === 'guests') {
      <section aria-label="Guest list" class="mt-[16px] rounded-[50px] p-[16px]" [style.border]="'1px solid ' + hair">
        <div class="flex flex-wrap items-end justify-between gap-[12px] px-[14px]">
          <div>
            <h2 class="text-[19px] font-semibold" [style.font-family]="brand.fontHeading">Who is coming</h2>
            <p class="mt-[6px] text-[14px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums">{{ shown().length }} of {{ count() }} guests shown</p>
          </div>
          <div class="w-full sm:w-[300px]">
            <label uiLabel for="guest-search" class="text-[14px]">Search guests</label>
            <input uiInput id="guest-search" type="search" class="mt-[6px]" placeholder="Name or email" [(ngModel)]="query" [disabled]="cancelled()">
          </div>
        </div>

        @if (cancelled()) {
          <div class="py-[16px]">
            <ui-empty title="Guest list removed" description="You cancelled this event on 11 December 2026. The 7 RSVPs were deleted and the public link no longer accepts new ones.">
              <button uiButton variant="secondary" (click)="navigate('dashboard')">Back to my events</button>
            </ui-empty>
          </div>
        } @else if (count() === 0) {
          <div class="py-[16px]">
            <ui-empty title="No RSVPs yet" description="Nobody has replied so far. Share the public link and the count here updates as guests reply.">
              <button uiButton (click)="copyLink()" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">Copy RSVP link</button>
            </ui-empty>
          </div>
        } @else if (shown().length === 0 && !loading()) {
          <div class="py-[16px]">
            <ui-empty title="No guest matches that search" [description]="'Nothing here for ' + query() + '. Try part of a first name or an email address.'">
              <button uiButton variant="secondary" (click)="query.set('')">Clear search</button>
            </ui-empty>
          </div>
        } @else {
          <div class="mt-[12px] px-[6px]">
            <table uiTable style="font-variant-numeric: tabular-nums">
              <thead uiTHead>
                <tr uiTR>
                  <th uiTH scope="col">Guest</th>
                  <th uiTH scope="col">Email</th>
                  <th uiTH scope="col">RSVP received</th>
                  <th uiTH scope="col">Confirmation email</th>
                </tr>
              </thead>
              <tbody uiTBody>
                @if (loading()) {
                  @for (s of [1, 2]; track s) {
                    <tr uiTR>
                      <td uiTD colspan="4">
                        <div class="h-[14px] w-full animate-pulse rounded-full motion-reduce:animate-none" [style.background-color]="hair"></div>
                      </td>
                    </tr>
                  }
                }
                @for (g of shown(); track g.id) {
                  <tr uiTR class="transition-all duration-[450ms] motion-reduce:transition-none"
                      style="transition-timing-function: cubic-bezier(0.65,0,0.35,1)"
                      [class.opacity-0]="g.id === justAdded() && !settled()"
                      [class.translate-y-1]="g.id === justAdded() && !settled()">
                    <td uiTD>
                      <span class="flex items-center gap-[8px]">
                        <ui-avatar [name]="g.guest_name"></ui-avatar>
                        <span class="text-[15px]">{{ g.guest_name }}</span>
                      </span>
                    </td>
                    <td uiTD class="text-[14px]">{{ g.guest_email }}</td>
                    <td uiTD class="text-[14px]">{{ g.created_at }}</td>
                    <td uiTD>
                      <span uiBadge [variant]="g.confirmation_sent ? 'success' : 'warning'">{{ g.confirmation_sent ? 'Sent' : 'Queued' }}</span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </section>
    }

    @if (tab() === 'details') {
      <section aria-label="Event details" class="mt-[16px] rounded-[50px] p-[16px] sm:p-[16px]" [style.border]="'1px solid ' + hair">
        <div class="px-[14px]">
          <h2 class="text-[19px] font-semibold" [style.font-family]="brand.fontHeading">Edit event details</h2>
          <p class="mt-[6px] max-w-[62ch] text-[14px]" [style.color]="brand.neutralColor">Changes show on your dashboard and on the public RSVP page straight away. Lowering max guests keeps the RSVPs you already have.</p>
        </div>

        @if (cancelled()) {
          <p class="mx-[14px] mt-[12px] rounded-[50px] px-[16px] py-[14px] text-[15px]" [style.border]="'1px solid ' + hair" role="status">
            This event is cancelled, so its details are locked. Delete it below if you no longer need it on your dashboard.
          </p>
        }

        <form class="mt-[12px] grid gap-[12px] px-[14px] md:grid-cols-2" (ngSubmit)="save()" novalidate>
          <div>
            <label uiLabel for="f-name">Event name</label>
            <input uiInput id="f-name" class="mt-[6px]" [(ngModel)]="fName" name="name" [disabled]="cancelled()"
                   [attr.aria-invalid]="errors().name ? 'true' : null" [attr.aria-describedby]="errors().name ? 'e-name' : null">
            @if (errors().name) { <p id="e-name" class="mt-[6px] text-[14px]" [style.color]="brand.primaryColor">{{ errors().name }}</p> }
          </div>
          <div>
            <label uiLabel for="f-place">Place</label>
            <input uiInput id="f-place" class="mt-[6px]" [(ngModel)]="fPlace" name="place" [disabled]="cancelled()"
                   [attr.aria-invalid]="errors().place ? 'true' : null" [attr.aria-describedby]="errors().place ? 'e-place' : null">
            @if (errors().place) { <p id="e-place" class="mt-[6px] text-[14px]">{{ errors().place }}</p> }
          </div>
          <div>
            <label uiLabel for="f-date">Date</label>
            <input uiInput id="f-date" type="date" class="mt-[6px]" [(ngModel)]="fDate" name="date" [disabled]="cancelled()"
                   [attr.aria-invalid]="errors().date ? 'true' : null" [attr.aria-describedby]="errors().date ? 'e-date' : null">
            @if (errors().date) { <p id="e-date" class="mt-[6px] text-[14px]">{{ errors().date }}</p> }
          </div>
          <div>
            <label uiLabel for="f-max">Max guests</label>
            <p id="h-max" class="mt-[6px] text-[14px]" [style.color]="brand.neutralColor">Whole number, 1 or more. {{ count() }} guests have already replied.</p>
            <input uiInput id="f-max" type="number" min="1" step="1" class="mt-[6px]" style="font-variant-numeric: tabular-nums" [(ngModel)]="fMax" name="max" [disabled]="cancelled()"
                   [attr.aria-invalid]="errors().max ? 'true' : null" [attr.aria-describedby]="errors().max ? 'e-max' : 'h-max'">
            @if (errors().max) { <p id="e-max" class="mt-[6px] text-[14px]">{{ errors().max }}</p> }
          </div>
          <div class="flex flex-wrap items-center gap-[8px] md:col-span-2">
            <button uiButton type="submit" [disabled]="cancelled()" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">Save changes</button>
            <button uiButton type="button" variant="ghost" (click)="resetForm()" [disabled]="cancelled()">Discard changes</button>
          </div>
        </form>
      </section>
    }

    @if (tab() === 'cancel') {
      <section aria-label="Cancel or delete" class="mt-[16px] rounded-[50px] p-[16px]" [style.border]="'1px solid ' + hair">
        <div class="px-[14px]">
          <h2 class="text-[19px] font-semibold" [style.font-family]="brand.fontHeading">Stop RSVPs or remove this event</h2>

          @if (!cancelled()) {
            <p class="mt-[6px] max-w-[62ch] text-[15px]">Cancelling switches the public link off and deletes the guest list. The event stays on your dashboard so you can see it was cancelled.</p>
            @if (!confirmCancel()) {
              <button uiButton variant="secondary" class="mt-[12px]" (click)="confirmCancel.set(true)">Cancel event and remove guest list</button>
            } @else {
              <div role="alertdialog" aria-label="Confirm cancelling this event" class="mt-[12px] rounded-[50px] px-[16px] py-[16px] transition-opacity duration-[400ms] motion-reduce:transition-none" [style.border]="'1px solid ' + brand.primaryColor">
                <p class="text-[15px]">Cancel {{ ev().name }}? Its {{ count() }} RSVPs are deleted and the link stops accepting replies. This cannot be undone.</p>
                <div class="mt-[12px] flex flex-wrap gap-[8px]">
                  <button uiButton (click)="cancelEvent()" [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor">Yes, cancel the event</button>
                  <button uiButton variant="ghost" (click)="confirmCancel.set(false)">Keep taking RSVPs</button>
                </div>
              </div>
            }
          } @else {
            <p class="mt-[6px] text-[15px]">Cancelled on 11 December 2026. The public link is off and the guest list is gone.</p>
          }

          <hr uiSeparator class="my-[16px]">

          <h3 class="text-[17px] font-semibold" [style.font-family]="brand.fontHeading">Delete from my events</h3>
          <p class="mt-[6px] max-w-[62ch] text-[14px]" [style.color]="brand.neutralColor">Deleting removes the event and everything stored with it. Past events stay on your dashboard until you delete them.</p>
          @if (!confirmDelete()) {
            <button uiButton variant="secondary" class="mt-[12px]" (click)="confirmDelete.set(true)">Delete this event</button>
          } @else {
            <div role="alertdialog" aria-label="Confirm deleting this event" class="mt-[12px] rounded-[50px] px-[16px] py-[16px]" [style.border]="'1px solid ' + brand.primaryColor">
              <p class="text-[15px]">Delete {{ ev().name }} for good? You will be taken back to your events.</p>
              <div class="mt-[12px] flex flex-wrap gap-[8px]">
                <button uiButton (click)="deleteEvent()" [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor">
                  <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  Delete event
                </button>
                <button uiButton variant="ghost" (click)="confirmDelete.set(false)">Keep it</button>
              </div>
            </div>
          }
        </div>
      </section>
    }

  </div>
</div>
`;

@Component({
  selector: "app-event-detail-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  ev = signal({
    id: 'evt_4821',
    name: 'Rosewood Barn Supper Club',
    event_date: '2026-12-19',
    place: 'Rosewood Barn, Hathersage',
    max_guests: 24,
    public_token: 'rb-supper-9fq2'
  });

  guests = signal([
    { id: 'r7', guest_name: 'Marta Ozols', guest_email: 'marta.ozols@brightmail.example', created_at: '9 Dec, 14:02', confirmation_sent: true },
    { id: 'r6', guest_name: 'Declan Ruiz', guest_email: 'declan.ruiz@northvale.example', created_at: '9 Dec, 09:41', confirmation_sent: true },
    { id: 'r5', guest_name: 'Priya Nandakumar', guest_email: 'priya.n@hathersage.example', created_at: '8 Dec, 19:17', confirmation_sent: true },
    { id: 'r4', guest_name: 'Tomas Eriksen', guest_email: 't.eriksen@kallio.example', created_at: '8 Dec, 11:05', confirmation_sent: true },
    { id: 'r3', guest_name: 'Hannah Boateng', guest_email: 'hannah.boateng@fernmail.example', created_at: '7 Dec, 21:30', confirmation_sent: false },
    { id: 'r2', guest_name: 'Ivo Marchetti', guest_email: 'ivo.marchetti@perla.example', created_at: '7 Dec, 08:54', confirmation_sent: true },
    { id: 'r1', guest_name: 'Sana Qureshi', guest_email: 'sana.qureshi@lanterne.example', created_at: '6 Dec, 16:22', confirmation_sent: true }
  ]);

  incoming = [
    { id: 'r8', guest_name: 'Noor Haddad', guest_email: 'noor.haddad@sevilla.example', created_at: 'Just now', confirmation_sent: false }
  ];

  tab = signal('guests');
  query = signal('');
  copied = signal(false);
  loading = signal(false);
  settled = signal(true);
  justAdded = signal('');
  sync = signal('Checked 2 minutes ago');
  cancelled = signal(false);
  confirmCancel = signal(false);
  confirmDelete = signal(false);
  banner = signal(null);
  errors = signal({});

  fName = signal('Rosewood Barn Supper Club');
  fDate = signal('2026-12-19');
  fPlace = signal('Rosewood Barn, Hathersage');
  fMax = signal(24);

  count = computed(() => this.guests().length);
  full = computed(() => !this.cancelled() && this.count() >= this.ev().max_guests);
  linkUrl = computed(() => 'rsvp.app/e/' + this.ev().public_token);
  longDate = computed(() => {
    const p = this.ev().event_date.split('-');
    return Number(p[2]) + ' ' + this.months[Number(p[1]) - 1] + ' ' + p[0];
  });
  spacesLine = computed(() => {
    if (this.cancelled()) return 'Cancelled, no spaces open';
    const left = this.ev().max_guests - this.count();
    if (left > 0) return left + ' spaces left';
    if (left === 0) return 'Full, no spaces left';
    return 'Over capacity by ' + (-left) + ', existing RSVPs kept';
  });
  statusLabel = computed(() => this.cancelled() ? 'Cancelled' : (this.full() ? 'Full' : 'Open for RSVPs'));
  statusVariant = computed(() => this.cancelled() ? 'secondary' : (this.full() ? 'warning' : 'success'));
  tabs = computed(() => [
    { value: 'guests', key: 'guests', label: 'Guest list (' + this.count() + ')' },
    { value: 'details', key: 'details', label: 'Event details' },
    { value: 'cancel', key: 'cancel', label: 'Cancel or delete' }
  ]);
  shown = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.guests();
    if (!q) return list;
    return list.filter((g) => (g.guest_name + ' ' + g.guest_email).toLowerCase().includes(q));
  });

  get hair() { return this.brand.neutralColor + '40'; }
  get hairDark() { return this.brand.backgroundColor + '59'; }
  get accentWash() { return this.brand.accentColor + '29'; }

  copyLink() {
    this.copied.set(true);
    try { navigator.clipboard.writeText('https://' + this.linkUrl()); } catch (e) { /* clipboard blocked, label still confirms */ }
    this.banner.set({ kind: 'success', text: 'Public link copied. Paste it into your invitation and guests can RSVP without an account.' });
  }

  refresh() {
    if (this.loading() || this.cancelled()) return;
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.sync.set('Updated just now');
      if (this.full() || this.incoming.length === 0) {
        this.banner.set({ kind: 'success', text: 'No new RSVPs since your last check.' });
        return;
      }
      const next = this.incoming.shift();
      this.settled.set(false);
      this.justAdded.set(next.id);
      this.guests.set([next, ...this.guests()]);
      requestAnimationFrame(() => this.settled.set(true));
      this.banner.set({ kind: 'success', text: next.guest_name + ' just replied. Count is now ' + this.count() + '.' });
    }, 450);
  }

  save() {
    const errs = {};
    const name = String(this.fName() || '').trim();
    const place = String(this.fPlace() || '').trim();
    const date = this.fDate();
    const max = Number(this.fMax());
    if (!name) errs.name = 'Enter the name guests will see on the RSVP page.';
    if (!place) errs.place = 'Enter where guests should go, such as the venue and town.';
    if (!date) errs.date = 'Choose the date the event takes place.';
    if (!Number.isInteger(max) || max < 1) errs.max = 'Max guests must be a whole number of 1 or more.';
    this.errors.set(errs);
    if (Object.keys(errs).length) {
      this.banner.set({ kind: 'error', text: 'Nothing saved. Two fields need fixing below, your changes are still in the form.' });
      return;
    }
    this.ev.set({ ...this.ev(), name: name, place: place, event_date: date, max_guests: max });
    const over = this.count() > max;
    this.banner.set({
      kind: 'success',
      text: over
        ? 'Saved. The ' + this.count() + ' guests already in stay on the list, and no new RSVPs are accepted until the count drops below ' + max + '.'
        : 'Saved. The dashboard and the public RSVP page now show the new details.'
    });
  }

  resetForm() {
    const e = this.ev();
    this.fName.set(e.name);
    this.fPlace.set(e.place);
    this.fDate.set(e.event_date);
    this.fMax.set(e.max_guests);
    this.errors.set({});
    this.banner.set({ kind: 'success', text: 'Changes discarded. The saved details are back in the form.' });
  }

  cancelEvent() {
    this.cancelled.set(true);
    this.confirmCancel.set(false);
    this.guests.set([]);
    this.query.set('');
    this.incoming = [];
    this.sync.set('Link switched off at 11 Dec, 16:40');
    this.banner.set({ kind: 'success', text: 'Event cancelled. The public link no longer accepts RSVPs and the guest list has been removed.' });
  }

  deleteEvent() {
    this.confirmDelete.set(false);
    this.navigate('dashboard');
  }
}
