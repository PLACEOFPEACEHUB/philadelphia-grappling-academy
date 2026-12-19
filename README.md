# Philadelphia Grappling Academy Website

Standalone website for Philadelphia Grappling Academy, built 2026 12 19.
Plain static HTML, CSS and JavaScript. No build step, no framework, total site weight under 500 KB.

## Preview

Live preview (GitHub Pages, from this repo):
https://placeofpeacehub.github.io/philadelphia-grappling-academy/

## Production options for philadelphiagrapplingacademy.com

Option A, match the portfolio pattern (Render):
1. In Render, create a Static Site from this GitHub repo. A render.yaml is included.
2. Add the custom domains philadelphiagrapplingacademy.com and www.philadelphiagrapplingacademy.com in Render.
3. In Porkbun DNS for the domain, set exactly the records Render shows for those domains.

Option B, stay on GitHub Pages:
1. Add a file named CNAME containing philadelphiagrapplingacademy.com to this repo.
2. In Porkbun DNS, add A records for the root (@) to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153.
3. Add a CNAME record for www pointing to placeofpeacehub.github.io.

## Known delivery gap

The visit form is a complete front end with validation. Its submission endpoint is not connected yet because no Philadelphia Grappling Academy inbox or form account exists yet. Connect one (for example a form service or an academy inbox on the domain) and point the form handler in assets/script.js at it.
