<script setup>
import { ref, onMounted } from 'vue'
import { userAPI } from '../composables/userAPI'

const { getApplications } = userAPI()
const applications = ref([])

onMounted(async () => {
  applications.value = await getApplications()
})

function getStatus(status){
    switch (status) {
        case 1:
            return "In progress";
            break;
        case 2:
            return "Closed";
        default:
            break;
    }
}

</script>

<template>
    <div class="tab">

        <h1>My applications</h1>

        <div class="application-container">
            <div class="application-card" v-for="app in applications">
                <div class="application-header">
                    <p class="application-title">{{app.title}}</p>
                    <p class="application-status">{{ getStatus(app.statut) }}</p>
                </div>
                <p class="application-desc">{{app.description}}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>

    .tab{
        display: flex;
        flex-direction: column;
        align-items: center;
        height: 100%;
    }


    .application-container{
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        max-height: 100%;
        overflow-y: auto;  
        padding: 10px;
    }

    .application-card{
        border: 3px solid black;
        width: 60%;
        display: flex;
        flex-direction: column;
        gap:15px;
        font-size: 1.3em;
        padding: 20px;
        box-shadow: black -5px 5px;
    }

    .application-title{
        font-size: 1.7em;
    }

    .application-header{
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .application-desc{
        width: 100%;
    }
</style>