/**
 * Fork: tool and argument descriptions for the /mcp endpoint. Upstream v5 dropped them from TOOL_SCHEMAS
 * because its CLI has its own help. Keys in `params` are paths ("a.b", "a.[].b" for array items).
 */
export const MCP_TOOL_DOCS: Record<
  string,
  { description: string; params: Record<string, string> }
> = {
  chrome_history: {
    description:
      'Search and manage Chrome browsing history. action: "search" (by query and time range), "top" (most visited hosts), "visits" (visits to one url), "rm" (delete the given urls).',
    params: {
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      action: 'Operation to perform',
      since: 'Start of the range, epoch milliseconds',
      until: 'End of the range, epoch milliseconds',
      query: 'Text to match in titles and URLs',
      url: 'Exact URL for "visits"',
      urls: 'URLs to delete for "rm"',
      limit: 'Maximum results',
    },
  },
  chrome_bookmarks: {
    description:
      'Read and organize Chrome bookmarks. action: "tree", "search", "add", "mkdir", "mv", "rename", "rm", "dedupe", "export".',
    params: {
      action: 'Operation to perform',
      folder: 'Folder ID or path to work in',
      id: 'Bookmark or folder ID',
      ids: 'Several bookmark IDs',
      query: 'Text to search for',
      recursive: 'Allow removing a non-empty folder',
      apply: 'For "dedupe": actually remove duplicates; without it only reports them',
      format: 'Export format',
    },
  },
  chrome_downloads: {
    description:
      'Manage Chrome download records. action: "list", "reveal" (show in the file manager), "rm" (remove the record). To start or wait for a download use chrome_handle_download.',
    params: {
      action: 'Operation to perform',
      id: 'Download ID from "list"',
      file: 'For "rm": also delete the downloaded file',
      state: 'Filter "list" by state',
      limit: 'Maximum results',
    },
  },
  chrome_cookies: {
    description:
      'Inspect and edit cookies for one site. action: "list", "set", "rm". Values are omitted from "list" unless values is true.',
    params: {
      action: 'Operation to perform',
      url: 'Site URL the cookies apply to',
      domain: 'Cookie domain filter',
      name: 'Cookie name',
      value: 'Cookie value for "set"',
      values: 'Include cookie values in "list"',
      expirationDate: 'Expiry in epoch seconds',
      limit: 'Maximum results',
    },
  },
  chrome_storage: {
    description:
      'Read and change localStorage or sessionStorage of a tab. action: "get", "set", "rm", "clear". For cookies use chrome_cookies.',
    params: {
      tabId: 'Target tab ID (optional)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      action: 'Operation to perform',
      area: 'Which storage: local or session',
      key: 'Storage key; omit with "get" to list everything',
      value: 'Value for "set"',
    },
  },
  chrome_debug: {
    description:
      'Page diagnostics. action: "perf_metrics", "perf_trace_start", "perf_trace_stop", "perf_trace_analyze", "emulate" (viewport, device, network, locale), "emulate_reset", "pdf" (print the page to PDF).',
    params: {
      action: 'Operation to perform',
      tabId: 'Target tab ID',
      reload: 'Reload the page when the trace starts',
      autoStop: 'Stop the trace automatically after durationMs',
      durationMs: 'Trace duration in milliseconds',
      insightName: 'Insight to analyze in the recorded trace',
      cpuRate: 'CPU slowdown factor for "emulate"',
      offline: 'Emulate being offline',
      timezoneId: 'IANA timezone to emulate',
      locale: 'Locale to emulate',
    },
  },
  chrome_page: {
    description:
      'Window and tab utilities. action: "window_focus", "window_close", "tab_move", "text_links" (links in the page or an element), "tabs_search" (find open tabs by title or URL).',
    params: {
      action: 'Operation to perform',
      tabId: 'Target tab ID',
      windowId: 'Target window ID',
      index: 'Position for "tab_move", or element index for "text_links"',
      selector: 'CSS selector limiting "text_links"',
      query: 'Text for "tabs_search"',
      sameOriginOnly: 'Only links to the same origin',
      limit: 'Maximum results',
    },
  },
  chrome_tab_group_list: {
    description: 'List all open tab groups in the browser or within a specific window.',
    params: {
      windowId: 'Optional window ID to filter groups by',
      title: 'Optional group title to filter by',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_tab_group_create: {
    description: 'Create a new tab group with specified tabs or add tabs to an existing group.',
    params: {
      groupId: 'Optional existing group ID to add tabs into',
      title: 'Optional title label for the tab group',
      color: 'Optional color for the tab group',
      collapsed: 'Whether the tab group should be collapsed (default: false)',
      tabIds: 'Array of tab IDs to add to the group',
      windowId: 'Target window ID (optional)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_tab_group_update: {
    description: 'Update properties (title, color, collapsed state) of an existing tab group.',
    params: {
      groupId: 'The ID of the tab group to update',
      title: 'New title for the tab group',
      color: 'New color for the tab group',
      collapsed: 'Whether the group should be collapsed',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_tab_group_ungroup: {
    description: 'Remove one or more tabs from their current tab group.',
    params: {
      tabIds: 'Array of tab IDs to ungroup',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_tab_group_close: {
    description: 'Close all tabs in a tab group and delete the group.',
    params: {
      groupId: 'The ID of the tab group to close',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_inspect_media: {
    description:
      'Inspect and extract high-fidelity media assets (images, canvas, captchas, icons) directly by element index or selector. Uses in-memory lossless extraction for `<img>`/`<canvas>`, with super-sampled 200%+ crop fallback for complex DOM containers.',
    params: {
      tabId: 'Target tab ID',
      index: '1-based element index from chrome_read_dom',
      selector: 'CSS selector fallback',
      zoom: 'Super-sampling zoom factor (default: 2.0)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      discover: 'List page media and downloadable resources instead of extracting one element',
      kinds: 'Media kinds to include when discovering',
      limit: 'Maximum results',
    },
  },
  chrome_dismiss_overlay: {
    description:
      'Fast 1-step dismissal for visible high-z-index marketing popups, coupon dialogs, promotional banners, and cookie consent overlays (e.g. promotional banners, modals with "Close", "Skip", "Cancel", "×"). Locates close buttons and dismisses top-level dialogs without dumping hundreds of DOM nodes or wasting roundtrips.',
    params: {
      tabId: 'Target tab ID (optional)',
      sessionId: 'Session ID for tab affinity routing',
      sessionContext: 'Session context alias',
      windowId: 'Target window ID (optional)',
      maxOverlays: 'Maximum number of stacked overlays to dismiss (default: 5)',
      waitForSettle: 'Wait for DOM settle after dismissal (default: true)',
      settleTimeoutMs: 'Maximum time in milliseconds to wait for page settle (default: 1500)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_task: {
    description:
      'Manage durable browser tasks and owned pages. Connections do not own tasks. Default budget: eight created pages; borrowed pages are never cleaned up. Cancellation stops later actions without rolling back dispatched work. finish keepUnknownPages:true requires confirm:true and retains unresolved page-creation receipts, including known tabs and receipts without a tabId, without closing them or claiming cleanup. Default finish stays unverified while those receipts still resolve to pages.',
    params: {
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      keep: 'Owned tab IDs to hand back to the user when finishing.',
      keepUnknownPages:
        'Finish while retaining every unresolved page-creation receipt, including known tabs and receipts without a tabId. Requires confirm: true. Does not close those pages or claim they were cleaned up. Omitted or false leaves finish unverified while such receipts still resolve to pages.',
      adopt:
        "On resume, explicitly accept only the new document identity observed after this task's own navigation-producing action.",
      confirm: 'Required with keepUnknownPages: true on finish.',
      action: 'Operation to perform',
      name: 'Task name for "start"',
      goal: 'What the task is for',
      allowDomains: 'Only let the task use these domains',
      denyDomains: 'Never let the task use these domains',
    },
  },
  chrome_skill: {
    description:
      'Find and execute independently verified read-only site skills. Proposals remain candidates until at least two fresh-task tests with different inputs and output assertions pass. Automatic JavaScript steps require a locally reviewed program; new DOM extraction uses args.program="dom-extract" with data-only config. Arbitrary JavaScript and write-capable options are unsupported. Never replay unknown outcomes.',
    params: {
      definitionHash:
        'Expected active skill definition hash; execution stops if it changed after discovery.',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      definition:
        'Executable recipe: id/name/description/domains/keywords/startUrl/inputSchema/outputSchema/steps[{tool,args,resultPath?}]/verification{tool,args,resultPath?}/tests[{inputs,expect,observe}]. Tool identifiers inside recipes always use the chrome_ backend prefix, regardless of displayed MCP tool names. DOM extraction uses the javascript backend with args={program:"dom-extract",config:{fields:[{name,selector,value:"text"|"attribute",attribute?,multiple?}]}}, resultPath="/result". It returns success, fields and sources.page. For multiple sources, verification and observe are matching arrays of 1–8 checks; every independent DOM/GET assertion must pass. URL parameters use {{key}}. Do not persist credentials, tab identities or refs.',
    },
  },
  get_windows_and_tabs: {
    description: 'Get all currently open browser windows and tabs',
    params: {
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_navigate: {
    description:
      'Navigate to a URL, refresh the current tab, or navigate browser history (back/forward)',
    params: {
      url: 'URL to navigate to. Special values: "back" or "forward" to navigate browser history in the target tab.',
      action: 'Alternative to url="back"|"forward": navigate browser history backward or forward.',
      newWindow: 'Create a new window to navigate to the URL or not. Defaults to false',
      newTab: 'Create a new tab even when a matching page is already open. Defaults to false',
      tabId:
        'Target an existing tab by ID (if provided, navigate/refresh/back/forward that tab instead of the active tab).',
      windowId:
        'Target an existing window by ID (when creating a new tab in existing window, or picking active tab if tabId is not provided).',
      background:
        'Perform the operation without stealing focus (do not activate the tab or focus the window). Default: true (set false only if user explicitly asks to bring tab to foreground)',
      width:
        'Window width in pixels (default: 1280). When width or height is provided, a new window will be created.',
      height:
        'Window height in pixels (default: 720). When width or height is provided, a new window will be created.',
      refresh:
        'Refresh the current active tab instead of navigating to a URL. When true, the url parameter is ignored. Defaults to false',
      groupTitle:
        'Concise, task-aligned title for the Chrome tab group reflecting user intent in user language (e.g. "Best 4K Monitors on Amazon", "GitHub PR Review"). If omitted, the extension derives a smart title dynamically from the destination domain and page title instead of generic fallback.',
      groupColor: 'Color for the Chrome tab group. Fallback: "blue"',
      autoGroup:
        'Automatically place newly opened tab into an Agent-managed tab group with dedicated title and color. Default: true',
      dismissOverlays:
        'Automatically detect and dismiss visible marketing popups, coupon modals, and promotional overlays after navigation completes (default: false)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_screenshot: {
    description:
      '[Prefer chrome_read_dom over taking a screenshot] Capture the page, a region, or an element as PNG/JPEG. The default inline JPEG is fitted to a 1568px long edge and 1.15MP for a practical OCR/token balance. Tune sharpness with maxWidth, maxDimension, maxPixels, highClarity, or region. savePng writes the full-resolution physical-pixel PNG for user-facing delivery.',
    params: {
      name: 'Name or label for the screenshot. Purely in-memory by default; only written to disk if savePng/saveToDisk is explicitly set to true.',
      selector: 'CSS selector for element to screenshot',
      assetIndex:
        'View one visual asset listed by chrome_read_dom ([asset N] lines): returns the real image resource; falls back to a viewport crop when bytes are unavailable',
      tabId: 'Target tab ID to capture from (default: active tab).',
      windowId: 'Target window ID to pick active tab from when tabId is not provided.',
      background:
        'Attempt capture without bringing tab/window to foreground. CDP-based capture is used for viewport captures. Default: true',
      width: 'Width in pixels (default: 800)',
      height: 'Height in pixels (default: 600)',
      maxWidth:
        'Optional hard cap on image width in pixels, applied together with the vision budget.',
      maxDimension:
        'Maximum long edge in pixels for the model-facing image (default: 1568). Lower it to reduce tokens; raise it for fine text.',
      maxPixels:
        'Maximum total pixels for the model-facing image (default: 1,150,000). Lower it to reduce tokens; raise it for dense pages.',
      storeBase64:
        'Return screenshot in base64 format in text content (image content is always returned directly)',
      fullPage:
        'Capture a full-page scroll screenshot with GoFullPage-grade industrial stitching: automatic StyleStack fixed/sticky header de-duplication, page warmup for lazy-loading/skeletons, dynamic height change recovery, and captureVisibleTab quota backoff retry (default: false).',
      maxHeight:
        'Maximum height in pixels to capture for full-page screenshots (default: 50000, protects against infinite scroll runaway).',
      savePng:
        'Save a full-resolution, lossless PNG at the capture physical-pixel size to the system temporary directory. Use this for screenshots the user asked to view or keep.',
      saveToDisk:
        'Deprecated alias for savePng (default: false, zero disk write by default; saves to system temp, not Downloads). Prefer savePng.',
      som: 'Overlay Set-of-Mark numbered badges on interactive elements before capturing the screenshot',
      highlight:
        'Deprecated alias for som; still accepted but hidden from the schema to keep it small. Prefer som.',
      targetIndex:
        'Compact 1-based numeric index of target element from chrome_read_dom to crop and capture only this specific region of interest',
      index:
        'Alias for targetIndex: compact 1-based numeric index of target element from chrome_read_dom to crop and capture',
      padding: 'Padding in pixels to expand around targetIndex crop area (default: 0)',
      region:
        'High-density ROI crop: capture only a specific sub-region { x0, y0, x1, y1 } in CSS pixels or polymorphic [ymin, xmin, ymax, xmax]. Use it to inspect fine text without paying for the full page.',
      crop: 'Alias for region: { x, y, width, height } or { x0, y0, x1, y1 }.',
      grid: 'Overlay semi-transparent coordinate reference grid with perimeter tape measure rulers (20/50/100px ticks) and interior reticle crosshairs (+) to eliminate visual estimation hallucination (default: false)',
      enableGrid:
        'Alias for grid: overlay semi-transparent coordinate reference grid with perimeter tape measure rulers and crosshairs',
      expandSearchArea:
        'For small elements (< 100x100), adaptively expand the crop bounding box to preserve surrounding headers and text context (default: true)',
      format:
        'Output format: jpeg (default, compact for model inspection) or png (lossless). Saved screenshots are always PNG.',
      quality: 'JPEG compression quality from 0 to 100 (default: 85)',
      highClarity:
        'Disable the default vision budget and keep the native CSS-pixel image, unless maxDimension/maxPixels/maxWidth is explicitly set.',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      resolution:
        'Output size preset (low, medium, high, original), long edge in pixels, or WIDTHxHEIGHT',
    },
  },
  chrome_close_tabs: {
    description: 'Close one or more browser tabs',
    params: {
      tabId: 'Single tab ID to close (convenience alternative to tabIds array).',
      tabIds:
        'Array of tab IDs to close. If not provided, will close the active tab (requires confirm: true or session affinity).',
      expectedTabs:
        'Fail-closed tab identities for task-owned cleanup. All tab IDs must match the current document and browser before any tab is closed.',
      url: 'Close tabs matching this URL. Can be used instead of tabIds.',
      confirm:
        'Explicit confirmation required to close the active tab when tabIds or url are not specified.',
      allManagedGroups:
        'Close all Agent-managed tab groups and their tabs created during automation sessions. Default: false',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_switch_tab: {
    description: 'Switch to a specific browser tab',
    params: {
      tabId: 'The ID of the tab to switch to.',
      windowId: 'The ID of the window where the tab is located.',
      background:
        'If true, binds session affinity only without activating the tab in the Chrome UI or stealing user focus. Default: false',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_network_request: {
    description: 'Send a network request from the browser with cookies and other browser context',
    params: {
      url: 'URL to send the request to',
      method: 'HTTP method to use (default: GET)',
      headers: 'Headers to include in the request',
      body: 'Body of the request (for POST, PUT, etc.)',
      timeout: 'Timeout in milliseconds (default: 30000)',
      formData:
        'Multipart/form-data descriptor. If provided, overrides body and builds FormData with optional file attachments. Shape: { fields?: Record<string,string|number|boolean>, files?: Array<{ name: string, fileUrl?: string, filePath?: string, base64Data?: string, filename?: string, contentType?: string }> }. Also supports a compact array form: [ [name, fileSpec, filename?], ... ] where fileSpec may be url:, file:, or base64:. Note: filePath and the file: spec are read through the native host, which only accepts files strictly inside its temp directory (<os.tmpdir()>/chrome-mcp-uploads) and at most 700KB (Native Messaging 1MB pipe, base64 inflates binary by 33%). For arbitrary local paths use chrome_upload_file.',
      tabId: 'Optional ID of the tab to execute the request within (defaults to active tab)',
      tabUrl: 'Optional URL of the tab to execute the request within',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      sessionContext: 'Optional alias for sessionId',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_network_capture: {
    description:
      'Record and inspect network requests of a tab. action="start" begins capturing and action="stop" ends it and returns results. Set needResponseBody=true to capture response bodies (uses the debugger, may conflict with DevTools).',
    params: {
      action: 'Operation to perform',
      needResponseBody:
        'When true, captures response body using Debugger API (default: false). Only use when you need to inspect response content.',
      url: 'URL to capture network requests from. For action="start". If not provided, uses the current active tab.',
      maxCaptureTime: 'Maximum capture time in milliseconds (default: 180000)',
      inactivityTimeout:
        'Stop after inactivity in milliseconds (default: 60000). Set 0 to disable.',
      includeStatic: 'Include static resources like images/scripts/styles (default: false)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      requestId: 'Recorded request ID to inspect',
    },
  },
  chrome_handle_download: {
    description:
      'Wait for a download. With tabId/taskId, use an observed guid or clickTargetIndex to watch that page before clicking; source identity never falls back to browser-wide filename matching. CDP suggestedFilename is not a verified disk path. Without a page scope, the legacy filename filter observes browser-wide downloads. With directUrl, downloads that URL and reports the finished file.',
    params: {
      tabId: 'Source page; taskId can supply its verified page.',
      guid: 'Observed download GUID from a receipt or task status; never repeats the initiating action.',
      clickTargetIndex:
        'Observed element ref to click once after source tracking is ready. Mutually exclusive with guid.',
      frameId:
        'Chrome numeric frame for clickTargetIndex; returned download.frameId is a CDP token and cannot be passed here.',
      filenameContains:
        'Filter within this page by suggested filename or sanitized URL; query values are redacted. Without a page scope, matches browser-wide filename/URL.',
      timeoutMs: 'Timeout in ms (default 60000, max 300000)',
      waitForComplete: 'Wait until completed (default true)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      directUrl: 'Download this URL directly',
      filename: 'File name to save directUrl as',
      downloadId: 'Chrome download ID to wait for',
    },
  },
  chrome_javascript: {
    description:
      'Execute JavaScript code in a browser tab and return the result. Built-in "mcp" helper supports end-to-end in-page agent workflows: mcp.run(async () => ...), mcp.waitFor, mcp.click, mcp.fill, mcp.check, mcp.sleep, mcp.queryAll, and :has-text("...") pseudo-selector support, eliminating multi-turn LLM ping-pong latency. Uses CDP Runtime.evaluate with awaitPromise and returnByValue; automatically falls back to chrome.scripting.executeScript if the debugger is busy. Set frameId to execute only in that frame. Output is sanitized (sensitive data redacted) and truncated by default.',
    params: {
      code: 'JavaScript code to execute. Runs inside an async function body, so top-level await and "return ..." are supported.',
      frameId:
        'Target frame ID from observation (0 = main frame; default). Executes only in this frame.',
      tabId: 'Target tab ID. If omitted, uses the current active tab.',
      timeoutMs: 'Execution timeout in milliseconds (default: 15000).',
      maxOutputBytes:
        'Maximum output size in bytes after sanitization (default: 51200). Output exceeding this limit will be truncated.',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_keyboard: {
    description:
      'Simulate keyboard input on a web page. Supports single keys (Enter, Tab, Escape), key combinations (Ctrl+C, Ctrl+V), and text input. Can target a specific element or send to the focused element.',
    params: {
      keys: 'Keys or key combinations to simulate. Examples: "Enter", "Tab", "Ctrl+C", "Shift+Tab", "Hello World".',
      index:
        'Target element index (1-based integer from chrome_read_dom) to focus before sending keyboard events.',
      selector: 'CSS selector or XPath for target element to receive keyboard events.',
      text: 'Target element by visible text or accessible name.',
      role: 'Target element by a supported implicit or explicit ARIA role.',
      label: 'Target element by associated native or ARIA label.',
      exact: 'Require an exact text, accessible name, or label match.',
      selectorType: 'Type of selector (default: "css").',
      delay: 'Delay between keystrokes in milliseconds (default: 50).',
      tabId: 'Target tab ID. If omitted, uses the current active tab.',
      windowId: 'Window ID to select active tab from (when tabId is omitted).',
      frameId: 'Target frame ID for iframe support.',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_console: {
    description:
      'Capture console output from a browser tab. Supports snapshot mode (default; one-time capture with ~50ms settle wait), buffer mode (persistent per-tab buffer you can read/clear instantly without waiting), and stop mode (release the persistent buffer for a tab).',
    params: {
      url: 'URL to navigate to and capture console from. If not provided, uses the current active tab',
      tabId: 'Target an existing tab by ID (default: active tab).',
      windowId: 'Target window ID to pick active tab when tabId is omitted.',
      background: 'Do not activate tab/focus window when capturing via CDP. Default: true',
      includeExceptions: 'Include uncaught exceptions in the output (default: true)',
      maxMessages:
        'Maximum number of console messages to capture in snapshot mode (default: 100). If limit is provided, it takes precedence.',
      mode: 'Console capture mode: snapshot (default; one-time capture with a ~50ms settle wait), buffer (persistent per-tab buffer; reads from memory instantly), or stop (stop the persistent buffer for this tab and release its resources; idempotent).',
      buffer: 'Deprecated alias for mode="buffer". Prefer mode.',
      clear:
        'Buffer mode only: clear the buffered logs for this tab before reading (default: false). Use clearAfterRead instead to clear after reading (mcp-tools.js style). Ignored by stop mode, which discards the buffer entirely.',
      clearAfterRead:
        'Buffer mode only: clear the buffered logs for this tab AFTER reading, to avoid duplicate messages on subsequent calls (default: false). This matches mcp-tools.js behavior.',
      pattern:
        'Optional regex filter applied to message/exception text. Supports /pattern/flags syntax.',
      onlyErrors:
        'Only return error-level console messages (and exceptions when includeExceptions=true). Default: false.',
      limit: 'Deprecated alias for maxMessages. Prefer maxMessages.',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_upload_file: {
    description:
      'Upload files to web forms with file input elements using Chrome DevTools Protocol',
    params: {
      tabId: 'Target tab ID (default: active tab)',
      frameId: 'Explicit frame containing the target; selectors never fall back to another frame.',
      windowId: 'Target window ID to pick active tab when tabId is omitted',
      selector: 'CSS selector for the file input element (optional if index is provided)',
      index: 'Compact 1-based numeric index of the file input element from chrome_read_dom',
      clickTargetIndex:
        'Compact 1-based numeric index of a button/element from chrome_read_dom to click that triggers a dynamic file chooser dialog (e.g. Ant Design, Element Plus upload buttons) intercepted via CDP Page.setInterceptFileChooserDialog',
      filePath: 'Local file path to upload',
      fileUrl: 'URL to download file from before uploading',
      base64Data: 'Base64 encoded file data to upload',
      fileName: 'Optional filename when using base64 or URL (default: "uploaded-file")',
      multiple: 'Whether the input accepts multiple files (default: false)',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_handle_dialog: {
    description: 'Handle JavaScript dialogs (alert/confirm/prompt) via CDP',
    params: {
      dialogId:
        'Required when multiple source sessions have pending dialogs. Read IDs from action receipts.',
      action: 'accept: click OK and submit promptText if provided. dismiss: click Cancel.',
      promptText: 'Optional prompt text when accepting a prompt',
      tabId: 'Target tab ID (optional)',
      windowId: 'Target window ID (optional)',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_read_dom: {
    description:
      'Extract and prune interactive DOM tree with compact 1-based index assignment, viewport boundary filtering, and occlusion pruning. Supports scoped container targeting (selector) and noise exclusion (exclude) to eliminate full DOM dump overhead. Optional dismissOverlays closes modals and removes overlay elements.',
    params: {
      selector:
        'CSS selector to scope parsing to a specific container/element (e.g. "#main-cart", ".dialog-box"). Only descendants and self within matching containers are indexed.',
      scope:
        'Alias for selector. CSS selector to scope parsing to a specific container/element (e.g. "#main-cart", ".dialog-box"). Only descendants and self within matching containers are indexed.',
      isolateModal:
        'When true and an active modal dialog is detected, restricts indexing to the active interaction surface. Standalone modal/portal roots are included through standard dialog/top-layer/popover semantics and explicit ARIA ownership relationships, not a fixed framework class list. Set false to observe background content while still reporting the active modal.',
      exclude:
        'CSS selector(s) to exclude from parsing (e.g. "#footer, #recommendations, .ad-banner"). Matching elements and their entire subtrees are pruned.',
      viewportThreshold:
        'Vertical threshold in pixels for viewport boundary checking (default 1000)',
      tabId: 'Target tab ID (optional)',
      windowId: 'Target window ID (optional)',
      highlight: 'Whether to visually highlight indexed elements',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      cursor:
        'Pagination cursor offset for traversing very large DOM pages incrementally (default: 0)',
      limit:
        'Maximum number of indexed elements to return for current page cursor slice (default: unlimited)',
      maxTextLength:
        'Maximum text length before truncation for element text content (default: 120)',
      includeDetails:
        'Also return detailed element geometry and flags, or structured actions and validation metadata in fast mode. Off by default; the tree already carries actionable refs, labels, and values.',
      viewportOnly:
        'When true, only index elements inside or immediately near the visible viewport (default: false)',
      activeViewportOnly:
        'When true, strictly constrains indexing to elements currently visible within the active viewport (threshold = 0) with horizontal/vertical frustum clipping, eliminating ghost elements from SPA wizards, carousels, and multi-step forms.',
      format:
        'Output format for treeString. "compact" (default) uses a concise accessibility-inspired tree without closing tags. "html" returns pseudo-HTML tags. "fast" returns a budgeted snapshot; latency and total bytes depend on the page and frames.',
      fast: 'When true, uses the fast snapshot engine with stable document refs, native visibility checks, and a shared limit of 250 actions and 6000 body characters across reported frames. Truncation and unverified frame coverage are explicit. flattenCards and virtualizeViewport are rejected before observation because fast does not implement them; isolateModal true/false is supported.',
      legacyVisibility:
        'When true, uses legacy visibility fallback (computedStyle display/visibility/opacity) instead of element.checkVisibility.',
      deltaOnly:
        'When true, returns changes compared to the previous compatible snapshot. A missing or incompatible baseline returns a full snapshot; fast mode uses the standard representation for delta requests.',
      dismissOverlays:
        'When true, automatically detects and dismisses visible marketing popups, coupon modals, and promotional overlays before indexing DOM nodes, preventing modal overlays from polluting the DOM tree (default: false)',
      virtualizeViewport:
        'When true (enabled by default on infinite scroll, long feeds, and waterfall pages when selector/scope is omitted), intelligently virtualizes and folds repetitive offscreen subtrees into compact summaries, drastically slashing token usage while strictly preserving visible viewport elements and key navigation.',
      flattenCards:
        'When true (default: true), identifies composite card containers (article, [role="article"], [role="listitem"], li) and aggregates fragmented leaf nodes into structured card summaries while preserving actionable link/click indices.',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_interact_index: {
    description:
      'Click, hover, or interact with an element using its compact 1-based numeric index from chrome_read_dom. When performing predictable multi-step actions (e.g. form submission or chain navigation), prefer chrome_batch_actions to finish in a single round-trip.',
    params: {
      index: 'Compact 1-based numeric index of the target element',
      frameId:
        'Resolve only in this frame, including explicit main frame 0; never cross-frame fallback.',
      coordinate:
        'Visual fallback coordinates in viewport/CSS pixels: { x, y } object, [x, y] point, or [ymin, xmin, ymax, xmax] bounding box (supports 0~1.0 normalized, 0~1000 per-mille, or absolute viewport pixels across modern vision agents).',
      coordinateSpace:
        'Coordinate reference space. "viewport" (default) assumes standard CSS viewport pixels. "screenshot" scales coordinates through the capture named by captureId and requires that identity.',
      captureId:
        'Screenshot identity returned by chrome_screenshot. Required when coordinateSpace is "screenshot"; dispatch fails if the document, DOM revision, viewport, DPR, scroll position, or capture identity is stale or superseded.',
      autoSnap:
        'When clicking via coordinates or visual fallback, magnetically snap to the closest interactive element if clicked within 24px of whitespace. Default: true.',
      points:
        'Click sequence: dispatch a full CDP click at each point with intervalMs pacing. When captureId is provided, the capture is revalidated before every point; the sequence stops after the first DOM/geometry drift instead of replaying.',
      'points.[].x': 'X coordinate in viewport/CSS pixels',
      'points.[].y': 'Y coordinate in viewport/CSS pixels',
      intervalMs: 'Delay between points in the click sequence, 5-500ms (default 35)',
      action:
        'Interaction action to perform (default: click). "drag" requires `end` and moves from the indexed element to that target.',
      path: 'Continuous drag path: an ordered array of { x, y } coordinates to smoothly drag the mouse through while pressed. Ideal for circular gestures, sliders, and drawing on canvas.',
      'path.[].x': 'X coordinate in viewport/CSS pixels',
      'path.[].y': 'Y coordinate in viewport/CSS pixels',
      end: 'Drag destination: { index } for an indexed element, or { coordinate: { x, y } } for a raw point. Required when action is "drag".',
      'end.index': '1-based index (from chrome_read_dom) of the drag destination element',
      'end.coordinate': 'Drag destination as viewport coordinates when no index is available',
      'end.coordinate.x': 'X coordinate in viewport/CSS pixels',
      'end.coordinate.y': 'Y coordinate in viewport/CSS pixels',
      steps:
        'Number of intermediate mouse-move steps for drag (default 48; lower is faster, higher is smoother)',
      holdMs: 'How long to hold the mouse button before dragging, in ms (default 80, range 0-3000)',
      dnd: 'Use HTML5 drag-and-drop events (dragstart/dragover/drop) instead of raw mouse moves. Needed for React/HTML5 DnD lists.',
      modifiers: 'Keyboard modifiers to hold during interaction',
      tabId: 'Target tab ID (optional)',
      windowId: 'Target window ID (optional)',
      waitForSettle:
        'Wait for DOM mutations to settle (quiet for 150ms or timeout) after interaction before returning (default: false)',
      settleTimeoutMs: 'Maximum settle timeout in milliseconds (default: 1500, range: 200-10000)',
      humanize:
        'Simulate realistic human-like cursor trajectory with micro-jitter before clicking (default: false)',
      includeDelta:
        'Automatically capture and return lightweight chained snapshot (activeElement, modal status, key DOM changes) in chainedSnapshot (default: true; set false to disable)',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      pierceOverlay:
        'Automatically pierce non-opaque or transient backdrop masks/loading stubs when intercepted (default: true)',
      waitForNetworkQuiescence:
        'Wait for in-flight network requests to settle after this interaction before returning (default: false)',
      quiescenceTimeoutMs: 'Network quiescence timeout in ms (default: 2000)',
      captureNetwork:
        'Inline capture of network response triggered by this interaction in a single round-trip',
      'captureNetwork.urlPattern':
        'URL pattern or substring to match (e.g. "*/api/order*", "/checkout")',
      'captureNetwork.method': 'Optional HTTP method to filter by (GET, POST, PUT, DELETE, etc.)',
      'captureNetwork.timeoutMs':
        'Maximum time in milliseconds to wait for the matching network response (default: 5000ms)',
      'captureNetwork.statusCodes': 'Optional HTTP status codes to accept (e.g. [200, 201])',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_fill_index: {
    description:
      'Fill text into an input, textarea, or editable element using its index or a strict locator. Filling verifies the field value only. A caller-requested Enter is an explicit separate action; `submit: true` requires `submitTarget` and uses the normal trusted click path.',
    params: {
      index: 'Compact 1-based numeric index of the target element',
      frameId:
        'Resolve only in this frame, including explicit main frame 0; never cross-frame fallback.',
      text: 'Text content to fill into the element',
      value: 'Alias for text parameter',
      clear: 'Whether to clear existing field content before typing (default: true)',
      pressEnter:
        'Dispatch one explicit Enter after the field value is verified (default: false). This is a key action, not proof that a form or external write succeeded. Do not combine with submit:true.',
      submit:
        'Click the caller-specified submitTarget after filling. Requires submitTarget; missing or ambiguous targets reject the request before dispatch. Do not combine with pressEnter:true.',
      'submitTarget.index': 'Element index from the current observation',
      'submitTarget.frameId': 'Resolve only in this frame; never fall back to another frame.',
      'submitTarget.ref': 'Element ref or numeric index from the current observation',
      'submitTarget.selector': 'CSS selector or XPath for the target',
      'submitTarget.text': 'Visible text target',
      'submitTarget.role': 'ARIA role target',
      'submitTarget.label': 'Associated native or ARIA label target',
      'submitTarget.exact': 'Require an exact text or label match',
      tabId: 'Target tab ID (optional)',
      windowId: 'Target window ID (optional)',
      waitForSettle:
        'Wait for DOM mutations to settle after filling text before returning (default: false)',
      settleTimeoutMs: 'Maximum settle timeout in milliseconds (default: 1500, range: 200-10000)',
      includeDelta:
        'Automatically capture and return lightweight chained snapshot (activeElement, modal status, key DOM changes) in chainedSnapshot (default: true; set false to disable)',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_batch_actions: {
    description:
      'Execute a sequential multi-step pipeline of browser actions in a single round-trip without waiting for intermediate model turns.\n* List each mutation explicitly. A fill step does not implicitly advance or submit a form; list the click or press_key step when the task authorizes it.\n* Supported action types: click, double_click, right_click, fill, hover, scroll, press_key, wait, fill_form, assert, extract.\n* Set includeDelta: true to automatically inspect DOM changes after the pipeline completes.',
    params: {
      actions: 'List of actions to execute sequentially',
      'actions.[].type': 'Action type to perform',
      'actions.[].index': 'Element index (for click, fill, hover)',
      'actions.[].frameId': 'Resolve only in this frame; never fall back to a different frame.',
      'actions.[].ref': 'Target element numeric index or ref from chrome_read_dom',
      'actions.[].selector': 'CSS selector or XPath for target element',
      'actions.[].targetText': 'Target element by visible text when text is a fill value.',
      'actions.[].role': 'Strict target by supported implicit or explicit ARIA role.',
      'actions.[].label': 'Strict target by associated native or ARIA label.',
      'actions.[].exact': 'Require an exact text, accessible name, or label match.',
      'actions.[].clear': 'Clear field before typing (default: true)',
      'actions.[].pressEnter':
        'Whether to dispatch an Enter key event immediately after filling the text (for type: fill)',
      'actions.[].submit':
        'Click the explicit submitTarget after filling (for type: fill). Requires submitTarget and cannot be combined with pressEnter.',
      'actions.[].submitTarget.index': 'Element index from the current observation',
      'actions.[].submitTarget.frameId':
        'Resolve only in this frame; never fall back to another frame.',
      'actions.[].submitTarget.ref': 'Element ref or numeric index from the current observation',
      'actions.[].submitTarget.selector': 'CSS selector or XPath for the target',
      'actions.[].submitTarget.text': 'Visible text target',
      'actions.[].submitTarget.role': 'ARIA role target',
      'actions.[].submitTarget.label': 'Associated native or ARIA label target',
      'actions.[].submitTarget.exact': 'Require an exact text or label match',
      'actions.[].fields': 'Array of field descriptors to fill sequentially (for fill_form)',
      'actions.[].fields.[].ref': 'Target element numeric index or ref from chrome_read_dom',
      'actions.[].fields.[].index': 'Alias for ref',
      'actions.[].fields.[].selector': 'CSS selector or XPath for target field',
      'actions.[].fields.[].value': 'Value to fill or select',
      'actions.[].fields.[].text': 'Alias for value',
      'actions.[].fields.[].clear': 'Clear field before typing (default: true)',
      'actions.[].text': 'Text to type/fill',
      'actions.[].value': 'Alias for text',
      'actions.[].key': 'Key name (for press_key)',
      'actions.[].coordinate': 'Unified coordinate object or array for click or scroll',
      'actions.[].x': 'Coordinate X (for scroll/click, alias)',
      'actions.[].y': 'Coordinate Y (for scroll/click, alias)',
      'actions.[].at':
        'Absolute epoch-ms deadline: sleep until this instant before executing this action (extension-side timer, no extra round-trip)',
      'actions.[].direction': 'Scroll direction (left/right dispatch horizontal wheel deltas)',
      'actions.[].amount': 'Scroll pixel amount',
      'actions.[].note': 'Optional intent note displayed on virtual agent cursor during execution',
      'actions.[].durationMs': 'Wait duration in ms',
      'actions.[].waitForSettle':
        'Wait for DOM mutations to settle after this specific action (default: false)',
      'actions.[].settleTimeoutMs':
        'Maximum settle timeout in milliseconds for this action (default: 1500)',
      'actions.[].waitForNetworkQuiescence':
        'Wait for in-flight network requests to settle before proceeding to next action (default: false)',
      'actions.[].quiescenceTimeoutMs': 'Network quiescence timeout in ms (default: 2000)',
      'actions.[].pierceOverlay':
        'Automatically pierce non-opaque or transient backdrop masks for click actions (default: true)',
      'actions.[].preferComposer':
        'Prioritize rich composer/editor elements over generic search inputs when resolving textbox (default: false)',
      'actions.[].expectedText': 'Expected text substring or exact match',
      'actions.[].condition':
        'Assertion condition: contains, not_contains, equals, matches (regex), visible, not_visible, enabled, disabled, valid, invalid, checked, unchecked (default: "contains")',
      'actions.[].timeoutMs':
        'Async polling timeout in milliseconds for assertion settling (default: 300ms)',
      'actions.[].abortOnFailure': 'Abort batch if assertion fails (default: true)',
      'actions.[].property': 'Property to extract (default: "text")',
      'actions.[].attributeName': 'Attribute name when property is "attribute"',
      'actions.[].variableName': 'Key name under extractedData to store the result',
      'actions.[].captureNetwork': 'Inline capture of network response triggered by this action',
      'actions.[].captureNetwork.urlPattern':
        'URL pattern or substring to match (e.g. "*/api/order*")',
      'actions.[].captureNetwork.method': 'Optional HTTP method to filter by (GET, POST, etc.)',
      'actions.[].captureNetwork.timeoutMs':
        'Maximum time in milliseconds to wait for the network response (default: 5000ms)',
      'actions.[].captureNetwork.statusCodes': 'Optional HTTP status codes to accept',
      tabId: 'Target tab ID (optional)',
      windowId: 'Target window ID (optional)',
      waitForSettle:
        'Wait for DOM mutations to settle after all actions before returning (default: false)',
      settleTimeoutMs: 'Maximum settle timeout in milliseconds (default: 1500, range: 200-10000)',
      waitForNetworkQuiescence:
        'Wait for in-flight network requests to settle after all actions before returning (default: false)',
      quiescenceTimeoutMs: 'Network quiescence timeout in ms (default: 2000)',
      includeDelta:
        'Automatically capture and return DOM changes caused by the batch in the delta field (default: false)',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      captureNetwork:
        'Inline capture of network response triggered during batch execution in a single round-trip',
      'captureNetwork.urlPattern':
        'URL pattern or substring to match (e.g. "*/api/order*", "/checkout")',
      'captureNetwork.method': 'Optional HTTP method to filter by (GET, POST, PUT, DELETE, etc.)',
      'captureNetwork.timeoutMs':
        'Maximum time in milliseconds to wait for the matching network response (default: 5000ms)',
      'captureNetwork.statusCodes': 'Optional HTTP status codes to accept (e.g. [200, 201])',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_get_markdown: {
    description:
      'Extract clean, structured hierarchical markdown from the active tab DOM stripped of SPA state blobs, hidden text, and scripts.',
    params: {
      includeLinks: 'Whether to preserve hyperlinks in markdown (default: true)',
      fit: 'Content-only extraction: restrict to the main content region and strip nav/header/footer/aside/form noise before conversion (default: false)',
      tabId: 'Target tab ID (optional)',
      windowId: 'Target window ID (optional)',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_get_dropdown_options: {
    description:
      'Get all options from a native `<select>` dropdown, ARIA combobox, or custom menu list.',
    params: {
      index: 'Element numeric index from chrome_read_dom',
      selector: 'CSS selector of the dropdown or combobox',
      tabId: 'Target tab ID (optional)',
      windowId: 'Target window ID (optional)',
      sessionId: 'Optional session identifier to bind affinity to a specific tab context',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_smart_scroll: {
    description:
      'Intelligently detects and scrolls the most prominent scrollable container on the page, or targets a specific container by selector, ref, or coordinate with automatic progress calculation.',
    params: {
      tabId: 'Target tab ID (optional)',
      sessionId: 'Session ID for tab affinity (optional)',
      direction: 'Scroll direction (default: "down")',
      amount:
        'Scroll amount: number in pixels, "page" (viewport height), or "half_page" (default: "page")',
      selector: 'Optional CSS selector of the scroll container to target',
      ref: 'Optional 1-based numeric index of the scroll container to target',
      index: 'Alias for ref: 1-based numeric index of the scroll container to target',
      coordinate:
        'Optional coordinate to locate the scrollable container under pointer: { x, y } object, [x, y] point, or [ymin, xmin, ymax, xmax] bounding box',
      smooth: 'Whether to use smooth scrolling behavior (default: true)',
      waitForSettle:
        'Wait for DOM and network activity to settle after scroll completes (default: true)',
      settleTimeoutMs: 'Maximum settle wait timeout in ms (default: 1500)',
      note: 'Optional intent note displayed on virtual agent cursor during scrolling (e.g. "Scrolling down timeline")',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
      until: 'Keep scrolling until this is found',
      toEdge: 'Scroll to the edge in this direction',
    },
  },
  chrome_cdp_execute: {
    description:
      'Execute raw Chrome DevTools Protocol (CDP) commands directly on a target tab. Gives advanced reasoning agents full, unconstrained, low-level browser automation capabilities (e.g. Page, DOM, Input, Runtime, Network, Emulation domains). Requires debugger permission.',
    params: {
      tabId: 'Target tab ID to attach and execute CDP on. Defaults to current active/affinity tab.',
      method:
        'CDP method name (e.g. "Page.navigate", "Runtime.evaluate", "Input.dispatchMouseEvent", "DOMSnapshot.captureSnapshot").',
      params: 'Parameters object passed to the CDP method.',
      timeoutMs: 'Timeout in milliseconds for this CDP command. Default: 10000.',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_request_human_intervention: {
    description:
      'Request user assistance for high-friction barriers (SMS 2FA, puzzle captcha, payment confirmation). Renders an in-page glassmorphism overlay bar with explanation, moves agent cursor to standby, and resumes cleanly when human finishes or clicks continue.',
    params: {
      reason: 'Clear instruction explaining what the human user needs to do',
      timeoutMs: 'Timeout in milliseconds (default: 60000)',
      tabId: 'Target tab ID',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_doctor: {
    description:
      'Diagnose BrowserPaw environment, Native Host connectivity, Chrome silent-debugger flags, port availability, and token security.',
    params: {
      verbose: 'Return full path and configuration details (default: false)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
  chrome_grep: {
    description:
      'Search the page without dumping full DOM tree. Supports searching interactive elements (returning indices for chrome_interact_index), all DOM nodes, or raw visible text lines.',
    params: {
      query: 'Search term or regex pattern',
      isRegex: 'Whether to evaluate query as a regular expression (default: false)',
      searchType:
        'Search target: "interactive_only" (default, matches clickable/fillable elements and returns indices), "all_dom" (matches all elements), "page_text" (scans visible text lines).',
      limit: 'Maximum matching results to return (default: 20, max: 50)',
      autoScroll:
        'When true, automatically executes client-side RAF auto-scrolling to probe and detect off-screen virtualized elements (virtual list / infinite scroll streams like X/Twitter). Default: false',
      maxSteps: 'Maximum scroll iterations to attempt when autoScroll is enabled (default: 10)',
      stepPx: 'Pixel distance to scroll on each probing step (default: 800)',
      tabId: 'Target tab ID (optional)',
      sessionId: 'Session identifier for tab affinity (optional)',
      taskId: 'Optional durable task identity; restricts this operation to its verified pages.',
    },
  },
};
