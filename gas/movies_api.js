/************************************************************************************
** INTERNAL HELPER TO GET STREAMING SERVICES FROM TMDb VIA API CALL BASED ON IMDb ID 
************************************************************************************/
function tmdbProviders_(imdbId, region, tmdbApiKey) {
  if (!imdbId || !tmdbApiKey) {
    return "";
  }

  region = region || "US";

  var findUrl =
    "https://api.themoviedb.org/3/find/" +
    encodeURIComponent(imdbId) +
    "?api_key=" + encodeURIComponent(tmdbApiKey) +
    "&external_source=imdb_id";

  var findResp;
  try {
    findResp = UrlFetchApp.fetch(findUrl, { muteHttpExceptions: true });
  } catch (e) {
    return "TMDb find error";
  }

  if (findResp.getResponseCode() !== 200) {
    return "TMDb find HTTP error";
  }

  var findJson;
  try {
    findJson = JSON.parse(findResp.getContentText());
  } catch (e) {
    return "TMDb find JSON error";
  }

  if (!findJson.movie_results || !findJson.movie_results.length) {
    return "None (no TMDb match)";
  }

  var tmdbId = findJson.movie_results[0].id;
  if (!tmdbId) {
    return "None (no TMDb ID)";
  }

  var provUrl =
    "https://api.themoviedb.org/3/movie/" +
    encodeURIComponent(tmdbId) +
    "/watch/providers?api_key=" + encodeURIComponent(tmdbApiKey);

  var provResp;
  try {
    provResp = UrlFetchApp.fetch(provUrl, { muteHttpExceptions: true });
  } catch (e) {
    return "TMDb providers error";
  }

  if (provResp.getResponseCode() !== 200) {
    return "TMDb providers HTTP error";
  }

  var provJson;
  try {
    provJson = JSON.parse(provResp.getContentText());
  } catch (e) {
    return "TMDb providers JSON error";
  }

  if (!provJson.results || !provJson.results[region]) {
    return "None (no providers listed for " + region + ")";
  }

  var regionData = provJson.results[region];
  var parts = [];

  function namesFrom(list) {
    return list
      .map(function (p) { return p.provider_name || ""; })
      .filter(function (n) { return n !== ""; });
  }

  if (Array.isArray(regionData.flatrate) && regionData.flatrate.length) {
    var flatrateNames = namesFrom(regionData.flatrate);
    if (flatrateNames.length) {
      parts.push("Streaming: " + flatrateNames.join(", "));
    }
  }

  if (Array.isArray(regionData.rent) && regionData.rent.length) {
    var rentNames = namesFrom(regionData.rent);
    if (rentNames.length) {
      parts.push("Rent: " + rentNames.join(", "));
    }
  }

  if (Array.isArray(regionData.buy) && regionData.buy.length) {
    var buyNames = namesFrom(regionData.buy);
    if (buyNames.length) {
      parts.push("Buy: " + buyNames.join(", "));
    }
  }

  if (!parts.length) {
    return "None (no providers listed for " + region + ")";
  }

  return parts.join(" | ");
}



/*************************************************************
** INTERNAL HELPER TO FETCH OMDb & TMDb INFO USING TITLE ONLY                  
** RETURNS A 1D ARRAY IN THE FOLLOWING ORDER:                                  
** json.imdbID || "",                                           
** json.Title || "",                                             
** json.Type || "",                                            
** json.Genre || "",                                          
** json.Actors || "",                                          
** json.Plot || "",                                     
** json.Year || "",                                         
** streaming,                               
** rotten || "N/A",           
** imdbRating                                            
**************************************************************/
function fetchMovieData_(title, omdbApiKey, tmdbApiKey) {
  if (!title) return ["", "", "", "", "", "", "", "", "", ""];

  var baseTitle = String(title).trim();
  var yearParam = "";

  var yearMatch = baseTitle.match(/^(.*)\((\d{4})\)\s*$/);
  if (yearMatch) {
    baseTitle = yearMatch[1].trim();
    yearParam = yearMatch[2];
  }

  var url =
    "https://www.omdbapi.com/?apikey=" +
    encodeURIComponent(omdbApiKey) +
    "&t=" +
    encodeURIComponent(baseTitle) +
    "&plot=short";

  if (yearParam) {
    url += "&y=" + encodeURIComponent(yearParam);
  }

  var response;
  try {
    response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  } catch (e) {
    return ["OMDb request error", "", "", "", "", "", "", "", "", ""];
  }

  if (response.getResponseCode() !== 200) {
    return ["OMDb HTTP error", "", "", "", "", "", "", "", "", ""];
  }

  var json;
  try {
    json = JSON.parse(response.getContentText());
  } catch (e) {
    return ["OMDb JSON error", "", "", "", "", "", "", "", "", ""];
  }

  if (json.Response === "False") {
    return ["Error: " + json.Error, "", "", "", "", "", "", "", "", ""];
  }

  var rotten = "";
  if (Array.isArray(json.Ratings)) {
    json.Ratings.forEach(function (r) {
      if (r.Source === "Rotten Tomatoes") {
        rotten = r.Value;
      }
    });
  }

  var imdbRating = json.imdbRating || "";

  var streaming = "";
  try {
    streaming = tmdbProviders_(json.imdbID || "", "US", tmdbApiKey);
  } catch (e) {
    streaming = "TMDb error";
  }

  return [
    json.imdbID || "",
    json.Title || "",
    json.Type || "",
    json.Genre || "",
    json.Actors || "",
    json.Plot || "",
    json.Year || "",
    streaming,
    rotten || "N/A",
    imdbRating
  ];
}