<template>
  ...
  <td><strong>{{ currency(total) }}</strong></td>
  ...
</template>

<script setup>
import { reactive, computed } from 'vue'
import LineItemRow from './LineItemRow.vue' 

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

function addLine() { form.lines.push({ id: uid(), objet: '', quantite: 1, prix: 0 }) }
function updateLine(i, newLine) { form.lines[i] = { ...form.lines[i], ...newLine } }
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
