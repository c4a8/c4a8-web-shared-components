# Releases

# Release 0.6.2

- Fixes the layout of job detail pages on a direct load: with a `backUrl` the back button shows without a same-host referrer, and the page now also gets the room for it instead of putting the headline right under the navigation and the button behind it

# Release 0.6.1

- Fixes the job detail page on Nuxt 4.7: a prerendered page hydrates without its hash, so every job opened the first position of the Personio feed and requested `undefined.json`; the page now reads the job id from the route and redirects to its `backUrl` when there is none
- The application modal resolves the job id when the form is submitted, so applications carry the `job_position_id` again
- Accordion deep links, the blog tag filter and the anchor scroll read the hash from the route again
- The job list no longer requests the unused `jobs.json`; the order comes from the `ORDER_` keywords in Personio, now regardless of case
- Positions with a single job description, like the Initiativbewerbung, stay out of the lists; the fix is in `personioPosition.js`, commented out until the position carries a `hidden` keyword

# Release 0.6.0

- Adds a Nuxt layer: a site on Nuxt 4 can use the components straight from the source with `extends: ["shared-components/layer"]` and the `sharedComponents` options instead of the module entry, without the `dist/` build; with the layer from a local checkout, component changes show up in the site through hot reload
- The layer compiles the global styles for the site's theme when the site builds and brings its own `sass`, so the sites need no Sass setup
- Nothing changes for sites that keep the module; `dist/` stays until every site uses the layer

# Release 0.5.2

- Adds a `titleBold` prop to the video inner component that shows its title in bold; it reached master with release/0.5.1, which kept the version at 0.5.0
- Moves the Nuxt peer dependency in the root lockfile from 3.21.11 to 4.7.0, which clears the Dependabot alerts on that lockfile

# Release 0.5.0

- Moves the module, its build and the Storybook to Nuxt 4.7 and Vite 8; sites on Nuxt 3.17 or newer keep working with it, a Nuxt 3.21 site builds the same pages as with 0.4.143
- Turns off the modulepreload and prefetch links by default, because Vite 8 splits a site into many more small chunks and preloading all of them delayed the first paint; a site turns them back on with `disablePreloadLinks: false`
- Removes the console calls from the client build again when nuxt-security removes loggers, since Vite 8 ignores the esbuild option nuxt-security sets
- Pre-bundles jQuery, Slick, Bootstrap and ion-rangeslider in development, so sliders and Bootstrap scripts also work in `nuxt dev` and `storybook dev`
- Takes the sitemap alternatives from the prerendered pages when a site turns off the sitemap's automatic i18n
- Reads the site config from the site's root directory, which Nuxt 4 separates from the app directory
- Starts the blog slider when its posts are already there on mount
- Builds the Storybook deploy on Node 24, which Nuxt 4.7 needs
- Shows the overline and icon colors of the live career page in the career stories

# Release 0.4.143

- Fixes the newsletter modal on smaller screens: it scrolls as an overlay, has corrected spacing below 1200px and a full width submit button below 768px
- Adds light button and link styles for the newsletter on colored backgrounds
- Shows an error message when an ajax form submit fails and sends every ajax form as url encoded form data
- Adds `bgColor`, `left` and `light` props and a configurable headline `level` to the video inner component

# Release 0.4.142

- Lets the header's menu slide out from behind the bar, so on slow machines its lists no longer show over the logo and the menu labels while it opens
- Fixes white text in the pricing details of a light pricing stage
- Draws the footer's social icons as inline SVG, so the product sites no longer load the Font Awesome Brands font for them
- Gives the footer's award seals and logos their size in the page, so the footer no longer shifts while they load
- Describes the footer's award seals in their alt texts
- Gives the card images an empty alt text, as the card title next to them already names them
- Keeps the site name in the link preview title (og:title) on sites that derive it from the page title, also after their update to Unhead 2.1

# Release 0.4.141

- Updates the dependencies of the Storybook and module build to clear the open security alerts (Nuxt 3.21, Storybook 9.1, Nuxt Content 3.16); the components and styles the sites get are unchanged
- Removes the unused Storybook 8 and Vite packages from the root package; their sources were removed in March
- Carries the hero overline styles and their background color fix, which reached master after 0.4.138

# Release 0.4.138

- Lets an event set its own redirect after the form submit via `formNext`, and keeps a custom form's own `_next` and `eventid` fields
- Allows turning off the Turnstile check in forms via `sharedComponents.turnstile: false`

# Release 0.4.137

- Adds a skip link to the main content as the first stop of the keyboard, visible only on keyboard focus, in every site language
- Makes the language switch entries real links to the same page in the other language, so crawlers and visitors without JavaScript reach them; a click works as before
- Names the footer's social icons for screen readers
- Fixes the menus' aria-expanded saying "open" before the first flyout exists and after a resize into the burger menu

