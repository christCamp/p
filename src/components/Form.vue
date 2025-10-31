<template>
    <h3>Creation de tâche</h3>
    <form @submit.prevent="createTask">
        <input type="text" placeholder="Nom de la tâche" v-model="name"> <br>
        <textarea cols="30" row="10" placeholder="Description de la tâche" v-model="Description"></textarea>
        <select name="" id="">
            <option v-for="tempo in temporalityTypes" :value="tempo.value" :key="tempo.id">{{ tempo.value }}</option>
        </select>
        <br />
        <button>Creer</button>
    </form>
</template>

<script>
import { createApp, ref } from 'vue'
export default {
    name: "Form",
    emits:["createtask"],
    setup(props,contex) {
        const name = ref('')
        const Description = ref('')
        const temporalityTypes = ref([ 

            {
                id: 1,
                name: "court terme",
                value: "short-term"
            },

            {
                id: 2,
                name: "moyen terme",
                value: "medium-term",
            },

            {
                id: 3,
                name: "long terme",
                value: "long-term",
            },
        ])
        const temporality = ref('')
        function createTask() {
            const task = {
                id: Date.now(),
                name: name.value,
                Description: Description.value,
                temporality: temporality.value,
            }
            console.log('task',task)
            contex.emit('createtask', task);
            resetform()
        }

        function resetform(){
            name.value = ""
            Description.value=""
            temporality.value=""
        }
        return { name, Description, temporalityTypes, temporality, createTask }
    }
};
</script>

<style scoped>
input,
textarea,
select,
button {
    width: 90%;
    margin: 5px 18px;
}
</style>