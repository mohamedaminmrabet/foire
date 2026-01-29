import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import "./clientForm.css";

export default function ClientForm() {
  const [form, setForm] = useState({
    client: "",
    marque: "",
    pays: "",
    contact: "",
    specialite: "",
    targetPrix: "",
    volume: "",
    collection: "",
    accessoires: "Nous",
    moq: "",
    sampling: "",
    production: "",
    quantite: "",
    demande: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "clients"), {
        ...form,
        createdAt: serverTimestamp()
      });

      alert("✅ Client enregistré avec succès");

      // Reset form après save
      setForm({
        client: "",
        marque: "",
        pays: "",
        contact: "",
        specialite: "",
        targetPrix: "",
        volume: "",
        collection: "",
        accessoires: "Nous",
        moq: "",
        sampling: "",
        production: "",
        quantite: "",
        demande: ""
      });
    } catch (error) {
      console.error("Erreur ajout client:", error);
      alert("❌ Erreur lors de l'enregistrement");
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h1>Fiche d'identification client</h1>

      <div className="grid-4">
        <input name="client" value={form.client} placeholder="Client" onChange={handleChange} />
        <input name="marque" value={form.marque} placeholder="Marque" onChange={handleChange} />
        <input name="pays" value={form.pays} placeholder="Pays" onChange={handleChange} />
        <input name="contact" value={form.contact} placeholder="Contact" onChange={handleChange} />
        <input name="specialite" value={form.specialite} placeholder="Spécialité" onChange={handleChange} />
        <input name="targetPrix" value={form.targetPrix} placeholder="Target prix" onChange={handleChange} />
        <input name="volume" value={form.volume} placeholder="Volume" onChange={handleChange} />
        <input name="collection" value={form.collection} placeholder="Collection/an" onChange={handleChange} />
      </div>

      <h3>Accessoires développés chez :</h3>
      <div className="choice">
        <label>
          <input
            type="radio"
            name="accessoires"
            value="Nous"
            checked={form.accessoires === "Nous"}
            onChange={handleChange}
          />
          Nous
        </label>

        <label>
          <input
            type="radio"
            name="accessoires"
            value="Leur propre FRS"
            onChange={handleChange}
          />
          Leur propre FRS
        </label>
      </div>

      <div className="grid-4">
        <input name="moq" value={form.moq} placeholder="MOQ" onChange={handleChange} />
        <input name="sampling" value={form.sampling} placeholder="Sampling lead time" onChange={handleChange} />
        <input name="production" value={form.production} placeholder="Production lead time" onChange={handleChange} />
        <input name="quantite" value={form.quantite} placeholder="Quantité / modèle" onChange={handleChange} />
      </div>

      <textarea
        name="demande"
        value={form.demande}
        placeholder="Sélection et demande"
        onChange={handleChange}
      />

      <button className="btn" type="submit">
        Enregistrer
      </button>
    </form>
  );
}
