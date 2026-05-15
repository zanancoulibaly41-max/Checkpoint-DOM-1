// Sélection des éléments
const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");
const deleteBtns = document.querySelectorAll(".delete");
const likeBtns = document.querySelectorAll(".like");


// Fonction pour calculer le total
function updateTotal() {

  let total = 0;

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const price = card.querySelector(".unit-price").textContent;

    const quantity = card.querySelector(".quantity").textContent;

    total += price * quantity;

  });

  document.getElementById("total").textContent = total;
}


// Bouton +
plusBtns.forEach(btn => {

  btn.addEventListener("click", function () {

    const quantitySpan =
      btn.previousElementSibling;

    quantitySpan.textContent++;

    updateTotal();

  });

});


// Bouton -
minusBtns.forEach(btn => {

  btn.addEventListener("click", function () {

    const quantitySpan =
      btn.nextElementSibling;

    if (quantitySpan.textContent > 0) {

      quantitySpan.textContent--;

      updateTotal();

    }

  });

});


// Supprimer article
deleteBtns.forEach(btn => {

  btn.addEventListener("click", function () {

    btn.parentElement.remove();

    updateTotal();

  });

});


// Like ❤️
likeBtns.forEach(btn => {

  btn.addEventListener("click", function () {

    btn.classList.toggle("liked");

  });

});