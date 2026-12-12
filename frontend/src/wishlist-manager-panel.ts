import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { wmLoc } from "./i18n.js";
import type {
  HomeAssistant,
  ItemStatus,
  SortMode,
  StoreSnapshot,
  WishlistData,
  WishlistItemData,
} from "./types.js";

const WS = {
  LIST: "wishlist_manager/wishlists/list",
  CREATE_WL: "wishlist_manager/wishlists/create",
  UPDATE_WL: "wishlist_manager/wishlists/update",
  DELETE_WL: "wishlist_manager/wishlists/delete",
  REORDER_WL: "wishlist_manager/wishlists/reorder",
  REGEN_SHARE: "wishlist_manager/wishlists/regenerate_share",
  CREATE_ITEM: "wishlist_manager/items/create",
  UPDATE_ITEM: "wishlist_manager/items/update",
  DELETE_ITEM: "wishlist_manager/items/delete",
  REORDER_ITEMS: "wishlist_manager/items/reorder",
  SET_STATUS: "wishlist_manager/items/set_status",
  MOVE_ITEM: "wishlist_manager/items/move",
  FETCH_META: "wishlist_manager/metadata/fetch",
} as const;

async function callWs(
  hass: HomeAssistant,
  msg: Record<string, unknown>
): Promise<unknown> {
  if (typeof hass.callWS === "function") {
    return hass.callWS(msg);
  }
  return hass.connection.sendMessagePromise(msg);
}

function isAdmin(hass: HomeAssistant): boolean {
  const u = (hass as unknown as {
    user?: { is_admin?: boolean; is_owner?: boolean };
  }).user;
  return Boolean(u?.is_admin || u?.is_owner);
}

function statusOrder(s: string): number {
  if (s === "desired") return 0;
  if (s === "maybe") return 1;
  return 2;
}

/** Counts of non-archived items, computed locally so optimistic edits show up at once. */
function countActiveItems(lists: WishlistData[]) {
  const counts = { total: 0, desired: 0, maybe: 0, purchased: 0 };
  for (const wl of lists) {
    for (const it of wl.items) {
      if (it.archived) continue;
      counts.total += 1;
      if (it.status === "purchased") counts.purchased += 1;
      else if (it.status === "maybe") counts.maybe += 1;
      else counts.desired += 1;
    }
  }
  return counts;
}

/** An in-panel replacement for `prompt()` / `confirm()`. */
interface DialogRequest {
  title: string;
  message?: string;
  /** When set, the dialog shows a required text input prefilled with this value. */
  inputValue?: string;
  confirmLabel: string;
  danger?: boolean;
}

interface OpenDialog extends DialogRequest {
  /** Receives the input value (or "" without input) on confirm, null on cancel. */
  resolve: (value: string | null) => void;
}

type StatusFilter = "all" | ItemStatus | "archived";

