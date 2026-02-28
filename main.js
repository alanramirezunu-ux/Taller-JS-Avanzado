document.addEventListener("DOMContentLoaded", function() {
  initApp();
});


function getMovies() {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      const movies = [
        { id: 1, title: "Inception", genre: "Sci-fi", watched: false, releaseYear: 2010 },
        { id: 2, title: "The whale", genre: "Drama", watched: true, releaseYear: 2022 },
        { id: 3, title: "The shinning", genre: "Terror", watched: false, releaseYear: 1980 },
        { id: 4, title: "Amadeus", genre: "Drama", watched: false, releaseYear: 1984 },
        { id: 5, title: "There will be blood", genre: "Drama", watched: true, releaseYear: 2007 }
      ];
      resolve(movies);
    }, 1500);
  });
}


async function initApp() {
  const container = document.getElementById("list-movie");

  if (!container) {
    console.error("No existe");
    return;
  }

  try {
    
    const data = await getMovies();

    const normalizedMovies = data.map(function(movie) {
      function formatTitle(text) {
        return text
          .toLowerCase()
          .split(" ")
          .map(function(word) {
            return word.charAt(0).toUpperCase() + word.slice(1);
          })
          .join(" ");
      }

      
      function formatGenre(text) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
      }

      return {
        id: movie.id,
        title: formatTitle(movie.title),
        genre: formatGenre(movie.genre),
        watched: movie.watched,
        releaseYear: movie.releaseYear,
        type: movie.releaseYear < 2000 ? "Classic" : "Modern"

      };
    });
   

    normalizedMovies.forEach(function(movie) {
      const card = document.createElement("div");
      card.style.border = "2px solid ";
      card.style.borderRadius = "5px";
      card.style.padding = "20px";
      card.style.marginBottom = "20px";
      
    
      if (movie.watched) {
        card.style.backgroundColor = "#ff8c00";
      }

      const title = document.createElement("h3");
      title.textContent = movie.title;

      const info = document.createElement("p");
      info.textContent =
        "Género: " + movie.genre +
        " | Año: " + movie.releaseYear +
        " | Tipo: " + movie.type;

      const status = document.createElement("p");
      status.textContent = movie.watched ? " Vista" : "No vista";

      const button = document.createElement("button");
      button.textContent = movie.watched ? "Vista" : "Marcar como vista";

      if (movie.watched) {
        button.disabled = true;
      }

      button.addEventListener("click", function() {
        movie.watched = true;
        status.textContent = " Vista";
        button.textContent = "Vista";
        button.disabled = true;
        card.style.backgroundColor = "#ff8c00";
      });

      card.appendChild(title);
      card.appendChild(info);
      card.appendChild(status);
      card.appendChild(button);

      container.appendChild(card);
    });

  } catch(error) {
   
    container.textContent = "¿Conoce ha Andrea? ¿No? Suerte Go****a";
    console.error("Error en algo:", error);
  }
}