import { openDatabaseAsync } from "expo-sqlite";

let db: any = null;

export async function getDb() {
  if (!db) {
    db = await openDatabaseAsync("inventaire.db");
  }
  return db;
}

export async function runMigrations() {
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    
   

    // 2. Catégories
    await db.execAsync(`CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      image TEXT
    );`);

    // 3. Produits (Avec prix, quantité et qrcode)
    await db.execAsync(`CREATE TABLE IF NOT EXISTS produits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      prix INTEGER NOT NULL,
      quantite INTEGER NOT NULL DEFAULT 0,
      image TEXT,
      date_ajout TEXT NOT NULL,
      categorie_id INTEGER,
      FOREIGN KEY(categorie_id) REFERENCES categories(id) ON DELETE CASCADE
    );`);


    // 5. Ventes (Enregistre le total calculé)
    await db.execAsync(`CREATE TABLE IF NOT EXISTS ventes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      produit_id INTEGER,
      quantite INTEGER NOT NULL,
      total INTEGER,
      date_vente TEXT NOT NULL,
      FOREIGN KEY(produit_id) REFERENCES produits(id)
    );`);

    // 6. Approvisionnements
    await db.execAsync(`CREATE TABLE IF NOT EXISTS approvisionnements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      produit_id INTEGER,
      quantite INTEGER NOT NULL,
      total INTEGER,
      date_achat TEXT NOT NULL,
      FOREIGN KEY(produit_id) REFERENCES produits(id)
    );`);


  });
}