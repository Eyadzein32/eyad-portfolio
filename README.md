# Eyad Zein: Portfolio

My portfolio is a 3D room you can look around. Each of the three monitors on the desk opens a different side of my work: code, video editing and content creation.

[![The 3D room, with a monitor for each portfolio](docs/room.jpg)](https://eyadzein.vercel.app)

**[Visit eyadzein.vercel.app](https://eyadzein.vercel.app)**

| Code | Content creation |
| --- | --- |
| [![Code page with a terminal intro and skills list](docs/code.jpg)](https://eyadzein.vercel.app/#dev) | [![Content page with brand case studies](docs/content.jpg)](https://eyadzein.vercel.app/#content) |

## What's inside

- **The room:** a three.js scene you can drag, zoom and click. The character leaves the desk to sit elsewhere and play guitar.
- **Three portfolios in one page:** each has its own colours, type and layout, and its own link: [`#dev`](https://eyadzein.vercel.app/#dev), [`#video`](https://eyadzein.vercel.app/#video) and [`#content`](https://eyadzein.vercel.app/#content).
- **Case studies:** brand campaigns from the brief to the final posts, with the idea, the shoot plan, the script and the result.
- **The journal:** a two-page book. Drag a page to turn it.
- **The desk player:** an original synthwave loop generated live with the Web Audio API, with no audio files.
- **Phones and accessibility:** the room has its own phone version, and animations respect the reduced-motion setting.

## How it's built

Plain HTML, CSS and JavaScript with [three.js](https://threejs.org). No framework and no build step.

| File | Role |
| --- | --- |
| `index.html` | Page structure, the three portfolios, themes and routing |
| `room.js` | The 3D room |
| `journal.js`, `journal.css` | The journal |
| `music.js` | The desk player |
| `process.js`, `process.css` | Content case studies |
| `purpose.js` | The strategy notes shown in the case studies |
| `projects/`, `brands/` | Videos, screenshots and brand logos |

## Run it locally

```bash
npx serve .
```

Then open the address it prints. The 3D room loads as a JavaScript module, so opening `index.html` directly from disk won't show it.

Every push to `main` is deployed by Vercel.

## License

The code is under the [MIT License](LICENSE). Videos, photos and brand logos belong to their owners and aren't covered by it.
