/***************************************
** @customfunction                      
** function GET_MOVIES                           
** BATCH TITLE LOOKUP UNTIL FIRST BLANK 
***************************************/
function GET_MOVIES(titlesRange) {
  var omdbApiKey = PropertiesService.getScriptProperties().getProperty("OMDB_API_KEY");
  var tmdbApiKey = PropertiesService.getScriptProperties().getProperty("TMDB_API_KEY");

  if (!omdbApiKey) return [["Missing OMDB_API_KEY"]];
  if (!tmdbApiKey) return [["Missing TMDB_API_KEY"]];

  if (!titlesRange) return [["No range provided"]];

  var values = titlesRange;
  if (!Array.isArray(values[0])) values = [values];

  var results = [];
  var stop = false;

  for (var r = 0; r < values.length && !stop; r++) {
    for (var c = 0; c < values[r].length && !stop; c++) {
      var title = values[r][c];

      if (!title) {
        stop = true;
        break;
      }

      results.push(fetchMovieData_(title, omdbApiKey, tmdbApiKey));
    }
  }

  return results;
}



/*****************************************************
** @customfunction                                                          
** function GET_HEADERS                                        
** RETURNS THE COLUMN HEADERS FOR GET_MOVIES FUNCTION 
*****************************************************/
function GET_HEADERS() {
  return [[
    "IMDb ID",
    "Title",
    "Type",
    "Genre",
    "Actors",
    "Plot (Short)",
    "Year",
    "Streaming Platform (US)",
    "Rotten Tomatoes Rating",
    "IMDb Rating"
  ]];
}