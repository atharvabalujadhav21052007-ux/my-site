# SBJIT EduPlusCampus — Login Page Research Brief

**Source:** https://learner.sbjit.edu.in/  
**Local route:** `/` (replaces template homepage)  
**Site identifier:** `sbjit`

## Layout

Single page (login screen), full viewport height. Gradient background, centered card.

- **Background:** `linear-gradient(135deg, #eef1ff, #d9f0ff)` on the outer container
- **Card:** max-width 1340px, border-radius `clamp(16px, 2.5vw, 28px)`, `box-shadow: elevation-10` (Vuetify), white card bg `#f7f8ff` for both columns
- **Two-column row:** md breakpoint (960px) splits 7/12 (brand) + 5/12 (form); mobile stacks form on top, brand below

## Left Column — Brand

- Background: `#f7f8ff`
- Image: `brand.png` (Student-Portal-Learning-Hub.png), full width
- Border-radius: 24px on the media wrapper
- Stats overlay at bottom: gradient `linear-gradient(to top, #1e296ef5, #283887d1, #3246a066 70%, transparent)`
  - 3 stats: **175+ Happy Clients**, **5L+ Learners**, **50+ Modules**
  - Stat numbers: `#ff9101`, `font-size: clamp(18px, 2.4vw, 32px)`, bold
  - Stat labels: `#ff9101`, `font-size: clamp(11px, 1.15vw, 16px)`
  - Dividers: `width: 1px`, `background: #ffffff59`
  - Stat icons: circular container, `background: #ffffff1a`, white border, blur backdrop
  - Icons (MDI): mdi-account-group, mdi-school-outline, mdi-layers-outline

## Right Column — Form

- Background: `#f7f8ff`
- Logo: `logo.jpeg` (SBJIT logo), 90×90px, `object-contain`
- Title: "Student Sign" (color `#292dc2`) + "-In" (color `#f39c12`), font-size `clamp(18px, 2.2vw, 26px)`, bold, centered
- Username field: Vuetify outlined text field, prepend `mdi-account` icon, label "Username", rounded-lg
- Password field: Vuetify outlined, prepend `mdi-lock`, append `mdi-eye-off`/`mdi-eye` toggle, label "Password"
- ALTCHA captcha widget (not needed for clone)
- Sign In button: full width, rounded-pill, large, `bg-primary` = `rgb(24, 103, 192)` = `#1867C0`, white text
- Help button: text variant, `color: #292dc2`, `mdi-help-circle-outline` icon
- Forgot Password button: text variant, `color: #292dc2`, `mdi-lock-reset` icon
- App badges: Google Play (android.jpeg, 35px height), App Store (iphone.jpeg, 35px height)
- Org Code button: flat, `bg-primary`, `mdi-domain` icon prepend

## Fonts

- **Roboto** (body): `100,300,400,500,700,900` weights via Google Fonts
- **Nunito Sans**: not used in login page itself

## Colors

| Token | Value |
|-------|-------|
| Primary | `#1867C0` / `rgb(24,103,192)` |
| Primary on-bg | `#292dc2` (sign-in text) |
| Accent orange | `#f39c12` / `#ff9101` |
| Page BG gradient | `#eef1ff → #d9f0ff` (135deg) |
| Card/col BG | `#f7f8ff` |

## Assets

| File | Source | Local |
|------|--------|-------|
| Logo | `vierp-test.s3.../logo/sbjiit-logo-231122025.jpeg` | `public/sites/sbjit/logo.jpeg` |
| Brand image | `vierp-test.s3.../img/Student-Portal-Learning-Hub.png` | `public/sites/sbjit/brand.png` |
| Android badge | `/assets/android-BbzycPFL.jpeg` | `public/sites/sbjit/android.jpeg` |
| iPhone badge | `/assets/iphone-DBFzZFBW.jpeg` | `public/sites/sbjit/iphone.jpeg` |

## Responsive Breakpoints

- `< 600px`: stack columns, form first; align-items flex-start on login-page; brand-col padding 0 12px 16px; stat icons hidden
- `< 960px`: single column stacked; brand-col max-width 560px centered
- `>= 1280px`: card row min-height 720px
