// ============================================================
// PARTIE 2 — Modèle de Conception : Singleton + Module
// Système de panier d'achat refactorisé
// ============================================================
//
// Choix du patron : SINGLETON combiné avec le MODULE PATTERN
//
// Pourquoi ?
//  • Singleton  → garantit une instance unique du panier (cohérence des données)
//  • Module     → encapsule la logique via une IIFE/closure (pas de pollution globale)
//  • Résultat   → API propre, état privé, instance contrôlée
// ============================================================

const ShoppingCart = (() => {
  // ── Instance unique (Singleton) ────────────────────────────
  let instance = null;

  // ── Classe interne (Module encapsulé) ──────────────────────
  class Cart {
    #items = []; // état privé (champ privé ES2022)

    // ── Ajouter un article ──────────────────────────────────
    addItem(name, quantity, price) {
      this.#validateInput(name, quantity, price);

      const existing = this.#items.find(i => i.name === name);

      if (existing) {
        existing.quantity += quantity;
        console.log(`🔄 Quantité mise à jour : ${name} (x${existing.quantity})`);
      } else {
        this.#items.push({ name, quantity, price });
        console.log(`✅ Ajouté : ${name} (x${quantity}) — ${(price * quantity).toFixed(2)} TND`);
      }

      return this; // permet le chaînage fluide
    }

    // ── Supprimer un article ────────────────────────────────
    removeItem(name) {
      const index = this.#items.findIndex(i => i.name === name);

      if (index === -1) {
        console.warn(`⚠️  Article introuvable : "${name}"`);
        return this;
      }

      this.#items.splice(index, 1);
      console.log(`🗑️  Supprimé : ${name}`);
      return this;
    }

    // ── Afficher le panier ──────────────────────────────────
    viewCart() {
      if (this.#items.length === 0) {
        console.log("🛒 Le panier est vide.");
        return this;
      }

      console.log("\n╔══════════════════════════╗");
      console.log("║      🛒  MON PANIER      ║");
      console.log("╠══════════════════════════╣");

      this.#items.forEach(({ name, quantity, price }) => {
        const subtotal = (price * quantity).toFixed(2);
        console.log(`║ ${name.padEnd(14)} x${String(quantity).padStart(2)}  ${String(subtotal).padStart(6)} TND ║`);
      });

      console.log("╠══════════════════════════╣");
      console.log(`║ TOTAL         ${String(this.getTotal()).padStart(8)} TND ║`);
      console.log("╚══════════════════════════╝\n");

      return this;
    }

    // ── Vider le panier ─────────────────────────────────────
    clearCart() {
      this.#items = [];
      console.log("🧹 Panier vidé.");
      return this;
    }

    // ── Calculer le total ───────────────────────────────────
    getTotal() {
      const total = this.#items.reduce(
        (sum, { price, quantity }) => sum + price * quantity,
        0
      );
      return total.toFixed(2);
    }

    // ── Obtenir une copie des articles (lecture seule) ──────
    getItems() {
      return [...this.#items]; // copie défensive
    }

    // ── Nombre d'articles ───────────────────────────────────
    get count() {
      return this.#items.reduce((sum, { quantity }) => sum + quantity, 0);
    }

    // ── Validation privée ───────────────────────────────────
    #validateInput(name, quantity, price) {
      if (typeof name !== "string" || name.trim() === "") {
        throw new TypeError("Le nom de l'article doit être une chaîne non vide.");
      }
      if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new RangeError("La quantité doit être un entier positif.");
      }
      if (typeof price !== "number" || price <= 0) {
        throw new RangeError("Le prix doit être un nombre positif.");
      }
    }
  }

  // ── Interface publique du Singleton ────────────────────────
  return {
    /**
     * Retourne l'unique instance du panier.
     * Crée l'instance si elle n'existe pas encore.
     */
    getInstance() {
      if (!instance) {
        instance = new Cart();
        console.log("🆕 Nouvelle instance de panier créée.");
      }
      return instance;
    },

    /**
     * Réinitialise le Singleton (utile pour les tests).
     */
    resetInstance() {
      instance = null;
      console.log("♻️  Instance réinitialisée.");
    },
  };
})();

// ============================================================
// DÉMONSTRATION
// ============================================================
console.log("=== DEMO — Singleton + Module Pattern ===\n");

// Obtenir l'instance unique
const cart1 = ShoppingCart.getInstance();
const cart2 = ShoppingCart.getInstance();

// Vérifier l'unicité du Singleton
console.log(`\n🔒 Même instance ? ${cart1 === cart2}\n`); // true

// Chaînage fluide des méthodes
cart1
  .addItem("Apple",  2, 1.5)
  .addItem("Orange", 3, 2.0)
  .addItem("Banane", 1, 0.8)
  .viewCart();

cart1.removeItem("Apple").viewCart();

cart1.addItem("Orange", 2, 2.0).viewCart(); // quantité mise à jour

console.log(`📦 Nombre d'articles : ${cart1.count}`);

cart1.clearCart().viewCart();

// Démonstration de la validation
console.log("\n--- Test de validation ---");
try {
  cart1.addItem("", -1, 0);
} catch (e) {
  console.error(`❌ Erreur : ${e.message}`);
}
