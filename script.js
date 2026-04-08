const cards = [
  {
    image: "https://via.placeholder.com/300x200?text=Card+1",
    h2: "Explore Destinations",
    p: "Discover amazing places around the world and plan your next adventure."
  },
  
];
var container=document.querySelector('#container');
var btn=document.querySelector('#btn');
btn.addEventListener('click',()=>{
  cards.forEach(card=>{         
    var cardElement=document.createElement('div');
    cardElement.classList.add('card');
    var randomImageId = Math.floor(Math.random() * 1000);
    cardElement.innerHTML=`
      <img src="https://picsum.photos/300/200?random=${randomImageId}" alt="${card.h2}">
      <h2>${card.h2}</h2>
      <p>${card.p}</p>
    `;
    container.appendChild(cardElement);
  });
});