@customElement("wishlist-manager-panel")
export class WishlistManagerPanel extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;

  @property({ type: Boolean, reflect: true }) narrow = false;

  /** Set by Home Assistant shell (unused but required for panel protocol). */
  @property({ attribute: false }) route?: unknown;

  @property({ attribute: false }) panel?: unknown;

  @state() private _snapshot: StoreSnapshot | null = null;

  @state() private _loading = true;

  @state() private _error: string | null = null;

  @state() private _selectedWishlistId: string | "all" = "all";

  @state() private _filterStatus: StatusFilter = "all";

  @state() private _search = "";

  @state() private _sort: SortMode = "manual";

  @state() private _editorOpen = false;

  @state() private _editingWishlistId: string | null = null;

  @state() private _editingItem: WishlistItemData | null = null;

  @state() private _isNewItem = false;

  @state() private _shareUrl: string | null = null;

  @state() private _dialog: OpenDialog | null = null;

  @state() private _listMenuOpen = false;

  /** Image URL in the editor, kept in state so the preview follows it. */
  @state() private _editorImageUrl = "";

  @state() private _editorImageBroken = false;

  @state() private _editorBusy: "save" | "upload" | "meta" | null = null;

  /** Errors from the editor show inside it, not behind the modal. */
  @state() private _editorError: string | null = null;

  static styles = css`
    :host {
      display: block;
      min-height: 100%;
      padding: 16px 16px 96px;
      box-sizing: border-box;
      background: var(--lovelace-background, var(--primary-background-color));
      color: var(--primary-text-color);
      --wm-radius: 16px;
      --wm-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
      --wm-card-bg: var(--card-background-color, rgba(255, 255, 255, 0.06));
      --wm-muted: var(--secondary-text-color);
      --wm-accent: var(--primary-color);
      --wm-border: var(--divider-color, rgba(127, 127, 127, 0.2));
      transition: background 0.25s ease, color 0.2s ease;
    }

    .btn {
      border: none;
      border-radius: 12px;
      padding: 10px 16px;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      background: color-mix(in srgb, var(--wm-accent) 18%, transparent);
      color: var(--wm-accent);
      transition: transform 0.15s ease, box-shadow 0.2s ease,
        background 0.2s ease;
    }

    .btn:hover {
      transform: translateY(-1px);
      box-shadow: var(--wm-shadow);
    }

    .btn-primary {
      background: var(--wm-accent);
      color: var(--text-primary-color, #fff);
    }

    .btn-ghost {
      background: transparent;
      border: 1px solid var(--wm-border);
      color: inherit;
    }

    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 16px;
    }

    .item-card {
      background: var(--wm-card-bg);
      border-radius: var(--wm-radius);
      border: 1px solid var(--wm-border);
      box-shadow: var(--wm-shadow);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.25s ease;
      animation: fadeUp 0.45s ease both;
    }

    .item-card.reorderable {
      cursor: grab;
    }

    .item-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
    }

    .item-card .hero {
      position: relative;
      height: 160px;
      background: linear-gradient(
        145deg,
        color-mix(in srgb, var(--wm-accent) 25%, transparent),
        transparent
      );
    }

    .item-card .hero img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .hero-placeholder {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3.5rem;
      font-weight: 700;
      color: color-mix(in srgb, var(--wm-accent) 55%, transparent);
      user-select: none;
    }

    .item-card.status-purchased .hero {
      opacity: 0.55;
    }

    .hero-btn {
      position: absolute;
      top: 10px;
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: none;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font: inherit;
      font-size: 1.15rem;
      line-height: 1;
      text-decoration: none;
      cursor: pointer;
      backdrop-filter: blur(6px);
    }

    .hero-btn:hover {
      background: rgba(0, 0, 0, 0.65);
    }

    .fav-toggle {
      left: 10px;
    }

    .fav-toggle.on {
      color: #ffc107;
    }

    .link-btn {
      right: 10px;
    }

    .item-body {
      padding: 12px 16px 16px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .item-list-name {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--wm-muted);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .item-title {
      padding: 0;
      border: none;
      background: none;
      color: inherit;
      text-align: left;
      font: inherit;
      font-weight: 700;
      font-size: 1.05rem;
      line-height: 1.3;
      cursor: inherit;
    }

    .item-card.status-purchased .item-title {
      color: var(--wm-muted);
    }

    .item-desc {
      color: var(--wm-muted);
      font-size: 0.88rem;
      line-height: 1.45;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .item-price {
      font-weight: 700;
      font-size: 1.05rem;
    }

    .wm-file-upload {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .wm-file-upload input[type="file"] {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .item-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .tag {
      font-size: 0.72rem;
      padding: 2px 8px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--wm-muted) 18%, transparent);
      color: var(--wm-muted);
    }

    .status-seg {
      display: flex;
      gap: 2px;
      margin-top: auto;
      padding: 3px;
      border-radius: 10px;
      border: 1px solid var(--wm-border);
      cursor: default;
    }

    .status-opt {
      flex: 1;
      padding: 7px 4px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--wm-muted);
      font: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    .status-opt:hover {
      background: color-mix(in srgb, var(--wm-muted) 12%, transparent);
    }

    .status-opt.active {
      color: #fff;
    }

    .status-opt.desired.active {
      background: #43a047;
    }

    .status-opt.maybe.active {
      background: #fb8c00;
    }

    .status-opt.purchased.active {
      background: #1e88e5;
    }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 1000;
      padding: 16px;
      box-sizing: border-box;
      animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .modal {
      width: min(520px, 100%);
      max-height: 90vh;
      overflow: auto;
      background: var(--wm-card-bg);
      border-radius: var(--wm-radius) var(--wm-radius) 0 0;
      padding: 20px;
      border: 1px solid var(--wm-border);
      box-shadow: var(--wm-shadow);
      animation: slideUp 0.28s ease;
    }

    @media (min-width: 600px) {
      .modal-backdrop {
        align-items: center;
      }
      .modal {
        border-radius: var(--wm-radius);
      }
    }

    @keyframes slideUp {
      from {
        transform: translateY(24px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .modal h2 {
      margin: 0 0 16px;
      font-size: 1.25rem;
    }

    .field {
      margin-bottom: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .field label,
    .field .field-label-like {
      font-size: 0.82rem;
      color: var(--wm-muted);
      font-weight: 600;
    }

    .field input,
    .field textarea,
    .field select {
      border-radius: 10px;
      border: 1px solid var(--wm-border);
      padding: 10px 12px;
      font: inherit;
      background: var(--primary-background-color);
      color: inherit;
    }

    .field textarea {
      min-height: 72px;
      resize: vertical;
    }

    .row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      align-items: center;
    }

    /* Editor: fixed header and footer, scrolling body. */
    .modal.editor {
      display: flex;
      flex-direction: column;
      padding: 0;
      overflow: hidden;
      background: var(--card-background-color, var(--primary-background-color));
    }

    .editor-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px 8px;
    }

    .editor-header h2 {
      margin: 0;
    }

    .editor-body {
      flex: 1;
      overflow-y: auto;
      padding: 8px 20px 12px;
    }

    .editor-footer {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      border-top: 1px solid var(--wm-border);
    }

    .editor-footer .spacer {
      flex: 1;
    }

    .btn-delete {
      color: var(--error-color, #f44336);
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: default;
      transform: none;
      box-shadow: none;
    }

    .hint {
      font-size: 0.78rem;
      color: var(--wm-muted);
      line-height: 1.4;
    }

    .input-with-action {
      display: flex;
      gap: 8px;
    }

    .input-with-action input {
      flex: 1;
      min-width: 0;
    }

    .input-with-action .btn {
      flex: 0 0 auto;
      white-space: nowrap;
    }

    .image-row {
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }

    .image-preview {
      flex: 0 0 96px;
      height: 96px;
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: 0.75rem;
      color: var(--wm-muted);
      border: 1px dashed var(--wm-border);
      background: color-mix(in srgb, var(--wm-muted) 8%, transparent);
    }

    .image-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-inputs {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .image-inputs .btn {
      padding: 8px 12px;
      font-size: 0.85rem;
    }

    .field-pair {
      display: grid;
      /* minmax(0, …) lets the inputs shrink instead of overflowing on phones. */
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 12px;
    }

    .field-pair input,
    .field-pair select {
      min-width: 0;
      width: 100%;
      box-sizing: border-box;
    }

    .more {
      margin-top: 4px;
      border-top: 1px solid var(--wm-border);
      padding-top: 12px;
    }

    .more summary {
      cursor: pointer;
      font-weight: 600;
      color: var(--wm-muted);
      margin-bottom: 12px;
    }

    .checks label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--wm-muted);
    }


    .btn-danger {
      background: var(--error-color, #f44336);
      color: #fff;
    }

    .btn-icon {
      min-width: 40px;
      min-height: 40px;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font: inherit;
      font-size: 1.2rem;
      line-height: 1;
      border-radius: 12px;
      background: transparent;
      color: inherit;
      border: 1px solid var(--wm-border);
      cursor: pointer;
    }

    .btn-icon-small {
      min-width: 28px;
      min-height: 28px;
      font-size: 0.9rem;
      border: none;
    }

    .error {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: 0 0 12px;
      padding: 8px 8px 8px 14px;
      border-radius: 12px;
      color: var(--error-color, #f44336);
      background: color-mix(in srgb, var(--error-color, #f44336) 10%, transparent);
      font-size: 0.9rem;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      border-bottom: 1px solid var(--wm-border);
    }

    .tabs {
      flex: 1;
      display: flex;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: thin;
    }

    .tab {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      border: none;
      border-bottom: 3px solid transparent;
      background: transparent;
      color: var(--wm-muted);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }

    .tab:hover {
      color: var(--primary-text-color);
    }

    .tab.active {
      color: var(--wm-accent);
      border-bottom-color: var(--wm-accent);
    }

    .tab[draggable="true"] {
      cursor: grab;
    }

    .tab-count {
      font-size: 0.75rem;
      padding: 1px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--wm-muted) 15%, transparent);
    }

    .tab.active .tab-count {
      background: color-mix(in srgb, var(--wm-accent) 15%, transparent);
    }

    .tab-add {
      font-weight: 500;
    }

    .menu-wrap {
      position: relative;
      flex: 0 0 auto;
      margin-bottom: 4px;
    }

    .menu-scrim {
      position: fixed;
      inset: 0;
      z-index: 9;
    }

    .menu {
      position: absolute;
      right: 0;
      top: calc(100% + 4px);
      z-index: 10;
      min-width: 180px;
      display: flex;
      flex-direction: column;
      padding: 6px;
      border-radius: 12px;
      border: 1px solid var(--wm-border);
      background: var(--card-background-color, var(--primary-background-color));
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .menu button {
      text-align: left;
      padding: 10px 12px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .menu button:hover {
      background: color-mix(in srgb, var(--wm-muted) 12%, transparent);
    }

    .menu button.danger {
      color: var(--error-color, #f44336);
    }

    .share-box {
      margin-bottom: 12px;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-bottom: 8px;
    }

    .filters input[type="search"],
    .filters select {
      border-radius: 12px;
      border: 1px solid var(--wm-border);
      padding: 9px 12px;
      background: var(--wm-card-bg);
      color: inherit;
      font: inherit;
    }

    .filters input[type="search"] {
      flex: 1 1 220px;
      min-width: 0;
    }

    .segmented {
      display: inline-flex;
      max-width: 100%;
      box-sizing: border-box;
      overflow-x: auto;
      scrollbar-width: none;
      gap: 4px;
      padding: 3px;
      border-radius: 12px;
      border: 1px solid var(--wm-border);
      background: var(--wm-card-bg);
    }

    .seg {
      flex: 0 0 auto;
      white-space: nowrap;
      padding: 6px 12px;
      border: none;
      border-radius: 9px;
      background: transparent;
      color: var(--wm-muted);
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
    }

    .seg.active {
      background: var(--wm-accent);
      color: var(--text-primary-color, #fff);
    }

    .counters {
      color: var(--wm-muted);
      font-size: 0.85rem;
      margin: 4px 2px 16px;
    }

    .fab {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 5;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 56px;
      min-width: 56px;
      justify-content: center;
      padding: 0 20px;
      border: none;
      border-radius: 16px;
      background: var(--wm-accent);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-weight: 700;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
      cursor: pointer;
    }

    .fab-plus {
      font-size: 1.6rem;
      line-height: 1;
    }

    :host([narrow]) .fab {
      right: 16px;
      bottom: 16px;
      padding: 0;
    }

    .dialog-backdrop {
      z-index: 1100;
    }

    .dialog {
      width: min(400px, 100%);
    }

    .dialog-message {
      margin: 0 0 16px;
      color: var(--wm-muted);
      line-height: 1.45;
    }

    .dialog-actions {
      justify-content: flex-end;
      margin-top: 8px;
    }

    .empty p {
      margin: 0 0 16px;
    }

    .mobile-topbar {
      position: sticky;
      top: 0;
      z-index: 6;
      display: flex;
      align-items: center;
      gap: 10px;
      margin: -16px -16px 14px -16px;
      padding: 10px 16px;
      background: var(--app-header-background-color, var(--wm-card-bg));
      color: var(--app-header-text-color, var(--primary-text-color));
      border-bottom: 1px solid var(--wm-border);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    }

    .mobile-topbar .btn-icon {
      min-width: 44px;
      min-height: 44px;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.35rem;
      line-height: 1;
      border-radius: 12px;
      background: color-mix(in srgb, var(--wm-accent) 15%, transparent);
      color: inherit;
      border: 1px solid var(--wm-border);
      cursor: pointer;
    }

    .mobile-topbar .mobile-title {
      flex: 1;
      font-weight: 700;
      font-size: 1.05rem;
      letter-spacing: -0.02em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mobile-topbar .btn-back {
      padding: 8px 12px;
      font-size: 0.88rem;
    }
  `;

  private _t(
    subkey: string,
    fallback: string,
    params?: Record<string, string | number>
  ): string {
    return wmLoc(this.hass, subkey, fallback, params);
  }

  /**
   * HA hides the default hamburger on some custom-panel routes on mobile.
   * `ha-menu-button` uses the same event to open the drawer.
   */
  private _toggleHaSidebar(): void {
    this.dispatchEvent(
      new Event("hass-toggle-menu", { bubbles: true, composed: true })
    );
  }

  private _mobileBack(): void {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.assign("/");
  }

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this._onVisibilityChange);
    document.addEventListener("keydown", this._onKeyDown);
    void this._refresh();
  }

  disconnectedCallback(): void {
    document.removeEventListener("visibilitychange", this._onVisibilityChange);
    document.removeEventListener("keydown", this._onKeyDown);
    super.disconnectedCallback();
  }

  /** Escape closes the topmost overlay: dialog, then list menu, then editor. */
  private _onKeyDown = (ev: KeyboardEvent): void => {
    if (ev.key !== "Escape") return;
    if (this._dialog) this._closeDialog(null);
    else if (this._listMenuOpen) this._listMenuOpen = false;
    else if (this._editorOpen) this._closeEditor();
  };

  /** Reload when the user comes back to the tab, to pick up changes made elsewhere. */
  private _onVisibilityChange = (): void => {
    if (document.visibilityState === "visible") void this._refresh();
  };

  updated(changed: Map<string, unknown>): void {
    super.updated(changed);
    if (changed.has("_dialog") && this._dialog) {
      this.shadowRoot
        ?.querySelector<HTMLElement>(".dialog input, .dialog .btn-primary")
        ?.focus();
    }
    if (!changed.has("hass") || !this.hass) return;
    // HA replaces `hass` on every entity state change: only fetch until we have data.
    if (!this._snapshot && !this._refreshing) void this._refresh();
    // Home Assistant Companion often finishes wiring `localize` / resources
    // one tick after the panel first paints, so re-render to avoid blank labels.
    queueMicrotask(() => {
      if (this.isConnected) {
        this.requestUpdate();
      }
    });
  }

  private _refreshing = false;

  /** A refresh requested while one is in flight runs again afterwards, so no change is missed. */
  private _refreshQueued = false;

  private async _refresh(): Promise<void> {
    if (!this.hass) return;
    if (this._refreshing) {
      this._refreshQueued = true;
      return;
    }
    this._refreshing = true;
    this._loading = true;
    this._error = null;
    try {
      const res = (await callWs(this.hass, { type: WS.LIST })) as StoreSnapshot;
      this._snapshot = res;
      const selectedStillExists = res.wishlists.some(
        (w) => w.id === this._selectedWishlistId
      );
      if (!selectedStillExists) this._selectedWishlistId = "all";
    } catch (e) {
      this._error = e instanceof Error ? e.message : String(e);
    } finally {
      this._loading = false;
      this._refreshing = false;
      if (this._refreshQueued) {
        this._refreshQueued = false;
        void this._refresh();
      }
    }
  }

  private _wishlistsSorted(): WishlistData[] {
    if (!this._snapshot) return [];
    return [...this._snapshot.wishlists].sort(
      (a, b) => a.sort_order - b.sort_order
    );
  }

  private _filteredItems(): WishlistItemData[] {
    if (!this._snapshot) return [];
    const q = this._search.trim().toLowerCase();
    let lists =
      this._selectedWishlistId === "all"
        ? this._wishlistsSorted()
        : this._snapshot.wishlists.filter(
            (w) => w.id === this._selectedWishlistId
          );

    let items: { wl: WishlistData; item: WishlistItemData }[] = [];
    for (const wl of lists) {
      for (const it of wl.items) {
        if (this._filterStatus === "archived") {
          if (!it.archived) continue;
        } else if (it.archived) {
          continue;
        }
        if (this._filterStatus !== "all" && this._filterStatus !== "archived") {
          if (it.status !== this._filterStatus) continue;
        }
        if (q) {
          const hay = `${it.title} ${it.description} ${it.notes} ${it.tags.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        items.push({ wl, item: it });
      }
    }

    const cmpAlpha = (a: WishlistItemData, b: WishlistItemData) =>
      a.title.localeCompare(b.title);
    const cmpNew = (a: WishlistItemData, b: WishlistItemData) =>
      b.created_at.localeCompare(a.created_at);
    const cmpOld = (a: WishlistItemData, b: WishlistItemData) =>
      a.created_at.localeCompare(b.created_at);
    const cmpStat = (a: WishlistItemData, b: WishlistItemData) =>
      statusOrder(a.status) - statusOrder(b.status) ||
      a.title.localeCompare(b.title);

    if (this._sort === "manual") {
      // `lists` is already in wishlist order; keep lists grouped, then item order.
      const listIndex = new Map(lists.map((wl, i) => [wl.id, i]));
      items.sort(
        (A, B) =>
          listIndex.get(A.wl.id)! - listIndex.get(B.wl.id)! ||
          A.item.sort_order - B.item.sort_order ||
          cmpOld(A.item, B.item)
      );
      return items.map((x) => x.item);
    }

    items.sort((A, B) => {
      if (this._sort === "alpha") return cmpAlpha(A.item, B.item);
      if (this._sort === "oldest") return cmpOld(A.item, B.item);
      if (this._sort === "status") return cmpStat(A.item, B.item);
      return cmpNew(A.item, B.item);
    });

    return items.map((x) => x.item);
  }

  private _contextForItem(itemId: string): {
    wishlist: WishlistData;
    item: WishlistItemData;
  } | null {
    if (!this._snapshot) return null;
    for (const wl of this._snapshot.wishlists) {
      const it = wl.items.find((i) => i.id === itemId);
      if (it) return { wishlist: wl, item: it };
    }
    return null;
  }

  private async _mutate(
    fn: () => Promise<unknown>,
    refresh = true
  ): Promise<void> {
    try {
      await fn();
      if (refresh) await this._refresh();
    } catch (e) {
      this._error = e instanceof Error ? e.message : String(e);
    }
  }

  /**
   * Applies `applyLocal` to a copy of the snapshot right away, then sends the
   * change. On failure the server state is reloaded, which undoes the local edit.
   */
  private async _mutateOptimistic(
    applyLocal: (snapshot: StoreSnapshot) => void,
    send: () => Promise<unknown>
  ): Promise<void> {
    if (this._snapshot) {
      const next = structuredClone(this._snapshot);
      applyLocal(next);
      this._snapshot = next;
    }
    try {
      await send();
    } catch (e) {
      await this._refresh();
      this._error = e instanceof Error ? e.message : String(e);
    }
  }

  private _openCreateItem(wishlistId: string): void {
    this._openEditor(wishlistId, null);
  }

  private _openEditItem(wishlistId: string, item: WishlistItemData): void {
    this._openEditor(wishlistId, { ...item });
  }

  private _openEditor(wishlistId: string, item: WishlistItemData | null): void {
    this._editingWishlistId = wishlistId;
    this._editingItem = item;
    this._isNewItem = item === null;
    this._setEditorImage(item?.image_url ?? "");
    this._editorError = null;
    this._editorBusy = null;
    this._editorOpen = true;
  }

  private _closeEditor(): void {
    this._editorOpen = false;
    this._editingItem = null;
    this._editingWishlistId = null;
    this._editorError = null;
  }

  private _setEditorImage(url: string): void {
    this._editorImageUrl = url;
    this._editorImageBroken = false;
  }

  private async _saveEditor(ev: Event): Promise<void> {
    ev.preventDefault();
    if (!this.hass || !this._editingWishlistId || this._editorBusy) return;
    const form = ev.target as HTMLFormElement;
    const fd = new FormData(form);
    const title = String(fd.get("title") || "").trim();
    if (!title) return;

    const payload = {
      title,
      description: String(fd.get("description") || ""),
      image_url: String(fd.get("image_url") || ""),
      external_url: String(fd.get("external_url") || ""),
      notes: String(fd.get("notes") || ""),
      status: String(fd.get("status") || "desired"),
      price: (() => {
        const p = String(fd.get("price") || "").trim();
        if (!p) return null;
        const n = Number(p);
        return Number.isFinite(n) ? n : null;
      })(),
      tags: String(fd.get("tags") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      favorite: fd.get("favorite") === "on",
      archived: fd.get("archived") === "on",
    };

    const targetWishlistId = String(fd.get("wishlist_id") || this._editingWishlistId);
    this._editorBusy = "save";
    this._editorError = null;
    try {
      if (this._isNewItem) {
        await callWs(this.hass, {
          type: WS.CREATE_ITEM,
          wishlist_id: targetWishlistId,
          ...payload,
        });
      } else if (this._editingItem) {
        await callWs(this.hass, {
          type: WS.UPDATE_ITEM,
          wishlist_id: this._editingWishlistId,
          item_id: this._editingItem.id,
          ...payload,
        });
        if (targetWishlistId !== this._editingWishlistId) {
          await callWs(this.hass, {
            type: WS.MOVE_ITEM,
            wishlist_id: this._editingWishlistId,
            item_id: this._editingItem.id,
            target_wishlist_id: targetWishlistId,
          });
        }
      }
      // Only close on success, so a failed save never throws away what was typed.
      this._closeEditor();
      await this._refresh();
    } catch (e) {
      this._editorError = e instanceof Error ? e.message : String(e);
    } finally {
      this._editorBusy = null;
    }
  }

  private async _deleteCurrentItem(): Promise<void> {
    if (
      !this.hass ||
      !this._editingWishlistId ||
      !this._editingItem ||
      this._isNewItem
    )
      return;
    const confirmed = await this._openDialog({
      title: this._t("delete_item_title", "Delete item?"),
      message: this._t("confirm_delete_item", "Delete this item permanently?"),
      confirmLabel: this._t("delete", "Delete"),
      danger: true,
    });
    if (confirmed === null) return;
    await this._mutate(() =>
      callWs(this.hass, {
        type: WS.DELETE_ITEM,
        wishlist_id: this._editingWishlistId,
        item_id: this._editingItem!.id,
      })
    );
    this._closeEditor();
  }

  private async _quickSetStatus(
    wishlistId: string,
    item: WishlistItemData,
    status: ItemStatus
  ): Promise<void> {
    if (!this.hass || item.status === status) return;
    await this._mutateOptimistic(
      (snapshot) => {
        const local = snapshot.wishlists
          .find((w) => w.id === wishlistId)
          ?.items.find((i) => i.id === item.id);
        if (local) local.status = status;
      },
      () =>
        callWs(this.hass, {
          type: WS.SET_STATUS,
          wishlist_id: wishlistId,
          item_id: item.id,
          status,
        })
    );
  }

  private _openDialog(request: DialogRequest): Promise<string | null> {
    // A dialog that is still open is answered as cancelled before the new one shows.
    this._dialog?.resolve(null);
    return new Promise((resolve) => {
      this._dialog = { ...request, resolve };
    });
  }

  private _closeDialog(value: string | null): void {
    const dialog = this._dialog;
    this._dialog = null;
    dialog?.resolve(value);
  }

  private _submitDialog(ev: Event): void {
    ev.preventDefault();
    if (!this._dialog) return;
    if (this._dialog.inputValue === undefined) {
      this._closeDialog("");
      return;
    }
    const form = ev.target as HTMLFormElement;
    const value = String(new FormData(form).get("value") || "").trim();
    if (value) this._closeDialog(value);
  }

  private async _createWishlist(): Promise<void> {
    if (!this.hass) return;
    const name = await this._openDialog({
      title: this._t("new_wishlist", "New wishlist"),
      inputValue: "",
      confirmLabel: this._t("create", "Create"),
    });
    if (!name) return;
    await this._mutate(async () => {
      const res = (await callWs(this.hass, {
        type: WS.CREATE_WL,
        name,
        icon: "mdi:gift-outline",
      })) as { wishlist?: WishlistData };
      if (res.wishlist) this._selectedWishlistId = res.wishlist.id;
    });
  }

  private async _renameWishlist(wl: WishlistData): Promise<void> {
    this._listMenuOpen = false;
    if (!this.hass) return;
    const name = await this._openDialog({
      title: this._t("prompt_rename_wishlist", "Rename wishlist"),
      inputValue: wl.name,
      confirmLabel: this._t("save", "Save"),
    });
    if (!name || name === wl.name) return;
    await this._mutate(() =>
      callWs(this.hass, {
        type: WS.UPDATE_WL,
        wishlist_id: wl.id,
        name,
      })
    );
  }

  private async _deleteWishlist(wl: WishlistData): Promise<void> {
    this._listMenuOpen = false;
    if (!this.hass) return;
    const confirmed = await this._openDialog({
      title: this._t("delete_wishlist_title", "Delete wishlist?"),
      message: this._t(
        "confirm_delete_wishlist",
        'Delete wishlist "{name}" and all items?',
        { name: wl.name }
      ),
      confirmLabel: this._t("delete", "Delete"),
      danger: true,
    });
    if (confirmed === null) return;
    await this._mutate(() =>
      callWs(this.hass, {
        type: WS.DELETE_WL,
        wishlist_id: wl.id,
      })
    );
    if (this._selectedWishlistId === wl.id) this._selectedWishlistId = "all";
  }

  private async _onDropWishlist(ev: DragEvent, targetId: string): Promise<void> {
    ev.preventDefault();
    const src = ev.dataTransfer?.getData("text/wishlist-id");
    if (
      !src ||
      src === targetId ||
      !this.hass ||
      !this._snapshot ||
      !isAdmin(this.hass)
    )
      return;
    const order = this._wishlistsSorted().map((w) => w.id);
    const fi = order.indexOf(src);
    const ti = order.indexOf(targetId);
    if (fi < 0 || ti < 0) return;
    order.splice(fi, 1);
    order.splice(ti, 0, src);
    await this._mutate(() =>
      callWs(this.hass, { type: WS.REORDER_WL, wishlist_ids: order })
    );
  }

  private async _onDropItem(
    ev: DragEvent,
    wishlistId: string,
    targetItemId: string
  ): Promise<void> {
    ev.preventDefault();
    const src = ev.dataTransfer?.getData("text/item-id");
    if (!src || src === targetItemId || !this.hass) return;
    const wl = this._snapshot?.wishlists.find((w) => w.id === wishlistId);
    if (!wl) return;
    const order = [...wl.items]
      .sort(
        (a, b) =>
          a.sort_order - b.sort_order || a.created_at.localeCompare(b.created_at)
      )
      .map((i) => i.id);
    const fi = order.indexOf(src);
    const ti = order.indexOf(targetItemId);
    // Items can only be reordered inside their own wishlist.
    if (fi < 0 || ti < 0) return;
    order.splice(fi, 1);
    order.splice(ti, 0, src);
    await this._mutateOptimistic(
      (snapshot) => {
        const local = snapshot.wishlists.find((w) => w.id === wishlistId);
        for (const it of local?.items ?? []) {
          it.sort_order = order.indexOf(it.id);
        }
      },
      () =>
        callWs(this.hass, {
          type: WS.REORDER_ITEMS,
          wishlist_id: wishlistId,
          item_ids: order,
        })
    );
  }

  /** Formats with the currency configured in Home Assistant, in the user's language. */
  private _formatPrice(price: number): string {
    const currency = this.hass?.config?.currency;
    if (!currency) return String(price);
    try {
      return new Intl.NumberFormat(this.hass.locale?.language, {
        style: "currency",
        currency,
      }).format(price);
    } catch {
      return `${price} ${currency}`;
    }
  }

  private async _toggleFavorite(
    wishlistId: string,
    item: WishlistItemData
  ): Promise<void> {
    if (!this.hass) return;
    const favorite = !item.favorite;
    await this._mutateOptimistic(
      (snapshot) => {
        const local = snapshot.wishlists
          .find((w) => w.id === wishlistId)
          ?.items.find((i) => i.id === item.id);
        if (local) local.favorite = favorite;
      },
      () =>
        callWs(this.hass, {
          type: WS.UPDATE_ITEM,
          wishlist_id: wishlistId,
          item_id: item.id,
          favorite,
        })
    );
  }

  private _renderItemCard(
    it: WishlistItemData,
    wl: WishlistData,
    canReorder: boolean,
    showListName: boolean
  ) {
    const link = it.external_url.trim();
    const safeLink = /^https?:\/\//i.test(link) ? link : "";
    // Clicks on the card's own controls must not also open the editor.
    const stop = (e: Event) => e.stopPropagation();
    const statuses: { value: ItemStatus; label: string }[] = [
      { value: "desired", label: this._t("action_desired", "Desired") },
      { value: "maybe", label: this._t("action_maybe", "Maybe") },
      { value: "purchased", label: this._t("action_got_it", "Got it") },
    ];
    return html`
      <article
        class="item-card status-${it.status} ${canReorder ? "reorderable" : ""}"
        draggable=${canReorder ? "true" : "false"}
        @dragstart=${(e: DragEvent) => {
          e.dataTransfer?.setData("text/item-id", it.id);
        }}
        @dragover=${(e: DragEvent) => {
          if (canReorder) e.preventDefault();
        }}
        @drop=${(e: DragEvent) => {
          if (canReorder) void this._onDropItem(e, wl.id, it.id);
        }}
        @click=${() => this._openEditItem(wl.id, it)}
      >
        <div class="hero">
          ${it.image_url
            ? html`<img src=${it.image_url} alt="" loading="lazy" />`
            : html`<div class="hero-placeholder" aria-hidden="true">
                ${it.title.trim().charAt(0).toUpperCase()}
              </div>`}
          <button
            type="button"
            class="hero-btn fav-toggle ${it.favorite ? "on" : ""}"
            aria-pressed=${it.favorite ? "true" : "false"}
            aria-label=${this._t("favorite", "Favorite")}
            title=${this._t("favorite", "Favorite")}
            @click=${(e: Event) => {
              stop(e);
              void this._toggleFavorite(wl.id, it);
            }}
          >
            ${it.favorite ? "★" : "☆"}
          </button>
          ${safeLink
            ? html`<a
                class="hero-btn link-btn"
                href=${safeLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label=${this._t("open_item_link", "Open product link")}
                title=${this._t("open_item_link", "Open product link")}
                @click=${stop}
              >
                ↗
              </a>`
            : nothing}
        </div>
        <div class="item-body">
          ${showListName
            ? html`<div class="item-list-name">${wl.name}</div>`
            : nothing}
          <button
            type="button"
            class="item-title"
            aria-label=${this._t("edit_item_named", "Edit {title}", {
              title: it.title,
            })}
          >
            ${it.title}
          </button>
          ${it.description
            ? html`<div class="item-desc">${it.description}</div>`
            : nothing}
          ${it.price != null
            ? html`<div class="item-price">${this._formatPrice(it.price)}</div>`
            : nothing}
          ${it.tags.length
            ? html`<div class="item-meta">
                ${it.tags.map((t) => html`<span class="tag">${t}</span>`)}
              </div>`
            : nothing}
          <div
            class="status-seg"
            role="group"
            aria-label=${this._t("label_status", "Status")}
            @click=${stop}
          >
            ${statuses.map(
              (s) => html`
                <button
                  type="button"
                  class="status-opt ${s.value} ${it.status === s.value
                    ? "active"
                    : ""}"
                  aria-pressed=${it.status === s.value ? "true" : "false"}
                  @click=${() => this._quickSetStatus(wl.id, it, s.value)}
                >
                  ${s.label}
                </button>
              `
            )}
          </div>
        </div>
      </article>
    `;
  }

  private async _uploadItemImage(ev: Event): Promise<void> {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || !this.hass) {
      input.value = "";
      return;
    }
    const fetchWithAuth =
      typeof this.hass.fetchWithAuth === "function"
        ? this.hass.fetchWithAuth.bind(this.hass)
        : undefined;
    if (!fetchWithAuth) {
      this._editorError = this._t(
        "upload_no_auth",
        "Upload requires Home Assistant sign-in (admin)."
      );
      input.value = "";
      return;
    }
    this._editorError = null;
    this._editorBusy = "upload";
    const fd = new FormData();
    fd.append("file", file);
    // HA's fetchWithAuth concatenates auth.data.hassUrl + path. Passing an
    // absolute URL (e.g. from hass.hassUrl) would double the origin and break fetch.
    const uploadPath = "/api/wishlist_manager/upload_image";
    try {
      const res = await fetchWithAuth(uploadPath, {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { image_url?: string; error?: string };
      if (!res.ok) {
        throw new Error(data.error || res.statusText);
      }
      if (data.image_url) this._setEditorImage(data.image_url);
    } catch (e) {
      this._editorError = e instanceof Error ? e.message : String(e);
    } finally {
      this._editorBusy = null;
      input.value = "";
    }
  }

  private async _fetchMetadata(): Promise<void> {
    if (!this.hass) return;
    const form = this.shadowRoot?.querySelector(
      "form#editor-form"
    ) as HTMLFormElement | null;
    const url = String(form?.querySelector<HTMLInputElement>('[name="external_url"]')?.value || "").trim();
    if (!url) {
      this._editorError = this._t("error_add_link_first", "Add a link first.");
      return;
    }
    this._editorError = null;
    this._editorBusy = "meta";
    try {
      const meta = (await callWs(this.hass, {
        type: WS.FETCH_META,
        url,
      })) as {
        title?: string | null;
        image?: string | null;
        description?: string | null;
      };
      if (!form) return;
      // Only fill empty fields: never overwrite what the user typed.
      const title = form.querySelector<HTMLInputElement>('[name="title"]');
      const desc = form.querySelector<HTMLTextAreaElement>(
        '[name="description"]'
      );
      if (meta.title && title && !title.value) title.value = meta.title;
      if (meta.image && !this._editorImageUrl) this._setEditorImage(meta.image);
      if (meta.description && desc && !desc.value)
        desc.value = meta.description;
    } catch (e) {
      this._editorError = e instanceof Error ? e.message : String(e);
    } finally {
      this._editorBusy = null;
    }
  }

  private async _enableShare(wl: WishlistData): Promise<void> {
    this._listMenuOpen = false;
    if (!this.hass) return;
    try {
      const res = (await callWs(this.hass, {
        type: WS.REGEN_SHARE,
        wishlist_id: wl.id,
      })) as { share_token: string };
      const origin = window.location.origin;
      this._shareUrl = `${origin}/api/wishlist_manager/public/${res.share_token}`;
      await this._refresh();
    } catch (e) {
      this._error = e instanceof Error ? e.message : String(e);
    }
  }

  private _copyShare(): void {
    if (!this._shareUrl) return;
    void navigator.clipboard.writeText(this._shareUrl);
  }

  private _selectWishlist(id: string | "all"): void {
    this._selectedWishlistId = id;
    this._listMenuOpen = false;
    this._shareUrl = null;
  }

  private _scopeLists(): WishlistData[] {
    if (!this._snapshot) return [];
    if (this._selectedWishlistId === "all") return this._snapshot.wishlists;
    return this._snapshot.wishlists.filter(
      (w) => w.id === this._selectedWishlistId
    );
  }

  private _openCreateItemForSelection(): void {
    const first = this._wishlistsSorted()[0];
    const target =
      this._selectedWishlistId === "all" ? first?.id : this._selectedWishlistId;
    if (target) this._openCreateItem(target);
  }

  private _renderTab(
    id: string | "all",
    label: string,
    count: number,
    reorderable: boolean
  ) {
    const active = this._selectedWishlistId === id;
    return html`
      <button
        type="button"
        role="tab"
        class="tab ${active ? "active" : ""}"
        aria-selected=${active ? "true" : "false"}
        draggable=${reorderable ? "true" : "false"}
        @dragstart=${(e: DragEvent) => {
          e.dataTransfer?.setData("text/wishlist-id", id);
        }}
        @dragover=${(e: DragEvent) => {
          if (reorderable) e.preventDefault();
        }}
        @drop=${(e: DragEvent) => {
          if (reorderable) void this._onDropWishlist(e, id);
        }}
        @click=${() => this._selectWishlist(id)}
      >
        <span class="tab-label">${label}</span>
        <span class="tab-count">${count}</span>
      </button>
    `;
  }

  private _renderListMenu(wl: WishlistData) {
    return html`
      <div class="menu-wrap">
        <button
          type="button"
          class="btn-icon"
          aria-label=${this._t("list_menu", "List options")}
          aria-haspopup="menu"
          aria-expanded=${this._listMenuOpen ? "true" : "false"}
          @click=${() => {
            this._listMenuOpen = !this._listMenuOpen;
          }}
        >
          ⋮
        </button>
        ${this._listMenuOpen
          ? html`
              <div
                class="menu-scrim"
                @click=${() => {
                  this._listMenuOpen = false;
                }}
              ></div>
              <div class="menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  @click=${() => this._renameWishlist(wl)}
                >
                  ${this._t("rename", "Rename")}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  @click=${() => this._enableShare(wl)}
                >
                  ${this._t("share_link", "Share link")}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  class="danger"
                  @click=${() => this._deleteWishlist(wl)}
                >
                  ${this._t("delete", "Delete")}
                </button>
              </div>
            `
          : nothing}
      </div>
    `;
  }

  private _renderStatusChips() {
    const chips: { value: StatusFilter; label: string }[] = [
      { value: "all", label: this._t("chip_all", "All") },
      { value: "desired", label: this._t("stat_desired", "Desired") },
      { value: "maybe", label: this._t("filter_maybe", "Maybe") },
      { value: "purchased", label: this._t("stat_purchased", "Purchased") },
      { value: "archived", label: this._t("chip_archived", "Archived") },
    ];
    return html`
      <div class="segmented" role="group">
        ${chips.map(
          (c) => html`
            <button
              type="button"
              class="seg ${this._filterStatus === c.value ? "active" : ""}"
              aria-pressed=${this._filterStatus === c.value ? "true" : "false"}
              @click=${() => {
                this._filterStatus = c.value;
              }}
            >
              ${c.label}
            </button>
          `
        )}
      </div>
    `;
  }

  private _renderEmptyState(admin: boolean, hasLists: boolean) {
    if (!hasLists) {
      return html`
        <div class="empty">
          <p>${this._t("empty_no_lists", "No wishlists yet.")}</p>
          ${admin
            ? html`<button class="btn btn-primary" @click=${this._createWishlist}>
                ${this._t("new_wishlist", "New wishlist")}
              </button>`
            : nothing}
        </div>
      `;
    }
    const scopeIsEmpty = countActiveItems(this._scopeLists()).total === 0;
    const noFilters = this._filterStatus === "all" && !this._search.trim();
    return html`
      <div class="empty">
        ${scopeIsEmpty && noFilters
          ? this._t("empty_list", "Nothing here yet. Add your first item.")
          : this._t("no_items_filter", "No items match your filters.")}
      </div>
    `;
  }

  private _renderEditor(lists: WishlistData[], admin: boolean) {
    const item = this._editingItem;
    const busy = this._editorBusy;
    const imageUrl = this._editorImageUrl.trim();
    // Open "More details" when the item already uses any of those fields.
    const hasDetails = Boolean(
      item && (item.notes || item.tags.length || item.favorite || item.archived)
    );
    const status = item?.status ?? "desired";
    return html`
      <div
        class="modal-backdrop"
        @click=${(e: Event) => {
          if (e.target === e.currentTarget) this._closeEditor();
        }}
      >
        <form
          id="editor-form"
          class="modal editor"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editor-title"
          @submit=${this._saveEditor}
        >
          <div class="editor-header">
            <h2 id="editor-title">
              ${this._isNewItem
                ? this._t("editor_new", "New item")
                : this._t("editor_edit", "Edit item")}
            </h2>
            <button
              type="button"
              class="btn-icon btn-icon-small"
              aria-label=${this._t("close", "Close")}
              @click=${this._closeEditor}
            >
              ✕
            </button>
          </div>

          <div class="editor-body">
            ${this._editorError
              ? html`<div class="error" role="alert">
                  <span>${this._editorError}</span>
                </div>`
              : nothing}

            ${lists.length > 1 || this._isNewItem
              ? html`<div class="field">
                  <label for="f-list">${this._t("label_wishlist", "List")}</label>
                  <select id="f-list" name="wishlist_id">
                    ${lists.map(
                      (w) => html`<option
                        value=${w.id}
                        ?selected=${w.id === this._editingWishlistId}
                      >
                        ${w.name}
                      </option>`
                    )}
                  </select>
                </div>`
              : nothing}

            <div class="field">
              <label for="f-link">
                ${this._t("label_external_link", "External link")}
              </label>
              <div class="input-with-action">
                <input
                  id="f-link"
                  name="external_url"
                  inputmode="url"
                  placeholder="https://…"
                  .value=${item?.external_url ?? ""}
                />
                <button
                  type="button"
                  class="btn btn-ghost"
                  ?disabled=${busy !== null}
                  @click=${() => this._fetchMetadata()}
                >
                  ${busy === "meta"
                    ? this._t("fetching", "Fetching…")
                    : this._t("fill_from_link", "Fill from link")}
                </button>
              </div>
              <span class="hint">
                ${this._t(
                  "fill_hint",
                  "Paste a store link to fill in title, image and description."
                )}
              </span>
            </div>

            <div class="field">
              <label for="f-title">${this._t("label_title", "Title")}</label>
              <input id="f-title" name="title" required .value=${item?.title ?? ""} />
            </div>

            <div class="field">
              <span class="field-label-like">${this._t("label_image", "Image")}</span>
              <div class="image-row">
                <div class="image-preview">
                  ${imageUrl && !this._editorImageBroken
                    ? html`<img
                        src=${imageUrl}
                        alt=""
                        @error=${() => {
                          this._editorImageBroken = true;
                        }}
                      />`
                    : html`<span>${this._t("no_image", "No image")}</span>`}
                </div>
                <div class="image-inputs">
                  <input
                    name="image_url"
                    aria-label=${this._t("label_image_url", "Image URL")}
                    placeholder=${this._t("label_image_url", "Image URL")}
                    .value=${this._editorImageUrl}
                    @input=${(e: Event) =>
                      this._setEditorImage((e.target as HTMLInputElement).value)}
                  />
                  <div class="row">
                    ${admin
                      ? html`<div class="wm-file-upload">
                          <button
                            type="button"
                            class="btn btn-ghost"
                            ?disabled=${busy !== null}
                            @click=${(e: Event) => {
                              (e.currentTarget as HTMLElement)
                                .closest(".wm-file-upload")
                                ?.querySelector<HTMLInputElement>('input[type="file"]')
                                ?.click();
                            }}
                          >
                            ${busy === "upload"
                              ? this._t("uploading", "Uploading…")
                              : this._t("choose_image_file", "Choose image file")}
                          </button>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/gif,image/webp"
                            @change=${(e: Event) => this._uploadItemImage(e)}
                          />
                        </div>`
                      : nothing}
                    ${imageUrl
                      ? html`<button
                          type="button"
                          class="btn btn-ghost"
                          @click=${() => this._setEditorImage("")}
                        >
                          ${this._t("remove_image", "Remove image")}
                        </button>`
                      : nothing}
                  </div>
                </div>
              </div>
              ${admin
                ? html`<span class="hint">
                    ${this._t(
                      "upload_hint",
                      "JPEG, PNG, GIF or WebP, max 5 MB. Files are stored under /config/www/wishlist_manager/ and shown as /local/…"
                    )}
                  </span>`
                : nothing}
            </div>

            <div class="field-pair">
              <div class="field">
                <label for="f-price">${this._t("label_price", "Price (optional)")}</label>
                <input
                  id="f-price"
                  name="price"
                  type="number"
                  step="0.01"
                  inputmode="decimal"
                  .value=${item?.price != null ? String(item.price) : ""}
                />
              </div>
              <div class="field">
                <label for="f-status">${this._t("label_status", "Status")}</label>
                <select id="f-status" name="status">
                  <option value="desired" ?selected=${status === "desired"}>
                    ${this._t("filter_desired", "Desired")}
                  </option>
                  <option value="maybe" ?selected=${status === "maybe"}>
                    ${this._t("filter_maybe", "Maybe")}
                  </option>
                  <option value="purchased" ?selected=${status === "purchased"}>
                    ${this._t("filter_purchased", "Purchased")}
                  </option>
                </select>
              </div>
            </div>

            <div class="field">
              <label for="f-desc">${this._t("label_description", "Description")}</label>
              <textarea id="f-desc" name="description" .value=${item?.description ?? ""}></textarea>
            </div>

            <details class="more" ?open=${hasDetails}>
              <summary>${this._t("more_details", "More details")}</summary>
              <div class="field">
                <label for="f-notes">${this._t("label_notes", "Notes")}</label>
                <textarea id="f-notes" name="notes" .value=${item?.notes ?? ""}></textarea>
              </div>
              <div class="field">
                <label for="f-tags">${this._t("label_tags", "Tags (comma separated)")}</label>
                <input id="f-tags" name="tags" .value=${(item?.tags ?? []).join(", ")} />
              </div>
              <div class="row checks">
                <label>
                  <input type="checkbox" name="favorite" ?checked=${item?.favorite} />
                  ${this._t("favorite", "Favorite")}
                </label>
                <label>
                  <input type="checkbox" name="archived" ?checked=${item?.archived} />
                  ${this._t("archived", "Archived")}
                </label>
              </div>
            </details>
          </div>

          <div class="editor-footer">
            ${!this._isNewItem
              ? html`<button
                  type="button"
                  class="btn btn-ghost btn-delete"
                  ?disabled=${busy !== null}
                  @click=${() => this._deleteCurrentItem()}
                >
                  ${this._t("delete", "Delete")}
                </button>`
              : nothing}
            <span class="spacer"></span>
            <button type="button" class="btn btn-ghost" @click=${this._closeEditor}>
              ${this._t("cancel", "Cancel")}
            </button>
            <button class="btn btn-primary" type="submit" ?disabled=${busy !== null}>
              ${this._t("save", "Save")}
            </button>
          </div>
        </form>
      </div>
    `;
  }

  private _renderDialog() {
    const dialog = this._dialog;
    if (!dialog) return nothing;
    return html`
      <div
        class="modal-backdrop dialog-backdrop"
        @click=${(e: Event) => {
          if (e.target === e.currentTarget) this._closeDialog(null);
        }}
      >
        <form
          class="modal dialog"
          role="dialog"
          aria-modal="true"
          @submit=${this._submitDialog}
        >
          <h2>${dialog.title}</h2>
          ${dialog.message
            ? html`<p class="dialog-message">${dialog.message}</p>`
            : nothing}
          ${dialog.inputValue !== undefined
            ? html`<div class="field">
                <input
                  name="value"
                  required
                  aria-label=${dialog.title}
                  .value=${dialog.inputValue}
                />
              </div>`
            : nothing}
          <div class="row dialog-actions">
            <button
              type="button"
              class="btn btn-ghost"
              @click=${() => this._closeDialog(null)}
            >
              ${this._t("cancel", "Cancel")}
            </button>
            <button
              type="submit"
              class="btn btn-primary ${dialog.danger ? "btn-danger" : ""}"
            >
              ${dialog.confirmLabel}
            </button>
          </div>
        </form>
      </div>
    `;
  }

  render() {
    if (!this.hass) {
      return html`<div class="empty">
        ${this._t("waiting_ha", "Waiting for Home Assistant…")}
      </div>`;
    }
    if (this._loading && !this._snapshot) {
      return html`<div class="empty">${this._t("loading", "Loading wishlists…")}</div>`;
    }

    const admin = isAdmin(this.hass);
    // Dragging only makes sense when the grid shows the saved order.
    const canReorder = this._sort === "manual";
    const lists = this._wishlistsSorted();
    const selectedList = lists.find((w) => w.id === this._selectedWishlistId);
    const counts = countActiveItems(this._scopeLists());
    const items = this._filteredItems();

    return html`
      ${this.narrow
        ? html`
            <div class="mobile-topbar">
              <button
                type="button"
                class="btn-icon"
                aria-label=${this._t("open_sidebar", "Open menu")}
                @click=${this._toggleHaSidebar}
              >
                ☰
              </button>
              <span class="mobile-title">
                ${this._t("mobile_header_title", "Wishlist Manager")}
              </span>
              <button
                type="button"
                class="btn btn-ghost btn-back"
                @click=${this._mobileBack}
              >
                ${this._t("back", "Back")}
              </button>
            </div>
          `
        : nothing}

      ${this._error
        ? html`<div class="error" role="alert">
            <span>${this._error}</span>
            <button
              type="button"
              class="btn-icon btn-icon-small"
              aria-label=${this._t("close", "Close")}
              @click=${() => {
                this._error = null;
              }}
            >
              ✕
            </button>
          </div>`
        : nothing}

      <header class="header">
        <nav class="tabs" role="tablist">
          ${this._renderTab(
            "all",
            this._t("tab_all", "All"),
            countActiveItems(lists).total,
            false
          )}
          ${lists.map((wl) =>
            this._renderTab(wl.id, wl.name, countActiveItems([wl]).total, admin)
          )}
          ${admin
            ? html`<button
                type="button"
                class="tab tab-add"
                @click=${this._createWishlist}
              >
                + ${this._t("new_wishlist", "New wishlist")}
              </button>`
            : nothing}
        </nav>
        ${admin && selectedList ? this._renderListMenu(selectedList) : nothing}
      </header>

      ${this._shareUrl
        ? html`
            <div class="share-box field">
              <label>${this._t("share_public_label", "Public link (read-only)")}</label>
              <div class="row">
                <input readonly style="flex:1" .value=${this._shareUrl} />
                <button type="button" class="btn" @click=${this._copyShare}>
                  ${this._t("copy", "Copy")}
                </button>
                <button
                  type="button"
                  class="btn btn-ghost"
                  @click=${() => {
                    this._shareUrl = null;
                  }}
                >
                  ${this._t("close", "Close")}
                </button>
              </div>
            </div>
          `
        : nothing}

      <div class="filters">
        <input
          type="search"
          placeholder=${this._t("search_placeholder", "Search title, notes, tags…")}
          .value=${this._search}
          @input=${(e: Event) => {
            this._search = (e.target as HTMLInputElement).value;
          }}
        />
        ${this._renderStatusChips()}
        <select
          class="sort"
          aria-label=${this._t("label_sort", "Sort")}
          @change=${(e: Event) => {
            this._sort = (e.target as HTMLSelectElement).value as SortMode;
          }}
        >
          <option value="manual" ?selected=${this._sort === "manual"}>
            ${this._t("sort_manual", "My order")}
          </option>
          <option value="newest" ?selected=${this._sort === "newest"}>
            ${this._t("sort_newest", "Newest")}
          </option>
          <option value="oldest" ?selected=${this._sort === "oldest"}>
            ${this._t("sort_oldest", "Oldest")}
          </option>
          <option value="alpha" ?selected=${this._sort === "alpha"}>
            ${this._t("sort_alpha", "A–Z")}
          </option>
          <option value="status" ?selected=${this._sort === "status"}>
            ${this._t("sort_status", "Status")}
          </option>
        </select>
        <button
          type="button"
          class="btn-icon"
          aria-label=${this._t("refresh", "Refresh")}
          title=${this._t("refresh", "Refresh")}
          @click=${() => this._refresh()}
        >
          ⟳
        </button>
      </div>

      ${lists.length > 0
        ? html`<div class="counters">
            ${this._t(
              "counters",
              "{total} items · {desired} desired · {maybe} maybe · {purchased} purchased",
              counts
            )}
          </div>`
        : nothing}
      <div class="grid">
        ${items.map((it) => {
          const ctx = this._contextForItem(it.id);
          if (!ctx) return nothing;
          return this._renderItemCard(
            it,
            ctx.wishlist,
            canReorder,
            this._selectedWishlistId === "all"
          );
        })}
      </div>

      ${items.length === 0 ? this._renderEmptyState(admin, lists.length > 0) : nothing}

      ${lists.length > 0
        ? html`<button
            type="button"
            class="fab"
            aria-label=${this._t("add_item", "Add item")}
            @click=${() => this._openCreateItemForSelection()}
          >
            <span class="fab-plus">+</span>
            ${this.narrow
              ? nothing
              : html`<span>${this._t("add_item", "Add item")}</span>`}
          </button>`
        : nothing}

      ${this._editorOpen ? this._renderEditor(lists, admin) : nothing}

      ${this._renderDialog()}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "wishlist-manager-panel": WishlistManagerPanel;
  }
}
