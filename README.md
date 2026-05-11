# WebAR Image Tracking Studio

A static web app that demonstrates image tracking in augmented reality with AR.js Natural Feature Tracking (NFT). It detects a trained 2D reference image through the browser camera and anchors selectable 3D overlays to that image in real time.

## Features

- Browser-based AR camera flow powered by A-Frame and AR.js.
- Configurable NFT descriptor URL for your own image libraries.
- Three sample overlay modes for marketing, museum, and product-manual use cases.
- Live scale and height controls for positioning content on the tracked target.
- Tracking status HUD for target found/lost feedback.

## Run locally

```bash
npm start
```

Open <http://localhost:8080> on a camera-enabled device. Camera access generally requires `localhost` or HTTPS.

## Add your own image target

1. Select a high-contrast, matte image with distinct, non-repeating details.
2. Generate AR.js NFT descriptors (`.fset`, `.fset3`, `.iset`) with an NFT marker creator.
3. Host those files in the same folder on this app's origin or another CORS-enabled static host.
4. Paste the URL prefix into the app, omitting the file extension. For example, if files are hosted at `/targets/poster.fset`, `/targets/poster.fset3`, and `/targets/poster.iset`, enter `/targets/poster`.

You can also deep-link to a target with `?target=/targets/poster`.
