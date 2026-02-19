<template>
  <div>
    <input v-model="nuevaTarea" placeholder="Ingresa una nueva tarea" />
    <button @click="guardarTarea">Añadir</button>
    <br><br>
    <button @click="obtenerTareasAxios">Refrescar Lista</button>

    <ul>
      <li v-for="tarea in tareas" :key="tarea.id">{{ tarea.texto }}</li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'HelloWorld',
  data() {
    return {
      nuevaTarea: '',
      tareas: [],
      url: "https://firestore.googleapis.com/v1/projects/vue-firebase-11197/databases/(default)/documents/tareas/"
    }
  },
  mounted(){
    this.obtenerTareasAxios();
  },
  methods: {
    async obtenerTareasAxios() {
      try {
        const response = await axios.get(this.url);
        
        this.tareas = response.data.documents.map(doc => ({
          id: doc.name.split('/').pop(),
          texto: doc.fields.texto.stringValue
        }))
      } catch (error) {
        console.error("Error con Axios al traer:", error)
      }
    },
    async guardarTarea() {
      if (this.nuevaTarea.trim() === '') return;

      try {
        const cuerpoPeticion = {
          fields: {
            texto: {
              stringValue: this.nuevaTarea
            },
            fecha: {
              timestampValue: new Date()
            },
            fueCompletado: {
              booleanValue: true
            }
          }
        }

        await axios.post(this.url, cuerpoPeticion);

        this.nuevaTarea = "";
        await this.obtenerTareasAxios();
      } catch (error) {
        console.error("Error con Axios al crear:", error)
      }
    }
  }
}

</script>
