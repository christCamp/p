<template>
 <p>Compteur: {{ count }}</p>
 <div v-show="count >= 5">Bravo vous avez cliquer plus de 5 fois</div>
 <button @click="increment"> Incrementer</button>
  <button @click="decrement"> Decrementer</button> <hr>
  <button @click="RangFilm()">Reorganiser</button>
  <ul>
    <li v-for="film in films">{{ film }}  <button @click="deleteMovie(film)">supprimer</button></li>
  </ul> 
  <hr>
  <form action="" @submit.prevent="addmovie">
    <input type="text" placeholder="Nouveau film" v-model="Nomfilm" > <!--champ de saisie du nom du film--> 
    <button >Ajouter</button>
  </form> <!--formulaire d'ajout de film--> <hr>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(0)
const increment = () =>{
  count.value++
}
const decrement = () =>{
  count.value--
} 
const films = ref([
  'naruto shipuden',
  'one piece',
  'bleach',
  'demon slayer',
  'attack on titan',
  'my hero academia',
  'fullmetal alchemist'
]) // liste des films
const addmovie=(event)=>{
  event.preventDefault()
  films.value.push(Nomfilm.value)
  Nomfilm.value=''
} // ajout d'un film
const Nomfilm=ref('')
const deleteMovie=(film)=>{
  films.value = films.value.filter(f => f !== film)
} // suppression d'un film
const RangFilm = () => {
  films.value.sort((a,b) => a > b ? 1 : -1 )
} // reorganisation des films
</script>


<style scoped>

</style>
