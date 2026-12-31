# FNFL

Static copy of the FNFL Google Site (<https://sites.google.com/view/psl-fnfl/>).
Plain HTML, CSS and JavaScript, with no build step.

## Run it

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. It also works on any static host, including in a subfolder.

## Layout

| Path | What it is |
| --- | --- |
| `*.html`, `news/`, `voting/`, `super-bowl-51/` | One file per page, same names as the original URLs (`home` is `index.html`) |
| `search.html` | Search results, powered by `assets/js/search-index.js` |
| `embeds/` | The custom HTML embeds (forms, tabs, chat), shown in iframes |
| `assets/css/` | `sites.css` and `theme.css` are the original styles, trimmed; `extra.css` is new |
| `assets/js/site.js` | Menu, search, collapsible sections, carousel |
| `assets/images/` | All images |

## Not connected to a backend

The forms in `embeds/` (login, sign up, cart, promote/demote, gallery, country, chat) are visual only.
Each one blocks submission, so nothing typed into them is sent anywhere.
To hook one up, remove the "No backend" script at the bottom of its file and point the form's `action` at a real endpoint.

If you edit page text, update `assets/js/search-index.js` too, or search will not find it.
