// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  @keyframes docIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .doc-in { animation: docIn 450ms cubic-bezier(0.65, 0, 0.35, 1); }
  .pill-fill { transition: width 900ms cubic-bezier(0.65, 0, 0.35, 1); }
  .rail-item { transition: background-color 400ms cubic-bezier(0.65, 0, 0.35, 1), color 400ms cubic-bezier(0.65, 0, 0.35, 1); }
  .focusable:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; border-radius: 50px; }
  @media (prefers-reduced-motion: reduce) {
    .doc-in { animation: none; }
    .pill-fill, .rail-item { transition: none; }
  }
</style>

<div class="min-h-full pb-16" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">

  <section class="px-4 sm:px-8 pt-8">
    <div class="mx-auto max-w-6xl grid gap-6 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="text-[14px] tracking-wide" [style.color]="brand.neutralColor">rsvp angular django</p>
        <h1 class="mt-3 text-[49px] lg:text-[66px] font-semibold leading-[1.02]" [style.font-family]="brand.fontHeading">Documentation</h1>
        <p class="mt-4 text-[19px] leading-[1.55] max-w-[58ch]" [style.color]="brand.neutralColor">
          How to put the app on a server, point it at a database, switch on confirmation email, and run a guest list from the first invitation to the last reply.
        </p>
      </div>

      <div class="lg:col-span-5">
        <div class="border rounded-[50px] px-8 py-8" [style.border-color]="hair" [style.background-color]="soft">
          <h2 class="text-[17px] font-semibold">Setup checklist</h2>
          <p class="mt-1 text-[14px]" [style.color]="brand.neutralColor">Ticks stay while this page is open.</p>
          <p class="mt-4 text-[49px] leading-none font-semibold" style="font-variant-numeric: tabular-nums;">
            {{ doneCount() }}<span class="text-[19px] font-normal" [style.color]="brand.neutralColor"> of {{ totalSteps() }} steps</span>
          </p>
          <div class="mt-4 h-3 w-full rounded-full overflow-hidden" [style.background-color]="hair" role="img" [attr.aria-label]="doneCount() + ' of ' + totalSteps() + ' setup steps done'">
            <div class="pill-fill h-full rounded-full" [style.width]="pct() + '%'" [style.background-color]="brand.accentColor"></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  @if (noticeOpen()) {
    <section class="px-4 sm:px-8 pt-6">
      <div class="mx-auto max-w-6xl">
        <div class="doc-in border rounded-[50px] px-6 sm:px-8 py-5 flex flex-wrap items-center gap-4" [style.border-color]="accentLine" [style.background-color]="accentSoft">
          <ui-icon name="AlertCircle" class="h-5 w-5 shrink-0" aria-hidden="true"></ui-icon>
          <p class="text-[15px] leading-[1.5] flex-1 min-w-[16rem]">
            <span class="font-semibold">Confirmation email is not configured on this install.</span>
            RSVPs are still saved and counted, guests just do not get the email yet.
          </p>
          <button uiButton variant="secondary" size="sm" class="rounded-full" (click)="openEmailSetup()">Read email setup</button>
          <button type="button" class="focusable p-2 rounded-full" aria-label="Dismiss the email configuration notice" (click)="noticeOpen.set(false)">
            <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
          </button>
        </div>
      </div>
    </section>
  }

  <section class="px-4 sm:px-8 pt-8">
    <div class="mx-auto max-w-6xl border-t pt-6" [style.border-color]="hair">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div class="w-full sm:w-[340px]">
          <label uiLabel for="docs-search" class="text-[14px] font-medium">Search the docs</label>
          <input uiInput id="docs-search" type="search" [(ngModel)]="query" class="mt-2 w-full"
                 placeholder="max guests, API key, public link">
        </div>
        <ui-tabs [tabs]="tabs" [(value)]="tab"></ui-tabs>
      </div>
    </div>
  </section>

  <section class="px-4 sm:px-8 pt-8">
    <div class="mx-auto max-w-6xl grid gap-8 lg:grid-cols-12 lg:items-start">

      <nav class="lg:col-span-4" aria-label="Documentation sections">
        <h2 class="text-[14px] font-medium mb-3" [style.color]="brand.neutralColor">
          {{ tab() === 'setup' ? 'Setting up' : 'Running events' }}
        </h2>
        @if (sections().length) {
          <ul class="space-y-2">
            @for (s of sections(); track s.id) {
              <li>
                <button type="button" class="rail-item focusable w-full text-left px-6 py-4 rounded-[50px] border flex items-center justify-between gap-3"
                        [attr.aria-current]="active() && active().id === s.id ? 'true' : null"
                        [style.border-color]="active() && active().id === s.id ? 'transparent' : hair"
                        [style.background-color]="active() && active().id === s.id ? brand.accentColor : 'transparent'"
                        (click)="activeId.set(s.id)">
                  <span>
                    <span class="block text-[17px] font-medium">{{ s.title }}</span>
                    <span class="block text-[14px]" [style.color]="active() && active().id === s.id ? brand.primaryColor : brand.neutralColor">{{ s.steps.length }} steps</span>
                  </span>
                  <ui-icon name="ChevronRight" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                </button>
              </li>
            }
          </ul>
        } @else {
          <p class="text-[15px] px-2" [style.color]="brand.neutralColor">No section here matches that word.</p>
        }
      </nav>

      <div class="lg:col-span-8">
        @for (a of activeList(); track a.id) {
          <article class="doc-in border rounded-[50px] px-6 sm:px-10 py-10" [style.border-color]="hair" [style.background-color]="soft">
            <h2 class="text-[49px] leading-[1.05]" [style.font-family]="brand.fontHeading">{{ a.title }}</h2>
            <p class="mt-4 text-[19px] leading-[1.55] max-w-[56ch]" [style.color]="brand.neutralColor">{{ a.summary }}</p>

            <hr uiSeparator class="my-8" />

            <h3 class="text-[17px] font-semibold">{{ tab() === 'setup' ? 'Steps to complete' : 'How it goes' }}</h3>

            @if (tab() === 'setup') {
              <ul class="mt-4 space-y-3">
                @for (st of a.steps; track $index) {
                  <li class="flex items-start gap-3">
                    <input type="checkbox" uiCheckbox class="mt-1 shrink-0"
                           [id]="a.id + '-' + $index"
                           [checked]="isDone(a.id + '-' + $index)"
                           (change)="toggleStep(a.id + '-' + $index)">
                    <label uiLabel [for]="a.id + '-' + $index" class="text-[17px] leading-[1.55] font-normal"
                           [style.color]="isDone(a.id + '-' + $index) ? brand.neutralColor : brand.primaryColor">{{ st }}</label>
                  </li>
                }
              </ul>
            } @else {
              <ol class="mt-4 space-y-3 list-decimal pl-5">
                @for (st of a.steps; track $index) {
                  <li class="text-[17px] leading-[1.55] pl-2">{{ st }}</li>
                }
              </ol>
            }

            @if (a.env.length) {
              <h3 class="mt-8 text-[17px] font-semibold">Settings in .env</h3>
              <p class="mt-1 text-[14px]" [style.color]="brand.neutralColor">Anything in angle brackets is yours to fill in. Keep real keys out of the repository.</p>
              <div class="mt-4 overflow-x-auto">
                <table uiTable class="w-full" style="font-variant-numeric: tabular-nums;">
                  <thead uiTHead>
                    <tr uiTR>
                      <th uiTH class="text-[14px]">Setting</th>
                      <th uiTH class="text-[14px]">Value</th>
                      <th uiTH><span class="sr-only">Copy</span></th>
                    </tr>
                  </thead>
                  <tbody uiTBody>
                    @for (e of a.env; track e.key) {
                      <tr uiTR>
                        <td uiTD class="font-mono text-[14px] whitespace-nowrap">{{ e.key }}</td>
                        <td uiTD class="font-mono text-[14px] break-all" [style.color]="brand.neutralColor">{{ e.value }}</td>
                        <td uiTD class="text-right">
                          @if (copied() === e.key) {
                            <span uiBadge variant="success" class="inline-flex items-center gap-1 text-[14px]">
                              <ui-icon name="Check" class="h-3 w-3" aria-hidden="true"></ui-icon> Copied
                            </span>
                          } @else {
                            <button uiButton variant="ghost" size="sm" class="rounded-full" [attr.aria-label]="'Copy ' + e.key" (click)="copy(e.key)">Copy</button>
                          }
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }

            @if (a.code) {
              <h3 class="mt-8 text-[17px] font-semibold">In the terminal</h3>
              <pre class="mt-4 rounded-[50px] px-8 py-7 overflow-x-auto font-mono text-[14px] leading-[1.75] whitespace-pre-wrap"
                   [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor">{{ a.code }}</pre>
            }

            @if (a.note) {
              <div class="mt-8 border-l-4 pl-6 py-2" [style.border-color]="brand.accentColor">
                <p class="text-[15px] leading-[1.6]">{{ a.note }}</p>
              </div>
            }

            @if (a.link) {
              <div class="mt-8">
                <button uiButton size="md" class="rounded-full" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="navigate(a.link.route)">
                  {{ a.link.label }}
                </button>
              </div>
            }

            <hr uiSeparator class="my-8" />

            <div class="flex flex-wrap items-center justify-between gap-3">
              <button uiButton variant="secondary" size="sm" class="rounded-full" [disabled]="idx() <= 0" (click)="go(-1)">
                <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
                {{ idx() > 0 ? sections()[idx() - 1].title : 'Start of this part' }}
              </button>
              <button uiButton variant="secondary" size="sm" class="rounded-full" [disabled]="idx() >= sections().length - 1" (click)="go(1)">
                {{ idx() < sections().length - 1 ? sections()[idx() + 1].title : 'End of this part' }}
                <ui-icon name="ArrowRight" class="h-4 w-4" aria-hidden="true"></ui-icon>
              </button>
            </div>
          </article>
        } @empty {
          <div class="border rounded-[50px] px-6 sm:px-10 py-10" [style.border-color]="hair">
            <ui-empty title="Nothing here matches that word"
                      description="Try the words the app itself uses: max guests, public link, guest list, API key, idle session.">
              <button uiButton size="md" class="rounded-full" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="query.set('')">
                Clear the search
              </button>
            </ui-empty>
          </div>
        }

        <p class="mt-6 px-6 text-[14px]" [style.color]="brand.neutralColor">
          Still stuck? The API refuses anything it cannot verify, so a 403 on an organiser page almost always means the session has expired. Sign in again and retry.
        </p>
      </div>
    </div>
  </section>
</div>
`;

@Component({
  selector: "app-docs-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  tabs = [
    { value: 'setup', label: 'Set up the app' },
    { value: 'use', label: 'Run events' }
  ];

  tab = signal('setup');
  query = signal('');
  activeId = signal('install');
  done = signal([]);
  copied = signal('');
  noticeOpen = signal(true);

  setup = [
    {
      id: 'install',
      title: 'Install and run',
      summary: 'Get the Django API and the Angular app running next to each other.',
      steps: [
        'Install Python 3.12, Node 20 and PostgreSQL 16.',
        'Create the virtualenv, install the Python packages and apply the migrations.',
        'Install the frontend packages and start both servers.'
      ],
      env: [],
      code: 'python -m venv .venv && source .venv/bin/activate\npip install -r requirements.txt\npython manage.py migrate\npython manage.py runserver 8000\n\n# second terminal\nnpm install && npm start',
      note: 'The Angular app calls the API at localhost on port 8000. If you run the API somewhere else, change API_BASE_URL in the frontend environment file before you build.',
      link: null
    },
    {
      id: 'database',
      title: 'Connect the database',
      summary: 'Organisers, events and RSVPs live in PostgreSQL. Nothing is kept in the browser.',
      steps: [
        'Create a database and a role for the app.',
        'Put the connection string in .env and keep the password in your secret store.',
        'Run the migrations again after every upgrade.'
      ],
      env: [
        { key: 'DATABASE_URL', value: 'postgres://rsvp_app:<database-password>@localhost:5432/rsvp' },
        { key: 'DJANGO_SECRET_KEY', value: '<your-django-secret-key>' }
      ],
      code: '',
      note: 'Deleting an event also deletes its rsvp rows. That removal is permanent, so take a backup before you clear out last season.',
      link: null
    },
    {
      id: 'email',
      title: 'Set up confirmation email',
      summary: 'Every accepted RSVP sends one confirmation. No reminders, no follow-ups.',
      steps: [
        'Create an API key with the transactional email provider you use.',
        'Add the key and the from address to .env, then restart the API.',
        'Send yourself a test RSVP from an event with max guests set to 1.'
      ],
      env: [
        { key: 'EMAIL_PROVIDER_API_KEY', value: '<your-email-provider-api-key>' },
        { key: 'EMAIL_FROM_ADDRESS', value: 'rsvp@your-domain.example' }
      ],
      code: '',
      note: 'If the provider is unreachable or the key is wrong, the RSVP is still saved and the failure is written to the log. The guest sees the on-screen confirmation either way.',
      link: null
    },
    {
      id: 'sessions',
      title: 'Sessions and passwords',
      summary: 'Django hashes every password before it is stored. Idle sessions expire on their own.',
      steps: [
        'Decide how long an idle session may live and set it in minutes.',
        'Serve the app over HTTPS so session cookies are only sent on a secure connection.'
      ],
      env: [
        { key: 'SESSION_IDLE_MINUTES', value: '120' },
        { key: 'SESSION_COOKIE_SECURE', value: 'true' }
      ],
      code: '',
      note: 'Logging out ends the session immediately. After the idle window, the next organiser action is refused and the sign-in page is shown again.',
      link: null
    }
  ];

  usage = [
    {
      id: 'account',
      title: 'Sign up and sign in',
      summary: 'One account per organiser email. You only ever see the events you created.',
      steps: [
        'Open Sign up and enter your email with a password of at least 10 characters.',
        'If the email is already registered, sign in instead. The app will not make a second account for it.',
        'Log out from the top bar when you finish on a shared machine.'
      ],
      env: [],
      code: '',
      note: 'A wrong email and a wrong password give the same message on purpose, so nobody can test which half was right.',
      link: { label: 'Go to sign up', route: 'sign-up' }
    },
    {
      id: 'create',
      title: 'Create an event',
      summary: 'Name, date, place and max guests. The public link is made for you.',
      steps: [
        'On My events, choose New event.',
        'Fill in the name, date, place and max guests. Max guests must be a whole number above zero.',
        'Save. The event appears on your dashboard with its public link and a count of 0.'
      ],
      env: [],
      code: '',
      note: '',
      link: { label: 'Open my events', route: 'dashboard' }
    },
    {
      id: 'share',
      title: 'Share the public link',
      summary: 'Guests reply from the link with no account and no password.',
      steps: [
        'Copy the public link from the event. It ends in the event public token.',
        'Send it with your invitation, by email or message.',
        'The guest enters a name and an email and sees the confirmation on screen.'
      ],
      env: [],
      code: '',
      note: 'A second reply from the same email for the same event is refused and the guest is told so. The same email is welcome at a different event.',
      link: { label: 'See the guest view', route: 'rsvp' }
    },
    {
      id: 'guests',
      title: 'Read the guest list and count',
      summary: 'Every name and email, with the spaces left, on the event page.',
      steps: [
        'Open an event from My events.',
        'The count at the top reads RSVPs against max guests.',
        'Refresh after you share the link to pick up replies that arrived since.'
      ],
      env: [],
      code: '',
      note: 'When the count reaches max guests the public page stops accepting replies and tells the guest the event is full. There is no waitlist.',
      link: { label: 'Open an event', route: 'event-detail' }
    },
    {
      id: 'change',
      title: 'Edit, cancel or delete',
      summary: 'Correct the details while replies come in, or close the event when it is over.',
      steps: [
        'Editing the name, date, place or max guests updates your dashboard and the public page at once.',
        'Lowering max guests below the current count keeps everyone who already replied and accepts nobody new.',
        'Cancel or delete turns off the public link and removes the guest list. Past events stay on your dashboard until you delete them.'
      ],
      env: [],
      code: '',
      note: 'Deleting asks you to confirm first, because the guest list goes with it.',
      link: { label: 'Back to my events', route: 'dashboard' }
    }
  ];

  sections = computed(() => {
    const list = this.tab() === 'setup' ? this.setup : this.usage;
    const q = this.query().trim().toLowerCase();
    if (!q) return list;
    return list.filter((s) => {
      const hay = [
        s.title,
        s.summary,
        s.note,
        s.steps.join(' '),
        s.env.map((e) => e.key + ' ' + e.value).join(' ')
      ].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  });

  active = computed(() => {
    const list = this.sections();
    return list.find((s) => s.id === this.activeId()) || list[0] || null;
  });

  activeList = computed(() => (this.active() ? [this.active()] : []));

  idx = computed(() => this.sections().indexOf(this.active()));

  totalSteps = computed(() => this.setup.reduce((n, s) => n + s.steps.length, 0));

  doneCount = computed(() => this.done().length);

  pct = computed(() => Math.round((this.doneCount() / this.totalSteps()) * 100));

  get hair() { return this.tintOf(this.brand.primaryColor, 0.14); }
  get soft() { return this.tintOf(this.brand.primaryColor, 0.03); }
  get accentLine() { return this.tintOf(this.brand.accentColor, 0.55); }
  get accentSoft() { return this.tintOf(this.brand.accentColor, 0.14); }

  tintOf(hex, alpha) {
    const n = parseInt(String(hex).replace('#', ''), 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  isDone(key) { return this.done().indexOf(key) !== -1; }

  toggleStep(key) {
    const current = this.done();
    this.done.set(this.isDone(key) ? current.filter((k) => k !== key) : current.concat([key]));
  }

  copy(key) { this.copied.set(this.copied() === key ? '' : key); }

  openEmailSetup() {
    this.query.set('');
    this.tab.set('setup');
    this.activeId.set('email');
    this.noticeOpen.set(false);
  }

  go(step) {
    const list = this.sections();
    const next = list.indexOf(this.active()) + step;
    if (next >= 0 && next < list.length) this.activeId.set(list[next].id);
  }
}
