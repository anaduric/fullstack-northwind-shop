<script setup lang="ts">
import BaseFormContainer from "@/components/base/BaseFormContainer.vue";
import BaseHeaderTitle from "@/components/base/BaseHeaderTitle.vue";
import BaseForm from "@/components/base/BaseForm.vue";
import BaseFormLabel from "@/components/base/BaseFormLabel.vue";
import BaseButton from "@/components/base/BaseButton.vue";
import {ref} from "vue";
import {useRouter} from "vue-router";
import BaseTitle from "@/components/base/BaseTitle.vue";
import BaseText from "@/components/base/BaseText.vue";
import {registerUser} from "@/api/northwind-api.js";

const showPassword = ref(false);
const username = ref("");
const password = ref("");
const errorMessage = ref("");
const router = useRouter();

const handleRegister = async () => {
  try {
    const response = await registerUser(username.value, password.value);

    if (response && response.message === "registered") {
      await router.push("/login");
    } else if (response && response.message === "username exists") {
      errorMessage.value = "Username already exists.";
    }
  } catch (err) {
    errorMessage.value = "An unexpected error occurred.";
    console.error(err);
  }
};

</script>

<template>
  <video autoplay muted loop playsinline class="background-video">
    <source src="../assets/video/login-video.mp4" type="video/mp4"/>
    Your browser does not support the video tag.
  </video>
  <BaseTitle class="overlay-title">Register</BaseTitle>
  <BaseText class="overlay-text">
    <em>Create a new account to access the platform. <br> Sign up to view orders and manage products.</em>
  </BaseText>
  <BaseFormContainer>
    <BaseHeaderTitle class="base-header-title">Sign Up</BaseHeaderTitle>
    <BaseForm @submit.prevent="handleRegister">
      <BaseFormLabel for="username">Username:</BaseFormLabel>
      <div v-if="errorMessage" class="error-box">
        {{ errorMessage }}
      </div>
      <input v-model="username" type="text" id="username"/>
      <BaseFormLabel for="password">Password:</BaseFormLabel>
      <input v-model="password" :type="showPassword ? 'text' : 'password'" id="password"/>
      <BaseButton type="submit">Register</BaseButton>
    </BaseForm>
  </BaseFormContainer>
</template>

<style scoped>
.background-video {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
  filter: brightness(0.4);
}

.base-header-title {
  text-align: center;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

input {
  padding: 0.6rem;
  border: 1px solid #344F1F;
  border-radius: 6px;
  font-size: 0.9rem;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 0.5rem;
}

p {
  color: #5f7c43;
  margin: 0;
  font-size: 0.85rem;
}

.overlay-title {
  margin-top: 1.5rem;
  font-size: 2rem;
}

.overlay-text {
  color: #F9F5F0;
  font-size: 0.9rem;
  text-align: center;
  margin-bottom: 1.5rem;
}

BaseButton {
  padding: 0.4rem 0.8rem;
  font-size: 0.85rem;
  width: 100%;
  margin-top: 0.5rem;
}

.error-box {
  background: rgba(52, 79, 31, 0.15);
  color: #344F1F;
  border: 1px solid #344F1F;
  border-radius: 6px;
  padding: 0.5rem 0.7rem;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
}

@media (max-width: 768px) {
  .overlay-title {
    font-size: 1.8rem;
  }

  .overlay-text {
    font-size: 0.85rem;
  }

  input {
    padding: 0.5rem;
    font-size: 0.85rem;
  }

  .base-header-title {
    font-size: 1.3rem;
  }

  BaseButton {
    padding: 0.35rem 0.7rem;
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .overlay-title {
    font-size: 1.5rem;
  }

  .overlay-text {
    font-size: 0.8rem;
  }

  input {
    padding: 0.4rem;
    font-size: 0.8rem;
  }

  .base-header-title {
    font-size: 1.2rem;
  }

  BaseButton {
    padding: 0.3rem 0.6rem;
    font-size: 0.75rem;
  }
}
</style>