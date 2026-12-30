<div align="center">

# 🚦 Road Accidents in India

**An interactive dashboard of police-reported road accidents, 2010–2025**
States, cities, roads, vehicles and victims, built from the Ministry's annual reports.

`Black · Signal yellow · White` &nbsp;|&nbsp; Plain HTML, CSS and JavaScript &nbsp;|&nbsp; No build step, no server

</div>

---

## At a glance

| | |
| --- | --- |
| **Source** | *Road Accidents in India*, Ministry of Road Transport & Highways (Transport Research Wing) |
| **Years** | 2010–2025 for States and UTs; detailed annexure tables for 2022 |
| **Places** | 36 States and UTs, million-plus cities |
| **Tech** | HTML, CSS, JavaScript, [d3](https://d3js.org) v7, Inter font (all bundled, works offline) |
| **Map** | Survey of India outline with all of Jammu & Kashmir and Ladakh |

## What is inside

| Group | Panels |
| --- | --- |
| **Start here** | Guided story: the main findings in order |
| **Explore** | Overview · India map (road network coloured by severity, year animation, "someone is killed every X minutes" gauge) · States compared · State trends |
| **Analyse** | Causes & conditions · Who is affected · When · Million-plus cities |
| **Compare** | Compare States · Compare cities · Vehicle matrix (victim vehicle vs impacting vehicle) |
| **Tools** | Build your own: pivot-style tool with any dataset, filter and measure |
| **Advanced analysis** | OWID-style interactive grapher |
| **Reference** | Data notes · Data quality (revisions between reports, coverage by year) |

Every chart has Table, CSV and PNG buttons on hover. The address bar keeps the panel, State and year, so **Share link** opens the same view.

## Two versions

| | Admin | Public |
| --- | --- | --- |
| Folder | repository root | `public/` (generated) |
| `config.js` | `mode:'admin'` | `mode:'public'` |
| All panels | ✅ | Data notes and Data quality hidden |
| CSV downloads | ✅ | removed |
| Data access | direct | **Request data access** email link |

Change the contact email in `config.js` (`accessEmail`), then run `python3 make_public.py` and commit `public/`.

## Run it locally

```bash
# 1. put the CSV files in data/ (see below)
# 2. start any static server from this folder
python3 -m http.server 8000
# 3. open http://localhost:8000
```

Opening `index.html` directly from disk will not work, because the browser blocks loading the CSV files.

## The `data/` folder

The datasets are **not stored in this repository** (`data/` is git-ignored). Add the CSV files before running or deploying:

`states` · `national` · `factors` · `cities` · `victims` · `roadusers` · `timing` · `safety` · `citymaster` · `stateyears` · `cityyears` · `vmatrix` · `roaduser_matrix` · `fill`, plus `revisions`, `checks` and `coverage` for the Data quality panel (admin only).

To refresh a dataset, replace the matching CSV and keep the same column names.

## Deploy on Vercel

1. Import the repository in Vercel. Framework preset **Other**; leave Build Command and Output Directory empty.
2. **Public site:** set Root Directory to `public`.
3. **Admin site:** use a separate project with Root Directory `.` and turn on Deployment Protection (password or Vercel Authentication).
4. The data files are fetched by the browser, so anyone who knows a file address can download it, even on the public site. The public version removes the download buttons and the two reference panels; it does not make the data secret.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | the dashboard page (all panels and their code) |
| `owid.html` | Advanced analysis grapher, also opens full page |
| `dash-shim.js` | loads the CSV files and redraws charts when a control changes |
| `dash.css` | theme, layout and animations |
| `indiamap.js` | State outlines and road lines |
| `config.js` | admin or public mode and the access email |
| `make_public.py` | builds the `public/` folder |
| `d3.min.js`, `fonts/inter.woff2` | bundled libraries |

## Good to know

- The year control drives the headline numbers, map, trends, comparisons and vehicle matrix. Causes, victims, timing and per-lakh rates are 2022 only and say so.
- **Data revisions:** road deaths for 2015–2020 were revised upward in later reports (about 23,600 in total). The dashboard uses each year's own printed figure; the Data quality panel lists the differences.
- The map shows only areas India administers in the figures. No roads are drawn inside PoK, Gilgit-Baltistan or Aksai Chin because there is no accident data there.
- Road lines are generalised and are not the official NH/SH network.

## Credits

- Accident data: Ministry of Road Transport & Highways, *Road Accidents in India*.
- Boundaries: Survey of India outline via the [DataMeet maps project](https://github.com/datameet/maps).
- Road lines: [Natural Earth](https://www.naturalearthdata.com) (public domain).
- Charts: d3 · Font: Inter.
- OWID-style explorer contributed by Anshul Singh.
