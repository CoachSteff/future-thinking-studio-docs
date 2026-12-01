# 9. The Share menu

**Share** in the top bar holds everything to save, open, export and share the open model. It is there on every
step.

![The Share menu open: Save as file, Export as image (SVG), Export as image (PNG), Open file, Copy share link and Show QR code.](../../images/share-menu.png)

| Item | What it does |
|---|---|
| **Save as file** | Downloads the whole model as a readable `.scenario.json` file, named after the model's title. |
| **Export as image (SVG)** | Downloads the causal loop diagram as a vector image. |
| **Export as image (PNG)** | Downloads the causal loop diagram as a PNG image at twice its size. |
| **Open file** | Opens a model file you saved earlier. |
| **Copy share link** | Copies a link that contains the whole model. |
| **Show QR code** | Shows a QR code for participants. |

In the hosted edition, a signed-in member also sees **Open from my models** at the top. A member's models are kept
with their account by themselves, so there is nothing to save by hand; see
[Projects](02-projects.md#my-models-in-the-hosted-edition).

![The Share menu in the hosted edition for a signed-in member, with Open from my models at the top.](../../images/hosted-share-menu.png)

## Save as file and Open file

A model file holds everything: framing, variables, links, comments, loop names, the scenario matrix, strategies
and the presentation walkthrough. Use it to keep a copy outside the browser, to move a model to another computer,
or to hand a prepared model to a colleague.

**Open file** accepts the `.json` files the studio saves. The model opens on the canvas, gets its own entry in My
models, and a short notice confirms *(title) opened*. A file that is not a valid model is refused with a message,
and the model that was open stays open.

## Share link

**Copy share link** puts a link on your clipboard that contains the whole model, as it is now. Whoever opens it
gets this model on their own device, as their own copy: what they change does not reach you, and what you change
later does not reach them. If the browser does not allow copying, the studio shows the link so you can copy it
yourself.

Share links work in both editions, with or without an account. Since version 0.9.0 the studio packs the model
more tightly, so links are about a sixth shorter and every starter model fits a QR code in Dutch, English and
French. Links made by older versions still open; a link made by 0.9.0 needs version 0.9.0 or later. A large model
still makes a long link, and a link that was not copied in full cannot be read. The studio then says so and keeps the model that was already open. In that
case, send the model file instead.

## QR code

**Show QR code** is made for the room: participants scan it from the projector and get the model on their laptop
or phone.

![The QR code dialog with the choice between Starter model: Agency growth & burnout and This model as it is now, a large QR code, an explanation, a warning that the app runs on localhost, and the link with a Copy button.](../../images/share-qr.png)

Choose what the code opens:

- **Starter model**: a short link to the starter this model came from. It is easy to scan, and everyone starts
  with their own fresh copy of the original starter, without the changes you made. This option is only available
  when the open model came from one of the built-in starters.
- **This model as it is now**: the whole model is in the link, as with a share link. A large model makes a dense
  code; if scanning fails, share the link instead. A model can be too large for a QR code altogether; the dialog
  then says so.

The link under the code has its own **Copy** button.

On your own computer the studio runs on `localhost`, an address only that computer can open. The dialog warns
about this: participants can scan the code only once the studio runs on a public address, such as the hosted
edition or your own server (see the [installation guide](../installation.md#host-it-yourself)).

## Export as image

Both image exports draw the diagram from the model itself, not from the screen, so the file looks the same
whatever theme, zoom or text size you use in the studio. Every variable, arrow, polarity mark, delay mark, loop
marker and comment box is in it, using the marks you chose under **Settings > Diagram**.

- The background is **transparent**, so the image sits on any slide or document.
- The colours are **light** by default, for a white slide or a document.
- A **copyright line**, *Future Thinking Studio © CoachSteff.live*, appears at the bottom of the image.
- The file carries **metadata**: the model's title, *Future Thinking Studio* as the software, the source, the date
  and, with the copyright line, the copyright. Many image viewers and libraries show these in the file's details.
  (In the PNG they are text fields of the file; in the SVG a title and Dublin Core metadata.)

**SVG** stays sharp at any size and can be edited in a vector drawing program. **PNG** is a regular picture at
twice the diagram's size, sharp on a projector, and opens everywhere.

The file is named after the model's title, for example `agency-growth-burnout.png`.

In the hosted edition, **Leverage and Leap members** choose the colours (light or dark), shadows and whether the
copyright line appears, under **Settings > Exporting images**; see
[Settings](10-settings.md#exporting-images-hosted-edition-members). Everyone else gets light colours, no shadows
and the copyright line.

---

Previous: [Presentation](08-presentation.md) · Next: [Settings](10-settings.md)
