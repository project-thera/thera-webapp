<template>
  <header class="brand-rail">
    <router-link class="logo" :to="{ name: 'admin-patients' }" aria-label="Proyecto Thera">
      <img :src="mark" alt="" width="44" />
      <span>Proyecto Thera</span>
    </router-link>
    <SideNav />
    <div class="workshop" aria-hidden="true">
      <img :src="mark" alt="" />
    </div>
    <UserMenu />
  </header>
</template>

<script setup>
import mark from "@/assets/brand/mark.svg";
</script>

<style scoped>
.brand-rail {
  display: flex;
  flex-direction: column;
  position: fixed;
  inset: 0 auto 0 0;
  width: var(--rail);
  overflow-y: auto;
  border-right: 1px solid #d7e6ef;
  background:
    repeating-linear-gradient(45deg, transparent 0 62px, #089de309 62px 63px),
    linear-gradient(185deg, #e1f3ff, #f0f9fe 58%, #d9f1fc);
}
.logo {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 28px auto 42px;
  color: #124567;
  text-decoration: none;
  font: 26px/1 "Bebas Neue", sans-serif;
  white-space: nowrap;
}
.logo span { padding-top: 4px }
.workshop {
  margin-top: auto;
  position: relative;
  flex: none;
  aspect-ratio: 300/380;
  background: url("../../../assets/brand/workshop.svg") center bottom/contain no-repeat;
  mask-image: linear-gradient(transparent, black 11%);
}
.workshop img {
  position: absolute;
  width: 31%;
  left: 34.5%;
  top: 23.5%;
  transform: rotate(-7deg);
}
@media (max-height: 730px), (max-width: 1000px) {
  .workshop { display: none }
}
@media (min-width: 761px) and (max-width: 1000px) {
  .logo span { display: none }
}
@media (max-width: 760px) {
  .brand-rail {
    position: static;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 62px;
    padding: 0 18px;
    border: 0;
  }
  .logo { margin: 0; font-size: 24px }
  .logo img { width: 36px }
}
</style>
