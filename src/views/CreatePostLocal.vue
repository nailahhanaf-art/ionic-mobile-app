<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Tambah Data Posts</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-card>
        <ion-card-header>
        </ion-card-header>
        <ion-list>
        <ion-item>
            <ion-input label ="Post ID" v-model="postId"></ion-input>
        </ion-item>
         <ion-item>
            <ion-input label ="Judul" v-model="judul"></ion-input>
        </ion-item>
         <ion-item>
            <ion-input label ="Deskripsi" v-model="deskripsi"></ion-input>
        </ion-item>
         <ion-item>
            <ion-input label ="User ID" v-model="userId"></ion-input>
        </ion-item>
            <ion-button @click="submitForm()">Simpan Data</ion-button>
        </ion-list>
        <ion-card-content>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import  axios from 'axios';
import { useRouter } from 'vue-router';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent,IonButton,IonInput } from '@ionic/vue';

const posts = ref<any[]>([]);
const router = useRouter (); 
const userId = ref (''); 
const judul = ref ('');
const deskripsi = ref ('');
const postId = ref ('');

const submitForm = () => {
    const postData = {
        userId: userId.value,
        title: judul.value,
        body: deskripsi.value,
    }

    axios.post('http://localhost:5000/posts', postData)
    .then(response => {
        console.log('Data berhasil disimpan: ', response.data);
        router.push('/tabs/posts');
        //router.push('/tabs/tab1')
    })
}
</script>


