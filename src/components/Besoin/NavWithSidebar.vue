<template>
  <!-- Wrapper principal du composant qui contient topbar et sidebar -->
  <div class="nav-with-sidebar">
    <!-- En-tête fixe en haut de la page -->
    <header class="topbar">
      <!-- Bouton hamburger : clique pour ouvrir/fermer la sidebar -->
      <button class="hamburger" @click="toggleSidebar" :aria-label="`Ouvrir le menu ${props.title}`">
        <!-- Barre 1 du hamburger (visuelle) -->
        <span></span>
        <!-- Barre 2 du hamburger (visuelle) -->
        <span></span>
        <!-- Barre 3 du hamburger (visuelle) -->
        <span></span>
      </button>
      <!-- Titre / marque affichée dans la topbar -->
      <div class="brand">{{ props.title }}</div>
      <!-- Espace flexible pour pousser les éléments à droite -->
      <div class="spacer"></div>
      <!-- Date courante affichée dans la topbar -->
      <div class="date">{{ today }}</div>
      <!-- Espace flexible (séparateur) -->
      <div class="spacer"></div>
      <!-- Nom de l'utilisateur affiché à droite -->
      <div class="user">{{ props.user }}</div>
    </header>

    <!-- Sidebar latérale : contient la navigation interne -->
    <aside :class="['sidebar', { open: isOpen }]" @click.stop>
      <!-- Bloc de navigation de la sidebar -->
      <nav class="side-nav">
        <ul>
          <!-- Rendu dynamiques des éléments du menu fournis via props.items -->
          <li v-for="(item, i) in props.items" :key="i"><a :href="item.href">{{ item.label }}</a></li>
        </ul>
      </nav>
    </aside>

    <!-- Overlay visuel (optionnel) : affiché seulement si showOverlay=true -->
    <div v-if="isOpen && props.showOverlay" class="overlay" aria-hidden="true"></div>
  </div>
</template>

<script setup>
// Import de la fonction ref depuis Vue pour créer des références réactives
import { ref } from 'vue'

// Définition des props du composant : titre, items (menu), utilisateur, état initial et option overlay
const props = defineProps({
  // Titre affiché dans la topbar
  title: { type: String, default: 'LACAISSE' },
  // Liste des éléments du menu (label + href)
  items: { type: Array, default: () => [
    { label: 'Tableau de bord', href: '#' },
    { label: 'Créer une fiche de besoin', href: '#' },
    { label: 'Fiches de besoin', href: '#' },
    { label: 'Paramètres', href: '#' }
  ] },
  // Nom d'utilisateur affiché à droite
  user: { type: String, default: 'henoc' },
  // Détermine si la sidebar est ouverte au démarrage
  initialOpen: { type: Boolean, default: false },
  // Active ou non l'overlay gris (dimming) quand la sidebar est ouverte
  showOverlay: { type: Boolean, default: false }
})

// Déclaration d'un event émis vers le parent lorsque l'état d'ouverture change
const emit = defineEmits(['update:open'])

// Référence réactive contenant l'état ouvert/fermé de la sidebar
const isOpen = ref(props.initialOpen)

// Calcul et formatage de la date d'aujourd'hui en français pour affichage
const today = new Date().toLocaleDateString('fr-FR', {
  weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
})

// Fonction appelée au clic sur le hamburger : inverse l'état et notifie le parent
function toggleSidebar() {
  isOpen.value = !isOpen.value
  emit('update:open', isOpen.value)
}

// Fonction utilitaire pour fermer la sidebar et notifier le parent (non utilisée actuellement)
function closeSidebar() { isOpen.value = false; emit('update:open', isOpen.value) }
</script>

<style scoped>
/* Top navigation bar container: barre fixe en haut */
.topbar { position:fixed; top:0; left:0; right:0; height:56px; background:#20345a; color:#fff; display:flex; align-items:center; padding:0 16px; z-index:1000 }

/* Style du bouton hamburger: taille, disposition des traits et curseur */
.hamburger { width:40px; height:40px; background:transparent; border:none; display:flex; flex-direction:column; justify-content:center; gap:5px; cursor:pointer; padding:6px }

/* Style des barres du hamburger */
.hamburger span { display:block; height:3px; background:#fff; border-radius:2px }

/* Style du label / brand */
.brand { font-weight:700; margin-left:8px }

/* Spacer flexible pour pousser les éléments à droite */
.spacer { flex:1 }

/* Style du nom d'utilisateur */
.user { font-size:14px; opacity:0.9 }

/* Sidebar: position, largeur, animation d'ouverture/fermeture, apparence */
.sidebar { position:fixed; top:56px; left:0; bottom:0; width:260px; transform:translateX(-100%); transition:transform .28s ease; background:#ffffff; border-right:1px solid #e6eef7; z-index:1001; overflow:auto; padding:16px }

/* Lorsque la classe open est appliquée, la sidebar est visible (translateX(0)) */
.sidebar.open { transform:translateX(0) }

/* Reset des listes dans la navigation */
.side-nav ul { list-style:none; padding:0; margin:0 }
.side-nav li { margin:10px 0 }
.side-nav a { color:#1f2d3d; text-decoration:none; font-weight:600 }

/* Overlay visuel (optionnel) : dimming sous la sidebar; pointer-events none pour ne pas bloquer les interactions */
.overlay { position:fixed; top:56px; left:0; right:0; bottom:0; background:rgba(0,0,0,0.22); z-index:1000; pointer-events: none }

/* Petite adaptation responsive : possibilité de garder la sidebar visible sur grand écran */
@media (min-width: 900px) {
  /* On large screens, keep sidebar visible by default (optional) */
  /* .sidebar { transform: translateX(0); } */
}
</style>
