<template>
  <div>
    <input v-model="nuevaTarea" placeholder="Ingresa una nueva tarea" />
    <button @click="guardarTarea">Añadir</button>

    <ul>
      <li v-for="tarea in tareas" :key="tarea.id">{{ tarea.texto }}</li>
    </ul>
  </div>
</template>

<script>
import { addDoc, collection } from 'firebase/firestore';
import { useCollection } from 'vuefire';
import { db } from "../firebase";
export default {
  name: 'HelloWorld',
  data() {
    return {
      nuevaTarea: ''
    }
  },
  setup() {
    const tareas = useCollection(collection(db, 'tareas'));
    return { tareas };
  },
  methods: {
    async guardarTarea() {
      if (this.nuevaTarea.trim() === '') return;

      try {
        await addDoc(collection(db, 'tareas'), {
          texto: this.nuevaTarea,
          fecha: new Date()
        })

        this.nuevaTarea = '';
      } catch (error) {
        console.error("Error al añadir tarea:", error)
      }
    }
  }
}

</script>
