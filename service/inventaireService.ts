import { getDb } from "./migrations";

// ➕ CREATE
export async function createCategory(name: string, image?: string) {
  const db = await getDb();
  return db.runAsync(
    "INSERT INTO categories (name, image) VALUES (?, ?)",
    [name, image || null]
  );
}

// 📖 READ ALL
export async function getCategories() {
  const db = await getDb();
  return db.getAllAsync("SELECT * FROM categories ORDER BY id DESC");
}

// 📖 READ ONE
export async function getCategoryById(id: number) {
  const db = await getDb();
  return db.getFirstAsync(
    "SELECT * FROM categories WHERE id = ?",
    [id]
  );
}

// ✏️ UPDATE
export async function updateCategory(
  id: number,
  name: string,
  image?: string
) {
  const db = await getDb();
  return db.runAsync(
    "UPDATE categories SET name = ?, image = ? WHERE id = ?",
    [name, image || null, id]
  );
}

// ❌ DELETE
export async function deleteCategory(id: number) {
  const db = await getDb();
  return db.runAsync(
    "DELETE FROM categories WHERE id = ?",
    [id]
  );
}

// --- PRODUITS ---
{/* export async function addProduit(p: {name: string, prix: number, quantite: number, catId: number}) {
  const db = await getDb();
  const date = new Date().toISOString();
  return db.runAsync(
    "INSERT INTO produits (name, prix, quantite, categorie_id, date_ajout) VALUES (?, ?, ?, ?, ?)",
    [p.name, p.prix, p.quantite, p.catId, date]
  );
}

// --- VENTES (Avec calcul automatique du TOTAL) ---
export async function effectuerVente(produitId: number, clientId: number, quantite: number, prixUnitaire: number) {
  const db = await getDb();
  const total = quantite * prixUnitaire;
  const date = new Date().toISOString();

  await db.withTransactionAsync(async () => {
    await db.runAsync(
      "INSERT INTO ventes (produit_id, client_id, quantite, total, date_vente) VALUES (?, ?, ?, ?, ?)",
      [produitId, clientId, quantite, total, date]
    );
 
    await db.runAsync(
      "UPDATE produits SET quantite = quantite - ? WHERE id = ?",
      [quantite, produitId]
    );
  });
}


export async function getLowStockAlerts() {
  const db = await getDb();
  return db.getAllAsync("SELECT * FROM produits WHERE quantite <= 10");
}

*/}