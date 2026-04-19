import { getDb } from "./migrations"


export async function createProduct(
  name: string,
  prix: number,
  quantite: number,
  image: string,
  date_ajout: string,
  categorie_id: number
) {
  const db = await getDb();
  return db.runAsync(
    "INSERT INTO produits (name, prix, quantite, image, date_ajout, categorie_id) VALUES (?, ?, ?, ?, ?, ?)",
    [name, prix, quantite, image, date_ajout, categorie_id]
  );
}

export async function getProduits(searchMode: string = "name", query: string = "") {
  const db = await getDb();
  
  // Si aucune recherche, on retourne tout
  if (!query.trim()) {
    return db.getAllAsync("SELECT * FROM produits ORDER BY id DESC");
  }

  // Si recherche, on filtre
  const column = searchMode === "name" ? "name" : "id"; 
  return db.getAllAsync(
    `SELECT * FROM produits WHERE ${column} LIKE ? ORDER BY id DESC`,
    [`%${query}%`]
  );
}

export async function deleteProduct(id:number){

    const db = await getDb()
    return db.runAsync("DELETE FROM produits where id =?",[id])
}

export async function updateProduct(id:number,name:string,prix:number,quantite:number,image:string,date_ajout:string,categorie_id:number){

    const db = await  getDb();

    return db.runAsync("UPDATE FROM produits SET name=? ,prix=?,quantite=?,image=?,date_ajout=?,categorie_id=? WHERE id =?",
        [name,prix,quantite,image,date_ajout,categorie_id || null,id])
}


export async function getProductById(id: number) {
    const db = await getDb();
    // VÉRIFIE BIEN LE "SELECT *"
    return db.getFirstAsync("SELECT * FROM produits WHERE id=?", [id]);
}



export async function getFilteredApprovisionnements(
  categorieId?: number, 
  dateDebut?: string, 
  dateFin?: string,
  ordre: 'DESC' | 'ASC' = 'DESC'
) {
  const db = await getDb();
  let query = `
    SELECT a.*, p.name as produit_nom 
    FROM approvisionnements a 
    JOIN produits p ON a.produit_id = p.id 
    WHERE 1=1
  `;
  const params: any[] = [];

  if (categorieId) {
    query += ` AND p.categorie_id = ?`;
    params.push(categorieId);
  }

  // On s'assure que les dates sont filtrées correctement
  if (dateDebut && dateFin) {
    query += ` AND a.date_achat BETWEEN ? AND ?`;
    params.push(dateDebut, dateFin);
  }

  query += ` ORDER BY a.id ${ordre}`;
  
  return db.getAllAsync(query, params);
}

// MODIFIE AUSSI TA FONCTION D'AJOUT POUR UTILISER LE FORMAT ISO
export async function addApprovisionnement(produitId: number, quantite: number, total: number) {
    const db = await getDb();
    // Utilise ISO String (AAAA-MM-JJ) pour la base de données
    const dateISO = new Date().toISOString().split('T')[0]; 

    await db.runAsync(
        "INSERT INTO approvisionnements (produit_id, quantite, total, date_achat) VALUES (?, ?, ?, ?)",
        [produitId, quantite, total, dateISO]
    );

    return await db.runAsync(
        "UPDATE produits SET quantite = quantite + ? WHERE id = ?",
        [quantite, produitId]
    );
}









// Fonction pour enregistrer une vente
export async function addVente(produitId: number, quantite: number, prixApplique: number) {
    const db = await getDb();
    const dateISO = new Date().toISOString().split('T')[0];
    const total = quantite * prixApplique;

    await db.runAsync(
        "INSERT INTO ventes (produit_id, quantite, total, date_vente) VALUES (?, ?, ?, ?)",
        [produitId, quantite, total, dateISO]
    );

    return await db.runAsync(
        "UPDATE produits SET quantite = quantite - ? WHERE id = ?",
        [quantite, produitId]
    );
}

// Nouvelle fonction organisée pour récupérer les ventes filtrées
export async function getFilteredSales(
    startDate: string, 
    endDate: string, 
    categorieId?: number | null, 
    order: 'DESC' | 'ASC' = 'DESC'
) {
    const db = await getDb();
    let query = `
        SELECT v.*, p.name as product_name 
        FROM ventes v 
        JOIN produits p ON v.produit_id = p.id 
        WHERE v.date_vente BETWEEN ? AND ?
    `;
    const params: any[] = [startDate, endDate];

    if (categorieId) {
        query += ` AND p.categorie_id = ?`;
        params.push(categorieId);
    }

    query += ` ORDER BY v.id ${order}`;
    return db.getAllAsync(query, params);
}