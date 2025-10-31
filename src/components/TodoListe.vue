<template>
   <form action="" @submit.prevent="addtodo">
    <fieldset role="group">
    <input 
    type="text"
    placeholder="Tache a effectuer" 
    v-model="newtodo">
    <button :disabled="newtodo.length == 0"> Ajouter</button>
  </fieldset>
    
   </form>
   <div v-if="todos.length == 0">vous n'avez pas de tache enregistrer</div>
   <div v-else>
      <ul>
        <li v-for="todo in todos" 
        :key="todo.date" 
        :class="{completed: todo.completed}">
          <label ><input type="checkbox" v-model="todo.completed">
          {{ todo.title }}
          </label>
          
        </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const newtodo = ref('')
const todos = ref([{
  title: 'tache de test',
  completed: true,
  date: 1,
},{
  title: 'deuxieme tache',
  completed: false,
  date: 2,
}]
) 
const addtodo = () => {
  todos.value.push({
  title:newtodo.value ,
  completed: false,
  date : Date.now()
})
newtodo.value = ''
}
</script>


<style scoped>
.completed{
  text-decoration: line-throught;
}
</style>
