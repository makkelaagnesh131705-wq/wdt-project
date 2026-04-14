let cartCount = 0;
let wishlistCount = 0;

// 🛒 ADD TO CART
function addToCart(){
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
  alert("Product added to cart 🛒");
}

// ❤️ ADD TO WISHLIST
function addToWishlist(){
  wishlistCount++;
  document.getElementById("wishlist-count").innerText = wishlistCount;
  alert("Added to wishlist ❤️");
}

// 🔗 SHARE PRODUCT
function shareProduct(){
  const url = window.location.href;

  if (navigator.share) {
    navigator.share({
      title: "Flower Shop 🌸",
      text: "Check out this beautiful flower!",
      url: url
    });
  } else {
    navigator.clipboard.writeText(url);
    alert("Link copied! Share with friends 🌸");
  }
}
