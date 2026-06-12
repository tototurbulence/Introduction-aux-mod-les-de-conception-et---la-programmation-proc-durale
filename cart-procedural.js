// ============================================================
// PARTIE 1 — Programmation Procédurale
// Système de panier d'achat en JavaScript pur
// ============================================================

// Variable globale pour stocker les articles du panier
let cart = [];

// ── Ajouter un article ──────────────────────────────────────
function addItem(name, quantity, price) {
  // Vérifier si l'article existe déjà
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity += quantity;
    console.log(`Quantité mise à jour : ${name} (x${existing.quantity})`);
  } else {
    cart.push({ name, quantity, price });
    console.log(`Article ajouté : ${name} (x${quantity}) - ${(price * quantity).toFixed(2)} TND`);
  }
}

// ── Afficher le contenu du panier ───────────────────────────
function viewCart() {
  if (cart.length === 0) {
    console.log("Le panier est vide.");
    return;
  }

  console.log("\n===== 🛒 Panier =====");
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    console.log(`${item.name} (x${item.quantity}) - ${subtotal.toFixed(2)} TND`);
  });

  console.log(`─────────────────────`);
  console.log(`Total : ${total.toFixed(2)} TND`);
  console.log("=====================\n");
}

// ── Supprimer un article par son nom ────────────────────────
function removeItem(name) {
  const index = cart.findIndex(item => item.name === name);

  if (index === -1) {
    console.log(`Article introuvable : "${name}"`);
    return;
  }

  cart.splice(index, 1);
  console.log(`Article supprimé : ${name}`);
}

// ── Vider le panier ─────────────────────────────────────────
function clearCart() {
  cart = [];
  console.log("Panier vidé.");
}

// ── Calculer le total ────────────────────────────────────────
function getTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// ============================================================
// DÉMONSTRATION
// ============================================================
console.log("=== DEMO — Programmation Procédurale ===\n");

addItem("Apple",  2, 1.5);
addItem("Orange", 3, 2.0);
addItem("Banane", 1, 0.8);

viewCart();

removeItem("Apple");
viewCart();

addItem("Orange", 2, 2.0); // mise à jour quantité
viewCart();

clearCart();
viewCart();
