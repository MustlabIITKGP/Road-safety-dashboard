# Road accidents in India: dashboard (static site)

Plain HTML, CSS and JavaScript. There is no build step and no server code.

## Files
- `index.html`: the dashboard page (all tabs, including the India map).
- `dash-shim.js`: small script that loads the CSV files and redraws the charts when a control changes.
- `dash.css`: the black, signal-yellow and white traffic theme, Inter font, layout and animations.
- `fonts/inter.woff2`: Inter variable font, bundled so the site works offline.
- `d3.min.js`: d3 v7, bundled so the site works offline.
- `indiamap.js`: State outlines and the road lines, cut at State borders.
- `data/*.csv`: the data behind each tab (states, national, factors, cities, victims, roadusers, timing, safety, citymaster, stateyears).

## Update an existing GitHub / Vercel project
1. Unzip and copy everything into the repository, replacing files of the same name. If the old project kept its page in a subfolder, put these there instead.
2. Commit and push. Vercel redeploys on its own.
3. For a new Vercel project: Framework preset "Other", build command empty, output directory `.`.

## Sections
Guided story, Overview, India map, States compared, State trends (small multiples), Causes and conditions, Who is affected, When, Million-plus cities, Build your own, Data notes (definitions, limits, CSV downloads). The page address keeps the section and State, so "Share link" opens the same view. Each chart has Table, CSV and PNG buttons on hover.

## Notes
- Detail tabs (causes, victims, timing, cities) show 2022. The India map, the national trend and the "States and UTs by year" dataset in Build your own cover 2010 to 2025.
- To refresh data, replace the matching CSV in `data/` keeping the same column names.
- Road lines come from Natural Earth (public domain). They are generalised and are not the official National Highway or State Highway network; colours show the severity the report gives for each road type in each State.
- Source: Road Accidents in India, Ministry of Road Transport and Highways (Transport Research Wing).

## Added in this version
- **Year control** in the top bar (2010–2025). It drives the headline numbers, the map, State and city trends, the comparison tabs and the vehicle matrix. Detail tables (causes, people, timing, per-lakh rates) are 2022 only and show a notice for other years.
- **Compare States** and **Compare cities**: two places side by side (head to head, time chart with index mode, roads, victims, causes, timing).
- **Vehicle matrix**: persons killed by victim type and impacting vehicle, 2022–2025, any State.
- **Risk map of States and cities**, **biggest changes in deaths**, **deaths per 100 accidents by road type**.
- **Data quality** tab: revisions between reports, State-versus-India checks, coverage by year, completeness.
- New data files: `vmatrix.csv`, `cityyears.csv`, `revisions.csv`, `checks.csv`, `coverage.csv`, `fill.csv`.

## Corrections in this version
- `stateyears.csv`: the 2024 split of accidents by road type (NH, SH, other) was wrong and is now taken from the 2024 report. Other years were checked against the master sheets and match.
- `cityyears.csv`: 2014 and 2015 city figures were blank and are now filled from Annexure 48.

- Map boundaries: Survey of India outline via the DataMeet maps project (CC-BY-SA / ODbL), with the whole of Jammu & Kashmir and Ladakh (including PoK, Gilgit-Baltistan, Aksai Chin and the Shaksgam valley) shown, as in India's official map. Road lines are drawn only inside the areas India administers.

## Admin and public versions

- **Admin** (this folder, `config.js` has `mode:'admin'`): every panel, Data notes, Data quality, every CSV download.
- **Public** (`public/`, generated): no Data notes, no Data quality, no CSV downloads, and a "Request data access" link (email set in `config.js`, `accessEmail`).
- After changing any admin file run `python3 make_public.py`, then commit `public/`.
- Deploy: one Vercel project with Root Directory `public` (public link); a second project with Root Directory `.` and password protection (admin).
- Note: the public site still loads its data files in the browser, so the files under `public/data/` can be fetched by anyone who knows their address. The public version removes the download buttons and the Data notes and Data quality panels; it does not make the data secret.
