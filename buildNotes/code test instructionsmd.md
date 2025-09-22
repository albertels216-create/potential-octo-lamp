MDL CODING TEST:

The below exercises build upon each other as you progress. There is a Vite app provided as a starting point. Using the below instructions and provided examples and base styling, try to build a SPA that replicates the examples as closely as possible. Much of the styling is left up to interpretation and you can add your own flare to it. Throughout the exercises there are definitive skills that are being looked for as well as personal styles and approaches. Your folder structure and overall design is up to you.

Exercise 1:
Summary: Display a list of movies with the ability for a user to add and remove a movie to a watchlist:
Instructions: 
1) Using the provided list of movies found in the starter files under [data/movieList.js]:
2) In the main App.js file, display a page with a 'Movies' table containing the list of movies similar to the one provided.
3) A user must be able to:
	- Filter the list based on title or duration using a text input
	- Sort the list by the following fields using a dropdown:
		- rating
		- rank (Not currently used)
		- releaseYear
	- Add and remove a movie from the watchlist:
		- When a movie is added to the watchlist, it must also appear in the 'Watchlist table, the same goes for removing a movie from the watchlist.
* No external libraries can be used
* Styling must be a combination of the provided style variables and your own interpretation

Exercise 2:
Summary: Extend the existing app by adding functionality and reusability.
Instructions:
- Convert the components and their styles using the styled-components library
- Update the look and feel to be similar to the one provided
- Store the initial movie list in an app wide state which can be accessed by multiple components 
- When a user sorts or filters the movie list, store the values in query parameters so that it can be shared by URL
- In each row, have the ability to change the star rating of the movie, this should update the app wide state
* You are able to make use of 3rd party libraries.
* Required libraries: styled-components, react-router

Exercise 3:
Summary: Extend the app to manage the state remotely via API, and add user interaction with the API.
Instructions:
Extend the app to retrieve the movie list from the provided API endpoint (/movies), you must make use of react-query to achieve this. When loading the data into the app, display to the user an appropriate message.
The main movie page must load from the URL path '/movies'
When a user clicks on the blue info icon in a row, open up a new page with its unique URL in the format of '/movie/{movie_id}' which displays the movie's details.  When updating the rating of a movie on this page, you must update the movie via the API. The user must also be able to add the movie to their watchlist (this can just be stored in the app wide state and does not need to interact with the API).
Using react-hook-form, add a modal which allows a user to submit their name and written review of a movie. Once submitted, the reviews of the movie must be updated on the page and displayed.
* Required libraries: react-hook-form, react-query

Example Video: MDL-CODE-TEST-DEMO.mp4

API Details:
Base URL: "https://6m2pz3cx95.execute-api.eu-west-2.amazonaws.com"
Headers: { x-api-key: #your key provided# }
POST /movies/reset
Resets your users initial data to the default list of movies. This can be done using Postman for testing purposes.
GET /movies
Returns the list of movies.
POST /movie/{movieID}/review
Description: Adds a review to a movie.
Request Body: { name: "string", review: "string" }
PUT /movie/{movieID}/rating?rating={rating}
Description: Updates a movies rating
Query string parameters = { rating: number }
