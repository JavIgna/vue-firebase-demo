<template>
	<div>
		<h2>{{registrado ? 'Iniciar Sesión' : 'Registrarse'}}</h2>

		<form @submit.prevent="gestionarAuth">
			<input v-model="email" type="email" placeholder="Correo electrónico" required />
			<input v-model="password" type="password" placeholder="Contraseña" required />

			<button type="submit">
				{{registrado ? 'Entrar' : 'Crear cuenta'}}
			</button>

			<p @click="registrado = !registrado" style="cursor:pointer">
				{{ registrado ? "¿No tienes cuenta? Registrate" : "¿Ya tienes cuenta? Logueate" }}
			</p>
		</form>
	</div>
</template>

<script>
import { auth } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

export default {
	name: "LoginForm",
	data() {
		return {
			email: '',
			password: '',
			registrado: true
		}
	},
	methods: {
		async gestionarAuth() {
			try {
				if (this.registrado) {
					await signInWithEmailAndPassword(auth, this.email, this.password)
					alert("¡Bienvenido!")
				} else {
					await createUserWithEmailAndPassword(auth, this.email, this.password)
					alert("Cuenta creada con éxito!")
				}

				/* this.$router.push('/'); */
			} catch (error) {
				console.error("Error de firebase", error)
			}
		}
	}
}
</script>