<template>
   <button v-if="ficheBesoin !== false"><a href="#ficheBesoin"></a></button>
    <div class="container" id="ficheBesoin">
        <h1>Enregistrer un Besoin</h1>
        <form id="besoinForm">
            <label for="emetteur">Émetteur :</label>
            <input type="text" id="emetteur" name="emetteur" required>

            <label for="beneficiaire">Bénéficiaire :</label>
            <input type="text" id="beneficiaire" name="beneficiaire" required>

            <label for="descriptionGen">Description Générale :</label>
            <textarea id="descriptionGen" name="descriptionGen" required></textarea>

            <label for="dateEtablissement">Date d'Établissement du Besoin :</label>
              <input type="button" id="dateEtablissement" name="dateEtablissement" :value="dateFormatee" v-show="afficherDate" required >

            <label for="montantTotal">Montant Total :</label>
            <input type="number" id="montantTotal" name="montantTotal" step="0.01" min="0" required>

            <label for="natureBesoin">Nature de Besoin :</label>
            <select id="natureBesoin" name="natureBesoin" required>
                <option value="">Sélectionnez</option>
                <option value="financier">Financier</option>
                <option value="materiel">Matériel</option>
                <option value="service">Service</option>
            </select>

            <label for="typeBesoin">Type de Besoin :</label>
            <select id="typeBesoin" name="typeBesoin" required>
                <option value="">Sélectionnez</option>
                <option value="urgent">Urgent</option>
                <option value="planifie">Planifié</option>
                <option value="ponctuel">Ponctuel</option>
            </select>

            <label for="autre">Autre :</label>
            <select id="autre" name="autre">
                <option value="">Sélectionnez (optionnel)</option>
                <option value="priorite-haute">Priorité Haute</option>
                <option value="priorite-moyenne">Priorité Moyenne</option>
                <option value="priorite-basse">Priorité Basse</option>
            </select>

            <button type="submit">Enregistrer le Besoin</button>
        </form>
        <div id="message" class="error" style="display: none;"></div>
         <div>
    <button @click="toggleElement">
      {{ visible ? 'Cacher' : 'Afficher' }} l’élément
    </button>

    <div v-if="visible" class="boite">
      Je suis l’élément mystérieux 👀
    </div>
  </div>
    </div>



</template>

<script>
export default {
  data() {
    return {
      visible: false,
      afficherDate: true,
      dateFormatee: new Date().toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      ficheBesoin: false
    };
  },
  methods: {
    toggleElement() {
      this.visible = !this.visible;
    }
  }
};



</script>

<style>
    .container {
        background: white;
        padding: 2rem; 
        border-radius: 5px; 
        box-shadow: 0 0 10px rgba(0,0,0,0.1); 
        width: 100%; 
        max-width: 600px; 
    }
    h1 { 
            text-align: center; 
            color: #333; 
        }
    form {
             display: flex; 
             flex-direction: column; 
            }
    label {
             margin-top: 1rem; 
             font-weight: bold;
             }
    input, select, textarea {
             padding: 0.5rem; 
             margin-top: 0.5rem; 
             border: 1px solid #ddd; 
             border-radius: 3px; 
            }
    textarea {
             resize: vertical; 
             min-height: 100px; 
            }
    button {
            margin-top: 1.5rem;
            padding: 0.75rem; 
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 3px;
            cursor: pointer;
            font-size: 1rem;
        }
    button:hover {
             background-color: #0056b3;
            }
    .error {
             color: red;
             font-size: 0.9rem;
             margin-top: 0.5rem;
            }
    
</style>


