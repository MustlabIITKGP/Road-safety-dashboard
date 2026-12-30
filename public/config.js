/* Dashboard mode. 'admin' = every panel and every download. 'public' = no Data notes, no Data quality, no CSV downloads, with a request-access link.
   The public/ folder is generated from this folder by make_public.py, which rewrites this file. */
window.RD_CONFIG={mode:'public',accessEmail:'maskarashlok@gmail.com,anshul20anshul@gmail.com'};
if(window.RD_CONFIG.mode==='public')document.documentElement.classList.add('rd-public');
