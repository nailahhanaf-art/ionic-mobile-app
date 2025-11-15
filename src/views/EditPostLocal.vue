<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Ubah Data Posts</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-card>
        <ion-list>
          <ion-item>
            <ion-input label="Post ID" v-model="postId"></ion-input>
          </ion-item>

          <ion-item>
            <ion-input label="Judul" v-model="judul"></ion-input>
          </ion-item>

          <ion-item>
            <ion-input label="Deskripsi" v-model="deskripsi"></ion-input>
          </ion-item>

          <ion-item>
            <ion-input label="User ID" v-model="userId"></ion-input>
          </ion-item>

          <ion-button @click="submitForm()">Simpan Data</ion-button>
        </ion-list>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRouter, useRoute } from 'vue-router';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonList, IonItem, IonButton, IonInput } from '@ionic/vue';

const router = useRouter();
const route = useRoute();

const userId = ref('');
const judul = ref('');
const deskripsi = ref('');
const postId = ref('');

onMounted(() => {
  axios.get(`http://localhost:5000/posts/${route.params.id}`)
    .then(response => {
      const post = response.data;
      userId.value = post.userId;
      judul.value = post.title;
      deskripsi.value = post.body;
      postId.value = post.id;
    })
    .catch(error => {
      console.error('Error fetching post data:', error);
    });
});

const submitForm = () => {
  const postData = {
    userId: userId.value,
    title: judul.value,
    body: deskripsi.value,
    id: postId.value,
  };

  axios.put(`http://localhost:5000/posts/${route.params.id}`, postData)
    .then(response => {
      console.log('Data berhasil diubah:', response.data);
      //router.push('/tabs/tab1'); 
    });
};
</script>