# Release 0.4.136

- Hyphenates long words in the step-list texts and titles, so they no longer break without a hyphen in narrow steps
- Stops hyphenating short words in the step-list titles, also in Safari

# Release 0.4.132

- Fixes product logos and the expand chevron overflowing the mobile product navigation in Safari

# Release 0.4.131

- Adds an external option to the testimonial teaser that opens links leaving the website in a new tab

# Release 0.4.130

- Fixes image presets and header navigation state leaking between renders
- Fixes oversized contact portraits by loading them as avatars

# Release 0.4.129

- Fixes author pages rendering empty
- Fixes a server error on author pages of authors without a translated intro text

# Release 0.4.128

- Fixes oversized author avatars on post detail pages caused by missing authors in the server-rendered markup
- Adds a reusable web request doorbell workflow

# Release 0.4.127

- Adds a hidePast option to the event overview that hides events once their last day is over
- Adds the conclusion box for Spanish richtext headings

# Release 0.4.126

- Fixes the recent blog posts slider staying uninitialized and invisible after hydration
- Adds an option to hide the success story slider dots and keeps its arrows visible in narrow layouts
- Adds a fallback URL to the back button so the job detail page can navigate back on direct entries

# Release 0.4.125

- Adds an area variant to the team cards with an area label, accent color and CTA
- Adds an optional button field type to the form that emits a field-action event
- Adds a success slot and success/error handling for ajax form submissions
- Allows the cal-calendar to re-render its inline calendar

# Release 0.4.124

- Adds pipeline-based web translation with new languages (Swedish, Norwegian, Finnish, Danish, Icelandic, Italian, Dutch, Korean, Japanese) and locale-aware header, footer, secondary navigation and content links
- Adds a collapsible header with a new flyout design, info text, small CTA and an option to disable Cloudinary
- Adds a small CTA variant, a quote overlap option and a richtext conclusion box variant with a module option to opt out
- Adds a module hook for security.txt generation
- Reduces the page payload by passing only the active locale's header, footer and content data
- Fixes hydration issues in v-img, the lightbox and the blog-recent slider
- Fixes form labels mutating the shared form object when translated
- Removes stale SCSS components left over from the SFC migration

# Release 0.4.123

- Removes the 500 ms wait for update from the default gtag consent settings

# Release 0.4.122

- Fixes hydration mismatches by rendering the lightbox and dropdown teleports only after mount
- Fixes filter bar hydration by setting the active view in data and selecting the tag from the URL hash after mount
- Replaces nested anchors in the testimonial teaser with plain elements
- Adds the empty-state text for young professional job lists in English and Spanish

# Release 0.4.121

- Adds Sendman and Autopilot Monitor to the secondary navigation product list
- Renders the same tracking placeholder on the server and the client to avoid hydration mismatches
- Keeps the Google tag gateway health check off the wire
- Treats expired cookie writes as deletions in the tracking sessionStorage mirror
- Takes the header logo alt text from the home entry
- Removes a stray quote from the card body class attribute
- Fixes the ProseImg component by adding the missing import
- Pins GitHub Actions to commit hashes and restricts workflow permissions

# Release 0.4.120

- Aligns the post detail tags with the article content when an aside navigation is present

# Release 0.4.119

- Aligns small step list colors with the event component and adds a theme override for the step list copy color

# Release 0.4.118

- Fixes markdown images not rendering due to a missing import

# Release 0.4.117

- Adds automatic Cloudinary transforms (format, quality, width limit) to markdown images
- Limits markdown image width inside the aside wrapper
- Loads the Turnstile widget only when the form comes into view
- Removes the nuxt-swiper module dependency
- Fixes race condition when loading jQuery for the video slider

# Release 0.4.116

- Lazy loads the swiper, hero text-icon animation and less frequent icons for better performance
- Hydrates async components on idle

# Release 0.4.115

- Fixes tag blog link prefix when using an i18n strategy
- Fixes tag prerendering

# Release 0.4.114

- Exposes the shared components version number in the DOM
- Fixes double assets prefix in v-img
- Removes trailing chevron in the small step-list variant
- Fixes link-list style ordering issue

# Release 0.4.113

- Fixes the Sendman text underline color (highlight-second now uses light yellow)

# Release 0.4.112

- Adds a blurry fade option to the slider, enabled by default
- Adds a hover color to the slider controls
- Updates dependencies to remove a compromised package

# Release 0.4.111

- Adds schema.org structured data to event detail pages
- Adds a redirect for events without a detail page
- Fixes sidebar text alignment and prevents overflow
- Fixes carousel tile width

# Release 0.4.110

- Updates the simple-git dependency to a newer version

# Release 0.4.109

