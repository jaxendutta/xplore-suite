<div align="center">

<img src="https://raw.githubusercontent.com/jaxendutta/xplore-suite/main/images/xplore-suite-logo.webp" alt="Xplore Suite" width="180" />

# Xplore Suite

[![VS Code Marketplace](https://vsmarketplacebadges.dev/version-short/jxn.xplore-suite.svg?style=for-the-badge&color=8b5cf6)](https://marketplace.visualstudio.com/items?itemName=jxn.xplore-suite)
[![Open VSX](https://img.shields.io/open-vsx/v/jxn/xplore-suite?style=for-the-badge&color=f97316&label=Open%20VSX)](https://open-vsx.org/extension/jxn/xplore-suite)
[![License: MIT](https://img.shields.io/badge/License-MIT-3b82f6?style=for-the-badge)](LICENSE)

Open multi-gigabyte **Parquet** datasets and **SQLite** databases in milliseconds. Zero bloat, zero setup, right inside your editor.

</div>

## What's Included

Xplore Suite bundles both Xplore data viewers into a single install so you're ready for any columnar dataset or local database file out of the box.

<table>
  <tr>
    <td width="50%" valign="top">
      <div align="center">
        <br />
        <img src="https://raw.githubusercontent.com/jaxendutta/xplore-suite/main/images/parquet-xplore.png" alt="Parquet Xplore" width="72" />
        <h3>Parquet Xplore</h3>
        <p><em>The lightest Parquet viewer for your IDE</em></p>
      </div>
      <ul>
        <li><strong>Instant byte-range lazy loading:</strong> open 50 GB Parquet files in milliseconds without loading them into memory</li>
        <li><strong>Full codec support:</strong> Snappy, ZSTD, GZIP, Brotli, and LZ4</li>
        <li><strong>Column profiling & cross-filtering:</strong> inline histograms, null ratios, and click-to-filter stats</li>
        <li><strong>Rich cell inspectors:</strong> Date/Timestamp world map & clocks, formatted JSON, 16-byte Hex, and Text reader</li>
        <li><strong>8 export formats:</strong> CSV, TSV, JSON, NDJSON, Markdown, HTML, XML, and SQL</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <div align="center">
        <br />
        <img src="https://raw.githubusercontent.com/jaxendutta/xplore-suite/main/images/sqlite-xplore.png" alt="SQLite Xplore" width="72" />
        <h3>SQLite Xplore</h3>
        <p><em>The lightest SQLite database viewer for your IDE</em></p>
      </div>
      <ul>
        <li><strong>Page-level lazy loading:</strong> barely 1.5 MB on disk, opening 20 GB databases instantaneously</li>
        <li><strong>Interactive ER Diagram:</strong> pan, zoom, inspect keys, export SVG/PNG, and copy 1-click DDL</li>
        <li><strong>Built-in SQL Console:</strong> run read-only queries with templates, history, and execution timing</li>
        <li><strong>Rich cell inspectors:</strong> inline image blob previews, JSON, 16-byte Hex, and Text reader</li>
        <li><strong>8 export formats:</strong> CSV, TSV, JSON, NDJSON, SQL, Markdown, HTML, and XML</li>
      </ul>
    </td>
  </tr>
</table>

## Why Xplore Suite?

<table frame="void" rules="all">
  <tr>
    <td width="50%" valign="top">
      <strong>Ultra-Light & Fast</strong><br />
      Engineered for a minimal memory footprint; only the rows, pages, and row groups on screen are ever read.
    </td>
    <td width="50%" valign="top">
      <strong>Read-Only by Design</strong><br />
      Safely inspect production datasets and databases with zero risk of accidental edits.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Works Everywhere</strong><br />
      Runs seamlessly in desktop VS Code and on the web (<code>vscode.dev</code>, <code>github.dev</code>), automatically matching your Dark, Light, or System theme.
    </td>
    <td width="50%" valign="top">
      <strong>One Install, Independent Updates</strong><br />
      Installing Xplore Suite brings in both viewers at once, while each extension continues to receive fast, independent updates.
    </td>
  </tr>
</table>

---

## Supported File Formats

| Extension | File Formats | Viewer |
| :--- | :--- | :--- |
| **Parquet Xplore** | `.parquet`, `.pq` | Columnar grid, profiler & metadata diagnostics |
| **SQLite Xplore** | `.sqlite`, `.sqlite3`, `.db`, `.db3`, `.sdb`, `.s3db` | Virtualized table grid, ER diagram & SQL console |

> **Tip:** If another extension is already set as the default for one of these file types, right-click the file and choose **Open With… → Parquet Xplore** (or **SQLite Xplore**) once, and VS Code will remember your preference.

## Good to Know

Each viewer is also available individually on the VS Code Marketplace and Open VSX. Following standard VS Code extension pack behavior, uninstalling **Xplore Suite** will not automatically remove **Parquet Xplore** or **SQLite Xplore**, so you can keep whichever you need or uninstall them individually at any time.

## Feedback & Support

Have a question, bug report, or feature request for **Xplore Suite**, **Parquet Xplore**, or **SQLite Xplore**? Please open an issue in the [Xplore Suite issue tracker](https://github.com/jaxendutta/xplore-suite/issues) and include which extension and version you're using.

---

<div align="center">
  <sub>MIT License · Built by <a href="https://github.com/jaxendutta">jxn</a></sub>
</div>
