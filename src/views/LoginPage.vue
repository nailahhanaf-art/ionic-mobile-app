<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Login</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <form @submit.prevent="login">
        <ion-item>
          <ion-label position="stacked">Username</ion-label>
          <ion-input
            v-model="username"
            type="text"
            placeholder="Masukkan username"
          />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Password</ion-label>
          <ion-input
            v-model="password"
            type="password"
            placeholder="Masukkan password"
          />
        </ion-item>

        <ion-button type="submit" expand="block" class="ion-margin-top">
          Login
        </ion-button>
      </form>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/vue'

const username = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  if (!username.value || !password.value) {
    alert('Username dan password dibutuhkan')
    return
  }

  try {
    const res = await axios.post('http://localhost/db_posts/login.php', {
      username: username.value,
      password: password.value
    })

    if (res.data.success) {
  localStorage.setItem('token', res.data.token)
  localStorage.setItem('username', res.data.username)
  alert('Login berhasil!')
  router.push('/tabs/tab4')
} else {
  alert(res.data.message || 'Username atau password salah!')
}

  } catch (err) {
    console.error(err)
    alert('Gagal koneksi ke server')
  }
}
</script>