- Adds schema.org structured data for organization, events, authors and articles
- Improves slider controls styling and behaviour

# Release 0.4.108

- Fixes issue with duplicate id's

# Release 0.4.107

- Fixes issue with timeline component not showing entry text

# Release 0.4.106

- Fixes presorting before limiting items

# Release 0.4.105

- Migrates colors from figma into our codebase. Adjusted colors through all our components.

# Release 0.4.104

- Adds performance improvements to increase lighthouse score

# Release 0.4.103

- Fixes Job List and Job List Detail page to work with all languages

# Release 0.4.102

- Fixes job-list empty state

# Release 0.4.101

- Converted all components to single file components

# Release 0.4.100

- Add crossorigin anonymous to hero

# Release 0.4.99

- Add light prop to modal

# Release 0.4.97

- Adds a unique data key for useAsyncData calls to avoid duplicate content

# Release 0.4.95

- Fixes v-img picture tag generation

# Release 0.4.93

- Add Slot for Hero Component

# Release 0.4.91

- Fixes swiper Alert

# Release 0.4.90

- Add guardrail for service-overview
- Fix content-grid z-index issues
- Fix video-slider overvlow issue

# Release 0.4.89

- Add the option to add an image as the card product header

# Release 0.4.88

- Adds more itemprops to card and social post card
- Fixes date published format

# Release 0.4.87

- Adds itemprops to card and social post card

# Release 0.4.86

- Adds itemprops to social post card

# Release 0.4.84

- Adds Code Block component

# Release 0.4.83

- Fixes Contact Overlapping issue
- Adjusts colors for Event-Teaser Text and Cta

# Release 0.4.78

- Add Masonry Grid + Social Post Card component

# Release 0.4.70

- Fixes Post Detail Layout

# Release 0.4.69

- Changes the Post Detail to a Grid Layout for flexibility

# Release 0.4.68

- Add Shapes for multiple Structured Data Objects

# Release 0.4.67

- Adds anchor deeplinks to accordion

# Release 0.4.66

- Fix Modal issue without applications

# Release 0.4.65

- Fixes Form handling

# Release 0.4.62

- Adds Open Graph Image Parameters to max width

# Release 0.4.61

- Changes Sendman Colors

# Release 0.4.60

- Adds Sendman theme

# Release 0.4.59

- Add Component SVG Shape Animation
- Add SVG Shape Animation to Hero

# Release 0.4.56

- Adjustments to Card Layout

# Release 0.4.55

- Adjustments to Post Layout
- Adjustments to Card Layout
- Adjustments to Aside Wrapper Layout
- Adjustments to Richtext Layout

# Release 0.4.53

- Fixes overlapping of video component

# Release 0.4.45

- Adds Turnstile Captcha

# Release 0.4.44

- Adds Fab-Hint
- Adds Back-To-Top
- Fixes Sticky Behavior of Fab-Button
- Fix V-Table: handles no head or headSticky correctly

# Release 0.4.43

- Fix for Modal Application form

# Release 0.4.40

- Print Layout

# Release 0.4.38

- Bumps version to force update

# Release 0.4.37

- Fixed integration issues with casestudies page and enabled it back on

# Hotfix 0.4.36

- Disables casestudies page temporarily

# Release 0.4.35

- Fix Video Frame inside of posts cut of controls

# Release 0.4.34

- Migrates casestudies page
- Adds alt attributes to hero + v-header
- Fixes sticky-block to work correctly and without an external model
- Video has now subtitles option

# Hotfix 0.4.33

- Adds a temp fix for the issue with the rerendering of the ContentRenderer https://github.com/nuxt/content/pull/3544

# Release 0.4.32

- Enables default recaptcha

# Hotfix 0.4.30 - Hotfix 0.4.31

- Disables default recaptcha

# Release 0.4.29

- Adds recaptcha
- Adds onSurface Param to Contact

# Release 0.4.28

- Fixes Feature Grid Item svg handling

# Release 0.4.27

- Product Stage fixes

# Release 0.4.26

- Updates Default Calendar
- Adjusts team-cards-item layout

# Release 0.4.25

- Fixes issues with Hero

# Release 0.4.24

- Adds swiperjs as our new standard slider
- Fies sidebar hint
- Adjusts contact small variant to work within a flexbox

# Release 0.4.22

- Itsa components

# Release 0.4.19

- Fix for Dependency Issue with Peer Dependency + Vue

# Release 0.4.18

- Adds Composable for Structured Data
- Adds html formatting to list items
- Fix to Job List Translation

# Release 0.4.16

- v-img uses baseURL now for their paths

# Release 0.4.13

- Adds Redirect for Event or Blog Detail page
- Adds a lower preset for Accordion for WebP + GIF Images

# Release 0.4.11

- Blog Detail Page on Products was adjusted to have a different layout
