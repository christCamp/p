<template>
  <div class="container mt-4">
    <h2>Saisir un Besoin</h2>
    <form @submit.prevent="submitForm">
      <div class="row mb-3">
        <div class="col-md-6">
          <label for="date" class="form-label">Date</label>
          <input type="date" id="date" v-model="form.date" class="form-control" required>
        </div>
        <div class="col-md-6">
          <label for="reference" class="form-label">Référence</label>
          <input type="text" id="reference" v-model="form.reference" class="form-control" readonly>
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-6">
          <label for="emetteur" class="form-label">Émetteur</label>
          <select id="emetteur" v-model="form.emetteur" class="form-select" required>
            <option value="">Choisir...</option>
            <option v-for="user in users" :key="user" :value="user">{{ user }}</option>
          </select>
        </div>
        <div class="col-md-6">
          <label for="beneficiaire" class="form-label">Bénéficiaire</label>
          <input type="text" id="beneficiaire" v-model="form.beneficiaire" class="form-control" required>
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-6">
          <label for="typeOperation" class="form-label">Type d'Opération</label>
          <select id="typeOperation" v-model="form.typeOperation" class="form-select" required>
            <option value="">Choisir...</option>
            <option v-for="type in types" :key="type" :value="type">{{ type }}</option>
          </select>
        </div>
        <div class="col-md-6">
          <label for="natureOperation" class="form-label">Nature d'Opération</label>
          <select id="natureOperation" v-model="form.natureOperation" class="form-select" required>
            <option value="">Choisir...</option>
            <option v-for="nature in natures" :key="nature" :value="nature">{{ nature }}</option>
          </select>
        </div>
      </div>
      <h4>Objets</h4>
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Objet</th>
            <th>Description</th>
            <th>Quantité</th>
            <th>Montant (unité)</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(line, index) in form.lines" :key="line.id">
            <td><input type="text" v-model="line.objet" class="form-control" placeholder="Objet" required></td>
            <td><textarea v-model="line.description" class="form-control" placeholder="Description" rows="2"></textarea></td>
            <td><input type="number" v-model.number="line.quantite" class="form-control" min="1" required></td>
            <td><input type="number" v-model.number="line.prix" class="form-control" min="0" step="0.01" required></td>
            <td>{{ currency(line.quantite * line.prix) }}</td>
            <td><button type="button" @click="removeLine(index)" class="btn btn-danger btn-sm">Supprimer</button></td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="4"><strong>Total Général</strong></td>
            <td><strong>{{ currency(total) }}</strong></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
      <button type="button" @click="addLine" class="btn btn-primary">Ajouter un Objet</button>
      <div class="mt-3">
        <button type="submit" class="btn btn-success">Enregistrer</button>
        <button type="button" @click="resetForm" class="btn btn-secondary ms-2">Réinitialiser</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'

const users = ['Mahilé Emmanuel', 'Autre']
const types = ['Fourniture', 'Service', 'Transport']
const natures = ['Interne', 'Externe']

const uid = () => Math.random().toString(36).slice(2,9)  // simple uid generator
const form = reactive({
  date: new Date().toISOString().slice(0,10),
  reference: 'FB' + new Date().getFullYear() + uid(),
  emetteur: '',
  beneficiaire: '',
  typeOperation: '',
  natureOperation: '',
  lines: []
})

function addLine() { form.lines.push({ id: uid(), objet: '', description: '', quantite: 1, prix: 0 }) }
function removeLine(i) { form.lines.splice(i,1) }
function resetForm() {
  form.emetteur = ''
  form.beneficiaire = ''
  form.typeOperation = ''
  form.natureOperation = ''
  form.lines = []
}
const total = computed(() =>
  form.lines.reduce((s, l) => s + (Number(l.quantite) * Number(l.prix || 0)), 0)
)
function submitForm() {
  if (!form.emetteur) return alert('Choisir un émetteur')
  console.log('Envoi formulaire', JSON.parse(JSON.stringify(form)))
  alert('Formulaire enregistré — voir console.')
}

const currency = (val) => new Intl.NumberFormat('fr-FR').format(val)
</script>

<style scoped>
/* Styles supplémentaires si nécessaire */
</style>
