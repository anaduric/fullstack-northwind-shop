<script setup lang="ts">
import {onMounted} from 'vue';
import {useEmployeesStore} from '@/stores/employees';
import BaseText from "@/components/base/BaseText.vue";
import BaseTitle from "@/components/base/BaseTitle.vue";

const employeesStore = useEmployeesStore();

onMounted(async () => {
  await employeesStore.loadEmployees();
});
</script>

<template>
  <section class="hero">
    <video autoplay muted loop playsinline class="hero-video">
      <source src="../assets/video/about-video.mp4" type="video/mp4"/>
    </video>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <BaseTitle>Northwind Traders</BaseTitle>
      <BaseText>
        Connecting the world through quality and trust.<br>
        Our mission is to provide top-notch products from reliable suppliers.<br>
        We value integrity, partnership, and customer satisfaction above all.<br>
        Join us on a journey of excellence across global markets.
      </BaseText>
    </div>
  </section>
  <section class="team">
    <h2>Meet Our Team</h2>
    <BaseText class="team-intro">
      Our dedicated team of professionals brings passion and expertise to everything we do.
      From managing global suppliers to delivering top-notch products, they ensure excellence every step of the way.
      We believe in teamwork, integrity, and customer satisfaction above all.
      Get to know the people who make Northwind Traders what it is today.
    </BaseText>
    <div class="banner-full">
      <img src="../assets/img/employees/product.jpg" alt="Team Banner" />
    </div>
    <div class="team-grid">
      <div v-for="employee in employeesStore.employees" :key="employee.id" class="team-member">
        <h3>{{ employee.first_name }} {{ employee.last_name }}</h3>
        <p class="job-title"><em>{{ employee.job_title }}</em></p>
        <p class="email_and_phone">
          <img class="email-phone-icons" src="https://img.icons8.com/?size=100&id=12580&format=png&color=000000"
               alt="Email Icon"/>
          {{ employee.email_address }}
        </p>
        <p class="email_and_phone">
          <img class="email-phone-icons" src="https://img.icons8.com/?size=100&id=9659&format=png&color=000000"
               alt="Phone Icon"/>
          {{ employee.business_phone }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  height: 50vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.7);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #f9f5f0;
  padding: 0 1rem;
}

.team {
  background-color: #f9f5f0;
  text-align: center;
  margin: 2rem 0;
}

.team h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #344f1f;
}

.team-intro {
  color: #344f1f;
  max-width: 700px;
  margin: 0 auto 3rem;
  line-height: 1.6;
}

.banner-full {
  width: 100%;
  background-color: #f5f5f5;
  overflow: hidden;
  margin-bottom: 2rem;
}

.banner-full img {
  width: 100%;
  height: 400px;
  object-fit: cover;
  object-position: 50% 65%;
  display: block;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem 1rem;
  justify-items: center;
}

.team-member {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  text-align: center;
  max-width: 400px;
}

.team-member h3 {
  margin: 0.5rem 0 0.25rem;
  font-size: 1.2rem;
  color: #344f1f;
}

.job-title {
  font-size: 1rem;
  color: #5f7c43;
  margin-bottom: 0.5rem;
}

.email_and_phone {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #344f1f;
}

.email-phone-icons {
  width: 16px;
  height: 16px;
}

@media (max-width: 1024px) {
  .team-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    height: 40vh;
  }

  .team-grid {
    grid-template-columns: 1fr;
  }

  .banner-full img {
    height: 250px;
  }

  .team h2 {
    font-size: 2rem;
  }

  .team-intro {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .hero {
    height: 30vh;
  }

  .team h2 {
    font-size: 1.5rem;
  }

  .team-intro {
    font-size: 0.9rem;
  }

  .team-member h3 {
    font-size: 1rem;
  }

  .job-title {
    font-size: 0.9rem;
  }

  .email_and_phone {
    font-size: 0.8rem;
  }

  .banner-full img {
    height: 200px;
  }
}
</style>