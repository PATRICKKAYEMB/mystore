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

                             

