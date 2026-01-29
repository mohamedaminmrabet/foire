
import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  serverTimestamp,
  where
} from "firebase/firestore";
import { db } from "../firebase";

// Collection reference
const clientsCollection = collection(db, "clients");

export const clientService = {
  // Créer un nouveau client
  async createClient(clientData) {
    try {
      const docRef = await addDoc(clientsCollection, {
        ...clientData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      return {
        success: true,
        id: docRef.id,
        message: "✅ Client enregistré avec succès"
      };
    } catch (error) {
      console.error("Erreur création client:", error);
      throw new Error("❌ Erreur lors de l'enregistrement du client");
    }
  },

  // Récupérer tous les clients
  async getAllClients() {
    try {
      const q = query(clientsCollection, orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error("Erreur récupération clients:", error);
      throw new Error("❌ Erreur lors de la récupération des clients");
    }
  },

  // Récupérer un client par ID
  async getClientById(clientId) {
    try {
      const docRef = doc(db, "clients", clientId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data()
        };
      } else {
        throw new Error("Client non trouvé");
      }
    } catch (error) {
      console.error("Erreur récupération client:", error);
      throw error;
    }
  },

  // Mettre à jour un client
  async updateClient(clientId, clientData) {
    try {
      const docRef = doc(db, "clients", clientId);
      await updateDoc(docRef, {
        ...clientData,
        updatedAt: serverTimestamp()
      });
      
      return {
        success: true,
        message: "✅ Client mis à jour avec succès"
      };
    } catch (error) {
      console.error("Erreur mise à jour client:", error);
      throw new Error("❌ Erreur lors de la mise à jour du client");
    }
  },

  // Supprimer un client
  async deleteClient(clientId) {
    try {
      const docRef = doc(db, "clients", clientId);
      await deleteDoc(docRef);
      
      return {
        success: true,
        message: "✅ Client supprimé avec succès"
      };
    } catch (error) {
      console.error("Erreur suppression client:", error);
      throw new Error("❌ Erreur lors de la suppression du client");
    }
  },

  // Rechercher des clients
  async searchClients(field, value) {
    try {
      const q = query(clientsCollection, where(field, "==", value));
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error("Erreur recherche clients:", error);
      throw new Error("❌ Erreur lors de la recherche des clients");
    }
  },

  // Récupérer les statistiques (optionnel)
  async getStats() {
    try {
      const clients = await this.getAllClients();
      
      return {
        total: clients.length,
        byCountry: this.groupByCountry(clients),
        bySpecialite: this.groupBySpecialite(clients)
      };
    } catch (error) {
      console.error("Erreur récupération stats:", error);
      throw error;
    }
  },

  // Helper functions
  groupByCountry(clients) {
    return clients.reduce((acc, client) => {
      const pays = client.pays || 'Non spécifié';
      acc[pays] = (acc[pays] || 0) + 1;
      return acc;
    }, {});
  },

  groupBySpecialite(clients) {
    return clients.reduce((acc, client) => {
      const specialite = client.specialite || 'Non spécifié';
      acc[specialite] = (acc[specialite] || 0) + 1;
      return acc;
    }, {});
  },

  // Formatter les données pour l'export/affichage
  formatClientForExport(client) {
    return {
      "Client": client.client || '',
      "Marque": client.marque || '',
      "Pays": client.pays || '',
      "Contact": client.contact || '',
      "Spécialité": client.specialite || '',
      "Target prix": client.targetPrix || '',
      "Volume": client.volume || '',
      "Collection/an": client.collection || '',
      "Accessoires": client.accessoires || 'Nous',
      "MOQ": client.moq || '',
      "Sampling lead time": client.sampling || '',
      "Production lead time": client.production || '',
      "Quantité / modèle": client.quantite || '',
      "Sélection et demande": client.demande || '',
      "Date création": client.createdAt?.toDate().toLocaleDateString('fr-FR') || '',
      "Date modification": client.updatedAt?.toDate().toLocaleDateString('fr-FR') || ''
    };
  }
};

// Export default pour une utilisation simplifiée
export default clientService;