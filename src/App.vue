<template>
  <button @click="salir">Salir</button>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link>
  </nav>
  <router-view/>
</template>

<script>
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';

export default {
  data(){
    return {
      usuario: null
    }
  },
  mounted() {
    onAuthStateChanged(auth, (user) => {
      this.usuario = user;
    });
  },
  methods: {
    async salir(){
      await signOut(auth);
      alert("Sesión cerrada");
    }
  }
}

</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>
