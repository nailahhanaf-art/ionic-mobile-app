<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Posts</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
       <ion-button @click = "() => router.push ('/create')">Tambah Data</ion-button>
       <ion-button color="danger" @click="logout">Logout</ion-button>
      <ion-card v-for="post in posts" :key="post.id">
        <ion-card-header>
          <ion-card-title>{{ post.title }}</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          {{ post.body }}
        </ion-card-content>
          <ion-button fill="clear" color="success" @click="() => router.push(`/edit/${post.id}`)">Ubah</ion-button>
          <ion-button fill="clear" color = "danger" @click="deletePost(post.id)">Hapus</ion-button>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton } from '@ionic/vue';

const posts = ref<any[]>([]);
const router = useRouter (); 

function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('username')
  alert('Kamu berhasil logout!')
  router.push('/login')
}

onMounted(async () => {
  const response = await fetch('http://localhost:5000/posts');
  const data = await response.json();

  posts.value = data;
});

const deletePost = (id: number) => {
  fetch(`http://localhost:5000/posts/${id}`, {
    method: 'DELETE',
  })
    .then(() => {
      console.log(`Post ${id} berhasil dihapus`);
      posts.value = posts.value.filter(post => post.id !== id);
    })
    .catch(error => {
      console.error('Error menghapus post:', error);
    });
};
</script>
