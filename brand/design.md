# zias · Design

The work is the loudest thing on the site. Everything around it is black, white and one grey.

## Colour

| Role | Colour | Contrast on the page |
| --- | --- | ---: |
| Page | `#0A0A0A` | |
| Text | `#F5F5F5` | 18.2∶1 |
| Quiet text | `#969696` | 6.7∶1 |
| Rules | `#2A2A2A` | |
| Behind code | `#171717` | |

There is no accent colour. Each project brings its own, in its film and its pictures. The site is always dark.

## Type

One typeface, Standard Book by Bryce Wilner. Size and space make the hierarchy. Bold is for the name in the header and small headings inside a text.

| Use | Size |
| --- | --- |
| Titles | 44–136px, tracking −0.045em |
| Leads, lists of texts | 26–48px, tracking −0.028em |
| Text | 18–22px |
| Labels, credits, navigation | 16px |

## Layout

Twelve columns between two margins of 20–40px. Films and pictures fill the width. Two photos that belong together can share a row.

## Films and pictures

Every project opens with a film of 12 to 14 seconds, without sound, that loops. It is one idea taken from the project: the four blocks of Atelier 4 turn from city to city, Ichtus is one long table, SMOG is a wall of signs, Stay Close is a house with a light on. The films are made in [`films/`](../films/README.md).

- Show the project's own screens, photos and clips. No stock, and nothing the client doesn't show publicly.
- Sharp first. Films are rendered at 2880 pixels and pictures come from the largest original there is. Show no picture wider than half its pixels, unless it is the largest that exists. Keep blur from the lens and the movement small enough to read the screens.
- Real light, real shadow, one slow camera. If a movement doesn't help to tell the idea, leave it out.
- Under the film on a project's page, still on the first screen: its name, who it is for, what Zias did and where to see it. The story starts below that.
- A picture in a story shows what the paragraph above it is about. Prefer the thing itself, cropped close: a search field, four frames of a sign, a page of the calendar. A phone in a render is for the films.
- The homepage has one film of its own: the four sites taken apart and put together again. It is on the first screen, has the black of the page and no frame. The four names beside it light up with the site that is shown; pointing at one turns the film to it. The projects below it are stills. Their films are on their own pages.
- Most projects have one part you can use on the page: look up a sign, choose a city, open a question. It works the way the real one does, with the client's own words and pictures, on one colour of the project. It takes the place of a screenshot, it isn't an extra.
- A film plays only while it is in view and always has a pause button. With reduced motion or data saving on, it waits for a press.

## Motion

Something moves because something changed, or because it helps you see where you are. Nothing moves to decorate.

- **Pages:** a title rises into place once. On the way to a project its picture stays where it is, its words stay under it and the film opens over the picture from below.
- **Scrolling:** what moves with the scroll goes forward, stops and goes back with the reader. Nothing starts by itself.
  - The film on the homepage grows until it fills the screen, and a wide picture in a story opens to the edges of it.
  - The longer texts on the homepage, the sentence about the projects and *Over mij*, light up word by word while you scroll, so you read them at the pace of the page. In that sentence a picture of each project opens beside its name in words, and leads to it.
  - Projects lie on top of each other, fixed to the screen. The next one opens over the last, in the same place. The words change when the new picture has taken half of the frame, so they always belong to what you see. They finish changing by themselves, so they are readable wherever you stop.
  - A picture starts a little closer and steps back. Lines of text settle as they come in.
- **Text that turns into other text:** an edge of two characters, `/-`, travels through the line with the new words behind it and the old ones ahead (`src/client/resolve.ts`). It takes about half a second and stays readable throughout. Use it only for a real change: the language, a project's label giving way to its address, the confirmation after copying. Never on page load, on scroll, or on text that ends up the same.
- **Reading:** ten slashes in the header fill up with the text, next to the minutes left.

All of it is CSS (`animation-timeline`). A browser without it, or a reader who asked for less motion, gets the same page standing still.

## Contact

The contact page is a conversation. Zias says hello beside his photo, the reader finishes a letter in large type, and after sending it becomes a message with an answer under it. These are the only speech bubbles on the site.
