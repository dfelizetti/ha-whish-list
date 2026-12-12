# Wishlist Manager for Home Assistant

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)

![Wishlist Manager icon](icon.png)

A custom integration and sidebar panel for managing several wishlists in Home Assistant. Items carry a title, description, image (URL or uploaded file), product link, notes, status, price, tags, a favorite flag and an archive flag. Sensors, services and events let you use the lists in automations, and a read-only link lets you share a list.

**Current version: 1.8.0.** See the [releases page](https://github.com/dfelizetti/ha-whish-list/releases) for what changed in each version.

![Wishlist Manager panel](docs/images/panel-desktop.png)

## Features

- **Wishlists:** create, rename, delete and reorder lists, and share any list through a read-only public link.
- **Items:** status (desired, maybe, purchased), price in your Home Assistant currency, tags, favorite, archive, notes, product link and image. Items can be moved between lists.
- **Fill from link:** paste a store link and the panel fills in the title, image and description from the page's metadata.
- **Image upload:** JPEG, PNG, GIF or WebP up to 5 MB, stored under `config/www/wishlist_manager/` (admin only).
- **Panel:** list tabs, search, status filters, sorting, drag and drop ordering, and a layout that works on phones and in the Companion app.
- **Automations:** statistic sensors, services and bus events.
- **APIs:** WebSocket and REST, both authenticated, plus an unauthenticated read-only endpoint for shared lists.
- **Translations:** English, German and Portuguese (Brazil).

## Using the panel

Open **Wishlist Manager** (gift icon) from the sidebar.

- **Tabs** at the top switch between **All** and each list. The number next to each tab is its count of items that are not archived. Admins can drag tabs to reorder lists and create lists with **+ New wishlist**.
- **⋮ next to the selected list** (admins) has **Rename**, **Share link** and **Delete**.
- **Search and status chips** filter the grid. **Archived** shows only archived items, which are hidden everywhere else.
- **Sort:** **My order** (default) follows the saved order, and in this mode you can drag cards to reorder them within their list. The other options sort by newest, oldest, alphabetical or status.
- **Cards:** click a card to edit it. The status bar at the bottom changes the status in one tap, ☆ marks a favorite and ↗ opens the product link.
- **Add item** (bottom right) adds to the selected list. On the **All** tab, pick the list in the editor.

![Item editor](docs/images/panel-editor.png)

- **Editor:** start with the product link and **Fill from link**, which only fills fields that are still empty. Change **List** to move the item to another list. Notes, tags, favorite and archive are under **More details**. If saving fails, the editor stays open with the error, so nothing you typed is lost.

On phones, Home Assistant often hides its own menu button while a custom panel is open, so the panel shows a top bar with ☰ (opens the Home Assistant sidebar) and **Back**.

<img src="docs/images/panel-mobile.png" alt="Panel on a phone" width="320">

## Requirements

- Home Assistant **2024.6** or newer.

## Installation

### HACS

1. Open **HACS → Integrations → ⋮ → Custom repositories**.
2. Add this repository URL with category **Integration**.
3. Install **Wishlist Manager** and restart Home Assistant.
4. Go to **Settings → Devices & services → Add integration → Wishlist Manager**.

The sidebar entry appears after the integration is added. No `configuration.yaml` changes are needed.

### Manual

Copy `custom_components/wishlist_manager/` into `config/custom_components/`, restart Home Assistant and add the integration as in step 4 above.

## Upgrading

Your lists live in `config/.storage/wishlist_manager`, and uploaded images live in `config/www/wishlist_manager/`. Upgrades keep both, and the storage format has not changed since the first release.

1. Take a backup first: a full backup (**Settings → System → Backups**) includes both locations.
2. Update through HACS, or copy the new `custom_components/wishlist_manager/` folder.
3. Restart Home Assistant.
4. Hard refresh the browser (Ctrl+F5) so it loads the new panel. In the Companion app you may need to clear the app's cache.

## Automations

### Sensors

| Entity (example) | Value |
|------------------|-------|
| `sensor.wishlist_manager_total_items` | All items, archived included. |
| `sensor.wishlist_manager_purchased_items` | Items with status **purchased**. |
| `sensor.wishlist_manager_desired_items` | Items with status **desired**. |
| `sensor.wishlist_manager_maybe_items` | Items with status **maybe**. |
| `sensor.wishlist_manager_wishlist_count` | Number of lists. |
| `sensor.wishlist_manager_favorite_items` | Items marked as favorite. |

The exact `entity_id` values can differ on your system; check **Developer tools → States**. A dashboard example is in [`examples/lovelace_example.yaml`](examples/lovelace_example.yaml).

### Services

| Service | Purpose |
|---------|---------|
| `wishlist_manager.add_item` | Add an item (returns the created item). |
| `wishlist_manager.update_item` | Change fields of an item by `wishlist_id` and `item_id`. |
| `wishlist_manager.remove_item` | Delete an item. |
| `wishlist_manager.set_status` | Set **desired**, **maybe** or **purchased**. |
| `wishlist_manager.create_wishlist` | Create a list. |
| `wishlist_manager.update_wishlist` | Rename a list or change its icon or color. |
| `wishlist_manager.delete_wishlist` | Delete a list and all its items. |
| `wishlist_manager.fetch_metadata` | Read the title, image and description of a URL. |

Fields are documented in [`services.yaml`](custom_components/wishlist_manager/services.yaml).

### Events

- `wishlist_manager_item_added`
- `wishlist_manager_item_updated` (also fired when an item moves to another list, with `from_wishlist_id`)
- `wishlist_manager_item_removed`
- `wishlist_manager_item_purchased`
- `wishlist_manager_wishlist_created`
- `wishlist_manager_wishlist_updated`
- `wishlist_manager_wishlist_removed`

Payloads include `wishlist_id`, `item_id` and `title` where they apply.

## APIs

### WebSocket

Commands are namespaced under `wishlist_manager/`, for example:

- `wishlist_manager/wishlists/list`
- `wishlist_manager/items/create`
- `wishlist_manager/items/move` with `wishlist_id`, `item_id` and `target_wishlist_id`: moves an item to the end of another list and keeps all its fields.
- `wishlist_manager/metadata/fetch`

List commands that change structure (create, update, delete, reorder, regenerate share link) require an **admin**. Item commands (create, update, delete, reorder, set status, move), metadata fetch and listing are open to any signed in user.

### REST

Authenticated with a Home Assistant session or a long-lived access token:

- `GET, POST /api/wishlist_manager/wishlists`
- `POST /api/wishlist_manager/wishlists/reorder` with body `{"wishlist_ids": ["..."]}`
- `GET, PATCH, DELETE /api/wishlist_manager/wishlists/{wishlist_id}`
- `GET, POST /api/wishlist_manager/wishlists/{wishlist_id}/items`
- `POST /api/wishlist_manager/wishlists/{wishlist_id}/items/reorder` with body `{"item_ids": ["..."]}`
- `PATCH, DELETE /api/wishlist_manager/wishlists/{wishlist_id}/items/{item_id}`
- `GET /api/wishlist_manager/metadata?url=https://...`
- `POST /api/wishlist_manager/upload_image` as `multipart/form-data` with field `file` (admin only). Returns `{"image_url": "/local/wishlist_manager/<id>.<ext>"}`.

Not authenticated: `GET /api/wishlist_manager/public/{share_token}` returns a redacted, read-only copy of one list. Create the token in the panel (**⋮ → Share link**) or with `wishlist_manager/wishlists/regenerate_share`. Uploaded images under `/local/…` may not load for anonymous viewers.

## Translations

The panel and the integration follow the language in your Home Assistant profile (**Profile → Language**), falling back to English. Strings live in `custom_components/wishlist_manager/translations/` (`en.json`, `de.json`, `pt-BR.json`). Panel strings sit under the `panel` key. To add a language, copy `en.json` to a file named after the Home Assistant locale code (for example `es.json`) and translate it.

## Troubleshooting

- **Panel looks old after an upgrade:** the browser is caching the previous bundle. Hard refresh (Ctrl+F5) or clear the Companion app's cache.
- **Blank labels in the Companion app:** some app versions return empty translations for custom integrations. The panel then falls back to English text instead of showing blanks.
- **Product images missing on a shared link:** images uploaded to `/local/` follow Home Assistant's normal access rules, so anonymous viewers may not see them.

## Development

The panel is a Lit web component in `frontend/`. Build it after changing `frontend/src` or the panel strings:

```bash
cd frontend
npm install
npm run check
npm run build
```

The build writes `custom_components/wishlist_manager/www/wishlist-manager-panel.js`, which is committed so HACS installs work without a build step.

### Icons and branding

- `icon.png` (repository root): store preview and README.
- `custom_components/wishlist_manager/brand/` (`icon.png` 256×256, `icon@2x.png` 512×512): shown inside Home Assistant 2026.3 and newer.
- `brands/custom_integrations/wishlist_manager/`: the same files, ready for a pull request to [home-assistant/brands](https://github.com/home-assistant/brands) so older Home Assistant versions and HACS show the icon too.

## Security notes

- **Fill from link** downloads the page you give it. Use it with sites you trust.
- Anyone with a share link can read that list. Treat share tokens like passwords; creating a new link replaces the old token.

## License

MIT. See [LICENSE](LICENSE).
